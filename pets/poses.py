from field import *
from scipy.optimize import least_squares
def jp(M,n,p=None): R,t=M[IX[n]]; return R@(REST[IX[n]] if p is None else np.array(p))+t
def limb(pose,chain,end,target,pitch,x0,reg=.004,yaw=0.,free=(0,)):
    """Bend a leg until its paw is where it should be, flat on the ground. chain: 3 or 4 bones, end: rest point of the paw."""
    k=len(chain); n=k+2
    def put(a):
        q=dict(pose); 
        for i,b in enumerate(chain): q[b]=(a[i],a[k] if i==0 else 0,a[k+1] if i==0 else 0)
        return q
    def f(a):
        M=matrices(put(a)); e=(jp(M,chain[-1],end)-np.array(target))*100; R=M[IX[chain[-1]]][0]; fw=R@np.array([0,0,1.]); up=R@np.array([0,1.,0]); y=np.radians(yaw); w=np.array([np.sin(y)*np.cos(np.radians(pitch)),-np.sin(np.radians(pitch)),np.cos(y)*np.cos(np.radians(pitch))])
        return np.r_[e,(fw-w)*1.5,(np.array(a)-x0)*reg*8]
    x0=np.array(list(x0)+[0]*(n-len(x0)),float); r=least_squares(f,x0); return put(r.x)
FP={'L':(.037,.0155,.070),'R':(-.037,.0155,.070)}; HP={'L':(.044,.0150,-.136),'R':(-.044,.0150,-.136)}
def front(p,s,at,x0=(40,4,2),pitch=0,yaw=0): return limb(p,['uf'+s,'lf'+s,'pf'+s],FP[s],at,pitch,x0,yaw=yaw)
def hind(p,s,at,x0=(-14,80,-50,0),pitch=0,yaw=0,reg=.004): return limb(p,['uh'+s,'lh'+s,'ph'+s,'to'+s],HP[s],at,pitch,x0,reg,yaw=yaw)
def fixdog(p,kind):
    if not DOG: return p
    if 'move' in p: m=p['move']; f={'sit':.90,'curl':1,'loaf':1,'crouch':.6,'stretch':.6}[kind]; p['move']=(m[0],m[1]+DY*f+(.006 if kind in('sit','loaf','curl') else 0),m[2])
    dtail(p,k=dict(sit=1.0,curl=.7,loaf=.9).get(kind,1),lift=dict(sit=18,loaf=0,stretch=10).get(kind,0)) if kind!='curl' or TAIL=='nub' else None
    if kind in('sit','stretch'): p['neck']=tuple(np.array(p['neck'])+(-3,0,0)); 
    return p
def both(f,p,at,**k): p=f(p,'L',at,**k); k['yaw']=-k.get('yaw',0); return f(p,'R',(-at[0],at[1],at[2]),**k)
T0={'curl':(62,54,56,52,44,34),'flag':(34,12,6,0,-6,-8),'nub':(20,0,0,0,0,0)}.get(TAIL)
def dtail(p,w=0,k=1.,lift=0):
    p.update({n:(v*k+(lift if i==0 else 0),w*(1+i*.4),(6 if TAIL=='curl' else 0)) for i,(n,v) in enumerate(zip(TAILS,T0))}); return p
