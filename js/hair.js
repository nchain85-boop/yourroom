import * as THREE from 'three';import{CHUB}from'./pet.js';
/** How light falls on hair: soft wrap round the body, a sheen along the strand, and a glow when lit from behind. */
export const KK=`
varying vec3 vT;varying float vTh;
void RE_Direct_Fur(const in IncidentLight dl,const in vec3 gp,const in vec3 gn,const in vec3 gv,const in vec3 gc,const in PhysicalMaterial m,inout ReflectedLight rl){
 float nl=dot(gn,dl.direction),wrap=clamp((nl+.30)/1.30,0.,1.);wrap*=wrap*.35+.65;vec3 T=normalize(vT);float tl=dot(T,dl.direction),sl=sqrt(max(0.,1.-tl*tl));
 rl.directDiffuse+=dl.color*wrap*mix(.62,1.,sl)*BRDF_Lambert(m.diffuseColor);
 vec3 H=normalize(dl.direction+gv);float a=dot(T,H)+.10,b=dot(T,H)-.12;float s1=pow(max(0.,1.-a*a),90.),s2=pow(max(0.,1.-b*b),16.);float vis=clamp(nl*1.6+.35,0.,1.);
 rl.directSpecular+=dl.color*vis*(s1*.022*vec3(1.,.96,.9)+s2*.055*(m.diffuseColor+.03))*vTh;
 float tr=pow(clamp(dot(-dl.direction,gv),0.,1.),4.);rl.directDiffuse+=dl.color*tr*.35*m.diffuseColor*vTh;}
#undef RE_Direct
#define RE_Direct RE_Direct_Fur
`;
/** Turns a hair along with the skin under it when a pose correction moves that skin. */
export const TURN=`vec3 turn(vec3 v,vec3 a,vec3 b){vec3 k=cross(a,b);float c=dot(a,b);return v*c+cross(k,v)+k*dot(k,v)/(1.+max(c,-.9));}`;
/** Real hairs, rooted on the skin: each one a thin tapering ribbon, gathered into small locks. */
export function strands(part,meta,N){
 const P=part('position'),Nn=part('normal'),I=part('index'),F=part('fur'),M=part('mask'),SI=part('skinIndex'),SW=part('skinWeight'),tri=new Uint32Array(N*3),bw=new Float32Array(N*3);
 let sd=20261;const R=()=>{sd=(sd+0x6D2B79F5)|0;let t=Math.imul(sd^sd>>>15,1|sd);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
 const nt=I.length/3,cum=new Float64Array(nt),H=meta.H,U=meta.U;let sum=0;
 for(let i=0;i<nt;i++){const a=I[i*3]*3,b=I[i*3+1]*3,c=I[i*3+2]*3,ux=P[b]-P[a],uy=P[b+1]-P[a+1],uz=P[b+2]-P[a+2],vx=P[c]-P[a],vy=P[c+1]-P[a+1],vz=P[c+2]-P[a+2];
  const ar=Math.hypot(uy*vz-uz*vy,uz*vx-ux*vz,ux*vy-uy*vx),L=F[I[i*3]*4+3],hd=M[I[i*3]*4+2];sum+=L<.0006?0:ar*Math.min(3.4,.010/L)*(1+1.2*hd);cum[i]=sum}
 const o={root:new Float32Array(N*3),nrm:new Float32Array(N*3),tip:new Float32Array(N*4),mask:new Float32Array(N*4),si:new Uint8Array(N*4),sw:new Float32Array(N*4)},lock=new Map(),key=new Float64Array(N);
 let STEP=Math.floor(N*.6180339)|1;const gcd=(a,b)=>b?gcd(b,a%b):a;while(gcd(STEP,N)>1)STEP+=2;
 for(let k=0;k<N;k++){const x=((k*STEP)%N+R())/N*sum;let lo=0,hi=nt-1;while(lo<hi){const m=(lo+hi)>>1;if(cum[m]<x)lo=m+1;else hi=m}
  let u=R(),v=R();if(u+v>1){u=1-u;v=1-v}const w=1-u-v,a=I[lo*3],b=I[lo*3+1],c=I[lo*3+2],mix=(S,n,j)=>w*S[a*n+j]+u*S[b*n+j]+v*S[c*n+j];
  for(let j=0;j<3;j++){o.root[k*3+j]=mix(P,3,j);o.nrm[k*3+j]=mix(Nn,3,j);}tri[k*3]=a;tri[k*3+1]=b;tri[k*3+2]=c;bw[k*3]=w;bw[k*3+1]=u;bw[k*3+2]=v;for(let j=0;j<4;j++)o.mask[k*4+j]=mix(M,4,j);
  const q=w>u?(w>v?a:c):(u>v?b:c);for(let j=0;j<4;j++){o.si[k*4+j]=SI[q*4+j];o.sw[k*4+j]=SW[q*4+j]}
  let L=mix(F,4,3),n=[0,1,2].map(j=>o.nrm[k*3+j]);const nl=Math.hypot(...n);n=n.map(t=>t/nl);let d=[0,1,2].map(j=>mix(F,4,j));
  const h=[0,1,2].map(j=>(o.root[k*3+j]-H[j])/U),cup=o.mask[k*4+3],hd=o.mask[k*4+2];let lift=.42,wd=1;
  L*=.62+.55*R();if(R()<.07*(1-hd)){L*=1.35;lift=.5;wd=.8}
  if(cup>.5){const un=Math.abs(h[0])-(.55+(h[1]-.5)*.275),s=Math.sign(h[0]);if(un<-.03&&n[2]>.35&&h[1]<1.3&&R()<.5){L=.008+.011*R();d=[s*1.2,.15+.35*R(),.25];lift=.30;wd=.9}else L=.0016}
  d=d.map(t=>t+(R()+R()+R()-1.5)*.42);const dn=d[0]*n[0]+d[1]*n[1]+d[2]*n[2];d=d.map((t,j)=>t-dn*n[j]);const dl=Math.hypot(...d)+1e-6,c1=Math.sqrt(1-lift*lift);
  for(let j=0;j<3;j++)o.tip[k*4+j]=(d[j]/dl*c1+n[j]*lift)*L;o.tip[k*4+3]=wd*(.75+.5*R());
  const cs=cup>.5?.0022:hd>.6?.0021+.0012*(1-Math.min(1,Math.max(0,h[2]))):.0042,ox=.6*Math.sin(o.root[k*3+1]*300);
  const id=((Math.floor(o.root[k*3]/cs+ox)+512)*1024+Math.floor(o.root[k*3+1]/cs+.7*Math.sin(o.root[k*3+2]*260))+512)*1024+Math.floor(o.root[k*3+2]/cs+ox)+512+(cs<.004?2**31:0)+(cup>.5?2**32:0);key[k]=id;
  let e=lock.get(id);if(!e)lock.set(id,e=[0,0,0,0,0,0,0,R(),R()]);for(let j=0;j<3;j++){e[j]+=o.root[k*3+j];e[3+j]+=o.tip[k*4+j]}e[6]++}
 for(let k=0;k<N;k++){const e=lock.get(key[k]),pull=(.34+.38*e[7])*(o.mask[k*4+2]>.6&&(o.root[k*3+2]-H[2])/U>.2?.35:1);for(let j=0;j<3;j++)o.tip[k*4+j]+=((e[j]+e[3+j]*(.85+.3*e[8]))/e[6]-o.root[k*3+j]-o.tip[k*4+j])*pull}
 const g=new THREE.InstancedBufferGeometry(),S=4,pos=[],ix=[];for(let i=0;i<=S;i++){pos.push(-1,i/S,0,1,i/S,0);if(i<S)ix.push(i*2,i*2+1,i*2+2,i*2+1,i*2+3,i*2+2)}
 g.setIndex(ix);g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));const add=(n,a,s)=>g.setAttribute(n,new THREE.InstancedBufferAttribute(a,s));
 add('root',o.root,3);add('normal',o.nrm,3);add('tip',o.tip,4);add('mask',o.mask,4);
 const cache={},nil=[new THREE.InstancedBufferAttribute(new Int16Array(N*4),4,true),new THREE.InstancedBufferAttribute(new Int8Array(N*4),4,true)];
 g.userData.morph=(slot,p)=>{if(!meta.parts['m_'+p])cache[p]=nil;if(!cache[p]){const A=part('m_'+p),B=part('n_'+p),x=new Int16Array(N*4),y=new Int8Array(N*4);for(let k=0;k<N;k++){const a=tri[k*3]*4,b=tri[k*3+1]*4,c=tri[k*3+2]*4,w=bw[k*3],u=bw[k*3+1],v=bw[k*3+2];for(let j=0;j<3;j++){x[k*4+j]=A[a+j]*w+A[b+j]*u+A[c+j]*v;y[k*4+j]=B[a+j]*w+B[b+j]*u+B[c+j]*v}}cache[p]=[new THREE.InstancedBufferAttribute(x,4,true),new THREE.InstancedBufferAttribute(y,4,true)]}
  g.setAttribute('m'+slot,cache[p][0]);g.setAttribute('n'+slot,cache[p][1])};add('skinIndex',o.si,4);add('skinWeight',o.sw,4);g.instanceCount=N;return g}
