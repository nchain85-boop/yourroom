// Everything about where things may stand. No drawing here, so all of it can be tested.
// Metres; x to the right, y up, z towards the viewer; 0,0,0 is the middle of the floor. r is a turn in degrees.
export let CAT={};export const setCatalogue=c=>{CAT=c};
export const SHAPES={
 square:{W:3.6,D:3.6,H:2.5,win:[{side:'left',c:-.15,y:.62,w:1.5,h:1.45}]},
 long:{W:4.8,D:3.3,H:2.6,win:[{side:'left',c:0,y:.50,w:1.45,h:1.65},{side:'back',c:-.95,y:.85,w:1.25,h:1.20}]},
 attic:{W:4.1,D:3.6,H:2.55,knee:1.05,run:1.35,win:[{side:'slope',c:-.55,y:.34,w:.95,h:1.05},{side:'slope',c:.75,y:.34,w:.95,h:1.05}]},
};
const cl=(x,a,b)=>a>b?(a+b)/2:Math.min(b,Math.max(a,x)),D2R=Math.PI/180;
export const rotated=(m,r)=>{const c=Math.abs(Math.cos(r*D2R)),s=Math.abs(Math.sin(r*D2R));return m.round?[m.w,m.d]:[m.w*c+m.d*s,m.w*s+m.d*c]};
export const local=(it,x,z)=>{const a=it.r*D2R,dx=x-it.x,dz=z-it.z;return[dx*Math.cos(a)-dz*Math.sin(a),dx*Math.sin(a)+dz*Math.cos(a)]};
export const world=(it,x,z)=>{const a=it.r*D2R;return[it.x+x*Math.cos(a)+z*Math.sin(a),it.z-x*Math.sin(a)+z*Math.cos(a)]};
export const corners=(i,w,d,cx=0,cz=0)=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([u,v])=>world(i,cx+u*w/2,cz+v*d/2));
function obb(a,b){const A=CAT[a.k],B=CAT[b.k];if(A.round&&B.round)return Math.hypot(a.x-b.x,a.z-b.z)<(A.w+B.w)/2-.02;
 const p=corners(a,A.w-.02,A.d-.02),q=corners(b,B.w-.02,B.d-.02);
 for(const s of[p,q])for(let k=0;k<2;k++){const nx=s[k+1][1]-s[k][1],nz=s[k][0]-s[k+1][0],f=l=>l.map(([x,z])=>x*nx+z*nz),u=f(p),v=f(q);if(Math.max(...u)<=Math.min(...v)||Math.max(...v)<=Math.min(...u))return false}return true}
const across=w=>w==='back'||w==='front',along=i=>across(i.wall)?i.x:i.z;
/** Bottom and top of a wall thing. */
export const span=i=>{const m=CAT[i.k];return m.at===0?[i.y,i.y+m.h]:m.shelf?[i.y-.2,i.y+.06]:m.k==='stringlights'?[i.y-.24,i.y]:[i.y-m.h/2,i.y+m.h/2]};
/** Are two things in each other's way? Rugs go under everything; things on tops only meet things on the same top. */
export function clash(a,b){if(a.id===b.id)return false;const A=CAT[a.k].kind,B=CAT[b.k].kind;if(A==='rug'||B==='rug')return A===B&&false;
 if(A==='wall'&&B==='wall'){const p=span(a),q=span(b);return a.wall===b.wall&&Math.abs(along(a)-along(b))<(CAT[a.k].w+CAT[b.k].w)/2-.01&&p[0]<q[1]-.01&&q[0]<p[1]-.01}
 if(A==='top'&&B==='top')return(a.on||null)===(b.on||null)&&obb(a,b);
 if(A==='ceiling'&&B==='ceiling')return obb(a,b);
 if(A==='floor'&&B==='floor')return obb(a,b);
 const w=A==='wall'?a:B==='wall'?b:null,f=A==='floor'?a:B==='floor'?b:null;
 if(w&&f){const m=CAT[w.k],n=CAT[f.k];if(span(w)[0]>n.h-.02)return false;const[bw,bd]=rotated(n,f.r),h=across(w.wall);return Math.abs(f.x-w.x)<(bw+(h?m.w:m.d*2))/2-.01&&Math.abs(f.z-w.z)<(bd+(h?m.d*2:m.w))/2-.01}
 const t=A==='top'?a:B==='top'?b:null;if(t&&f&&!t.on)return obb(a,b);return false}
