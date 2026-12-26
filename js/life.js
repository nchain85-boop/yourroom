// What the pet does, in whatever room it is given. No drawing here, so all of it can be tested.
// It reads the plan, works out where it can walk, sit, climb and sleep, and gets on with its day.
import{CAT,SHAPES,world,local}from'./layout.js';
const H=Math.PI/180,G=.08,clamp=(x,a,b)=>Math.min(b,Math.max(a,x)),wrap=a=>Math.atan2(Math.sin(a),Math.cos(a));
export const BODY={cat:{R:.13,up:.95,reach:1.05,v:.36,scale:1,stride:.215},shiba:{R:.17,up:.60,reach:.95,v:.52,scale:1.62,stride:.215},corgi:{R:.17,up:.50,reach:.90,v:.42,scale:1.55,stride:.155},spaniel:{R:.17,up:.60,reach:.95,v:.52,scale:1.6,stride:.215}};
/** Where a pet of this size can go in this room. */
export function survey(room,kind){const S=SHAPES[room.shape],B=BODY[kind],dog=kind!=='cat',nx=Math.round(S.W/G),nz=Math.round(S.D/G),free=new Uint8Array(nx*nz),X=i=>-S.W/2+(i+.5)*G,Z=j=>-S.D/2+(j+.5)*G;
 const solids=[];for(const i of room.items){const m=CAT[i.k];if(m.kind!=='floor'&&!(m.kind==='top'&&!i.on)||m.toy)continue;if(m.solid){for(const[a,b,c,d]of m.solid)solids.push({i,r:[a,b,c,d]})}else solids.push(m.round?{i,c:m.w/2}:{i,r:[-m.w/2,-m.d/2,m.w/2,m.d/2]})}
 // a mirror leans in the way only at the wall, so it does not count
 const gap=(x,z)=>{let g=9;for(const s of solids){const[u,v]=local(s.i,x,z);if(s.c)g=Math.min(g,Math.hypot(u,v)-s.c);else{const dx=Math.max(s.r[0]-u,0,u-s.r[2]),dz=Math.max(s.r[1]-v,0,v-s.r[3]);g=Math.min(g,Math.hypot(dx,dz))}}return g};
 for(let j=0;j<nz;j++)for(let i=0;i<nx;i++){const x=X(i),z=Z(j);const wall=Math.min(x+S.W/2,S.W/2-x,z+S.D/2,S.D/2-z);free[j*nx+i]=wall>B.R*.85&&gap(x,z)>B.R*.8?1:0}
 // the biggest patch of floor is home; the rest cannot be reached
 const comp=new Int16Array(nx*nz).fill(-1);let best=-1,bn=0,k=0;for(let s=0;s<free.length;s++)if(free[s]&&comp[s]<0){const q=[s];comp[s]=k;let n=0;while(q.length){const c=q.pop();n++;const x=c%nx,y=c/nx|0;for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]]){const a=x+dx,b=y+dy,e=b*nx+a;if(a>=0&&b>=0&&a<nx&&b<nz&&free[e]&&comp[e]<0){comp[e]=k;q.push(e)}}}if(n>bn){bn=n;best=k}k++}
 for(let s=0;s<free.length;s++)if(comp[s]!==best)free[s]=0;
 const cell=(x,z)=>clamp(Math.floor((z+S.D/2)/G),0,nz-1)*nx+clamp(Math.floor((x+S.W/2)/G),0,nx-1),at=c=>[X(c%nx),Z(c/nx|0)];
 const nearest=(x,z,max=9)=>{let b=-1,d=max;for(let c=0;c<free.length;c++)if(free[c]){const[p,q]=at(c),e=Math.hypot(p-x,q-z);if(e<d){d=e;b=c}}return b};
 const nav={S,B,dog,nx,nz,free,cell,at,nearest,gap,size:bn,spots:[]};if(!bn)return nav;
 const busy=(it,u,v)=>room.items.some(t=>t.on===it.id&&(()=>{const[a,b]=local(it,t.x,t.z);return Math.hypot(a-u,b-v)<Math.max(CAT[t.k].w,CAT[t.k].d)/2+B.R*1.1})());
 for(const it of room.items){const m=CAT[it.k];if(m.feed){const[x,z]=world(it,-.105,.30),c=nearest(x,z,.35);if(c>=0)nav.spots.push({id:it.id+'f',item:it.id,kind:'feed',x:at(c)[0],z:at(c)[1],y:0,level:0,face:world(it,-.105,0)});continue}
  if(m.kind==='rug'){for(const[k,[u,v]]of m.rest.entries()){const[x,z]=world(it,u,v),c=nearest(x,z,.30);if(c>=0)nav.spots.push({id:it.id+'r'+k,item:it.id,kind:'floor',x:at(c)[0],z:at(c)[1],y:.012,level:0,w:1.3})}continue}
  if(!m.rest)continue;const list=(m.levels||m.rest.map(([u,v])=>[u,v,m.mount])).map(([u,v,h],k)=>({u,v,h,k}));
  for(const{u,v,h,k}of list){const type=m.levels?'perch':m.rest[k][2],y=(m.kind==='wall'?it.y:it.y||0)+h;if(dog&&(type==='perch'||type==='hard'))continue;if(dog&&y>B.up)continue;if(m.shelf&&S.H-y<.4)continue;if(busy(it,u,v))continue;const[x,z]=world(it,u,v);nav.spots.push({id:it.id+'s'+k,item:it.id,kind:type,x,z,y,level:1,hw:m.w/2,hd:m.d/2,low:y<.14,w:k==='petbed'?3:1,bed:it.k==='petbed'})}}
 // a warm patch where the sun lands
 nav.sun=(dir)=>{if(dir[1]<.05)return null;for(const w of S.win){let p;if(w.side==='left')p=[-S.W/2,w.y+w.h*.45,w.c];else if(w.side==='back')continue;else{const L=Math.hypot(S.run,S.H-S.knee),t=w.y+w.h/2;p=[-S.W/2+S.run/L*t,S.knee+(S.H-S.knee)/L*t,w.c]}const t=p[1]/dir[1],x=p[0]-dir[0]*t,z=p[2]-dir[2]*t;if(Math.abs(x)>S.W/2-.1||Math.abs(z)>S.D/2-.1)continue;const c=nearest(x,z,.45);if(c>=0)return{id:'sun',kind:'sun',x:at(c)[0],z:at(c)[1],y:0,level:0}}return null};
 // which hops are possible: floor to a spot, and spot to spot
 const edge=(s,x,z)=>{const it=room.items.find(i=>i.id===s.item),[u,v]=local(it,x,z),[a,b]=local(it,s.x,s.z),ix=Math.max(.02,s.hw-.13),iz=Math.max(.02,s.hd-.13);const e=[clamp(u,-ix,ix),clamp(v,-iz,iz)];if(s.hw<.36&&s.hd<.36||s.kind==='perch')return[s.x,s.z];return world(it,e[0],e[1])};
 nav.edge=edge;for(const s of nav.spots)if(s.level){if(s.y>B.up)continue;let b=-1,d=B.reach;for(let c=0;c<free.length;c++)if(free[c]){const[x,z]=at(c),e=edge(s,x,z),q=Math.hypot(e[0]-x,e[1]-z)+.12*Math.hypot(e[0]-s.x,e[1]-s.z);if(q<d&&q>(s.low?0:.20)){d=q;b=c}}if(b>=0)s.floor=b}
 nav.hop=(a,b)=>{if(!a.level||!b.level||a===b)return false;const p=edge(a,b.x,b.z),q=edge(b,p[0],p[1]);return Math.abs(a.y-b.y)<=B.up&&Math.hypot(p[0]-q[0],p[1]-q[1])<=B.reach};
 const ok=new Set(nav.spots.filter(s=>!s.level||s.floor!==undefined).map(s=>s.id));for(let n=0;n<6;n++)for(const s of nav.spots)if(!ok.has(s.id)&&nav.spots.some(t=>ok.has(t.id)&&nav.hop(t,s)))ok.add(s.id);nav.spots=nav.spots.filter(s=>ok.has(s.id));return nav}
