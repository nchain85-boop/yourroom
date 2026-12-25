"""A pet as a soft shape on a skeleton. Metres, y up, the cat faces +z, x is its left.
Every lump is fixed to a bone, so the same field can be drawn in any pose."""
import numpy as np
from spec import *
U=C['U']  # half the width of the head
HY,HZ=(.286,.140) if not DOG else (.300-DY,.150)
BONES=[ # name,parent,rest position
 ('root',-1,(0,.200,-.120)),('spine',0,(0,.212,-.045)),('chest',1,(0,.205,.035)),('neck',2,(0,.232,.092)),('head',3,(0,HY,HZ)),
 ('ufL',2,(.036,.185,.062)),('lfL',5,(.040,.122,.040)),('pfL',6,(.037,.034,.058)),
 ('ufR',2,(-.036,.185,.062)),('lfR',8,(-.040,.122,.040)),('pfR',9,(-.037,.034,.058)),
 ('uhL',0,(.036,.190,-.135)),('lhL',11,(.047,.118,-.098)),('phL',12,(.044,.062,-.168)),
 ('uhR',0,(-.036,.190,-.135)),('lhR',14,(-.047,.118,-.098)),('phR',15,(-.044,.062,-.168)),
 ('t0',0,(0,.213,-.178)),('t1',17,(0,.207,-.218)),('t2',18,(0,.200,-.258)),('t3',19,(0,.194,-.298)),('t4',20,(0,.190,-.338)),('t5',21,(0,.188,-.378)),
 ('earL',4,(.62*U,HY+.62*U,HZ-.10*U)),('earR',4,(-.62*U,HY+.62*U,HZ-.10*U)),('jaw',4,(0,HY-.35*U,HZ+.25*U)),('toL',13,(.044,.018,-.150)),('toR',16,(-.044,.018,-.150))]
if DOG:
    low={'lf':.122-DY*.80,'pf':.034-DY*.10,'lh':.118-DY*.72,'ph':.062-DY*.36}
    def _j(b):
        n,p,(x,y,z)=b
        if n in('head','earL','earR','jaw'): return b
        if n[:2]=='to': return b
        if n[:2] in low: return (n,p,(x*(1.0),low[n[:2]],z))
        if n[0]=='t' and n[1:].isdigit():
            i=int(n[1:]); k={'curl':.90,'flag':.82,'nub':.30}[TAIL]; return (n,p,(x,y-DY+.004,-.178-.040*k*i))
        return (n,p,(x,y-DY,z))
    BONES=[_j(b) for b in BONES]
    if EARS=='flop': BONES=[(n,p,(r[0]*1.25,HY+.40*U,HZ-.05*U) if n[:3]=='ear' else r) for n,p,r in BONES]
NAMES=[b[0] for b in BONES]; IX={n:i for i,n in enumerate(NAMES)}
REST=np.array([b[2] for b in BONES],float); PAR=[b[1] for b in BONES]
def rot(e):
    x,y,z=np.radians(e); cx,sx,cy,sy,cz,sz=np.cos(x),np.sin(x),np.cos(y),np.sin(y),np.cos(z),np.sin(z)
    return np.array([[1,0,0],[0,cx,-sx],[0,sx,cx]])@np.array([[cy,0,sy],[0,1,0],[-sy,0,cy]])@np.array([[cz,-sz,0],[sz,cz,0],[0,0,1]])  # XYZ, same as three.js
def matrices(pose):
    """pose: {bone:(rx,ry,rz) degrees, 'move':(x,y,z)}. Gives (R,t) taking rest points to posed ones."""
    out=[];W=[]
    for i,(n,p,r) in enumerate(BONES):
        L=rot(pose.get(n,(0,0,0)))
        if p<0: A=L; o=REST[i]+np.array(pose.get('move',(0,0,0)))
        else: A=W[p][0]@L; o=W[p][0]@(REST[i]-REST[p])+W[p][1]
        W.append((A,o)); out.append((A,o-A@REST[i]))
    return out