/** Put a thing somewhere legal, as near as possible to where it was asked for. Returns a new thing. */
export function settle(room,it,snap=.05){
 const S=SHAPES[room.shape],m=CAT[it.k],o={...it},sn=v=>Math.round(v/snap)*snap;
 if(m.kind==='wall'){let w=o.wall||'back';if(w==='left'&&S.knee&&(m.at===0||m.h>S.knee-.3||m.shelf||o.k==='stringlights'))w='back';
  const h=across(w),half=(h?S.W:S.D)/2-m.w/2-.02;let lo=-half,a=sn(h?o.x:o.z);if(S.knee&&h)lo=-S.W/2+S.run*.85+m.w/2;a=cl(a,lo,half);
  const top=w==='left'&&S.knee?S.knee:S.H,yb=m.at===0?0:m.shelf?.35:o.k==='stringlights'?1.5:.12+m.h/2,yt=m.at===0?0:top-(m.shelf?.35:o.k==='stringlights'?.10:m.h/2+.08);o.y=cl(sn(o.y??m.at),yb,yt);o.wall=w;
  for(const q of S.win)if(q.side===w&&o.k!=='stringlights'){const[p0,p1]=span(o),R=(m.w+q.w)/2+.12;if(p1>q.y-.08&&p0<q.y+q.h+.10&&Math.abs(a-q.c)<R){const g=[q.c-R,q.c+R].filter(v=>v>=lo-.001&&v<=half+.001).sort((x,y)=>Math.abs(x-a)-Math.abs(y-a));if(g.length)a=g[0];else if(w!=='right')return settle(room,{...o,wall:w==='left'?'back':'right',x:0,z:0},snap)}}
  if(w==='right'&&o.k!=='stringlights'){const c=S.D/2-.62,R=m.w/2+.50;if(Math.abs(a-c)<R)a=cl(c-R,lo,half)}  // the door
  if(h){o.x=a;o.z=(w==='back'?-1:1)*S.D/2;o.r=w==='back'?0:180}else{o.z=a;o.x=(w==='left'?-1:1)*S.W/2;o.r=w==='left'?90:270}return o}
 delete o.wall;
 if(m.kind==='ceiling'){o.y=S.H;o.x=cl(sn(o.x),-S.W/2+.35+(S.run||0),S.W/2-.35);o.z=cl(sn(o.z),-S.D/2+.35,S.D/2-.35);return o}
 const[w,d]=rotated(m,o.r),low=S.knee&&m.h>S.knee-.05?(m.h-S.knee)*S.run/(S.H-S.knee)+.05:0,g=.025;
 if(m.kind==='top'){const t=topAt(room,o.x,o.z,m,o.on);if(t){o.on=t.id;o.y=t.y;o.x=t.x;o.z=t.z;return o}delete o.on}
 o.y=0;const X=[-S.W/2+w/2+g+low,S.W/2-w/2-g],Z=[-S.D/2+d/2+g,S.D/2-d/2-g],near=(v,l)=>{v=cl(sn(v),...l);for(const e of l)if(Math.abs(v-e)<.07&&l[0]<l[1])v=e;return v};o.x=near(o.x,X);o.z=near(o.z,Z);return o}
/** The top of something a small thing could stand on at this spot; prefer keeps it where it already is. */
export function topAt(room,x,z,m,prefer){let best=null;const R=Math.max(m.w,m.d)*.36;
 for(const h of room.items)for(const[a,b,c,d,y]of CAT[h.k].tops||[]){const[u,v]=local(h,x,z);if(u<a-.08||u>c+.08||v<b-.08||v>d+.08)continue;const Y=(h.y||0)+y,[X,Z]=world(h,cl(u,a+R,c-R),cl(v,b+R,d-R)),s=(h.id===prefer?10:0)+Y;if(!best||s>best.s)best={id:h.id,y:Y,x:X,z:Z,s}}return best}
export const clashes=(room,it)=>room.items.filter(b=>clash(it,b));
/** The nearest free place to where this was asked for; null if the room is full. */
export function findSpace(room,it){const m=CAT[it.k],S=SHAPES[room.shape],hosts=m.kind==='top'?room.items.filter(i=>CAT[i.k].tops):[],ok=q=>!clashes(room,q).length&&(q.on||!hosts.length||m.kind!=='top'),t=settle(room,it);if(ok(t))return t;let best=null,bd=1e9;
 const go=q0=>{const q=settle(room,q0);if(!ok(q))return;const e=Math.hypot(q.x-it.x,q.z-it.z)+(q0.r!==it.r&&m.kind==='floor'?.6:0)+Math.abs((q.y||0)-(it.y||q.y||0))*.6;if(e<bd){bd=e;best=q}};
 if(hosts.length){for(const h of hosts)for(const[a,b,c,d]of CAT[h.k].tops)for(let u=a+.06;u<c;u+=.09)for(let v=b+.05;v<d;v+=.08){const[x,z]=world(h,u,v);go({...it,x,z,on:h.id})}if(best)return best;hosts.length=0}
 if(m.kind==='wall'){for(const wall of['back','left','right'])for(let a=-2.4;a<=2.4;a+=.12)for(const dy of m.at===0?[0]:[0,.3,-.3])go({...it,wall,x:wall==='back'?a:wall==='left'?-S.W/2:S.W/2,z:wall==='back'?-S.D/2:a,y:(it.y??m.at)+dy});return best}
 for(const r of m.round?[it.r]:[it.r,(it.r+90)%360])for(let x=-S.W/2;x<=S.W/2;x+=.12)for(let z=-S.D/2;z<=S.D/2;z+=.12)go({...it,x,z,r});return best}
