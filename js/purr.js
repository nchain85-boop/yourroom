// The purr, worked out sample by sample. Six breaths, in and out, that join up into a loop.
// Each flutter of the throat is a soft push that keeps ringing until the next one, so it rumbles rather than chops;
// no two are quite the same length or strength, and a little breath runs underneath.
export function purrSamples(rate,seed=5){
 let s=seed;const rnd=()=>(s=(s*16807)%2147483647)/2147483647,gauss=()=>(rnd()+rnd()+rnd()-1.5)*1.15;
 const parts=[];for(let i=0;i<6;i++)parts.push({len:.76+.08*gauss(),f:23.4,vol:.80,air:1.0,bright:1.0,gap:.07},{len:.70+.08*gauss(),f:21.8,vol:1,air:.55,bright:.72,gap:.13+.05*rnd()});
 const n=Math.round(parts.reduce((a,p)=>a+p.len+p.gap,0)*rate),out=new Float32Array(n);
 // how the chest and throat ring: pitch, strength, seconds to die away
 const ring=[[62,.55,.050],[118,1,.046],[187,.95,.038],[262,.62,.032],[371,.34,.024],[540,.15,.016]];
 const add=(i,v)=>{out[((i%n)+n)%n]+=v};let at=0;
 for(const p of parts){const end=at+p.len,shape=t=>{const u=(t-at)/p.len;return u<=0||u>=1?0:Math.pow(Math.sin(Math.PI*Math.pow(u,.8)),.55)};
  let t=at+.01,wander=0;while(t<end){wander=.86*wander+.14*gauss();const e=shape(t)*p.vol*(1+.16*gauss()),f=p.f*(1+.05*Math.sin((t-at)/p.len*Math.PI)+.10*wander),i0=Math.round(t*rate),L=Math.round(.17*rate),rise=.006*rate;
   for(let k=0;k<ring.length;k++){const[fr,a,d]=ring[k],w=2*Math.PI*fr*(1+.02*gauss())/rate,q=(k>2?p.bright:1)*a*e*(1+.2*gauss()),ph=rnd()*.9;
    for(let j=0;j<L;j++){const up=j<rise?.5-.5*Math.cos(Math.PI*j/rise):1;add(i0+j,q*up*Math.exp(-j/(d*rate))*Math.sin(w*j+ph))}}
   t+=1/f*(1+.035*gauss())}
  let a=0,b=0,c=0;const ka=1-Math.exp(-2*Math.PI*900/rate),kb=1-Math.exp(-2*Math.PI*220/rate);for(let i=Math.round(at*rate),m=Math.round(end*rate);i<m;i++){const x=rnd()*2-1;a+=ka*(x-a);c+=ka*(a-c);b+=kb*(c-b);add(i,(c-b)*.85*p.air*shape(i/rate))}
  at=end+p.gap}
 let peak=0;for(const v of out)peak=Math.max(peak,Math.abs(v));for(let i=0;i<n;i++)out[i]*=.9/peak;return out}