def smin(a,b,k): h=np.clip(.5+.5*(b-a)/k,0,1); return b+(a-b)*h-k*h*(1-h)
def ell(P,c,r): r=np.array(r); q=P-np.array(c); k0=np.linalg.norm(q/r,axis=-1); k1=np.linalg.norm(q/(r*r),axis=-1)+1e-9; return k0*(k0-1)/k1
def seg(P,a,b,ra,rb):
    a,b=np.array(a),np.array(b); d=b-a; t=np.clip(((P-a)@d)/(d@d),0,1); return np.linalg.norm(P-a-t[...,None]*d,axis=-1)-(ra+(rb-ra)*t)
H0=REST[IX['head']]
def ear(Q,s,cutout=True):
    q=Q.copy(); q[...,0]=q[...,0]*s
    if EARS=='flop':
        a,b=np.array([.74,.40,-.12]),np.array([1.03,-.62,.06]); ax=b-a; L=np.linalg.norm(ax); ax/=L; d=q-a; t=d@ax/L; tc=np.clip(t,0,1); r=d-tc[...,None]*(b-a)
        nn=np.array([.96,.25,.10]); nn-=ax*(nn@ax); nn/=np.linalg.norm(nn); sd=np.cross(ax,nn); u=r@sd; v=r@nn; al=r@ax; w=.23+.20*np.sin(np.pi*np.clip(tc*.62+.08,0,1)); v=v-.10*tc+.55*u*u
        k=np.sqrt((u/w)**2+(v/.085)**2+(al/np.where(t<0,.10,.24))**2); return (k-1)*.085
    # a leaf bent round a cup: wide at the bottom, pointed at the top, hollow at the front
    a=np.array([.55,.50,-.10]); tip=np.array({'cat':[.84,1.56,-.10],'up':[.74,1.30,.06],'big':[.92,1.55,.02]}[EARS]); TH={'cat':1,'up':1.5,'big':1.2}[EARS]; ax=(tip-a); L=np.linalg.norm(ax); ax/=L
    d=q-a; t=d@ax/L; tc=np.clip(t,0,1); c=a+tc[...,None]*(tip-a); r=q-c
    w=({'cat':.45,'up':.40,'big':.47}[EARS]*np.clip(1-tc**1.25,0,1)**.8+.055)
    side=np.array([.88,-.04,.42]); side-=ax*(side@ax); side/=np.linalg.norm(side); front=np.cross(side,ax)
    front=front if front[2]>0 else -front
    u=r@side; v=r@front; al=r@ax
    w=np.where(u>0,w*(.42+.58*np.clip(t/.42,0,1)**.7),w); bend=v+1.0*u*u/np.maximum(w,.16)-.13*(1-.7*tc)
    k=np.sqrt((u/w)**2+(bend/(.15*TH*np.clip(1.25-tc,.6,1)))**2+(al/np.where(t<0,.10,.13))**2)
    return (k-1)*np.minimum(w,.12)
EX,EY=.415,.055; OPEN=(.178,.146); TILT=.15
if DOG: EX,EY=.400,.085; OPEN=(.166,.152); TILT=.12 if EARS!='flop' else -.06
# where the eye opens, half its width and height, how far the outer corner lifts
def opening(S):
    x,y=S[...,0]-EX,S[...,1]-EY; c,s=np.cos(TILT),np.sin(TILT); u,v=c*x+s*y,-s*x+c*y; v=v+.16*u  # inner corner dips towards the nose
    v=np.where(v>0,v*1.26,v); return np.sqrt((u/OPEN[0])**2+(v/OPEN[1])**2)
MZ={'up':1.0,'big':1.02,'flop':1.08,'cat':1}[EARS]  # how long the muzzle is
def dogsolid(Q):
    S=Q.copy(); S[...,0]=np.abs(S[...,0]); m=lambda z:.7+(z-.7)*MZ; fl=EARS=='flop'
    d=ell(Q,(0,.12,-.12),(.90,.80,.92)); d=smin(d,ell(S,(.46,-.20,.12),(.44 if not fl else .36,.44,.50)),.25)
    d=smin(d,ell(Q,(0,.36,.36),(.56,.42,.42)),.22)
    d=smin(d,seg(Q,(0,-.14,.60),(0,-.24,m(1.50)),.37,.235),.17)
    d=smin(d,seg(S,(.14,-.38,.75),(.10,-.36,m(1.46)),.25,.17),.10)
    d=smin(d,seg(Q,(0,-.60,.55),(0,-.52,m(1.36)),.25,.135),.09)
    d=smin(d,ell(Q,(0,-.60,.38),(.52,.36,.50)),.20)
    d=smin(d,seg(S,(.20,.36,.66),(.54,.36,.50),.09,.07),.16)
    d=smin(d,ell(Q,(0,-.135,m(1.665)),(.150,.115,.105)),.035); return d
