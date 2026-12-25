"""The three sample photos: our own invented rented room, taken from inside at eye level and given the look of phone photos."""
import sys,os,io,base64
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from pg import *
import numpy as np
from PIL import Image,ImageFilter
V={'1':([1.45,1.45,1.05],[-1.75,.62,-.25],62),'2':([-1.30,1.55,1.50],[.95,.45,-1.0],64),'3':([1.62,1.72,1.66],[-.75,.55,-1.0],72)}
k=sys.argv[1]
with sync_playwright() as p:
    g=launch(p).new_page(viewport=dict(width=900,height=1200));watch(g);g.goto(f'http://127.0.0.1:{serve()}/?film&seed=3&tier=l&pr=1&hour=.34');g.wait_for_function('window.ready')
    d=g.evaluate('''async([o,t,f])=>{const r=hb.makeRoom(hb.RENTAL);r.name='';hb.replace(r);await hb.ready();hb.pet.hidden=true;hb.settle(2);const T=hb.world,c=T.cam;c.clearViewOffset();c.zoom=1;c.fov=f;c.aspect=.75;c.position.set(...o);c.lookAt(...t);c.updateProjectionMatrix();c.updateMatrixWorld(true);T.r.shadowMap.needsUpdate=true;T.frame(.3,60);T.r.getContext().finish();return T.r.domElement.toDataURL()}''',list(V[k]))
im=Image.open(io.BytesIO(base64.b64decode(d.split(',')[1]))).convert('RGBA');W,H=im.size
bg=Image.new('RGBA',im.size,'#b9b1a0');bg.alpha_composite(im);im=bg.convert('RGB').filter(ImageFilter.GaussianBlur(.6))
a=np.asarray(im).astype('f4')/255;rng=np.random.default_rng(int(k));y,x=np.mgrid[0:H,0:W].astype('f4');v=((x/W-.5)**2+(y/H-.5)**2)
a=a*(1-.62*v)[...,None]*np.array([1.03,.985,.90],'f4')*.93;g1=np.asarray(Image.fromarray((rng.random((H//2,W//2))*255).astype('u1')).resize((W,H),Image.BILINEAR)).astype('f4')/255-.5
a+=g1[...,None]*.05+rng.normal(0,.010,(H,W,3)).astype('f4');Image.fromarray((np.clip(a,0,1)*255).astype('u1')).resize((720,960),Image.LANCZOS).save(f'assets/sample/{k}.jpg',quality=80)
