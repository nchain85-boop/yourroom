// What things cost and what is in the basket. No drawing here, so it can be tested. Every price is invented.
/** [yuan, pounds] */
export const PRICE={bed:[699,89],sofa:[899,119],armchair:[329,45],pouf:[99,14],chair:[79,12],desk:[199,29],coffee:[159,22],bedside:[89,14],sideboard:[459,65],bookcase:[219,32],wardrobe:[499,75],ruground:[79,12],rugrect:[99,15],floorlamp:[89,14],tablelamp:[45,7],lantern:[29,5],stringlights:[19,3],candle:[15,3],monstera:[69,12],plant:[19,4],flowers:[29,5],mirror:[129,19],printsun:[25,4],printpet:[25,4],shelf:[39,6],books:[29,5],mug:[15,3],records:[199,35],petbed:[49,8],bowls:[29,5],cattree:[139,22],ball:[9,2],teddy:[39,6],bunny:[35,5],
 paint:[89,15],paper1:[69,11],paper2:[79,12],paper3:[129,20],paper4:[69,11],floor0:[239,35],floor1:[259,38],floor2:[189,28],floor3:[159,24],floor4:[199,29],curtain:[59,9]};
/** The low-cost shelf: nothing over 99 yuan or 15 pounds. */
export const CHEAP=Object.keys(PRICE).filter(k=>PRICE[k][0]<=99&&PRICE[k][1]<=15);
export const isFinish=k=>/^(paint|paper\d|floor\d|curtain)$/.test(k);
export const money=(p,zh)=>(zh?'¥':'£')+p[zh?0:1].toLocaleString('en-GB');
/** What this room needs buying. before: the room as it was, so whatever was already there is free. */
export function bill(room,before){const had=new Map((before?.items||[]).map(i=>[i.id,i.k])),lines=new Map(),put=(k,a,b)=>{const key=[k,a,b].join(),l=lines.get(key);if(l)l.n++;else lines.set(key,{k,a,b,n:1})};
 const paper=room.paper>0,wall=before?room.wall!==before.wall||room.paper!==before.paper||paper&&room.wall2!==before.wall2:paper;
 if(wall)put(paper?'paper'+room.paper:'paint',room.wall,paper?room.wall2:room.wall);
 if(before&&(room.floor!==before.floor||room.floorc!==before.floorc))put('floor'+room.floor,room.floorc,room.floorc);
 if(room.curtain&&(!before||room.curtain!==before.curtain))put('curtain',room.curtain,room.curtain);
 for(const i of room.items)if(had.get(i.id)!==i.k)put(i.k,i.a,i.b);
 const list=[...lines.values()],sum=[0,0];let n=0;for(const l of list){n+=l.n;l.cost=PRICE[l.k].map(p=>p*l.n);sum[0]+=l.cost[0];sum[1]+=l.cost[1]}return{list,sum,n}}