TAILS=[f't{i}' for i in range(6)]
POSES={'stand':dtail(dict(neck=(-4,0,0),head=(6,0,0))) if DOG else {}}
p=dict(move=(0,-.130,-.02),root=(-43,0,0),spine=(-6,0,0),chest=(9,0,0),neck=(20,0,0),head=(20,0,0),t0=(28,-8,0),t1=(14,26,0),t2=(3,48,0),t3=(2,42,0),t4=(0,34,0),t5=(0,24,0))
p=fixdog(p,'sit'); p=both(front,p,(.027,.0135,.030)); p=both(hind,p,(.058,.0125,-.078),x0=(-22,88,-62,20),yaw=14,reg=.0012); POSES['sit']=p
TAILS=[f't{i}' for i in range(6)]
def tail(p,*a): p.update({n:v for n,v in zip(TAILS,a)}); return p
# lying like a sphinx, forearms on the ground, tail along his side
p=tail(dict(move=(0,-.112,0),root=(-4,0,0),spine=(-2,0,0),chest=(-3,0,0),neck=(4,0,0),head=(8,0,0)),(-16,14,0),(0,26,0),(4,30,0),(4,32,0),(0,34,0),(0,30,0))
p=fixdog(p,'loaf'); p=both(front,p,(.030,.0135,.118),x0=(30,-105,70)); p=both(hind,p,(.062,.0125,-.050),x0=(-60,120,-75,10),yaw=12,reg=.0012); POSES['loaf']=p
# asleep, curled round to his left with the tail over his paws
p=tail(dict(move=(0,-.118,0),root=(0,-20,-16),spine=(4,42,0),chest=(8,48,0),neck=(26,38,8),head=(26,22,22),earL=(0,0,0)),(-22,-30,0),(-4,-44,0),(2,-46,0),(2,-40,0),(0,-36,0),(0,-30,0))
p=fixdog(p,'curl'); M=matrices(p); c=jp(M,'chest'); h_=jp(M,'head'); r_=jp(M,'root'); mid=(c+r_)/2+np.array([.055,0,.02])
p=front(p,'L',(c[0]+.045,.020,c[2]-.045),x0=(20,-115,60),yaw=130); p=front(p,'R',(c[0]+.075,.018,c[2]-.010),x0=(20,-110,60),yaw=120)
p=hind(p,'L',(r_[0]+.105,.018,r_[2]+.035),x0=(-70,125,-70,0),yaw=70,reg=.0012); p=hind(p,'R',(r_[0]+.085,.015,r_[2]+.075),x0=(-75,125,-70,0),yaw=70,reg=.0012); POSES['curl']=p
# gathered up, about to jump
p=tail(dict(move=(0,-.070,-.012),root=(10,0,0),spine=(-6,0,0),chest=(-8,0,0),neck=(-14,0,0),head=(-4,0,0)),(4,0,0),(8,8,0),(4,10,0),(0,8,0),(0,8,0),(0,6,0))
p=fixdog(p,'crouch'); p=both(front,p,(.032,.0145,.062),x0=(50,-60,20)); p=both(hind,p,(.046,.0135,-.105),x0=(-50,105,-70,10),reg=.0012); POSES['crouch']=p
# in the air
p=tail(dict(root=(-4,0,0),spine=(-6,0,0),chest=(-4,0,0),neck=(10,0,0),head=(4,0,0),ufL=(-58,0,0),lfL=(-14,0,0),pfL=(26,0,0),ufR=(-50,0,0),lfR=(-20,0,0),pfR=(26,0,0),uhL=(46,0,0),lhL=(-14,0,0),phL=(26,0,0),toL=(30,0,0),uhR=(38,0,0),lhR=(-8,0,0),phR=(26,0,0),toR=(30,0,0)),(10,0,0),(6,0,0),(4,0,0),(0,0,0),(-4,0,0),(-6,0,0)); p=dtail(p,k=.5) if DOG else p; POSES['leap']=p
# front low, back high: the long stretch
p=tail(dict(move=(0,-.030,-.01),root=(24,0,0),spine=(2,0,0),chest=(-8,0,0),neck=(-22,0,0),head=(-6,0,0)),(34,0,0),(24,0,0),(12,0,0),(4,0,0),(-6,0,0),(-12,0,0))
p=fixdog(p,'stretch'); p=both(front,p,(.036,.0145,.175-.5*DY),x0=(-60,-20,60)); p=both(hind,p,(.044,.0145,-.150),x0=(-10,30,-30,0),reg=.0012); POSES['stretch']=p
# washing a paw, sitting
p=dict(POSES['sit']); p.update(neck=(34,-8,0),head=(34,-6,6)); 
M=matrices(p); mo=jp(M,'head',H0+np.array([0,-.62,1.18])*U)
p=limb(p,['ufL','lfL','pfL'],(.037,.0100,.086),mo+np.array([.004,-.006,.004]),-50,(-30,-90,30)); POSES['groom']=p
# ---- walking: one step cycle in sixteen moments. Each paw is on the ground two thirds of the time.
STRIDE,DUTY,NW=.215*(1-DY*4.5),.64,16
def walk(ph):
    s=np.sin; w=2*np.pi*ph; p=tail(dict(move=(0,-.019+.0022*np.cos(2*w),0),root=(1.0*s(2*w),3.0*s(w),2.2*s(w)),spine=(0,-2.5*s(w),-1.*s(w)),chest=(-1.0*s(2*w),-3.0*s(w),-1.6*s(w)),neck=(8+1.5*s(2*w),1.0*s(w),0),head=(-6-1.*s(2*w),1.5*s(w),0)),(44,3*s(w),0),(22,5*s(w-.5),0),(10,6*s(w-1),0),(0,7*s(w-1.5),0),(-12,7*s(w-2),0),(-20,7*s(w-2.5),0))
    if DOG: dtail(p,w=5*s(w)); p['neck']=(2+1.5*s(2*w),1.*s(w),0); p['head']=(0-1.*s(2*w),1.5*s(w),0); p['move']=(0,p['move'][1]*.55,0)
    for n,o,f,b,x0 in(('L',0,hind,HP,(-10,30,-30,0)),('L',.25,front,FP,(10,-10,0)),('R',.5,hind,HP,(-10,30,-30,0)),('R',.75,front,FP,(10,-10,0))):
        t=(ph-o)%1; e=STRIDE*DUTY/2; x,y,z=b[n]; x*=.72
        if t<DUTY: k=t/DUTY; dz=e*(1-2*k); up=0; pit=max(0,(k-.80)/.20)**2*16
        else: k=(t-DUTY)/(1-DUTY); q=k*k*(3-2*k); dz=-e+2*e*q; up=.026*(1-DY*7)*np.sin(np.pi*k)**1.1*(1.15-.4*k); pit=16*(1-k)**2+34*np.sin(np.pi*k)*(1-k)-6*np.sin(np.pi*k)*k
        p=f(p,n,(x,y-.0005+up,z+dz+(.004 if f is front else 0)),x0=x0,pitch=pit) if f is front else f(p,n,(x,y-.0005+up,z+dz),x0=x0,pitch=pit,reg=.0025)
    return p
WALK=[walk(i/NW) for i in range(NW)]
if __name__=='__main__':
    for n,p in POSES.items():
        M=matrices(p); print(n,{k:np.round(jp(M,k[:2]+k[2],q)*1000).astype(int).tolist() for k,q in(('pfL',FP['L']),('pfR',FP['R']),('toL',HP['L']),('toR',HP['R']),('head',None))if k!='head'},'head',np.round(jp(M,'head')*1000).astype(int).tolist(),'lowest',round(float(min((jp(M,b)[1] for b in NAMES)))*1000))
    e=[]; 
    for i,p in enumerate(WALK): M=matrices(p); e.append([jp(M,'pfL',FP['L'])[1],jp(M,'toL',HP['L'])[1],jp(M,'pfL',FP['L'])[2],jp(M,'toL',HP['L'])[2]])
    print(np.round(np.array(e)*1000).astype(int).T)
