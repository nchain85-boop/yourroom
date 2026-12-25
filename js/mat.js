// One material for the whole room. It reads its light from the light table and draws wood, cloth, paper and paint from a small set of tiles.
import*as THREE from'three';import{TW}from'./light.js';
// order matches MATS in models/kit.py: [tile or -1, tiles per metre, bump, shade], [roughness, metal, shine, fuzz]
const M=[[[0,1.6,.5,1],[.92,0,.3,0]],[[2,1.3,.7,1],[.46,0,.7,0]],[[4,3.2,.8,1],[1,0,.1,.25]],[[7,3.4,.9,1],[1,0,.05,.5]],[[8,4,.5,1],[.42,0,.8,0]],[[-1,1,0,0],[.42,0,.6,0]],[[-1,1,0,0],[.26,1,1,0]],[[-1,1,0,0],[.28,1,1,0]],[[-1,1,0,0],[.20,0,1,0]],[[-1,1,0,0],[.04,0,1,0]],[[11,4,1.0,1],[1,0,.05,.7]],[[-1,1,0,0],[.42,0,.7,0]],[[6,3.4,.9,.42],[1,0,.05,.4]],[[-1,1,0,0],[.7,0,.3,0]],[[-1,1,0,0],[1,0,0,0]],[[3,8,1,1],[1,0,.1,0]],[[-1,1,0,0],[.03,1,1,0]],[[3,2.4,.9,1],[1,0,0,.45]],[[10,2.6,1.6,1.6],[.75,0,.3,0]],[[9,5,.7,1],[1,0,.1,.2]],[[-1,1,0,0],[.04,0,1,0]],[[4,3.2,.3,.5],[.85,0,.2,0]],[[4,3.0,.4,.6],[.9,0,.1,0]]];
const f=v=>v.toFixed(3),tab=`const vec4 DA[${M.length}]=vec4[](${M.map(m=>`vec4(${m[0].map(f)})`)});const vec4 DB[${M.length}]=vec4[](${M.map(m=>`vec4(${m[1].map(f)})`)});`;
export function shared(light,tiles){return{tLA:light.tA,tLB:light.tB,uLM:light.mix,tDet:{value:tiles},uDay:{value:new THREE.Color(1,1,1)},uAmbC:{value:new THREE.Color(1,1,1)},uLampC:{value:new THREE.Color(1,.78,.52)},uLampOn:{value:0},uWinDir:{value:new THREE.Vector3(-1,.4,0).normalize()},uPet:{value:new THREE.Vector4(0,-9,0,0)},uPetR:{value:new THREE.Vector2(.1,.2)},uTime:{value:0},uSunDir:{value:new THREE.Vector3(-1,1,0)},uNight:{value:0}}}
/** kind: 'item' | 'floor' | 'wall' | 'plain'. own: this thing's colours and its place in the light table. */
export function roomMaterial(S,own,kind='item'){
 const m=new THREE.MeshStandardMaterial({roughness:.8,side:kind==='item'||kind==='wall'?THREE.DoubleSide:THREE.FrontSide,envMapIntensity:1});m.shadowSide=kind==='item'?THREE.FrontSide:THREE.DoubleSide;m.userData.own=own;
 m.customProgramCacheKey=()=>'room-'+kind;
 m.onBeforeCompile=sh=>{Object.assign(sh.uniforms,S,own);
  sh.vertexShader=sh.vertexShader.replace('#include <common>',`#include <common>
   attribute vec4 tint;attribute float mid;attribute vec2 st;uniform highp sampler2D tLA,tLB;uniform float uLM,uFresh;uniform int uBase;varying vec3 vE,vW,vWN;varying vec4 vC;varying vec2 vS;flat varying int vM;`)
  .replace('#include <begin_vertex>',`#include <begin_vertex>
   {int i=uBase+gl_VertexID;ivec2 q=ivec2(i%${TW},i/${TW});vE=mix(texelFetch(tLA,q,0).rgb,texelFetch(tLB,q,0).rgb,uLM);vE=mix(vE,vec3(.10,.62,.03),uFresh);}
   vC=tint;vS=st;vM=int(mid+.5);vW=(modelMatrix*vec4(position,1.)).xyz;vWN=mat3(modelMatrix)*normal;`);
  sh.fragmentShader=sh.fragmentShader.replace('#include <common>',`#include <common>
   uniform highp sampler2DArray tDet;uniform vec3 uDay,uAmbC,uLampC,uA,uB,uWinDir;uniform float uLampOn,uNight,uGlow,uTime,uSel,uBad;uniform vec4 uPet;uniform vec2 uPetR;uniform int uStyle;varying vec3 vE,vW,vWN;varying vec4 vC;varying vec2 vS;flat varying int vM;uniform vec3 uCurt;${tab}
   float h2(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
   float aa(float d,float w){return clamp(d/max(w,1e-5)+.5,0.,1.);}
   vec4 look;vec4 det;vec3 relief=vec3(0.);float gap=0.;`)
  .replace('#include <color_fragment>',`
   int id=vM;vec2 st=vS;float slot=vC.a*255.;vec3 al=slot<.5?pow(vC.rgb,vec3(2.2)):(slot<1.5?uA:${kind==="wall"?"uCurt":"uB"})*(vC.r*2.);${kind==='item'||kind==='plain'?'':''}
   ${kind==='floor'?FLOOR:kind==='wall'?WALL:''}
   det=DA[id];look=DB[id];float far=smoothstep(9.,2.5,length(vViewPosition));
   if(det.x>=0.){vec3 d=texture(tDet,vec3(st*det.y,det.x)).rgb;al*=1.+(d.z-.5)*2.*det.w;vec3 dx=dFdx(vW),dy=dFdy(vW);vec2 ux=dFdx(st),uy=dFdy(st);float dt=ux.x*uy.y-uy.x*ux.y;
    if(abs(dt)>1e-13){vec3 tx=normalize((dx*uy.y-dy*ux.y)/dt),ty=normalize((dy*ux.x-dx*uy.x)/dt);vec2 g=(d.xy-.5)*2.*det.z*(.3+.7*far);relief=tx*g.x+ty*g.y;}}
   al*=1.-gap;diffuseColor.rgb=al;`)
  .replace('#include <roughnessmap_fragment>','float roughnessFactor=look.x;').replace('#include <metalnessmap_fragment>','float metalnessFactor=look.y;')
  .replace('#include <normal_fragment_maps>','vec3 wn0=normalize(vWN)*(gl_FrontFacing?1.:-1.),wn1=normalize(wn0+relief);normal=normalize(normal+mat3(viewMatrix)*relief);')
  .replace('#include <lights_fragment_maps>',`{
   float lean=clamp(1.+1.1*dot(wn1-wn0,uWinDir),.45,1.7);vec3 E=vE.r*uDay*lean+vE.g*uAmbC+vE.b*uLampC*uLampOn;
   // the shade right under the pet
   vec2 pd=vW.xz-uPet.xz;float cs=cos(uPet.w),sn=sin(uPet.w);pd=vec2(pd.x*cs-pd.y*sn,pd.x*sn+pd.y*cs)/uPetR;float ph=vW.y-uPet.y;float ps=exp(-dot(pd,pd)*1.4)*smoothstep(.10,-.01,abs(ph))*max(wn0.y,0.);E*=1.-.62*ps;
   irradiance+=E*3.14159;float occ=clamp(vE.g*1.1+vE.r*1.2,0.,1.);
   #if defined(USE_ENVMAP)&&defined(RE_IndirectSpecular)
   radiance+=getIBLRadiance(geometryViewDir,normal,material.roughness)*look.z*mix(occ,1.,look.y*.7);
   #endif
  }`)
  .replace('#include <opaque_fragment>',`
   float nv=clamp(dot(normal,normalize(vViewPosition)),0.,1.);outgoingLight+=diffuseColor.rgb*(vE.g*uAmbC+vE.r*uDay)*look.w*pow(1.-nv,2.5);
   if(id==14)outgoingLight=mix(diffuseColor.rgb*.5*(uAmbC+.05),vec3(1.,.80,.50)*3.2,uGlow);
   if(id==22){float hh=.75+.35*nv;outgoingLight=mix(outgoingLight+diffuseColor.rgb*(uAmbC*.25),diffuseColor.rgb*vec3(1.,.80,.55)*1.55*hh,uGlow);}
   outgoingLight=mix(outgoingLight,outgoingLight+vec3(.10,.085,.07)*(.4+pow(1.-nv,2.)*2.),uSel);outgoingLight=mix(outgoingLight,vec3(.75,.12,.08),uBad*.45);
   #include <opaque_fragment>`)};return m}