/** The shortest walk between two floor cells, with the corners cut where that is safe. */
export function walkPath(nav,a,b){const{free,nx,at}=nav;if(a===b)return[at(b)];const g=new Float32Array(free.length).fill(1e9),from=new Int32Array(free.length).fill(-1),open=[a],f=new Float32Array(free.length).fill(1e9),h=c=>Math.hypot((c%nx)-(b%nx),(c/nx|0)-(b/nx|0));g[a]=0;f[a]=h(a);const inn=new Uint8Array(free.length);inn[a]=1;
 while(open.length){let k=0;for(let i=1;i<open.length;i++)if(f[open[i]]<f[open[k]])k=i;const c=open[k];open[k]=open[open.length-1];open.pop();inn[c]=0;if(c===b)break;const x=c%nx,y=c/nx|0;for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){if(!dx&&!dy)continue;const u=x+dx,v=y+dy,e=v*nx+u;if(u<0||v<0||u>=nx||v>=nav.nz||!free[e])continue;if(dx&&dy&&(!free[y*nx+u]||!free[v*nx+x]))continue;const q=g[c]+(dx&&dy?1.414:1);if(q<g[e]-1e-4){g[e]=q;f[e]=q+h(e);from[e]=c;if(!inn[e]){inn[e]=1;open.push(e)}}}}
 if(from[b]<0)return null;const p=[];for(let c=b;c>=0;c=from[c])p.unshift(c);
 const clear=(m,n)=>{const[x0,z0]=at(m),[x1,z1]=at(n),L=Math.hypot(x1-x0,z1-z0),k=Math.ceil(L/(G*.4));for(let i=0;i<=k;i++)if(!free[nav.cell(x0+(x1-x0)*i/k,z0+(z1-z0)*i/k)])return false;return true};
 const o=[p[0]];let i=0;while(i<p.length-1){let j=p.length-1;while(j>i+1&&!clear(p[i],p[j]))j--;o.push(p[j]);i=j}return o.slice(1).map(at)}