export function hairMaterial(shared,pattern,kind){
 const m=new THREE.MeshStandardMaterial({roughness:.6,side:THREE.DoubleSide});
 m.onBeforeCompile=sh=>{Object.assign(sh.uniforms,shared);
  sh.vertexShader=sh.vertexShader.replace('#include <common>',()=>`#include <common>
   attribute vec3 root,mA,nA,mB,nB;attribute vec4 tip,mask;uniform float uA,uB,uPx,uLen,uChub;${CHUB}varying vec3 vCol;varying vec3 vT;varying float vTh;${TURN}`+pattern.replace(/varying[^;]*;/g,''))
  .replace('#include <beginnormal_vertex>','vec3 nn=normalize(normal+(nA*uA+nB*uB)*2.);vec3 objectNormal=nn;')
  .replace('#include <begin_vertex>',`float h=position.y;vec3 tp=turn(tip.xyz*mix(uLen,mix(1.,uLen,.22),mask.z),normalize(normal),nn);float Ln=length(tp);vec3 mid=nn*Ln*.40+tp*.22;
   vec3 transformed=root+(mA*uA+mB*uB)*.100+chub(root,normal,mask)+2.*h*(1.-h)*mid+h*h*tp;vec3 dP=2.*(1.-2.*h)*mid+2.*h*tp;`)
  .replace('#include <project_vertex>',`mat4 sm=skinWeight.x*boneMatX+skinWeight.y*boneMatY+skinWeight.z*boneMatZ+skinWeight.w*boneMatW;
   vec3 dV=normalize(mat3(modelViewMatrix)*mat3(bindMatrixInverse)*mat3(sm)*mat3(bindMatrix)*dP);vec4 mvPosition=modelViewMatrix*vec4(transformed,1.);
   float px=-mvPosition.z*2./(projectionMatrix[1][1]*uPx);float wd=max(.000105*tip.w,px*.42)*(1.-.86*h*h);mvPosition.xyz+=normalize(cross(dV,mvPosition.xyz))*position.x*wd;gl_Position=projectionMatrix*mvPosition;
   vT=dV;vTh=smoothstep(.05,.9,h);float bare;vec4 ct=coat(root,mask,bare);float rd=h21(root.xy*9000.+root.z*7000.),rk=vn(root*260.);
   vCol=ct.rgb*mix(mix(.30,.60,ct.a),1.14,pow(h,.8))*(.70+.42*rd+.24*rk);vCol=mix(vCol,vCol*vec3(1.10,1.02,.86)+vec3(.02,.014,.006),h*h*.5*(1.-ct.a));if(bare>.5||Ln<.0005)gl_Position=vec4(2.,2.,2.,1.);`);
  sh.fragmentShader=sh.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vCol;').replace('#include <color_fragment>','diffuseColor.rgb=vCol;')
  .replace('#include <normal_fragment_begin>','vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;')
  .replace('#include <lights_physical_pars_fragment>','#include <lights_physical_pars_fragment>\n'+KK)};m.customProgramCacheKey=()=>kind+'hair';return m}