const FLOOR=`{vec2 p=vS;id=1;al=uA;float w=fwidth(p.x)+fwidth(p.y);
   if(uStyle==0||uStyle==1){vec2 q;float L,B,r;if(uStyle==0){B=.14;L=1.35;float row=floor(p.x/B);float s=p.y+h2(vec2(row,3.))*L;q=vec2(fract(p.x/B)*B,mod(s,L));r=h2(vec2(row,floor(s/L)));st=vec2(p.x,p.y)+vec2(h2(vec2(r,1.)),h2(vec2(r,2.)))*3.;}
     else{B=.095;const float K=5.;vec2 e=vec2(p.x+p.y,p.y-p.x)*.70710678/B;float i=floor(e.x),j=floor(e.y);float m=mod(i-j,2.*K);bool hz=m<K;vec2 c;if(hz){q=vec2(e.y-j,e.x-i+m);c=vec2(i-m,j);}else{float n=mod(j-i-1.,2.*K);n=2.*K-1.-m;q=vec2(e.x-i,e.y-j+n);c=vec2(i,j-n);}q*=B;L=B*K;r=h2(c+7.);st=q+vec2(h2(vec2(r,1.)),h2(vec2(r,2.)))*3.;}
     al*=.84+.32*r;al=mix(al,al*vec3(1.05,.97,.88),h2(vec2(r,5.)));float e2=min(min(q.x,B-q.x),min(q.y,L-q.y));gap=.55*(1.-aa(e2-.0012,max(w,.0008)))*smoothstep(.03,.004,w);}
   else if(uStyle==2){float B=.30;vec2 g=floor(p/B);float k=mod(g.x+g.y,2.);al=mix(uA,vec3(.80,.77,.70),k);al*=.95+.1*h2(g);vec2 q=fract(p/B)*B;float e2=min(min(q.x,B-q.x),min(q.y,B-q.y));gap=.35*(1.-aa(e2-.0015,max(w,.0008)))*smoothstep(.04,.006,w);id=8;}
   else if(uStyle==3){id=17;st=p;}
   else{float B=.92;vec2 g=floor(p/vec2(B,B*2.));id=18;st=p*vec2(1.,1.);al*=.97+.06*h2(g);float e=min(fract(p.x/B),1.-fract(p.x/B))*B;al=mix(al,vec3(.10,.12,.08),(1.-aa(e-.022,w)));}}`;
