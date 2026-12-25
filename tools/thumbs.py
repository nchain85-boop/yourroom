"""Pictures for the buttons, drawn by the site's own engine. Run: thumbs.py part of (parts can run side by side), then thumbs.py join"""
import sys,os,base64,io
sys.path.insert(0,os.path.dirname(__file__))
from PIL import Image
S=int(os.environ.get('SIZE',160));O='/tmp/thumbs'+('' if S==160 else str(S));os.makedirs(O,exist_ok=True)
JS='''async(k)=>{const T=hb.world,THREE=hb.THREE,item=!!CAT[k],kind=item?null:k.replace(/\\d+$/,''),V=(...a)=>hb.world.sun.position.clone().set(...a);
 const wall=item&&CAT[k].kind==='wall',m=item&&CAT[k],it=item?[{k,id:900+THUMBS.indexOf(k),x:0,y:m.at||0,z:wall?-1.79:0,r:0,a:m.A,b:m.B||'#888888',...(wall?{wall:'back'}:{})}]:[];
 const room={...hb.room,shape:'square',curtain:0,wall:'#efe6d2',wall2:'#efe6d2',floorc:'#d9b98c',items:it,hour:.3};if(m&&m.kind==='top')it[0].y=.6;if(m&&m.kind==='ceiling')it[0].y=2.6;
 if(kind){room.pet={...COATS[kind][+k.slice(kind.length)][2]}}
 hb.replace(room);for(let i=0;i<200;i++){await new Promise(r=>setTimeout(r,20));if(kind?hb.pet?.meta&&hb.petKind()===kind:T.things.size===1&&T.things.has(it[0].id))break}
 for(const o of T.root.children)o.layers.set(0);hb.life.hold('sit',.55);hb.life.pet.look=[0,0];hb.settle(2);
 for(const o of T.root.children)if(!item||o.userData.id===undefined)o.layers.set(1);if(item)hb.pet.group.traverse(o=>o.layers.set(1));else hb.pet.group.traverse(o=>o.layers.set(0));
 T.scene.updateMatrixWorld(true);let P=[];if(item){const o=T.things.get(it[0].id).mesh,p=o.geometry.attributes.position;for(let i=0;i<p.count;i+=3)P.push(V(p.getX(i),p.getY(i),p.getZ(i)).applyMatrix4(o.matrixWorld))}else{const s=hb.pet.scale,p=hb.life.pet,f=[Math.sin(p.ry),Math.cos(p.ry)];for(const [y,r] of[[0,.13],[.12,.10],[.25,.09],[.42,.05]])for(let a=0;a<6.3;a+=.5)P.push(V(p.x+f[0]*.02+Math.cos(a)*r*s,y*s,p.z+f[1]*.02+Math.sin(a)*r*s))}
 const c=T.cam,ct=V(0,0,0);P.forEach(p=>ct.add(p));ct.divideScalar(P.length);const a=(wall?22:36)*Math.PI/180,e=(m&&m.kind==='rug'?42:wall?8:22)*Math.PI/180,w=innerWidth,h=innerHeight;c.clearViewOffset();c.zoom=1;c.aspect=w/h;let d=item?4:3;
 for(let n=0;n<7;n++){c.position.set(ct.x+Math.sin(a)*Math.cos(e)*d,ct.y+Math.sin(e)*d,ct.z+Math.cos(a)*Math.cos(e)*d);c.lookAt(ct);c.updateProjectionMatrix();c.updateMatrixWorld(true);let x0=9,x1=-9,y0=9,y1=-9;for(const q of P){const v=q.clone().project(c);x0=Math.min(x0,v.x);x1=Math.max(x1,v.x);y0=Math.min(y0,v.y);y1=Math.max(y1,v.y)}const mid=V((x0+x1)/2,(y0+y1)/2,ct.clone().project(c).z).unproject(c);ct.copy(mid);d*=Math.max(x1-x0,y1-y0)/2/.88}
 T.r.shadowMap.needsUpdate=true;T.frame(.3,60);T.r.getContext().finish();return T.r.domElement.toDataURL('image/png')}'''
if sys.argv[1]=='join':
    N=[l.strip() for l in open(O+'/names')];C=8;R=-(-len(N)//C);im=Image.new('RGBA',(C*S,R*S))
    for i,k in enumerate(N): im.paste(Image.open(f'{O}/{k}.png'),(i%C*S,i//C*S))
    im.save(os.path.join(os.path.dirname(__file__),'../assets/thumbs.webp'),quality=86,method=6)
else:
    from pg import *
    a,b=int(sys.argv[1]),int(sys.argv[2])
    with sync_playwright() as p:
        g=launch(p).new_page(viewport=dict(width=S*2,height=S*2));watch(g);g.goto(f'http://127.0.0.1:{serve()}/?film&seed=3&tier=s&hour=.3&pr=1');g.wait_for_function('window.ready');N=g.evaluate('THUMBS')
        if len(sys.argv)>3: N=sys.argv[3:]
        else: open(O+'/names','w').write('\n'.join(N))
        for k in N[a::b]:
            d=g.evaluate(JS,k);Image.open(io.BytesIO(base64.b64decode(d.split(',')[1]))).convert('RGBA').resize((S,S),Image.LANCZOS).save(f'{O}/{k}.png')