const DO={soft:[['curl',18,36,1.6],['loaf',12,24,1.3],['sit',6,11,.6]],petbed:[['curl',22,42,2.4],['loaf',12,20,1]],perch:[['loaf',14,26,1.6],['sit',9,16,1],['curl',18,32,.8]],hard:[['sit',7,13,1.2],['loaf',9,16,.8]],floor:[['sit',5,10,1],['loaf',8,15,.8],['stretch',2.3,3,.6]],sun:[['loaf',12,24,1.5],['curl',14,26,1]],feed:[['eat',6,10,1]],ball:[['play',1.2,1.8,1]]};
const LIKE={soft:1.5,petbed:3.2,perch:2.6,hard:.7,floor:.9,sun:2.4,feed:1.1,ball:1.7};
export function createLife({room,kind='cat',seed=7,calm=false,sunDir=[-.7,.6,.2]}){
 let r=seed>>>0;const rnd=()=>{r=(r+0x6D2B79F5)|0;let t=Math.imul(r^r>>>15,1|r);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296},range=(a,b)=>a+(b-a)*rnd(),pick=(l,w)=>{let s=0;for(const x of l)s+=w(x);let k=rnd()*s;for(const x of l){k-=w(x);if(k<=0)return x}return l[l.length-1]};
 let nav,plan=room,B,dog,time=0,night=0;const ev=[],say=n=>ev.push(n);const c={x:0,z:0,y:0,ry:.6,a:'sit',b:'sit',t:1,dur:1,walk:0,phase:0,mode:'rest',pose:'sit',left:3,spot:null,legs:[],jump:null,look:[0,0],shut:0,pitch:0,call:0,joy:0,purr:0,blinkAt:2,recent:[],awake:1,out:false};
 const balls=new Map();
 const to=(p,s)=>{if(c.b===p&&c.t>=1){c.a=p;return}c.a=c.t>.5?c.b:c.a;c.b=p;c.t=0;c.dur=s};
 const spotOf=id=>id==='sun'?nav.sun(sunDir):nav.spots.find(s=>s.id===id);
 /** Read the plan again, after something was moved. The pet stays where it is if it still can. */
 function replan(next=plan,k=kind){plan=next;const changed=k!==kind;kind=k;nav=survey(plan,kind);B=BODY[kind];dog=kind!=='cat';for(const i of plan.items)if(CAT[i.k].toy){if(!balls.has(i.id))balls.set(i.id,{x:i.x,z:i.z,vx:0,vz:0,roll:0,ax:0});}for(const id of balls.keys())if(!plan.items.some(i=>i.id===id&&CAT[i.k].toy))balls.delete(id);
  c.out=!nav.size;if(c.out)return;if(c.spot?.level){const s=nav.spots.find(s=>s.id===c.spot.id);if(s&&!changed&&(c.mode==='rest'||c.mode==='pose')){const moved=Math.hypot(s.x-c.x,s.z-c.z)>.02||Math.abs(s.y-c.y)>.02;c.spot=s;if(moved){c.x=s.x;c.z=s.z;c.y=s.y}return}}
  // what it was standing on has gone, or it is standing in the new sofa: step to the nearest clear floor
  const cell=nav.cell(c.x,c.z);if(c.y>.05||!nav.free[cell]||c.mode==='jump'){const n=nav.nearest(c.x,c.z);[c.x,c.z]=nav.at(n);c.y=0;c.pitch=0;c.jump=null;c.spot=null;to('stand',.3)}c.legs=[];c.goal=null;if(c.mode!=='rest'||c.y>.05||!c.spot){c.mode='rest';c.spot=null;if(c.b!=='sit'&&c.b!=='loaf'&&c.b!=='curl'){c.pose='sit';to('sit',.6)}c.left=range(1.5,3)}}
 /** Work out the way to a spot: walks and jumps. */
 function legsTo(s){const L=[];let from=c.spot?.level?c.spot:null,x=c.x,z=c.z;const down=(a)=>{const f=nav.at(a.floor),e=nav.edge(a,...f);if(a.low)return[{t:'step',x:f[0],z:f[1],y:0,end:'floor'}];const o=[];if(Math.hypot(e[0]-a.x,e[1]-a.z)>.12)o.push({t:'step',x:e[0],z:e[1],y:a.y});o.push({t:'jump',x:f[0],z:f[1],y:0});return o},up=(a,p)=>{const e=nav.edge(a,...p);if(a.low)return[{t:'step',x:a.x,z:a.z,y:a.y,spot:a}];const o=[{t:'jump',x:e[0],z:e[1],y:a.y,spot:a}];if(Math.hypot(e[0]-a.x,e[1]-a.z)>.10)o.push({t:'step',x:a.x,z:a.z,y:a.y,spot:a});return o};
  // a chain of spots by fewest hops: 0 is the floor
  const all=['floor',...nav.spots.filter(q=>q.level)],start=from||'floor',goal=s.level?s:'floor',prev=new Map([[start,null]]),q=[start];const link=(a,b)=>a==='floor'?b.floor!==undefined:b==='floor'?a.floor!==undefined:nav.hop(a,b);
  while(q.length&&!prev.has(goal)){const a=q.shift();for(const b of all)if(!prev.has(b)&&b!==a&&link(a,b)){prev.set(b,a);q.push(b)}}if(!prev.has(goal))return null;const chain=[];for(let a=goal;a!==null;a=prev.get(a))chain.unshift(a);
  const floorTo=(tx,tz)=>{const a=nav.free[nav.cell(x,z)]?nav.cell(x,z):nav.nearest(x,z),b=nav.nearest(tx,tz),p=walkPath(nav,a,b);if(!p)return false;for(const[u,v]of p)L.push({t:'walk',x:u,z:v,y:0});if(p.length)[x,z]=p[p.length-1];return true};
  for(let i=1;i<chain.length;i++){const a=chain[i-1],b=chain[i];if(b==='floor'){const d=down(a);L.push(...d);[x,z]=nav.at(a.floor)}else if(a==='floor'){const f=nav.at(b.floor);if(!floorTo(...f))return null;L.push(...up(b,f));x=b.x;z=b.z}else{const p=nav.edge(a,b.x,b.z),e=nav.edge(b,...p);if(Math.hypot(p[0]-a.x,p[1]-a.z)>.12)L.push({t:'step',x:p[0],z:p[1],y:a.y});L.push({t:'jump',x:e[0],z:e[1],y:b.y,spot:b});if(Math.hypot(e[0]-b.x,e[1]-b.z)>.10)L.push({t:'step',x:b.x,z:b.z,y:b.y,spot:b});x=b.x;z=b.z}}
  if(!s.level&&!floorTo(s.x,s.z))return null;return L}
 function go(s,habit){if(c.mode==='jump'||c.mode==='gather'){c.next=[s,habit];return true}const L=legsTo(s);if(!L)return false;c.legs=L;c.goal=s;c.habit=habit||null;if(!L.length){arrive();return true}if(c.mode==='rest'||c.mode==='pose'){c.mode='rise';to('stand',c.b==='curl'?1.3:.75)}else if(c.mode!=='rise'&&c.mode!=='land')c.mode='walk';return true}
 function arrive(){const s=c.goal;c.spot=s;c.recent=[s.id,...c.recent].slice(0,4);const l=(DO[s.bed?'petbed':s.kind]||DO.floor).filter(q=>!(dog&&q[0]==='groom'));let h=c.habit||pick(night>.5&&s.kind!=='feed'?l.map(q=>q[0]==='curl'?[...q.slice(0,3),q[3]*2]:q):l,q=>q[3]);if(!dog&&!c.habit&&s.kind==='floor'&&rnd()<.3)h=['groom',6,10,1];c.do=h;c.habit=null;c.pose=h[0];c.mode='turn';
  c.want=s.face?Math.atan2(s.face[0]-c.x,s.face[1]-c.z):s.kind==='ball'?Math.atan2(s.bx-c.x,s.bz-c.z):rnd()<.6?wrap(.72+range(-.7,.7)):c.ry}
 function next(){const o=[...nav.spots],s=nav.sun(sunDir);if(s&&night<.4)o.push(s);for(const[id,b]of balls){const q=nav.nearest(b.x,b.z,.6);if(q>=0){const[x,z]=nav.at(q);o.push({id:'b'+id,kind:'ball',ball:id,x,z,y:0,level:0,bx:b.x,bz:b.z})}}
  for(let i=0;i<2;i++){let k,n=0;do k=Math.floor(rnd()*nav.free.length);while(!nav.free[k]&&n++<400);if(nav.free[k]){const[x,z]=nav.at(k);o.push({id:'any'+i,kind:'floor',x,z,y:0,level:0})}}
  for(let n=0;n<8&&o.length;n++){const s=pick(o,q=>(q.bed?LIKE.petbed:LIKE[q.kind])*(q.w||1)*(dog&&q.kind==='ball'?1.8:1)*(night>.5&&(q.kind==='ball'||q.kind==='floor')?.5:1)*(c.recent.includes(q.id)?.10:1));if(go(s))return;o.splice(o.indexOf(s),1)}c.left=4}
 const turn=(d,dt)=>{const st=clamp(d,-2.6*dt,2.6*dt);if(Math.abs(d)>.05){c.ry=wrap(c.ry+st);c.walk=Math.min(1,c.walk+dt*4);c.phase+=Math.abs(st)*.075/B.stride}else{c.ry=wrap(c.ry+d*Math.min(1,dt*6));c.walk=Math.max(0,c.walk-dt*5)}};
 function move(dt){c.t=Math.min(1,c.t+dt/c.dur);const g=c.legs[0];
  if(c.mode==='rise'){if(c.t>=1)c.mode='walk'}
  else if(c.mode==='walk'){if(!g){c.mode='stop';return}const dx=g.x-c.x,dz=g.z-c.z,D=Math.hypot(dx,dz),d=wrap(Math.atan2(dx,dz)-c.ry);
   if(g.t==='jump'){turn(D<.05?0:d,dt);if((D<.05||Math.abs(d)<.06)&&c.walk<.05){c.mode='gather';to('crouch',g.y>c.y?.5:.36);c.hold=g.y-c.y>.3?.30:.10}return}
   const nx=c.legs[1],last=!nx||nx.t==='jump',v=B.v*(c.fast?1.7:1)*clamp(1.15-Math.abs(d)*1.4,0,1)*(last?clamp(D/.14,.3,1):1),st=clamp(d,-3*dt,3*dt);if(D>.02)c.ry=wrap(c.ry+st);const m=Math.min(D,v*dt),k=D<.12;
   if(D>1e-5){c.x+=k?dx/D*m:Math.sin(c.ry)*m;c.z+=k?dz/D*m:Math.cos(c.ry)*m}c.y+=(g.y-c.y)*(1-Math.exp(-dt*(D<.32||g.y===0?9:1)));c.walk=Math.min(1,c.walk+dt*4);c.phase+=(m+Math.abs(st)*.05*B.scale)/(B.stride*B.scale);
   if(D<(last?.015:.09)){if(g.spot)c.spot=g.spot;else if(g.y===0)c.spot=null;c.legs.shift();if(!c.legs.length)c.mode='stop'}}
  else if(c.mode==='stop'){c.walk=Math.max(0,c.walk-dt*4);if(c.walk<=0){c.fast=false;arrive()}}
  else if(c.mode==='turn'){const d=wrap(c.want-c.ry);if(c.b!=='stand'&&Math.abs(d)>.05)to('stand',.6);if(c.b==='stand'&&c.t<1)return;turn(d,dt);if(Math.abs(d)<.05&&c.walk<=.02){c.mode='pose';to(c.pose==='eat'||c.pose==='play'?'crouch':c.pose,{curl:1.8,loaf:1.2,sit:.8,groom:1.1,stretch:.8}[c.pose]||.7);c.left=range(c.do[1],c.do[2])*(calm?1.6:1)}}
  else if(c.mode==='pose'){if(c.t>=1)c.mode='rest'}
  else if(c.mode==='rest'){c.left-=dt;if(c.left<=0){if(c.pose==='play'&&c.goal?.ball){const b=balls.get(c.goal.ball);c.pose='sit';if(b&&Math.hypot(b.x-c.x,b.z-c.z)<.9){const a=Math.atan2(b.x-c.x,b.z-c.z)+range(-.5,.5);kick(b,a,1.5);say('tap')}c.pose='sit';to('sit',.7);c.left=range(1.2,3)}else if(c.pose==='curl'&&rnd()<.6){c.pose='stretch';c.do=['stretch',2.3,3,1];c.want=c.ry;c.mode='turn'}else next()}}
  else if(c.mode==='gather'){if(c.t>=1)c.hold-=dt;if(c.hold<=0){const up=Math.max(0,g.y-c.y),T=.30+.30*Math.sqrt(Math.max(up,Math.abs(g.y-c.y)*.55));c.jump={x0:c.x,y0:c.y,z0:c.z,x1:g.x,y1:g.y,z1:g.z,T,t:0,top:Math.max(c.y,g.y)+.07+.05*Math.hypot(g.x-c.x,g.z-c.z),spot:g.spot};c.mode='jump';say('jump');to('leap',T*.45)}}
  else if(c.mode==='jump'){const j=c.jump;j.t=Math.min(1,j.t+dt/j.T);const u=j.t;c.x=j.x0+(j.x1-j.x0)*u;c.z=j.z0+(j.z1-j.z0)*u;const a=j.top-j.y0,b=j.top-j.y1,s=Math.sqrt(a)/(Math.sqrt(a)+Math.sqrt(b)),f=u-s;c.y=j.top-(f<0?a*(f/s)**2:b*(f/(1-s))**2);const vy=f<0?2*a*-f/(s*s):-2*b*f/((1-s)**2);c.pitch=clamp(-Math.atan2(vy,Math.hypot(j.x1-j.x0,j.z1-j.z0)*1.6)/H,-48,34)*Math.sin(Math.PI*u)**.5;
   if(u>.55&&c.b==='leap')to('crouch',j.T*.45);if(u>=1){c.legs.shift();c.spot=j.spot||null;c.jump=null;c.pitch=0;c.y=j.y1;c.mode='land';say('land');to('stand',.36)}}
  else if(c.mode==='land'&&c.t>=1){c.mode=c.legs.length?'walk':'stop';if(c.next){const[s,h]=c.next;c.next=null;c.mode='walk';if(!go(s,h))c.mode='stop'}}
  if(!['walk','stop','turn'].includes(c.mode))c.walk=Math.max(0,c.walk-dt*4)}
 function kick(b,a,v){b.vx=Math.sin(a)*v;b.vz=Math.cos(a)*v}
 function roll(dt){for(const b of balls.values()){const v=Math.hypot(b.vx,b.vz);if(v<.02){b.vx=b.vz=0;continue}const x=b.x+b.vx*dt,z=b.z+b.vz*dt,w=.06,S=nav.S;if(Math.abs(x)>S.W/2-w||nav.gap(x,b.z)<w)b.vx*=-.6;else b.x=x;if(Math.abs(z)>S.D/2-w||nav.gap(b.x,z)<w)b.vz*=-.6;else b.z=z;b.ax=Math.atan2(b.vx,b.vz);b.roll+=v*dt/.055;const k=Math.exp(-dt*1.1);b.vx*=k;b.vz*=k}}
 function mind(dt){const asleep=c.mode==='rest'&&c.pose==='curl'&&c.call<=0;c.call=Math.max(0,c.call-dt);c.joy=Math.max(0,c.joy-dt*.35);let aim=[0,0];const at=(x,y,z)=>{const dx=x-c.x,dz=z-c.z,yaw=wrap(Math.atan2(dx,dz)-c.ry);return[clamp(yaw/H,-60,60),clamp(-Math.atan2(y-c.y-.27*B.scale,Math.hypot(dx,dz))/H,-34,28)]};
  if(c.mode==='gather'){const g=c.legs[0];aim=at(g.x,g.y+.05,g.z)}else if(c.call>0&&c.eye)aim=at(...c.eye);else if(asleep||c.mode==='jump'||(c.pose==='groom'||c.pose==='eat')&&c.mode==='rest')aim=[0,0];
  else if(c.pose==='play'&&c.goal?.ball&&balls.get(c.goal.ball)){const b=balls.get(c.goal.ball);aim=at(b.x,.05,b.z)}
  else if(c.mode==='rest'||c.mode==='pose'){if(time>(c.lookAt||0)){c.lookAt=time+range(1.8,5);const b=[...balls.values()].find(b=>Math.hypot(b.vx,b.vz)>.1);c.glance=b?at(b.x,.05,b.z):rnd()<.35&&c.eye?at(...c.eye):rnd()<.75?[range(-45,45),range(-14,12)]:[0,0]}aim=c.glance||[0,0]}else aim=[0,2];
  const k=1-Math.exp(-dt*(c.call>0?7:4));c.look[0]+=(aim[0]-c.look[0])*k;c.look[1]+=(aim[1]-c.look[1])*k;
  if(time>c.blinkAt){c.blinkAt=time+range(2.5,7);c.bl=time;c.slow=c.call>0}const bt=(time-(c.bl??-9))/(c.slow?1.2:.26),bk=bt>=0&&bt<1?Math.sin(Math.PI*bt):0,rest=asleep?1:c.pose==='loaf'&&c.mode==='rest'&&c.left<9&&c.call<=0?.55:0;c.lid=(c.lid||0)+(rest-(c.lid||0))*(1-Math.exp(-dt*(c.call>0?6:1.6)));c.shut=Math.max(c.lid,bk);c.purr+=((c.joy>0?1:asleep?.3:0)-c.purr)*(1-Math.exp(-dt*1.2))}
 replan(room,kind);if(!c.out){const n=nav.nearest(.4,.6);[c.x,c.z]=nav.at(n)}
 return{pet:c,balls,replan,get nav(){return nav},get time(){return time},events:ev,set night(v){night=v},set sun(v){sunDir=v},
  step(dt){if(c.out)return;dt=Math.min(Math.max(+dt||0,0),.5);const n=Math.max(1,Math.ceil(dt/.034));for(let i=0;i<n;i++){time+=dt/n;move(dt/n);mind(dt/n);roll(dt/n)}},
  /** Someone stroked it: it looks at them and is pleased. */
  stroke(eye){c.eye=eye;c.call=3.4;c.joy=1.6;c.blinkAt=time+.8;if(c.mode==='rest')c.left=Math.max(c.left,3.6);say('voice')},
  look(eye){c.eye=eye},
  /** Send it to the place nearest to a tap. Returns whether it is going. */
  send(x,y,z,item){if(c.out)return false;let s=null,d=1e9;for(const q of nav.spots)if(item?q.item===item:q.level&&Math.hypot(q.x-x,q.z-z)<.3&&Math.abs(q.y-y)<.25){const e=Math.hypot(q.x-x,q.z-z)+Math.abs(q.y-y);if(e<d){d=e;s=q}}if(!s&&(!item||y<.05)){const n=nav.nearest(x,z,.8);if(n<0)return false;const[a,b]=nav.at(n);s={id:'tap',kind:'floor',x:a,z:b,y:0,level:0}}if(!s)return false;return go(s,s.kind==='floor'?['sit',5,9,1]:null)},
  /** Roll a ball: the pet goes after it. */
  throwBall(id){const b=balls.get(id);if(!b||c.out)return;kick(b,rnd()*6.283,2.2);say('tap');let x=b.x,z=b.z;for(let t=0;t<3;t+=.05){const v=Math.exp(-1.1*t);x=b.x+b.vx*(1-v)/1.1;z=b.z+b.vz*(1-v)/1.1}const n=nav.nearest(clamp(x,-nav.S.W/2,nav.S.W/2),clamp(z,-nav.S.D/2,nav.S.D/2));if(n>=0){const[a,e]=nav.at(n);c.fast=true;go({id:'b'+id,kind:'ball',ball:id,x:a,z:e,y:0,level:0,bx:x,bz:z})}},
  /** Put it to sleep, sitting or lying wherever it is; used for pictures. */
  hold(pose,ry){c.legs=[];c.mode='rest';c.pose=pose;c.a=c.b=pose;c.t=1;c.walk=0;c.left=1e9;if(ry!==undefined)c.ry=ry},
  place(id,pose,ry){const s=spotOf(id);if(!s)return false;c.x=s.x;c.z=s.z;c.y=s.y;c.spot=s;this.hold(pose,ry);return true}}}