const WALL=`if(slot>.5&&slot<1.5&&vM==0){vec2 p=vS;float w=fwidth(p.x)+fwidth(p.y);vec3 b=uB;float soft=smoothstep(.07,.01,w);
   if(uStyle==1){float B=.11,q=abs(fract(p.x/B)-.5)*B;al=mix(al,b,aa(q-B*.25,w));}
   else if(uStyle==2){float B=.17;vec2 g=p/B;float o=mod(floor(g.y),2.)*.5;vec2 q=(fract(vec2(g.x+o,g.y))-.5)*B;float a=atan(q.y,q.x),r=length(q);float d=.017+.008*cos(a*5.+floor(g.x+o)*2.)-r;al=mix(al,b,aa(d,w));al=mix(al,uA,aa(.0055-r,w));}
   else if(uStyle==3){float H=.92;if(p.y<H){al=b;id=5;float B=.115,q=fract(p.x/B)*B;gap=.30*(1.-aa(min(q,B-q)-.0018,max(w,.001)))*soft;}if(abs(p.y-H-.018)<.018){al=b*1.04;id=5;}if(p.y>H-.012&&p.y<H)gap=.3;}
   else if(uStyle==4){float B=.09;vec2 g=step(.5,fract(p/B));vec2 q=abs(fract(p/B)-.5)*B;al=mix(al,b,(g.x+g.y)*.5);}
   else if(uStyle==5)al=mix(al,b,aa(.96-p.y,w));}`;
