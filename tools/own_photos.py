"""Someone's own photos: choose them, check the room, build it, undo it, buy and bring a thing back. argv: width, height, language, screenshot prefix."""
import sys,os
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from pg import *
w,h,L,o=int(sys.argv[1]),int(sys.argv[2]),sys.argv[3],sys.argv[4]
ok=lambda n,c,x='':print(('ok   ' if c else 'FAIL ')+n,'' if c else x)
with sync_playwright() as p:
    g=launch(p).new_page(viewport=dict(width=w,height=h));watch(g);base=f'http://127.0.0.1:{serve()}/';out=[];g.on('request',lambda r:out.append((r.method,r.url)) if r.method!='GET' or '127.0.0.1' not in r.url and not r.url.startswith(('data:','blob:')) else None)
    url=f'{base}?film&seed=5&tier=s&pr=.7&lang={L}';g.goto(url);g.wait_for_function('window.ready');first=g.evaluate('hb.room.items.length')
    shot=lambda n:(g.evaluate('hb.settle(4);hb.world.r.getContext().finish()'),g.wait_for_timeout(450),g.screenshot(path=f'{o}{n}.jpg',type='jpeg',quality=88))
    g.locator('.mine').click();open('/tmp/notphoto.jpg','w').write('no');f=g.locator('#snapd input');f.nth(0).set_input_files('/tmp/notphoto.jpg');g.wait_for_selector('#snapd .bad');ok('a broken file is explained',True)
    g.locator('#snapd input').nth(0).set_input_files(['assets/sample/3.jpg','assets/sample/2.jpg','assets/sample/1.jpg']);g.wait_for_function("document.querySelectorAll('#snapd .full').length===3");g.wait_for_timeout(200);g.screenshot(path=f'{o}1.jpg',type='jpeg');g.locator('#snapd .solid.big').click();g.wait_for_selector('#snapd .two');g.locator('#snapd .list button').nth(1).click();g.locator('#snapd .list button').nth(5).click();g.locator('#snapd .strip button').nth(1).click();ok('dialog fits',g.evaluate("document.querySelector('#snapd').scrollWidth<=document.querySelector('#snapd').clientWidth+1"));g.screenshot(path=f'{o}2.jpg',type='jpeg');small=g.evaluate("[...document.querySelectorAll('dialog[open] button,dialog[open] a')].map(e=>[e.textContent,e.offsetWidth,e.offsetHeight]).filter(e=>e[1]<40||e[2]<40)");ok('dialog targets',not small,small)
    g.locator('#snapd .solid.big').click();g.wait_for_function('hb.before',timeout=30000);ks=g.evaluate('hb.room.items.map(i=>i.k)');ok('the ticked furniture, in the chosen shape','wardrobe' not in ks and 'sofa' in ks and g.evaluate('hb.room.shape')=='long',ks);ok('nothing to buy yet',not g.locator('#bagb').is_visible())
    (g.locator('#tabs button').nth(0).click());pg=g.locator('#body .opt:has(.pat)')
    if not pg.count(): g.locator('#body .tags button').nth(3).click()
    pg.nth(2).click();ok('wallpaper is in the basket',g.locator('#bagb').is_visible());shot(3)
    bad=[];g.on('console',lambda m:'INVALID' in m.text and bad.append(m.text))
    for _ in range(4): g.locator('#beforeb').click();g.evaluate('hb.settle(3)')
    ok('before and after, again and again, keeps every model whole',not bad,bad)
    n=g.evaluate('hb.room.items.length');g.locator('#undo').click();ok('undo takes it back',not g.locator('#bagb').is_visible() and g.evaluate('!!hb.before'))
    for _ in range(4): g.locator('#undo').click()
    ok('undo returns the first room',g.evaluate('hb.room.items.length')==first and g.evaluate('!hb.before'),g.evaluate('hb.room.items.length'));ok('nothing left this device',not out,out)
    for i in ('teddy','paper2','sofa'):
        g.goto(f'{base}shop.html?i={i}&a=8a3345&b=f1ece0&lang={L}');g.wait_for_selector('.buy');ok('shop '+i,g.evaluate('document.documentElement.scrollWidth<=innerWidth'))
    g.screenshot(path=f'{o}4.jpg',type='jpeg')
    m=g.evaluate("localStorage.getItem('homebody.room')");g.locator('.put').click();g.wait_for_url(lambda u:'shop' not in u);g.wait_for_function("window.ready",timeout=60000);g.wait_for_function("a=>localStorage.getItem('homebody.room')!==a",arg=m,timeout=30000);r=g.evaluate("JSON.parse(atob(localStorage.getItem('homebody.room').replace(/-/g,'+').replace(/_/g,'/')))[11].map(i=>i[0])");ok('the shop puts it in the room',len(r)==first+1 and r[-1]=='sofa',r)
