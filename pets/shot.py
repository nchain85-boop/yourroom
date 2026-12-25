import sys,subprocess,threading,http.server,functools,base64,glob,json,urllib.parse,os
from playwright.sync_api import sync_playwright
src=os.environ.get('SRC','pettest.js')
subprocess.check_call(f'NODE_PATH=../npm/node_modules ../npm/node_modules/.bin/esbuild {src} --bundle --format=esm --target=es2022 --outfile=out/b.js --log-level=warning',shell=True)
open('out/index.html','w').write('<meta charset=utf8><body style="margin:0"><script type=module src=b.js></script>')
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(s,*a):pass
sv=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(H,directory='out'));threading.Thread(target=sv.serve_forever,daemon=True).start()
with sync_playwright() as p:
    b=p.chromium.launch(executable_path=glob.glob('/opt/pw-browsers/chromium-*/chrome-linux*/chrome')[0],args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    n,q=sys.argv[1],json.load(open(sys.argv[2])); g=b.new_page(); g.on('console',lambda m:print(m.text[:1500])); g.on('pageerror',lambda e:print('ERR',e))
    q['p']=json.dumps(q['p']); g.goto(f'http://127.0.0.1:{sv.server_port}/?{urllib.parse.urlencode(q)}'); g.wait_for_function('window.done',timeout=115000)
    open(f'out/{n}.jpg','wb').write(base64.b64decode(g.evaluate("document.querySelector('canvas').toDataURL('image/jpeg',.92)").split(',')[1]))