/** After a thing moves, what stood on it goes along. */
export function carry(room,old,now){for(const i of room.items)if(i.on===old.id){const[u,v]=local(old,i.x,i.z),[x,z]=world(now,u,v);i.x=x;i.z=z;i.r=(i.r+now.r-old.r+720)%360;i.y+=(now.y||0)-(old.y||0)}}
/** Make a room legal again after its shape changes; returns what no longer fits. */
export function refit(room){const old=room.items,lost=[],o={rug:0,floor:1,wall:2,ceiling:3,top:4},S=i=>CAT[i.k].w*CAT[i.k].d;room.items=[];for(const i of[...old].sort((a,b)=>o[CAT[a.k].kind]-o[CAT[b.k].kind]||S(b)-S(a))){const q=findSpace(room,i);q?room.items.push(q):lost.push(i)}return lost}
// ---- the share link: a room and a pet in a short piece of text
const b64=s=>btoa(String.fromCharCode(...new TextEncoder().encode(s))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,''),un=s=>new TextDecoder().decode(Uint8Array.from(atob(s.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0)));
const hex=/^#[0-9a-f]{6}$/i,num=(v,a,b,d)=>{v=typeof v==='number'?v:NaN;return Number.isFinite(v)?Math.min(b,Math.max(a,v)):d},R2=v=>Math.round((v||0)*100)/100;
export const KINDS=['cat','shiba','corgi','spaniel'],PETK=['kind','base','mark','pale','white','nose','eye','eye2','pattern','wh','under','seed','fur','chub'];
export const encode=r=>b64(JSON.stringify([2,r.shape,r.wall,r.paper,r.wall2,r.floor,r.floorc,r.curtain,R2(r.hour),PETK.map(k=>r.pet[k]??0),r.name,r.items.map(i=>[i.k,R2(i.x),R2(i.y),R2(i.z),Math.round(i.r),i.a,i.b,i.wall?i.wall[0]:0,i.on??0,i.id]),r.pet.name||'']));
const text=(v,n)=>typeof v==='string'?[...v].slice(0,n).join(''):'',OLD=['Biscuit','Mochi','Pudding','Dumpling','Pickle','Waffles','Noodle','Bean','Peanut','Olive','Toast','Sesame','Figgy','Button','Miso','Clementine'];
/** Reads a link. Anything odd in it is dropped, because anyone can write a link. */
export function decode(t){try{const a=JSON.parse(un(t));if(a[0]!==1&&a[0]!==2||!Object.hasOwn(SHAPES,a[1]))return null;const col=(v,d)=>typeof v==='string'&&hex.test(v)?v:d,p={};PETK.forEach((k,i)=>p[k]=a[9][i]);
  const pet={kind:KINDS.includes(p.kind)?p.kind:'cat',base:col(p.base,'#c98a45'),mark:col(p.mark,'#5a3a22'),pale:col(p.pale,'#e6d3b4'),white:col(p.white,'#f1ece4'),nose:col(p.nose,'#c9776f'),eye:col(p.eye,'#b98d3a'),eye2:col(p.eye2,null),pattern:Math.round(num(p.pattern,0,5,0)),wh:num(p.wh,0,1,0),under:num(p.under,0,1,0),seed:num(p.seed,0,999,1),fur:num(p.fur,.6,2,1),chub:num(p.chub,0,1.4,0)};
  const room={shape:a[1],wall:col(a[2],'#c9cfae'),paper:Math.round(num(a[3],0,5,0)),wall2:col(a[4],'#f1ece0'),floor:Math.round(num(a[5],0,4,0)),floorc:col(a[6],'#b98a57'),curtain:col(a[7],0),hour:num(a[8],0,1,.3),pet,name:a[0]===2?text(a[10],24):'',items:[]};
  // the first links had one name for both; keep it for the pet, unless it was one the page had suggested
  pet.name=a[0]===2?text(a[12],18):OLD.includes(a[10])?'':text(a[10],18);
  const ids=new Set();for(const i of(Array.isArray(a[11])?a[11]:[]).slice(0,60)){if(!Array.isArray(i)||!Object.hasOwn(CAT,i[0]))continue;let id=Math.round(num(i[9],1,1e6,1));while(ids.has(id))id++;ids.add(id);const q={k:i[0],id,x:num(i[1],-4,4,0),y:num(i[2],0,3,0),z:num(i[3],-4,4,0),r:num(i[4],-720,720,0),a:col(i[5],CAT[i[0]].A),b:col(i[6],CAT[i[0]].B||'#888888')};if(CAT[i[0]].kind==='wall')q.wall={b:'back',l:'left',r:'right',f:'front'}[i[7]]||'back';if(i[8])q.on=i[8];room.items.push(q)}
  for(const i of room.items)if(i.on&&!ids.has(i.on))delete i.on;return room}catch{return null}}