MOUTH=[(.0,-.40,.7+1.0*MZ),(.13,-.485,.7+.86*MZ),(.36,-.49,.7+.40*MZ),(.47,-.36,.80)]
def solid(Q):
    """Head units, where half the width is 1, +z is the face."""
    if DOG: return dogsolid(Q)
    S=Q.copy(); S[...,0]=np.abs(S[...,0])
    d=ell(Q,(0,.10,-.10),(.93,.78,.95)); d=smin(d,ell(S,(.48,-.22,.12),(.46,.43,.52)),.25)
    d=smin(d,ell(Q,(0,.32,.42),(.56,.38,.42)),.25)               # forehead
    d=smin(d,seg(Q,(0,.20,.72),(0,-.34,1.06),.22,.165),.16)      # long flat bridge of the nose
    d=smin(d,ell(Q,(0,-.40,1.16),(.125,.085,.075)),.05)          # tip of the nose
    d=smin(d,ell(S,(.19,-.56,.93),(.25,.19,.22)),.09)            # whisker pads
    d=smin(d,ell(Q,(0,-.80,.76),(.23,.14,.23)),.10)              # chin
    d=smin(d,ell(Q,(0,-.56,.42),(.55,.34,.52)),.18)
    d=smin(d,seg(S,(.20,.24,.80),(.62,.34,.56),.10,.085),.12); return smin(d,seg(S,(.24,-.17,.82),(.64,-.09,.56),.08,.07),.20)
EYER=.240 if not DOG else .222
def _eye(R=EYER):
    """Seat the eyeball so it sits just under the skin all the way round the opening."""
    from scipy.optimize import least_squares
    t=np.linspace(0,2*np.pi,32,endpoint=False); o=[]
    for k in t:
        u,v=OPEN[0]*np.cos(k),OPEN[1]*np.sin(k); v=v/1.26 if v>0 else v; v-=.16*u; c,s=np.cos(TILT),np.sin(TILT); x,y=EX+c*u-s*v,EY+s*u+c*v
        z=np.linspace(1.3,.2,1500); p=np.c_[np.full(1500,x),np.full(1500,y),z]; o.append(p[np.argmax(solid(p)<0)])
    o=np.array(o); global RIM; RIM=o; f=lambda c:np.linalg.norm(o-c,axis=1)-R-.012; return tuple(np.round(least_squares(f,o.mean(0)-np.array([0,0,R*.7])).x,4))
EYE=_eye()
def head(Q):
    d=solid(Q); S=Q.copy(); S[...,0]=np.abs(S[...,0])
    f=Q[...,2]>.7; g=np.minimum(seg(S*[1,1,0],(0,-.49,0),(0,-.635,0),.013,.016),np.minimum(seg(S*[1,1,0],(0,-.635,0),(.13,-.705,0),.016,.016),seg(S*[1,1,0],(.13,-.705,0),(.25,-.680,0),.014,.004)))   # the line under his nose and his lips
    if DOG:
        gg=np.minimum.reduce([seg(S,a,b,.012,.012) for a,b in zip(MOUTH,MOUTH[1:])]+[seg(S,(0,-.24,MOUTH[0][2]+.02),MOUTH[0],.010,.010)]); d=d+.040*np.exp(-np.clip(gg,0,1)**2/.0011)
    else: d=np.where(f,d+.036*np.exp(-np.clip(g,0,1)**2/.0011),d)
    o=(opening(S)-1)*OPEN[1]; o=np.where(S[...,2]>.25,o,1.)
    o=np.maximum(o,np.linalg.norm(S-np.array(EYE),axis=-1)-EYER*1.0); return -smin(-d,o,.03)
