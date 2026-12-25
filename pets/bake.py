"""Make the cat for the page: one skinned mesh, how its fur lies, and a correction for each pose so nothing collapses."""
import json,numpy as np,fast_simplification; from field import *; from poses import *
from skimage.measure import marching_cubes
M0=matrices({}); v,t=surface(M0,.0013); tri=v[t]; vol=np.einsum('ij,ij->i',tri[:,0],np.cross(tri[:,1],tri[:,2])).sum()/6; t=t[:,::-1] if vol<0 else t
from scipy.spatial import cKDTree
# more triangles in the face than on the body
v,t=fast_simplification.simplify(v.astype('f4'),t.astype('i4'),target_count=52000,agg=3); v=v.astype(float)
for _ in range(3): v-=field(v,M0)[:,None]*grad(v,M0)*.9
n=grad(v,M0); print('points',len(v),'triangles',len(t))
D=[]; B=[]
for name,f,k in PR: D.append(f(v)); B.append(IX[name])
D=np.array(D).T; W=np.zeros((len(v),len(BONES))); e=np.exp(-np.clip(D-D.min(1,keepdims=True),0,.2)/.0075)
for j,b in enumerate(B): W[:,b]=np.maximum(W[:,b],e[:,j])
# even the weights out over neighbours so bends are soft
E=np.vstack([t[:,[0,1]],t[:,[1,2]],t[:,[2,0]]]); from scipy.sparse import coo_matrix,diags
A=coo_matrix((np.ones(len(E)*2),(np.r_[E[:,0],E[:,1]],np.r_[E[:,1],E[:,0]])),(len(v),)*2).tocsr(); A.data[:]=1; A=diags(1/np.asarray(A.sum(1)).ravel())@A
W/=W.sum(1,keepdims=True)
for _ in range(12): W=.5*W+.5*(A@W)
hd=(v-H0)/U; face=(W[:,IX['head']]>.6)
o=np.argsort(-W,1)[:,:4]; w=np.take_along_axis(W,o,1); w/=w.sum(1,keepdims=True)
def skin(M,p,vec=False):
    r=np.zeros_like(p)
    for k in range(4):
        for b in np.unique(o[:,k]): i=o[:,k]==b; R,q=M[b]; r[i]+=w[i,k,None]*(p[i]@R.T+(0 if vec else q))
    return r
def blend(M):
    X=np.zeros((len(v),3,3))
    for k in range(4): X+=w[:,k,None,None]*np.array([m[0] for m in M])[o[:,k]]
    return X
morph={}
for name in POSES:
    if not POSES[name]: continue
    M=matrices(POSES[name]); p=skin(M,v); q=p.copy()
    for _ in range(6): q-=np.clip(field(q,M),-.004,.004)[:,None]*grad(q,M)*.8
    d=q-p
    for _ in range(4): d=.5*d+.5*(A@d)     # keep neighbours together, then settle on the skin again
    q=p+d
    for _ in range(3): q-=np.clip(field(q,M),-.003,.003)[:,None]*grad(q,M)*.8
    X=np.linalg.inv(blend(M)); dv=np.einsum('nij,nj->ni',X,q-p); nn=np.einsum('nij,nj->ni',X,grad(q,M)); nn/=np.linalg.norm(nn,axis=1)[:,None]; morph[name]=(dv,nn-n); print(name,'largest correction mm',np.abs(dv).max()*1000)
# ---- fur: how long, and which way it is combed
Wn=lambda *a:sum(W[:,IX[b]] for b in a); leg=Wn('lfL','lfR','pfL','pfR','lhL','lhR','phL','phR','toL','toR'); tail=Wn('t0','t1','t2','t3','t4','t5'); ears=Wn('earL','earR'); headw=Wn('head')
L=np.full(len(v),.0125); L=L*(1-leg)+.0062*leg; L=L*(1-tail)+.0115*tail; belly=np.clip((.150-v[:,1])/.03,0,1)*(1-leg)*(1-headw); L+=.004*belly
chest=np.clip((v[:,2]-.06)/.03,0,1)*np.clip((.25-v[:,1])/.03,0,1)*(1-leg)*(1-headw); L+=.006*chest
fz=np.clip((hd[:,2]+.1)/.8,0,1); hl=.0085*(1-fz)+.0024*fz; cheek=np.exp(-((np.abs(hd[:,0])-.85)**2/.08+(hd[:,1]+.3)**2/.12))*np.clip(1-hd[:,2],0,1); hl+=.005*cheek; L=L*(1-headw)+hl*headw
q=hd.copy(); q[:,0]=np.abs(q[:,0]); cup=ears*np.clip((n[:,2]-.05)/.4,0,1); L=L*(1-ears)+(.0024*(1-cup)+.0065*cup)*ears
if DOG:
    fl=EARS=='flop'; L+=(.004 if not fl else .006)*tail*(TAIL!='nub'); L+=.0022*(1-leg)*(1-headw)*(1-ears)*(1-tail)
    if fl: L=L*(1-ears)+(.0050+.0085*np.clip((.2-hd[:,1])/.7,0,1))*ears; cup=cup*0
    ruff=np.clip((v[:,2]-.055)/.03,0,1)*(1-headw)*(1-leg)*(1-ears); L+=.003*ruff
