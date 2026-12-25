// Reads the wall and floor colours out of photos of a room. It all happens on the device: no photo is sent anywhere.
const hex=c=>'#'+c.map(v=>Math.round(Math.min(255,Math.max(0,v))).toString(16).padStart(2,'0')).join('');
/** The main colours of some pixels ([r,g,b] each), biggest first, no two alike. */
export function mainColours(px,n=3){const bins=new Map();for(const p of px){const k=p.map(v=>v>>4).join(),b=bins.get(k)||[0,0,0,0];b[0]+=p[0];b[1]+=p[1];b[2]+=p[2];b[3]++;bins.set(k,b)}
 const l=[...bins.values()].map(b=>({c:[b[0]/b[3],b[1]/b[3],b[2]/b[3]],n:b[3]})).sort((a,b)=>b.n-a.n),out=[];for(const b of l){const near=out.find(o=>Math.hypot(...o.c.map((v,i)=>v-b.c[i]))<38);if(near){near.c=near.c.map((v,i)=>(v*near.n+b.c[i]*b.n)/(near.n+b.n));near.n+=b.n}else out.push({...b})}return out.sort((a,b)=>b.n-a.n).slice(0,n)}
/** One photo as small raw pixels. Walls are looked for in the upper half, the floor along the bottom, and patches up high that are very bright, or clearly cooler than the wall, are windows. */
export function readPhoto(d,w,h){const wall=[],floor=[],cool=[];let bright=0,up=0;for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=(y*w+x)*4,p=[d[i],d[i+1],d[i+2]],l=p[0]*.3+p[1]*.59+p[2]*.11,v=y/h;if(v<.6){up++;if(l>232)bright++;else{if(l>95)cool.push(p[2]/(p[0]+1));if(v>.08&&l>45)wall.push(p)}}else if(v>.8&&l>18)floor.push(p)}const mid=[...cool].sort((a,b)=>a-b)[cool.length>>1];bright+=cool.filter(c=>c>mid+.15).length;return{wall,floor,window:bright/up>.045&&bright/up<.6}}
/** Phone photos of rooms come out dark, so the wall colour is lifted to what it would be in good light. */
export const lift=c=>{const m=Math.max(...c),k=Math.min(1.4,Math.max(1,218/m));return hex(c.map(v=>v*k))};
/** All the photos together. */
export function readRoom(photos){const all=k=>photos.flatMap(p=>p[k]);return{wall:mainColours(all('wall')).map(o=>lift(o.c)),floor:mainColours(all('floor')).map(o=>hex(o.c)),windows:photos.filter(p=>p.window).length}}