/** The view through the glass: sky, a far line of roofs and trees, all from the angle you look at. */
export function viewMaterial(S){return new THREE.ShaderMaterial({uniforms:{uNight:S.uNight,uSkyA:S.uSkyA,uSkyB:S.uSkyB,uDayK:S.uDayK},vertexShader:'varying vec3 w;void main(){w=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:`varying vec3 w;uniform float uNight,uDayK;uniform vec3 uSkyA,uSkyB;float h1(float x){return fract(sin(x*127.1)*43758.5);}float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);float a=h1(i.x+i.y*57.),b=h1(i.x+1.+i.y*57.),c=h1(i.x+(i.y+1.)*57.),d=h1(i.x+1.+(i.y+1.)*57.);return mix(mix(a,b,f.x),mix(c,d,f.x),f.y);}
  float tree(vec2 p,float s){float t=0.;for(int k=0;k<3;k++){float q=float(k);t=max(t,ns(vec2(p.x*(2.+q*1.7)+q*9.+s,1.+s))*(.16-.03*q)-.02*q);}return t+ns(p*vec2(26.,40.))*.030+ns(p*vec2(60.,90.))*.014;}
  void main(){vec3 d=normalize(w-cameraPosition);float az=atan(d.x,-d.z)*2.2+(w.z-w.x)*.9,el=(w.y-1.12)*.40+d.y*.16+.06;vec3 c=mix(uSkyB,uSkyA,smoothstep(-.02,.38,el));float cl=ns(vec2(az*1.6,el*9.))*.6+ns(vec2(az*4.,el*21.))*.4;c=mix(c,uSkyB*1.12,smoothstep(.50,.80,cl)*.6*(1.-uNight*.8));
   vec2 sg=vec2(az*46.,el*90.);float sr=h1(floor(sg.x)+floor(sg.y)*71.);c+=step(.988,sr)*uNight*smoothstep(.06,.2,el)*smoothstep(.45,.1,length(fract(sg)-.5))*.9;
   float x=az*2.6,i=floor(x),u=fract(x),e=fwidth(el),hh=.045+.055*h1(i),g=step(.4,h1(i+9.));float rl=hh+g*(.035-.10*abs(u-.5));vec3 rf=mix(vec3(.62,.45,.38),vec3(.80,.72,.62),h1(i+4.));rf=mix(rf,vec3(.34,.27,.27),smoothstep(hh-e,hh+e,el));c=mix(c,rf*uSkyB*.85,smoothstep(e,-e,el-rl));
   vec2 q=vec2(u*3.,(hh-el)*24.);float win=smoothstep(.28,.34,fract(q.x))*smoothstep(.72,.66,fract(q.x))*smoothstep(.2,.26,fract(q.y))*smoothstep(.8,.74,fract(q.y))*step(0.,q.y);float lit=step(.45,h1(i*7.+floor(q.x)+floor(q.y)*13.));c=mix(c,mix(vec3(.30,.36,.42)*uSkyB,vec3(1.,.74,.38)*1.15,lit*uNight),win*smoothstep(e,-e,el-rl));
   for(int k=0;k<2;k++){float s=float(k)*17.,t=tree(vec2(az*1.5,el),s)-.105-.055*float(k);float sh=.55+.75*ns(vec2(az*22.+s,el*44.))*ns(vec2(az*9.,el*20.+s));vec3 lf=mix(vec3(.38,.50,.27),vec3(.24,.36,.19),float(k));c=mix(c,lf*uSkyB*sh*1.15,smoothstep(e,-e,el-t));}
   gl_FragColor=vec4(c,1.);
   #include <tonemapping_fragment>
   #include <colorspace_fragment>
  }`})}
