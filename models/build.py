import sys,json,numpy as np,time,os
from items import *
from items import ALL
out=sys.argv[1]; names=[n for n in sys.argv[2].split(',')] if len(sys.argv)>2 else list(ALL)
os.makedirs(out,exist_ok=True)
for n in names:
    f,meta=ALL[n]; t0=time.time(); bpy.ops.wm.read_factory_settings(use_empty=True); it=Item(); 
    import kit; kit._pc.clear(); f(it); p,nn,uv,i,c=it.pack()
    # 16-bit places, 8-bit normals
    lo,hi=p.min(0),p.max(0); sp=np.maximum(hi-lo,1e-4); T=p[i]; vol=np.einsum('ij,ij->i',T[:,0],np.cross(T[:,1],T[:,2])).sum()/6
    parts=[np.round((p-lo)/sp*65535).astype('<u2'),np.clip(np.round(nn*127),-127,127).astype('i1'),np.round(uv*4096).astype('<i2') if abs(uv).max()<7.9 else None,(np.c_[c[:,:3]*255+.5,c[:,3]+16*0]).astype('u1'),c[:,4].astype('u1'),i.astype('<u2' if len(p)<65536 else '<u4')]
    blob=b''; at=[]
    for a in parts: blob+=b'\0'*(-len(blob)%4); at.append([len(blob),a.size]); blob+=np.ascontiguousarray(a).tobytes()
    open(f'{out}/{n}.bin','wb').write(blob); m={k:v for k,v in meta.items()}; m.update(n=len(p),t=len(i),lo=[round(float(x),5) for x in lo],sp=[round(float(x),5) for x in sp],at_=at); json.dump(m,open(f'{out}/{n}.json','w'))
    print(f'{n:13s} {len(p):6d} pts {len(i):6d} tris  vol {vol:.4f}  size {np.round(sp,3).tolist()} lo {np.round(lo,3).tolist()} {len(blob)//1024}KB {time.time()-t0:.1f}s',flush=True)
