"""usage: pg.py out w h query [js ...]  each js is run (async), then settled, then pictured"""
import sys,threading,http.server,functools,glob,time
from playwright.sync_api import sync_playwright
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(s,*a):pass
def serve(d='.'):
    sv=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(H,directory=d));threading.Thread(target=sv.serve_forever,daemon=True).start();return sv.server_port
def launch(p): return p.chromium.launch(executable_path=glob.glob('/opt/pw-browsers/chromium-*/chrome-linux*/chrome')[0],args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
def watch(g):
    g.on('console',lambda m:'Driver' in m.text or print('  log',m.text[:900])); g.on('pageerror',lambda e:print('  ERR',e,(e.stack or '')[:500])); g.on('requestfailed',lambda r:print('  failed',r.url)); g.on('response',lambda r:r.status>=400 and print('  ',r.status,r.url))
if __name__=='__main__':
    out,w,h,q=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]),sys.argv[4]
    with sync_playwright() as p:
        b=launch(p); g=b.new_page(viewport=dict(width=w,height=h),has_touch=w<900); watch(g); t=time.time()
        g.goto(f'http://127.0.0.1:{serve()}/?film&seed=3&{q}'); g.wait_for_function('window.ready',timeout=60000); print('ready',round(time.time()-t,1))
        for i,s in enumerate(sys.argv[5:] or ['0']):
            r=g.evaluate('async()=>{const s=await(async()=>{'+s+'})();hb.settle();hb.world.r.getContext().finish();return s}'); g.wait_for_timeout(300); r is None or print(r); g.screenshot(path=f'o/{out}{i}.jpg',type='jpeg',quality=90)
        print('done',round(time.time()-t,1))
