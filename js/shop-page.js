// One page for each thing in the shop: shop.html?i=teddy&a=b98a57&b=e8d3ae&lang=en
import{PRICE,CHEAP,money,isFinish}from'./shop.js';import{W,t,setLang,zh}from'./words.js';
const q=new URLSearchParams(location.search),k=Object.hasOwn(PRICE,q.get('i')||'')?q.get('i'):'teddy',hex=(s,d)=>/^[0-9a-f]{6}$/i.test(s||'')?'#'+s:d,V=window.STAMP?'?v='+window.STAMP:'';
const store=v=>{try{if(v!==undefined)localStorage.setItem('homebody.lang',v);return localStorage.getItem('homebody.lang')}catch{return null}};
setLang((q.get('lang')||store()||'en')==='zh');const CAT=await(await fetch('assets/items.json'+V)).json(),m=document.querySelector('#m');let done=false;
const h=(tag,cls,html='',at={})=>{const e=document.createElement(tag);if(cls)e.className=cls;e.innerHTML=html;for(const n in at)n.startsWith('on')?e.addEventListener(n.slice(2),at[n]):e.setAttribute(n,at[n]);return e};
const pic=n=>`<img src="assets/shop/${n}.webp${V}" alt="" width="480" height="480">`,url=n=>'shop.html?i='+n+'&lang='+(zh()?'zh':'en');
function draw(){document.documentElement.lang=zh()?'zh-CN':'en';document.title=t(k)+' · Homebody';const c=CAT[k],a=hex(q.get('a'),c?.A||'#c5cf9c'),b=hex(q.get('b'),c?.B||a),changed=c&&(a.toLowerCase()!==c.A.toLowerCase()||c.B&&b.toLowerCase()!==c.B.toLowerCase());
 const size=c?t('size',[c.w,c.d,c.h].map(v=>Math.max(1,Math.round(v*100))).join(' × ')):t('finish'),show=isFinish(k)?`<div class="roll" style="background:${k==='paper5'?b:a}"></div>`:pic(k);
 const info=h('div','info',`<h1>${t(k)}</h1><p class="price">${money(PRICE[k],zh())}</p><p>${size}</p><p class="cols">${t('incolour')} <i style="background:${a}"></i>${c&&!c.B?'':a===b?'':`<i style="background:${b}"></i>`}</p>${changed?`<p class="fine">${t('shownin')}</p>`:''}`);
 if(done)info.append(h('div','ok',`<b>${t('ordered')}</b><span>${t('pretend')}</span>`,{role:'status'}));else info.append(h('button','buy',t('buynow')+' · '+money(PRICE[k],zh()),{onclick:()=>{done=true;draw();m.querySelector('.ok').scrollIntoView({block:'nearest'})}}));
 if(!isFinish(k))info.append(h('a','put',t('putin'),{href:'./?add='+k+'&lang='+(zh()?'zh':'en')}));
 const more=h('div','more');more.append(...['teddy','tablelamp','printsun','rugrect','stringlights','plant','bunny','pouf','candle','lantern'].filter(n=>n!==k&&CHEAP.includes(n)).slice(0,8).map(n=>h('a','',`${pic(n)}<span>${t(n)}</span><b>${money(PRICE[n],zh())}</b>`,{href:url(n)})));
 const top=h('header','',`<a href="./">${t('backroom')}</a>`);top.append(h('button','',t('lang'),{onclick:()=>{setLang(!zh());store(zh()?'zh':'en');q.set('lang',zh()?'zh':'en');history.replaceState(null,'','?'+q);draw()}}));
 const one=h('section','one');one.append(h('div','pic',show),info);m.replaceChildren(top,one,h('h2','',t('c_cheap')),more,h('footer','',t('shopnote')))}
draw();