def prims(bone=None):
    if DOG: return dogprims()
    j=lambda n:REST[IX[n]]; o=[]
    for L in 'LR':
        s=1 if L=='L' else -1
        m=lambda x,y,z:(s*x,y,z)
        o+= [('uf'+L,lambda P,s=s:ell(P,(s*.031,.180,.050),(.021,.044,.034)),.022),
             ('uf'+L,lambda P,L=L:seg(P,j('uf'+L),j('lf'+L),.021,.0155),.016),
             ('lf'+L,lambda P,L=L:seg(P,j('lf'+L),j('pf'+L),.0150,.0108),.008),
             ('pf'+L,lambda P,s=s:ell(P,(s*.037,.0155,.070),(.0140,.0145,.0205)),.010),
             ('pf'+L,lambda P,s=s:np.minimum.reduce([np.linalg.norm(P-np.array((s*.037+dx,.0095,z)),axis=-1)-.0066 for dx,z in((-.0105,.0800),(-.0037,.0862),(.0037,.0862),(.0105,.0800))]),.0022),
             ('uh'+L,lambda P,s=s:ell(P,(s*.034,.165,-.122),(.024,.054,.045)),.024),
             ('uh'+L,lambda P,L=L:seg(P,j('uh'+L),j('lh'+L),.030,.021),.018),
             ('lh'+L,lambda P,L=L:seg(P,j('lh'+L),j('ph'+L),.0195,.0112),.012),
             ('ph'+L,lambda P,s=s,L=L:seg(P,j('ph'+L),(s*.044,.017,-.150),.0110,.0108),.006),
             ('to'+L,lambda P,s=s:ell(P,(s*.044,.0150,-.136),(.0140,.0140,.0235)),.009),
             ('to'+L,lambda P,s=s:np.minimum.reduce([np.linalg.norm(P-np.array((s*.044+dx,.0095,z)),axis=-1)-.0066 for dx,z in((-.0105,-.1228),(-.0037,-.1168),(.0037,-.1168),(.0105,-.1228))]),.0022)]
    o=[('root',lambda P:ell(P,(0,.186,-.125),(.050,.050,.060)),.0),('spine',lambda P:ell(P,(0,.180,-.045),(.050,.052,.085)),.03),
       ('chest',lambda P:ell(P,(0,.178,.035),(.046,.056,.062)),.03),('chest',lambda P:ell(P,(0,.168,.075),(.032,.042,.030)),.025),
       ('neck',lambda P:seg(P,(0,.205,.072),(0,.262,.118),.039,.034),.028)]+o
    for i in range(6):
        a=REST[IX[f't{i}']]; b=REST[IX[f't{i+1}']] if i<5 else a+np.array([0,.001,-.036]); r=np.linspace(.0135,.0088,7)
        o.append((f't{i}',lambda P,a=a,b=b,i=i:seg(P,a,b,r[i],r[i+1]),.010 if i==0 else .004))
    o.append(('head',lambda P:head((P-H0)/U)*U,.014))
    for s,L in((1,'L'),(-1,'R')): o.append(('ear'+L,lambda P,s=s:ear((P-H0)/U,s)*U,.012))
    return o