eye=np.where(hd[:,2]>.25,opening(q),9); L*=np.clip((eye-1.0)/.35,0,1)
NY=-.405 if not DOG else -.135
NOSE=np.array([0,NY,v[(np.abs(hd[:,0])<.03)&(np.abs(hd[:,1]-NY)<.03),2].max()/U-H0[2]/U])
nose=np.linalg.norm((hd-NOSE)/(np.array([.125,.085,.10]) if not DOG else np.array([.16,.125,.12])),axis=1); L*=np.clip((nose-1)/.6,0,1)
toes=Wn('pfL','pfR','toL','toR')*np.clip((.026-v[:,1])/.012,0,1); L=L*(1-.52*toes); L=np.where((v[:,1]<.004)&(leg>.5),0,L)
c=np.zeros_like(v); c[:,2]=-1; c[:,1]=-.35; c=c*(1-leg[:,None])+np.array([0,-1,-.15])*leg[:,None]; rad=hd-np.array([0,-.30,1.12 if not DOG else 1.6]); rad/=np.linalg.norm(rad,axis=1)[:,None]; c=c*(1-headw[:,None])+rad*headw[:,None]; c=c*(1-ears[:,None])+(np.array([0,1,0])*(1-cup[:,None])+np.c_[np.sign(v[:,0])*.9,np.full(len(v),.45),np.full(len(v),.3)]*cup[:,None])*ears[:,None]; c=c*(1-chest[:,None])+np.array([0,-1,.1])*chest[:,None]
if DOG and EARS=='flop': c=c*(1-ears[:,None])+np.array([0,-1,.05])*ears[:,None]
for _ in range(6): c=.4*c+.6*(A@c); L=.6*L+.4*(A@L)*(L>1e-5)
c-=n*(c*n).sum(1)[:,None]; c/=np.linalg.norm(c,axis=1)[:,None]+1e-9
mask=np.c_[leg,tail,np.maximum(headw,ears),cup]
blob=b''; meta={'pet':PET,'dog':DOG,'scale':C['scale'],'dy':DY,'ears':EARS,'tail':TAIL,'mouth':[list(m) for m in MOUTH] if DOG else [],'mz':MZ,'n':len(v),'t':len(t),'bones':[dict(name=b[0],parent=b[1],p=list(b[2])) for b in BONES],'poses':{k:{b:[round(float(x),5) for x in a] for b,a in p.items()} for k,p in POSES.items()},'parts':{},'U':U,'H':H0.tolist(),'eye':EYE,'eyer':EYER,'nose':[round(float(x),4) for x in NOSE],'rim':[[round(float(x),4) for x in p] for p in RIM],'aim':[float(np.arctan2(EX-EYE[0],EYER*.95)),float(np.arctan2(EY-EYE[1],EYER*.95))],'open':[EX,EY,*OPEN,TILT]}
def put(k,a,ty):
    global blob; a=np.ascontiguousarray(a,ty); blob+=b'\0'*(-len(blob)%4); meta['parts'][k]=[len(blob),a.size,ty]; blob+=a.tobytes()
put('position',v,'f4'); put('normal',n,'f4'); put('index',t,'u4'); put('skinIndex',o,'u1'); put('skinWeight',w,'f4'); put('fur',np.c_[c,L],'f4'); put('mask',mask,'f4')
meta['MS']=.10; meta['walk']=[{b:[round(float(x),3) for x in a] for b,a in p.items()} for p in WALK]; meta['stride']=STRIDE
for k,(a,b) in morph.items(): put('m_'+k,np.c_[np.clip(np.round(a/.10*32767),-32767,32767),np.zeros(len(a))],'i2'); put('n_'+k,np.c_[np.clip(np.round(b*63),-127,127),np.zeros(len(b))],'i1')
open(f'out/{PET}.bin','wb').write(blob); json.dump(meta,open(f'out/{PET}.json','w')); print(len(blob)//1024,'KB')
