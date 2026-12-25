// What things cost and what is in the basket. No drawing here, so it can be tested. Every price is invented, but set near what budget shops asked in December 2026, for the size and amount used.
/** [yuan, pounds] */
export const PRICE={bed:[999,169],sofa:[899,119],armchair:[399,79],pouf:[129,29],chair:[79,20],desk:[249,45],coffee:[129,22],bedside:[89,20],sideboard:[499,99],bookcase:[259,45],wardrobe:[599,99],ruground:[99,20],rugrect:[119,22],floorlamp:[129,22],tablelamp:[59,12],lantern:[29,5],stringlights:[19,5],candle:[15,3],monstera:[99,20],plant:[19,5],flowers:[29,6],mirror:[159,30],printsun:[59,13],printpet:[49,10],shelf:[49,10],books:[35,6],mug:[15,3],records:[299,49],petbed:[49,8],bowls:[29,5],cattree:[159,30],ball:[9,2],teddy:[39,10],bunny:[39,10],
 // finishes are for the whole box room: about 30 square metres of wall, 13 of floor
 paint:[139,30],paper1:[179,65],paper2:[179,65],paper3:[159,55],paper4:[179,65],paper5:[79,20],floor0:[599,129],floor1:[799,179],floor2:[399,119],floor3:[299,85],floor4:[499,119],curtain:[89,15]};
/** The low-cost shelf: nothing over 129 yuan or 25 pounds. */
export const CHEAP=Object.keys(PRICE).filter(k=>PRICE[k][0]<=129&&PRICE[k][1]<=25);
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