def dogprims():
    j=lambda n:REST[IX[n]]; o=[]; D=DY
    for L in 'LR':
        s=1 if L=='L' else -1
        o+=[('uf'+L,lambda P,s=s:ell(P,(s*.032,.182-D,.052),(.024,.050,.037)),.024),
            ('uf'+L,lambda P,L=L:seg(P,j('uf'+L),j('lf'+L),.024,.0185),.018),
            ('lf'+L,lambda P,L=L:seg(P,j('lf'+L),j('pf'+L),.0180,.0140),.010),
            ('pf'+L,lambda P,s=s:ell(P,(s*.037,.0165,.068),(.0165,.0160,.0220)),.010),
            ('pf'+L,lambda P,s=s:np.minimum.reduce([np.linalg.norm(P-np.array((s*.037+dx,.0100,z)),axis=-1)-.0078 for dx,z in((-.0120,.0795),(-.0043,.0865),(.0043,.0865),(.0120,.0795))]),.0022),
            ('uh'+L,lambda P,s=s:ell(P,(s*.034,.168-D,-.122),(.029,.058,.050)),.026),
            ('uh'+L,lambda P,L=L:seg(P,j('uh'+L),j('lh'+L),.034,.024),.020),
            ('lh'+L,lambda P,L=L:seg(P,j('lh'+L),j('ph'+L),.0220,.0140),.012),
            ('ph'+L,lambda P,s=s,L=L:seg(P,j('ph'+L),(s*.044,.018,-.150),.0135,.0130),.007),
            ('to'+L,lambda P,s=s:ell(P,(s*.044,.0160,-.136),(.0160,.0155,.0240)),.009),
            ('to'+L,lambda P,s=s:np.minimum.reduce([np.linalg.norm(P-np.array((s*.044+dx,.0100,z)),axis=-1)-.0076 for dx,z in((-.0118,-.1235),(-.0042,-.1168),(.0042,-.1168),(.0118,-.1235))]),.0022)]
    o=[('root',lambda P:ell(P,(0,.186-D,-.120),(.050,.050,.062)),.0),('spine',lambda P:ell(P,(0,.182-D,-.045),(.050,.050,.085)),.03),
       ('chest',lambda P:ell(P,(0,.176-D,.030),(.054,.066,.066)),.03),('chest',lambda P:ell(P,(0,.170-D,.078),(.038,.048,.034)),.025),
       ('neck',lambda P:seg(P,(0,.205-D,.070),(0,HY-.028,HZ-.020),.046,.039),.030)]+o
    r=np.linspace(.0155,.0095,7)*(1.0 if TAIL!='nub' else 1.15)
    for i in range(6):
        a=REST[IX[f't{i}']]; b=REST[IX[f't{i+1}']] if i<5 else a+(a-REST[IX['t4']])*.9
        o.append((f't{i}',lambda P,a=a,b=b,i=i:seg(P,a,b,r[i],r[i+1]),.012 if i==0 else .004))
    o.append(('head',lambda P:head((P-H0)/U)*U,.018))
    for s,L in((1,'L'),(-1,'R')): o.append(('ear'+L,lambda P,s=s:ear((P-H0)/U,s)*U,.012 if EARS!='flop' else .006))
    return o
PR=prims()
def field(P,M,cap=.05):
    d=np.full(P.shape[:-1],1.); 
    for n,f,k in PR:
        R,t=M[IX[n]]; e=f((P-t)@R)
        d=smin(d,e,k) if k>0 else np.minimum(d,e)
    return d
def surface(M,step):
    """Marching cubes, worked out only close to the skin."""
    from skimage.measure import marching_cubes
    J=np.array([R@r+t for (R,t),r in zip(M,REST)]); lo=J.min(0)-.08; n=np.ceil((J.max(0)+.08-lo)/step/8).astype(int); B=8*step
    c=lo+(np.stack(np.meshgrid(*[np.arange(k) for k in n],indexing='ij'),-1)+.5)*B; d=field(c,M); out=np.repeat(np.repeat(np.repeat(d,8,0),8,1),8,2).astype('f4')
    near=np.argwhere(np.abs(d)<B*1.6+.006); g=np.stack(np.meshgrid(*[np.arange(8)]*3,indexing='ij'),-1)
    for i in range(0,len(near),256):
        q=near[i:i+256]; e=field(lo+(q[:,None,None,None]*8+g)*step,M)
        for a,k in zip(q,e): out[a[0]*8:a[0]*8+8,a[1]*8:a[1]*8+8,a[2]*8:a[2]*8+8]=k
    v,t,_,_=marching_cubes(out,0); return v*step+lo,t
def grad(P,M,e=5e-4):
    g=np.stack([field(P+np.eye(3)[i]*e,M)-field(P-np.eye(3)[i]*e,M) for i in range(3)],-1); return g/(np.linalg.norm(g,axis=1)[:,None]+1e-12)
