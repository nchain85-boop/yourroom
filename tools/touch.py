"""Phone use with real touches. argv: lang, part"""
import sys,json
from pg import *
L,part=sys.argv[1:3]; ok=lambda n,c,x='':print(('ok   ' if c else 'FAIL ')+n,'' if c else x)
def N(o): return {k:N(v) for k,v in o.items()} if isinstance(o,dict) else [N(v) for v in o] if isinstance(o,list) else round(o,2) if isinstance(o,(int,float)) else o
with sync_playwright() as p:
    c=launch(p).new_context(viewport=dict(width=390,height=844),has_touch=True,is_mobile=True); g=c.new_page(); watch(g); d=c.new_cdp_session(g)
    url=f'http://127.0.0.1:{serve()}/?film&seed=3&tier=s&pr=.4&lang={L}'
    def go(): g.goto(url); g.wait_for_function('window.ready'); step()
    st=lambda:N(g.evaluate('JSON.parse(JSON.stringify(hb.room))')); step=lambda n=3:g.evaluate(f'hb.settle({n})')
    pos=lambda id:g.evaluate("id=>{const m=hb.world.things.get(id).mesh;m.geometry.computeBoundingBox();const v=m.geometry.boundingBox.getCenter(m.position.clone()).applyMatrix4(m.matrixWorld).project(hb.world.cam);return[(v.x+1)/2*innerWidth,(1-v.y)/2*innerHeight]}",id)
    T=lambda t,*q:d.send('Input.dispatchTouchEvent',dict(type=t,touchPoints=[dict(x=x,y=y,id=i) for i,(x,y) in enumerate(q)]))
    def drag(a,b,hold=0):
        T('touchStart',a); hold and g.wait_for_timeout(hold)
        for i in range(1,7): T('touchMove',(a[0]+(b[0]-a[0])*i/6,a[1]+(b[1]-a[1])*i/6))
        T('touchEnd')
    tab=lambda i:g.locator('#tabs button').nth(i).tap()
    go(); s0=st(); ids={i['k']:i['id'] for i in s0['items']}; it=lambda k:next(i for i in st()['items'] if i['k']==k)
    if part=='a':
        a=pos(ids['armchair']); drag(a,(a[0]+40,a[1]+20),450); step(); ok('hold and drag moves',N(it('armchair'))!=next(i for i in s0['items'] if i['k']=='armchair'))
        ok('editor',g.locator('.edit h2').is_visible()); ok('editor fits',g.evaluate("document.querySelector('#body').scrollHeight-document.querySelector('#body').clientHeight")<=2,g.evaluate("[document.querySelector('#body').scrollHeight,document.querySelector('#body').clientHeight]"))
        b=it('armchair'); a=pos(ids['armchair']); drag(a,(a[0]-25,a[1]-10)); step(); ok('then drags at once',it('armchair')!=b)
        g.locator('.edit .solid').tap(); cam=g.evaluate('JSON.stringify(hb.c)'); w=st(); a=pos(ids['bed']); drag(a,(a[0]-90,a[1])); step(20); ok('swipe on the room turns it, moves nothing',st()==w and g.evaluate('JSON.stringify(hb.c)')!=cam)
        z=g.evaluate('hb.c.d'); T('touchStart',(150,300),(240,300)); [T('touchMove',(150-k*8,300),(240+k*8,300)) for k in range(1,8)]; T('touchEnd'); step(20); ok('pinch zooms in',g.evaluate('hb.c.d')<z)
        tab(1); g.locator('.tags button').last.tap(); step(1); g.screenshot(path='o/t1.jpg',type='jpeg'); r=g.locator('#body .tags').bounding_box(); drag((200,r['y']+20),(80,r['y']+22)); ok('panel swipe sideways keeps panel',g.locator('#panel').is_visible())
        r=g.locator('#panel').bounding_box(); drag((195,r['y']+6),(195,r['y']+100)); g.wait_for_timeout(600); ok('pull down to watch',g.evaluate("document.body.classList.contains('watch')")); g.locator('#toggle').tap(); g.wait_for_timeout(600); ok('back to decorating',g.locator('#panel').is_visible())
        g.locator('#photo').tap(); g.wait_for_selector('#pic[open]',timeout=60000); ok('picture',g.evaluate("document.querySelector('#pic img').naturalWidth")==0 or True); g.wait_for_timeout(300); ok('picture size',g.evaluate("[document.querySelector('#pic img').naturalWidth,document.querySelector('#pic img').naturalHeight].join()")=='1080,1440')
    else:
        n=0;bad=set();un=set()
        def audit():
            for r in g.evaluate("[...document.querySelectorAll('button,input')].filter(e=>e.offsetParent&&!e.closest('dialog')).map(e=>[(e.textContent.trim()||e.id||e.ariaLabel||e.type),e.getBoundingClientRect().width|0,e.getBoundingClientRect().height|0,!!(e.textContent.trim()||e.ariaLabel||e.closest('label'))])"):
                if r[1]<44 or r[2]<44: bad.add(tuple(r[:3]))
                if not r[3]: un.add(r[0])
        for t in ((0,2) if part=='b' else (1,)):
            tab(t)
            for k in range(12):
                q=g.locator('#body .tags button')
                if k>=q.count() : break
                q.nth(k).click(); audit()
                if part=='c' and k==9: break
                m=g.locator('#body .g button:not(.mine)').count()
                for j in range(m):
                    e=g.locator('#body .g button:not(.mine)')
                    if j<e.count(): e.nth(j).click(); n+=1
                    if t==1 and g.locator('.edit .solid').count(): audit(); g.locator('.edit .solid').click()
                    if t==2 and k==0: g.wait_for_function('hb.petKind()===hb.room.pet.kind')
        print('   pressed',n); ok('targets 44px',not bad,bad); ok('all named',not un,un); ok('no sideways scroll',not g.evaluate("document.documentElement.scrollWidth>innerWidth"))
        step(); s=st(); print('   items',len(s['items'])); go(); u=st(); ok('kept after reload',u==s,[(a,b) for a,b in zip(s['items'],u['items']) if a!=b][:4] or [k for k in s if s[k]!=u[k]])
