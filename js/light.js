// Soft light that settles whenever something moves. Every corner of every model keeps three numbers: daylight from the windows, light bounced round the room, and lamplight.
// Each is gathered from many viewpoints: draw the room's depth from there, then ask of every corner whether that viewpoint can see it.
import*as THREE from'three';
export const TW=1024;
export class Light{
 constructor(r,small){this.r=r;this.small=small;const R=this.res=small?640:1024;this.free=0;this.holes=[];this.slots=new Map();this.jobs=[];this.mix={value:1};this.tA={value:null};this.tB={value:null};this.H=0;
  const N=THREE.NearestFilter;this.depth=new THREE.WebGLRenderTarget(R,R,{minFilter:N,magFilter:N});this.depth.depthTexture=new THREE.DepthTexture(R,R,THREE.UnsignedIntType);
  this.dm=new THREE.MeshBasicMaterial({colorWrite:false,side:THREE.DoubleSide});this.occ=new THREE.Scene();this.rec=new THREE.Scene();
  this.pm=new THREE.RawShaderMaterial({glslVersion:THREE.GLSL3,depthTest:false,depthWrite:false,transparent:true,blending:THREE.CustomBlending,blendEquation:THREE.AddEquation,blendSrc:THREE.OneFactor,blendDst:THREE.OneFactor,blendSrcAlpha:THREE.OneFactor,blendDstAlpha:THREE.OneFactor,
   uniforms:{uBase:{value:0},uH:{value:1},uVP:{value:new THREE.Matrix4()},uAt:{value:new THREE.Vector4()},uN:{value:new THREE.Vector3()},uW:{value:new THREE.Vector4()},uK:{value:0},tD:{value:null},uNF:{value:new THREE.Vector2()}},
   vertexShader:`precision highp float;precision highp int;precision highp sampler2D;in vec3 position,normal;uniform mat4 modelMatrix,uVP;uniform int uBase;uniform float uH,uK;uniform vec4 uAt,uW;uniform vec3 uN;uniform vec2 uNF;uniform sampler2D tD;out vec4 vC;
    float lin(float t){return uNF.x*uNF.y/(uNF.y-t*(uNF.y-uNF.x));}
    void main(){int i=uBase+gl_VertexID;gl_Position=vec4((float(i%${TW})+.5)/${TW}.*2.-1.,(float(i/${TW})+.5)/uH*2.-1.,0.,1.);gl_PointSize=1.;vC=vec4(0.);
     vec3 p=(modelMatrix*vec4(position,1.)).xyz,n=normalize(mat3(modelMatrix)*normal),L=uK<.5?uAt.xyz:uAt.xyz-p;float d=length(L);L/=d;float w=max(dot(n,L),0.);if(w<=0.)return;
     vec4 s=uVP*vec4(p+n*.012+L*.006,1.);if(uK>.5&&(s.w<=0.||abs(s.x)>s.w||abs(s.y)>s.w))return;vec3 z=s.xyz/s.w*.5+.5;
     if(uK>.5){if(uK<1.5)w*=max(dot(-L,uN),0.)*(L.y>0.?1.:.55);else w*=mix(uAt.w,1.,smoothstep(.25,.75,abs(L.y)));w/=max(d*d,.02);}
     float v=0.;vec2 o=vec2(1.3)/float(textureSize(tD,0).x);for(int k=0;k<4;k++){float t=texture(tD,z.xy+o*vec2(k%2==0?-1.:1.,k<2?-1.:1.)).r;v+=(uK>.5?lin(z.z)<lin(t)+.018:z.z<t+uNF.x)?.25:0.;}
     if(any(lessThan(z.xy,vec2(0.)))||any(greaterThan(z.xy,vec2(1.))))v=1.;vC=uW*w*v;}`,
   fragmentShader:`precision highp float;in vec4 vC;out vec4 o;void main(){o=vC;}`});
  this.oc=new THREE.OrthographicCamera(-3.6,3.6,3.6,-3.6,.1,12);this.pc=new THREE.PerspectiveCamera(140,1,.03,9);this.lc=new THREE.PerspectiveCamera(90,1,.035,9)}
 size(h){if(h<=this.H)return;this.H=h;const N=THREE.NearestFilter,mk=()=>new THREE.WebGLRenderTarget(TW,h,{type:THREE.HalfFloatType,minFilter:N,magFilter:N,depthBuffer:false});this.a?.dispose();this.b?.dispose();this.a=mk();this.b=mk();this.tA.value=this.a.texture;this.tB.value=this.b.texture;this.cold=true}
 /** The same corners as bare points. They share the model's buffers, so they are kept for as long as the model is: letting go of them sooner would take the buffers from every other copy of it. */
 points(model){if(!model.userData.points){const P=model.attributes,g=model.userData.points=new THREE.BufferGeometry();g.setAttribute('position',P.position);g.setAttribute('normal',P.normal);model.addEventListener('dispose',()=>g.dispose())}return model.userData.points}
 /** Give a mesh its own stretch of the light table. occluder: it throws shade; the walls only receive. */
 add(mesh,occluder=true,id=null){const P=mesh.geometry.attributes,n=P.position.count;let base=null;const h=this.holes.find(h=>h[1]>=n);if(h){base=h[0];h[0]+=n;h[1]-=n}else{base=this.free;this.free+=n}
  const g=this.points(mesh.geometry);const pts=new THREE.Points(g,this.pm);pts.frustumCulled=false;pts.matrixAutoUpdate=false;pts.onBeforeRender=()=>{this.pm.uniforms.uBase.value=base;this.pm.uniformsNeedUpdate=true};this.rec.add(pts);
  let oc=null;if(occluder){oc=new THREE.Mesh(mesh.geometry,this.dm);oc.matrixAutoUpdate=false;oc.frustumCulled=false;oc.userData.id=id;this.occ.add(oc)}this.slots.set(mesh,{mesh,base,n,pts,oc});return base}
 remove(mesh){const s=this.slots.get(mesh);if(!s)return;this.rec.remove(s.pts);if(s.oc)this.occ.remove(s.oc);this.holes.push([s.base,s.n]);this.slots.delete(mesh)}
 /** Start gathering again. windows: points on the glass; lamps: [{p,power,id,side}]; skip: ids lifted off the floor. */
 start(windows,lamps,skip){this.size(Math.ceil(this.free/TW)+80);
  for(const s of this.slots.values()){s.mesh.updateMatrixWorld();s.pts.matrix.copy(s.mesh.matrixWorld);if(s.oc){s.oc.matrix.copy(s.mesh.matrixWorld);s.oc.visible=!skip?.has(s.oc.userData.id)}}
  const J=[],N=this.small?56:96;for(let i=0;i<N;i++){const y=1-2*(i+.5)/N,a=i*2.399963,q=Math.sqrt(1-y*y);J.push({k:0,at:[q*Math.cos(a),y,q*Math.sin(a)],w:[0,4/N*(y>0?.96:.62),0,0]})}
  for(const w of windows)J.push({k:1,at:w.p,n:w.n,w:[w.a/Math.PI,0,0,0]});
  const M=this.small?2:3;for(const l of lamps)for(let j=0;j<M;j++)for(let f=0;f<6;f++){const a=j*2.4,R=l.r??.05;J.push({k:2,at:[l.p[0]+R*Math.cos(a),l.p[1]+(j-1)*R*.5,l.p[2]+R*Math.sin(a)],f,id:l.id,side:l.side??.45,w:[0,0,l.power/M,0]})}
  this.jobs=J;this.at=0;const r=this.r,t=r.getRenderTarget(),c=r.getClearColor(new THREE.Color()),al=r.getClearAlpha();r.setRenderTarget(this.b);r.setClearColor(0,0);r.clear(true,false,false);r.setClearColor(c,al);r.setRenderTarget(t);this.pm.uniforms.uH.value=this.H}
 get busy(){return this.jobs.length>0}
 /** Do some of the work. Returns true on the step that finishes it. */
 step(k){if(!this.jobs.length)return false;const r=this.r,t=r.getRenderTarget(),sh=r.shadowMap.autoUpdate,ac=r.autoClear,u=this.pm.uniforms,F=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]];r.shadowMap.autoUpdate=false;
  for(let i=0;i<k&&this.at<this.jobs.length;i++,this.at++){const j=this.jobs[this.at],a=j.at;let cam,to;
   if(j.k===0){cam=this.oc;cam.position.set(a[0]*6,a[1]*6+1.1,a[2]*6);to=[0,1.1,0];u.uNF.value.set(.016/11.9,0)}
   else{cam=j.k===1?this.pc:this.lc;cam.position.set(...a);const n=j.k===1?j.n:F[j.f];to=a.map((v,q)=>v+n[q]);u.uN.value.set(...n).normalize();u.uNF.value.set(cam.near,cam.far)}
   const vert=j.k===0?Math.abs(a[1])>.9:j.k===2&&F[j.f][1]!==0;cam.up.set(0,vert?0:1,vert?1:0);cam.lookAt(...to);cam.updateMatrixWorld();cam.updateProjectionMatrix();const own=j.id==null?[]:this.occ.children.filter(o=>o.userData.id===j.id&&o.visible);for(const o of own)o.visible=false;
   r.setRenderTarget(this.depth);r.autoClear=true;r.render(this.occ,cam);for(const o of own)o.visible=true;
   u.uVP.value.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse);u.uAt.value.set(...a,j.side??0);u.uK.value=j.k;u.uW.value.set(...j.w);u.tD.value=this.depth.depthTexture;r.autoClear=false;r.setRenderTarget(this.b);r.render(this.rec,cam)}
  r.autoClear=ac;r.shadowMap.autoUpdate=sh;r.setRenderTarget(t);if(this.at<this.jobs.length)return false;
  this.jobs=[];[this.a,this.b]=[this.b,this.a];this.tA.value=this.b.texture;this.tB.value=this.a.texture;this.mix.value=this.cold?1:0;this.cold=false;return true}
 fade(dt){if(this.mix.value<1&&!this.busy)this.mix.value=Math.min(1,this.mix.value+dt/.28)}
}
