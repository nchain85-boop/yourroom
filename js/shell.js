// The empty room: floor, walls with their openings, window frames, curtains and a door.
import{SHAPES}from'./layout.js';
const cuts=(a,b,s,ex=[])=>{const e=[a,b,...ex.filter(x=>x>a+1e-4&&x<b-1e-4)].sort((x,y)=>x-y),o=[a];for(let i=1;i<e.length;i++){const n=Math.max(1,Math.ceil((e[i]-e[i-1])/s-1e-6));for(let k=1;k<=n;k++)o.push(e[i-1]+(e[i]-e[i-1])*k/n)}return o};
class Geo{constructor(){this.p=[];this.n=[];this.uv=[];this.c=[];this.m=[];this.i=[]}
 get count(){return this.p.length/3}
 /** A flat sheet: from O along U and V, facing n, with holes [u0,u1,v0,v1]. bend(u,v) may change v. */
 sheet(O,U,V,us,vs,n,c,m,holes=[],bend=null){const b=this.count,w=us.length;for(const v0 of vs)for(const u of us){const v=bend?bend(u,v0):v0;this.p.push(O[0]+U[0]*u+V[0]*v,O[1]+U[1]*u+V[1]*v,O[2]+U[2]*u+V[2]*v);this.n.push(...n);this.uv.push(u,v);this.c.push(...c);this.m.push(m)}
  const cr=[U[1]*V[2]-U[2]*V[1],U[2]*V[0]-U[0]*V[2],U[0]*V[1]-U[1]*V[0]],f=cr[0]*n[0]+cr[1]*n[1]+cr[2]*n[2]>0;
  for(let j=0;j<vs.length-1;j++)for(let i=0;i<w-1;i++){const uc=(us[i]+us[i+1])/2,vc=(vs[j]+vs[j+1])/2;if(holes.some(h=>uc>h[0]&&uc<h[1]&&vc>h[2]&&vc<h[3]))continue;const a=b+j*w+i,B=a+1,C=a+w+1,D=a+w;f?this.i.push(a,B,C,a,C,D):this.i.push(a,C,B,a,D,C)}}
 box(x0,y0,z0,x1,y1,z1,c,m,s=.12){const X=cuts(0,x1-x0,s),Y=cuts(0,y1-y0,s),Z=cuts(0,z1-z0,s),x=[1,0,0],y=[0,1,0],z=[0,0,1];
  this.sheet([x0,y0,z1],x,y,X,Y,[0,0,1],c,m);this.sheet([x0,y0,z0],x,y,X,Y,[0,0,-1],c,m);this.sheet([x1,y0,z0],z,y,Z,Y,[1,0,0],c,m);this.sheet([x0,y0,z0],z,y,Z,Y,[-1,0,0],c,m);this.sheet([x0,y1,z0],x,z,X,Z,[0,1,0],c,m);this.sheet([x0,y0,z0],x,z,X,Z,[0,-1,0],c,m)}
 /** Turn everything made since 'from': new directions of x, y and z, and where 0,0,0 goes. */
 frame(from,ax,ay,az,o){for(let i=from;i<this.count;i++)for(const[A,t]of[[this.p,1],[this.n,0]]){const x=A[i*3],y=A[i*3+1],z=A[i*3+2];for(let k=0;k<3;k++)A[i*3+k]=x*ax[k]+y*ay[k]+z*az[k]+t*o[k]}
  const d=(ax[1]*ay[2]-ax[2]*ay[1])*az[0]+(ax[2]*ay[0]-ax[0]*ay[2])*az[1]+(ax[0]*ay[1]-ax[1]*ay[0])*az[2];if(d<0)for(let t=0;t<this.i.length;t+=3)if(this.i[t]>=from){const q=this.i[t+1];this.i[t+1]=this.i[t+2];this.i[t+2]=q}}}
export const T=.10;const WHITE=[.93,.915,.875,0],EDGE=[.90,.875,.82,0],WALL=[.5,.5,.5,1],BRASS=[.78,.60,.33,0],PAINT=5,PLASTER=0;
const xs=[1,0,0],ys=[0,1,0],zs=[0,0,1];
/** The frame in a window opening; lower left corner at 0,0, the room towards +z. */
function windowIn(g,w,h,roof){const P=.045,b=(x0,y0,x1,y1,z0=-T*.75,z1=-T*.30)=>g.box(x0,y0,z0,x1,y1,z1,WHITE,PAINT);b(0,0,w,P);b(0,h-P,w,h);b(0,P,P,h-P);b(w-P,P,w,h-P);
 if(!roof){b(w/2-.022,P,w/2+.022,h-P);const m=h*.66;b(P,m-.014,w-P,m+.014,-T*.68,-T*.40);for(const x of[w*.25,w*.75])b(x-.008,m,x+.008,h-P,-T*.62,-T*.46);g.box(-.05,-.032,-T*.3,w+.05,0,.10,WHITE,PAINT,.06);for(const[x0,y0,x1,y1]of[[-.055,0,0,h],[w,0,w+.055,h],[-.055,h,w+.055,h+.06]])g.box(x0,y0,0,x1,y1,.016,WHITE,PAINT)}
 else for(const[x0,y0,x1,y1]of[[-.04,-.04,0,h+.04],[w,-.04,w+.04,h+.04],[0,-.04,w,0],[0,h,w,h+.04]])g.box(x0,y0,0,x1,y1,.012,WHITE,PAINT)}
function curtains(g,w,h,drop){const top=h+.17,bot=-drop;for(const s of[-1,1]){const cw=.34,x0=s<0?-.24:w+.24-cw,nx=44,ny=20,b=g.count;
  const F=(u,v)=>{const f=u*Math.PI*11+.5*Math.sin(v*3+s),k=.92+.10*v;return[x0+cw*(s<0?u*k:1-u*k)+.012*Math.sin(v*6+u*5),top+(bot-top)*v,.082+.034*(.55+.45*v)*Math.sin(f)+.006*Math.sin(f*2.3+v*5)]};
  for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++){const u=i/nx,v=j/ny,p=F(u,v),q=F(u+.002,v),r=F(u,v+.01),a=[0,1,2].map(k=>q[k]-p[k]),c=[0,1,2].map(k=>r[k]-p[k]),n=[a[1]*c[2]-a[2]*c[1],a[2]*c[0]-a[0]*c[2],a[0]*c[1]-a[1]*c[0]],l=Math.hypot(...n)*(n[2]<0?-1:1);g.p.push(...p);g.n.push(n[0]/l,n[1]/l,n[2]/l);g.uv.push(u*.9,v*(top-bot));g.c.push(.5,.5,.5,2);g.m.push(2)}
  for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const a=b+j*(nx+1)+i,B=a+1,C=a+nx+1,D=C+1;s<0?g.i.push(a,C,B,B,C,D):g.i.push(a,B,C,B,D,C)}}
 g.box(-.34,h+.165,.072,w+.34,h+.183,.090,BRASS,7,.2);for(const x of[-.36,w+.34])g.box(x,h+.155,.062,x+.02,h+.193,.100,BRASS,7,.2)}
/** Builds the room's parts: {name:{g,kind,side}}. side says which wall must step aside with it. */
export function buildShell(room){const S=SHAPES[room.shape],{W,D,H}=S,o={},hw=W/2,hd=D/2,part=(n,kind,side)=>(o[n]??={g:new Geo(),kind,side}).g;
 part('floor','floor').sheet([-hw,0,-hd],xs,zs,cuts(0,W,.035),cuts(0,D,.035),[0,1,0],[.5,.5,.5,1],1);part('slab','plain').box(-hw-T,-.13,-hd-T,hw+T,-.002,hd+T,EDGE,PLASTER,.4);
 const open=(wall,w,O,X,Y,Z,roof)=>{const g=o[wall].g,a=g.count;for(const[O2,U,V,us,vs,n]of[[[0,0,-T],xs,zs,w.w,T,[0,1,0]],[[0,w.h,-T],xs,zs,w.w,T,[0,-1,0]],[[0,0,-T],ys,zs,w.h,T,[1,0,0]],[[w.w,0,-T],ys,zs,w.h,T,[-1,0,0]]])g.sheet(O2,U,V,cuts(0,us,.1),cuts(0,vs,.05),n,WHITE,PAINT);
  windowIn(g,w.w,w.h,roof);if(!roof&&room.curtain)curtains(g,w.w,w.h,w.y>.7?.16:w.y-.02);g.frame(a,X,Y,Z,O);const v=part('view-'+wall,'view',wall),b=v.count;v.sheet([0,0,-T*.98],xs,ys,[0,w.w],[0,w.h],zs,[1,1,1,0],9);v.frame(b,X,Y,Z,O)};
 /** one wall: inside, outside, and the cut edges that show in a doll's house. U runs along it, n points into the room. */
 const wall=(side,O,U,n,L,h,wins,off,bend)=>{const g=part(side,'wall',side),holes=wins.map(w=>[w.c+off-w.w/2,w.c+off+w.w/2,w.y,w.y+w.h]),hu=holes.flatMap(q=>[q[0],q[1]]),hv=holes.flatMap(q=>[q[2],q[3]]),k=bend&&(u=>bend(u)/h),B=bend?(u,v)=>v*k(u):null,out=[O[0]-n[0]*T,0,O[2]-n[2]*T],kn=S.run?[S.run]:[];
  g.sheet(O,U,ys,cuts(0,L,.07,[...hu,...kn]),cuts(0,h,.07,hv),n,WALL,PLASTER,holes,B);const E=[out[0]-U[0]*T,0,out[2]-U[2]*T];
  g.sheet(out,U,ys,cuts(0,L,.3,[...hu,...kn]),cuts(0,h,.3,hv),n.map(x=>-x),EDGE,PLASTER,holes,B);
  if(!bend)g.sheet([out[0],h,out[2]],U,n,cuts(0,L,.2),[0,T],ys,EDGE,PLASTER);else{const f=S.run,q=Math.hypot(f,H-S.knee),V=[f/q*U[0],(H-S.knee)/q,f/q*U[2]];g.sheet([out[0],S.knee,out[2]],V,n,cuts(0,q,.2),[0,T],[-V[1],V[0],0],EDGE,PLASTER);g.sheet([out[0]+U[0]*f,H,out[2]],U,n,cuts(0,L-f,.2),[0,T],ys,EDGE,PLASTER)}
  for(const e of[0,L]){const he=bend?bend(e):h;g.sheet([out[0]+U[0]*e,0,out[2]+U[2]*e],n,ys,[0,T],cuts(0,he,.3),U.map(x=>e?x:-x),EDGE,PLASTER)}
  const a=g.count;g.box(0,0,0,L,.085,.014,WHITE,PAINT,.10);g.frame(a,U,ys,n,O)};
 const slope=S.knee?u=>u<S.run?S.knee+(H-S.knee)*u/S.run:H:null,on=s=>S.win.filter(w=>w.side===s);
 wall('back',[-hw,0,-hd],xs,[0,0,1],W,H,on('back'),hw,slope);wall('front',[-hw,0,hd],xs,[0,0,-1],W,H,[],hw,slope);wall('left',[-hw,0,-hd],zs,[1,0,0],D,S.knee||H,on('left'),hd);wall('right',[hw,0,-hd],zs,[-1,0,0],D,H,[],hd);
 for(const w of on('back'))open('back',w,[w.c-w.w/2,w.y,-hd],xs,ys,zs,false);for(const w of on('left'))open('left',w,[-hw,w.y,w.c+w.w/2],[0,0,-1],ys,xs,false);
 if(S.knee){const g=o.left.g,L=Math.hypot(S.run,H-S.knee),V=[S.run/L,(H-S.knee)/L,0],n=[V[1],-V[0],0],hs=on('slope').map(w=>[w.c+hd-w.w/2,w.c+hd+w.w/2,w.y,w.y+w.h]),u=hs.flatMap(q=>[q[0],q[1]]),v=hs.flatMap(q=>[q[2],q[3]]);
  g.sheet([-hw,S.knee,-hd],zs,V,cuts(0,D,.07,u),cuts(0,L,.07,v),n,WALL,PLASTER,hs);g.sheet([-hw-n[0]*T,S.knee-n[1]*T,-hd],zs,V,cuts(0,D,.3,u),cuts(0,L,.3,v),[-n[0],-n[1],0],EDGE,PLASTER,hs);
  g.sheet([-hw-n[0]*T+V[0]*L,S.knee-n[1]*T+V[1]*L,-hd],zs,n,cuts(0,D,.2),[0,T],V,EDGE,PLASTER);for(const e of[0,D])g.sheet([-hw-n[0]*T,S.knee-n[1]*T,-hd+e],V,n,cuts(0,L,.2),[0,T],[0,0,e?1:-1],EDGE,PLASTER);
  for(const w of on('slope'))open('left',w,[-hw+V[0]*w.y,S.knee+V[1]*w.y,w.c+w.w/2],[0,0,-1],V,n,true)}
 {const g=o.right.g,a=g.count,w=.80,h=2.02;g.box(-w/2,0,0,w/2,h,.030,WHITE,PAINT);for(const[y0,y1]of[[.16,.86],[1.0,1.86]])for(const s of[-1,1]){const x0=s<0?-w/2+.10:.045,x1=x0+.255;g.box(x0,y0,.030,x1,y1,.036,EDGE,PAINT);g.box(x0+.03,y0+.03,.036,x1-.03,y1-.03,.042,WHITE,PAINT)}for(const[x0,y0,x1,y1]of[[-w/2-.07,0,-w/2,h+.07],[w/2,0,w/2+.07,h+.07],[-w/2,h,w/2,h+.07]])g.box(x0,y0,0,x1,y1,.045,WHITE,PAINT);for(const b of[[w/2-.075,.98,.036,w/2-.045,1.12,.044],[w/2-.13,1.045,.060,w/2-.05,1.062,.075],[w/2-.066,1.045,.04,w/2-.05,1.062,.07]])g.box(...b,BRASS,7);g.frame(a,[0,0,1],ys,[-1,0,0],[hw,0,hd-.62])}
 return o}
/** Points spread over the glass, each with the way it faces and the share of glass it stands for. */
export function windowPoints(room,n){const S=SHAPES[room.shape],{W,D,H}=S,o=[],per=Math.ceil(n/S.win.length);for(const w of S.win)for(let i=0;i<per;i++){const u=(i+.5)/per-.5,v=(i*.6180339+.3)%1,a=w.w*w.h/per;
 if(w.side==='left')o.push({p:[-W/2+.02,w.y+w.h*v,w.c+w.w*u],n:[1,-.12,0],a});else if(w.side==='back')o.push({p:[w.c+w.w*u,w.y+w.h*v,-D/2+.02],n:[0,-.12,1],a});
 else{const L=Math.hypot(S.run,H-S.knee),V=[S.run/L,(H-S.knee)/L],t=w.y+w.h*v;o.push({p:[-W/2+V[0]*t+V[1]*.03,S.knee+V[1]*t-V[0]*.03,w.c+w.w*u],n:[V[1],-V[0],0],a})}}return o}
