from kit import *
ALL={}
def item(**meta):
    def d(f): ALL[f.__name__]=(f,meta); return f
    return d
OAK='#b98a57'; DARK='#4a3324'; CREAM='#efe8da'; BLACK='#23211f'
def leg(it,x,y,h,r=.017,r2=.011,mat='wood',col=OAK,lean=0): it.add(lathe([(0,0),(r2,0),(r2+.001,.002),(r,h)],14,(x,y,0),(math.copysign(lean,-y) if lean else 0,math.copysign(lean,x) if lean else 0,0)),mat,col)
@item(kind='floor',w=1.64,d=2.14,h=.98,cat='rest',A='#c9574a',B='#d9cfb8',rest=[[.38,.30,'soft'],[-.35,.62,'soft'],[.0,.80,'soft']],mount=.52)
def bed(it):
    it.add(box(1.62,2.06,.09,(0,-.02,.13),bev=.02,seg=3),'wood',OAK)
    for x in(-.70,.70):
        for y in(-.92,.88): it.add(cyl(.032,.135,(x,y,0),r2=.036),'wood',OAK)
    it.add(soft(1.64,.11,.86,(0,1.015,.12),r=.05,puff=.018,n=16,wr=.002),'linen','B')
    for x in(-.41,0,.41): it.add(tube([(x,.957,.30),(x,.951,.6),(x,.957,.95)],.0035,6),'linen',('B',.75))
    mt=soft(1.54,1.94,.22,(0,-.02,.215),r=.05,puff=.004,n=14,wr=.001); it.add(mt,'linen','#efece4',keep=True)
    for x,rz,s in((-.38,3,1),(.38,-4,2)):
        p=place(pillow(.70,.46,7,s),(x,.70,.525),(14,0,rz),(1,1,.86)); it.add(p,'linen','#f3efe6',edge=.05)
    p=place(pillow(.44,.44,8,3),(.10,.46,.60),(48,0,8)); it.add(p,'boucle','B',edge=.05)
    fr=box(1.62,2.06,.09,(0,-.02,.13)); fl=box(4,4,.05,(0,0,-.05),bev=0)
    c=grid(2.10,1.62,84,64,(0,-.36,.50),lambda x,y,z:(x,y,.012*math.sin(x*5+1)*math.sin(y*6)+.03*max(0,1-abs(y-.72)/.1)+.010*math.sin(9*x+4*y)))
    c=sim(c,55,[mt,fr,fl],stiff=14,bend=2.2,mass=.32,quality=6,thick=.012,selfc=False)
    m=c.modifiers.new('t','SOLIDIFY'); m.thickness=.026; m.offset=1; m=c.modifiers.new('s','SUBSURF'); m.levels=1; m=c.modifiers.new('d','DECIMATE'); m.ratio=.42; it.add(c,'linen','A',edge=.09,smooth=80)
    for o in(mt,fr,fl): bpy.data.objects.remove(o)
@item(kind='floor',w=1.72,d=.86,h=.80,cat='rest',A='#3f6b57',B='#e2b657',rest=[[-.36,.06,'soft'],[.36,.06,'soft']],mount=.44)
def sofa(it):
    it.add(soft(1.60,.74,.20,(0,.02,.13),r=.05,puff=.004,n=8,wr=.001),'linen','A')
    for s in(-1,1):
        it.add(soft(.72,.62,.17,(s*.365,-.075,.30),r=.055,puff=.018,n=8,wr=.003,seed=s+3),'linen','A')
        it.add(soft(.71,.19,.44,(s*.365,.275,.40),(-11,0,0),r=.075,puff=.028,n=8,wr=.004,seed=s+7),'linen','A')
        it.add(soft(.15,.80,.45,(s*.79,.0,.13),r=.065,puff=.012,n=8,wr=.002,seed=s+9),'linen','A')
    it.add(soft(1.62,.14,.62,(0,.345,.13),r=.06,puff=.01,n=8,wr=.002),'linen','A')
    p=place(pillow(.42,.42,8,4),(-.53,.10,.655),(68,0,14)); it.add(p,'boucle','B',edge=.05)
    p=place(pillow(.52,.32,7,5),(.50,.07,.60),(66,0,-10)); it.add(p,'twill',CREAM,edge=.05)
    for x in(-.70,.70):
        for y in(-.30,.30): leg(it,x,y,.14,.02,.014)
@item(kind='floor',w=.84,d=.82,h=.76,cat='rest',A='#e9dfcc',B='#b98a57',rest=[[0,-.0,'soft']],mount=.42)
def armchair(it):
    n=30; bm=bmesh.new(); prof=[(.255,.12),(.36,.12),(.405,.16),(.415,.30),(.41,.42),(.395,.0),(.36,.0),(.30,.0),(.275,.0),(.262,.30),(.255,.12)]
    R=[]
    for k in range(n+1):
        a=math.radians(-38+256*k/n); e=min(1,min(k,n-k)/4)**.6; top=.50+.24*max(0,math.sin(a))**1.2; rad=[(.255,.12),(.36,.115),(.402,.16),(.415,.32),(.408,top-.07),(.385,top-.018),(.345,top),(.30,top-.016),(.275,top-.06),(.262,.34),(.255,.2)]; mid=(.335,(top+.12)/2)
        R.append([bm.verts.new(((mid[0]+(r-mid[0])*(.80+.20*e))*math.cos(a),(mid[0]+(r-mid[0])*(.80+.20*e))*math.sin(a),mid[1]+(z-mid[1])*(.88+.12*e))) for r,z in rad])
    for a,b in zip(R,R[1:]):
        for i in range(len(a)): j=(i+1)%len(a); bm.faces.new((a[i],b[i],b[j],a[j]))
    bm.faces.new(R[0]); bm.faces.new(R[-1][::-1]); bmesh.ops.recalc_face_normals(bm,faces=bm.faces); me=bpy.data.meshes.new('a'); bm.to_mesh(me); bm.free(); ob=link(me); m=ob.modifiers.new('s','SUBSURF'); m.levels=1; upd(); it.add(ob,'boucle','A',smooth=80)
    it.add(soft(.60,.62,.17,(0,-.055,.27),r=.08,puff=.026,n=8,wr=.002),'boucle','A'); it.add(cyl(.30,.12,(0,-.02,.13),bev=.02),'boucle',('A',.8))
    for x,y in((-.24,-.22),(.24,-.22),(-.24,.24),(.24,.24)): leg(it,x,y,.15,.022,.016,col=OAK)
    p=place(pillow(.38,.38,8,6),(.05,.17,.60),(70,0,-6)); it.add(p,'twill','B',edge=.05)
def drawer(it,w,h,at,mat='paint',col='A',knob='brass'):
    it.add(box(w,.018,h,at,bev=.004),mat,col); kx=[-w*.28,w*.28] if w>.6 else [0]
    for k in kx: it.add(lathe([(0,0),(.006,0),(.005,.012),(.013,.018),(.013,.024),(.008,.028),(0,.029)],14,(at[0]+k,at[1]-.009,at[2]+h/2),(90,0,0)),'brass','#c79a52')
@item(kind='floor',w=1.24,d=.60,h=.75,cat='work',A='#f0ebe0',B=OAK,tops=[[-.6,-.28,.6,.28,.75]],solid=[[.20,-.28,.60,.28],[-.60,-.28,-.52,.28]],mount=.75,rest=[[-.2,0,'hard']])
def desk(it):
    it.edge=.075
    it.add(box(1.24,.60,.030,(0,0,.72),bev=.008,seg=3),'wood','B')
    it.add(box(.40,.54,.40,(.39,0,.315),bev=.005),'paint','A')
    for i in range(3): drawer(it,.376,.118,(.39,-.276,.330+.127*i))
    for x,y in((-.55,-.23),(-.55,.23),(.55,-.23),(.55,.23),(.23,-.23),(.23,.23)): leg(it,x,y,.72 if x<0 else .32,.021,.014,col='B')
    it.add(box(.70,.018,.09,(-.17,.24,.63)),'wood','B')
@item(kind='floor',w=.46,d=.50,h=.80,cat='work',A='#d0533b',B=OAK,rest=[[0,-.02,'hard']],mount=.46,solid=[[-.2,-.2,.2,.22]])
def chair(it):
    it.add(soft(.43,.42,.045,(0,-.02,.435),r=.02,puff=.012,n=10,wr=0),'paint','A')
    for x in(-.17,.17):
        it.add(tube([(x*1.12,-.20,0),(x,-.165,.44)],.013,10,poly=True),'wood','B'); it.add(tube([(x*1.12,.235,0),(x,.17,.44),(x*1.02,.20,.62),(x*1.05,.245,.79)],.013,10),'wood','B')
    it.add(tube([(-.18,.243,.72),(0,.285,.735),(.18,.243,.72)],.020,10),'paint','A'); it.add(tube([(-.18,.222,.62),(0,.262,.63),(.18,.222,.62)],.014,10),'paint','A')
    for z,y in((.18,-.185),(.22,.205)): it.add(tube([(-.178,y,z),(.178,y,z)],.008,8,poly=True),'wood','B')
@item(kind='floor',w=.80,d=.80,h=.36,cat='work',A=OAK,B='#efe8da',tops=[[-.27,-.27,.27,.27,.36]],round=1,solid=[[-.26,-.26,.26,.26]],mount=.36,rest=[[0,0,'hard']])
def coffee(it):
    it.add(lathe([(0,.325),(.375,.325),(.395,.333),(.400,.345),(.395,.357),(.385,.36),(0,.36)],56),'wood','A',grain=0)
    for k in range(3):
        a=math.radians(90+120*k); it.add(lathe([(0,0),(.055,0),(.06,.006),(.06,.318),(.055,.325),(0,.325)],26,(.22*math.cos(a),.22*math.sin(a),0)),'wood','A')
@item(kind='floor',w=.84,d=.32,h=1.78,cat='store',A='#8c5a34',B='#d9cfb8',tops=[[-.38,-.13,.38,.13,1.78]],mount=1.78,rest=[[0,0,'perch']])
def bookcase(it):
    it.edge=.11
    W,D,H=.84,.32,1.78
    for x in(-W/2+.011,W/2-.011): it.add(box(.022,D,H,(x,0,0),bev=.003),'wood','A')
    zs=[.06,.40,.74,1.08,1.42,H-.022]
    for z in zs: it.add(box(W-.044,D-.012,.022,(0,.004,z),bev=.002),'wood','A')
    it.add(box(W-.04,.008,H-.06,(0,D/2-.008,.06),bev=0),'wood',('A',.8)); it.add(box(W-.044,.02,.06,(0,-D/2+.03,0),bev=.002),'wood','A')
    pal=['#c65b45','#e7d9bb','#2f4b46','#d8a94a','#8fa6a3','#f1ece2','#6a2a35','#34435e','#b9c08a','#d88f78','#3a3230']; r=random.Random(11)
    def books(x0,x1,z,lean=True):
        x=x0
        while x<x1-.02:
            t=r.uniform(.016,.042); h=r.uniform(.19,.285); d=r.uniform(.15,.21); 
            if x+t>x1: break
            it.add(box(t-.0015,d,h,(x+t/2,-.13+d/2+.012+r.uniform(0,.012),z),bev=.0025,seg=1),'card',r.choice(pal),edge=.12); x+=t
        if lean and x<x1-.09: it.add(box(.026,.18,.25,(x+.055,-.02,z+.004),(0,-14,0),bev=.0025,seg=1),'card',r.choice(pal),edge=.12)
    books(-.39,.10,.422); books(-.05,.385,.762); books(-.39,-.10,1.102); books(-.38,.22,1.442)
    for k,(w,c) in enumerate(((.24,'#c65b45'),(.22,'#efe6d2'),(.19,'#34435e'))): it.add(box(w,.17,.028,(.26,-.01,.422+.029*k),(0,0,4*k-3),bev=.002,seg=1),'card',c)
    it.add(lathe([(0,0),(.04,0),(.062,.03),(.066,.075),(.045,.125),(.022,.15),(.02,.185),(.026,.20),(.02,.198),(0,.17)],26,(-.24,-.01,.762)),'ceramic','B')
    it.add(box(.34,.24,.22,(.19,-.01,1.103),bev=.02,seg=3),'wicker','#c69a62'); it.add(box(.34,.24,.24,(-.19,-.01,.083),bev=.02,seg=3),'wicker','#c69a62'); it.add(box(.34,.24,.24,(.19,-.01,.083),bev=.02,seg=3),'wicker','#c69a62')
    it.add(lathe([(0,0),(.05,0),(.055,.01),(.05,.09),(.045,.095),(.04,.09),(0,.085)],24,(.31,0,1.442)),'ceramic',CREAM); foliage(it,(.31,0,1.53),.12,13,.05,seed=4,droop=1.1)
def leafmesh(L,W,curl=.4,fold=.15,n=7,split=0):
    bm=bmesh.new(); R=[]
    for i in range(n+1):
        t=i/n; w=W*math.sin(math.pi*min(1,t*.92+.06))**.8*(1-.35*t); z=-curl*L*t*t; y=L*t*(1-.15*curl*t); R.append([bm.verts.new((s*w,y,z+fold*abs(s)*w)) for s in(-1,-.5,0,.5,1)])
    for a,b in zip(R,R[1:]):
        for k in range(4): bm.faces.new((a[k],a[k+1],b[k+1],b[k]))
    me=bpy.data.meshes.new('f'); bm.to_mesh(me); bm.free(); ob=link(me); m=ob.modifiers.new('t','SOLIDIFY'); m.thickness=.0012; return ob
def foliage(it,at,L,n,W,seed=1,droop=.6,col='#4f7a3f',up=.5):
    r=random.Random(seed)
    for k in range(n):
        a=k*137.5+r.uniform(-15,15); e=r.uniform(.15,1); l=L*r.uniform(.7,1.15); c=hexc(col); q=r.uniform(.8,1.2); h='#%02x%02x%02x'%tuple(int(min(1,x*q)*255) for x in c)
        o=place(leafmesh(l,W*r.uniform(.8,1.15),droop*r.uniform(.6,1.2)),(at[0],at[1],at[2]),(90*up*(1.35-e)+10,0,a)); it.add(o,'leaf',h,edge=.2,smooth=70)
@item(kind='floor',w=1.24,d=.44,h=.74,cat='store',A='#8a4f2d',B='#d9cfb8',tops=[[-.58,-.19,.58,.19,.74]],mount=.74,rest=[[.0,0,'hard'],[-.4,0,'hard']])
def sideboard(it):
    it.edge=.10
    it.add(box(1.24,.44,.022,(0,0,.718),bev=.005),'wood','A'); it.add(box(1.24,.44,.022,(0,0,.17),bev=.005),'wood','A')
    for x in(-.609,.609): it.add(box(.022,.44,.55,(x,0,.18),bev=.004),'wood','A')
    it.add(box(1.2,.01,.53,(0,.20,.19),bev=0),'wood',('A',.8))
    for x in(-.40,0,.40): it.add(box(.392,.02,.518,(x,-.205,.196),bev=.003),'wood' if x else 'wood','A' if x else 'B',grain=0)
    for x in(-.24,.24,-.04): it.add(lathe([(0,0),(.007,0),(.006,.010),(.015,.016),(.015,.022),(0,.025)],14,(x,-.214,.46),(90,0,0)),'brass','#c79a52')
    for x in(-.52,.52):
        for y in(-.15,.15): leg(it,x,y,.17,.019,.012,col='A',lean=5)
@item(kind='floor',w=1.02,d=.58,h=1.98,cat='store',A='#8da39a',B='#c79a52')
def wardrobe(it):
    it.edge=.13
    it.add(box(1.0,.55,1.86,(0,.01,.08),bev=.006),'paint','A'); it.add(box(1.03,.59,.045,(0,0,1.94),bev=.012,seg=3),'paint','A'); it.add(box(.98,.53,.08,(0,.02,0),bev=.004),'paint',('A',.85))
    for s in(-1,1):
        it.add(box(.485,.022,1.80,(s*.2465,-.276,.115),bev=.004),'paint','A')
        for z,h in((.20,.62),(.90,.93)):
            for q in(-1,1): it.add(box(.012,.010,h,(s*.2465+q*.185,-.290,z),bev=.004),'paint',('A',.94))
            for q in(0,h): it.add(box(.382,.010,.012,(s*.2465,-.290,z+q-.006),bev=.004),'paint',('A',.94))
        it.add(tube([(s*.035,-.29,.98),(s*.035,-.318,.99),(s*.035,-.318,1.11),(s*.035,-.29,1.12)],.006,8),'brass','B')
@item(kind='floor',w=.46,d=.40,h=.50,cat='store',A='#e2b657',B=OAK,tops=[[-.2,-.17,.2,.17,.50]],mount=.50,rest=[[0,0,'hard']])
def bedside(it):
    it.add(box(.46,.40,.024,(0,0,.476),bev=.008,seg=3),'wood','B'); it.add(box(.42,.36,.15,(0,0,.326),bev=.004),'paint','A'); drawer(it,.396,.122,(0,-.186,.340)); it.add(box(.38,.32,.018,(0,0,.14),bev=.005),'wood','B')
    for x in(-.185,.185):
        for y in(-.15,.15): leg(it,x,y,.33,.016,.012,col='B')
    for k,(w,c) in enumerate(((.22,'#34435e'),(.2,'#d88f78'))): it.add(box(w,.15,.024,(.02,0,.158+.025*k),(0,0,6-9*k),bev=.002,seg=1),'card',c)
@item(kind='floor',w=.42,d=.42,h=1.56,cat='light',A='#f0e4c8',B='#c79a52',lamp=[0,1.40,0,1.0],solid=[[-.13,-.13,.13,.13]],round=1)
def floorlamp(it):
    it.add(lathe([(0,0),(.135,0),(.14,.004),(.14,.016),(.13,.022),(.02,.026),(0,.026)],36),'brass','B'); it.add(cyl(.009,1.30,(0,0,.02)),'brass','B')
    it.add(lathe([(.20,1.24),(.205,1.24),(.150,1.56),(.146,1.56),(.196,1.245),(.20,1.24)],44),'shade','A'); it.add(lathe([(0,1.33),(.02,1.335),(.034,1.37),(.03,1.41),(.012,1.44),(0,1.44)],18),'glow','#ffe2b0')
    for a in range(3): it.add(tube([(0,0,1.50),(.152*math.cos(a*2.09),.152*math.sin(a*2.09),1.52)],.0025,6,poly=True),'brass','B')
    it.add(cyl(.006,.20,(0,0,1.30)),'brass','B')
@item(kind='top',w=.26,d=.26,h=.40,cat='light',A='#d0533b',B='#efe8da',lamp=[0,.31,0,.62],round=1)
def tablelamp(it):
    it.add(lathe([(0,0),(.062,0),(.068,.008),(.060,.03),(.036,.06),(.040,.095),(.060,.125),(.055,.155),(.024,.180),(.012,.19),(.012,.23),(0,.23)],34),'ceramic','A')
    it.add(lathe([(.055,.395),(.09,.385),(.122,.34),(.132,.27),(.130,.225),(.126,.225),(.128,.27),(.118,.337),(.088,.380),(.055,.39),(.055,.395)],44),'shade','B'); it.add(lathe([(0,.25),(.02,.255),(.03,.285),(.022,.315),(0,.325)],16),'glow','#ffe2b0')
@item(kind='ceiling',w=.48,d=.48,h=.62,cat='light',A='#f7f1e3',B='#23211f',lamp=[0,-.46,0,1.15],round=1)
def lantern(it):
    pts=[]; n=40
    for i in range(n+1): t=i/n; a=-1.28+2.56*t; pts.append((.24*math.cos(a)*(1+.022*math.cos(t*n/2*math.pi)),-.46+.215*math.sin(a)/math.sin(1.28)))
    it.add(lathe(pts,48),'shade','A',smooth=60); it.add(cyl(.004,.27,(0,0,-.27)),'paint','B'); it.add(lathe([(0,-.03),(.045,-.028),(.05,0),(0,0)],24),'paint','B')
    for z in(-.245,-.677): it.add(tube([(.071*math.cos(k*.524),.071*math.sin(k*.524),z) for k in range(12)],.0035,6,cyclic=True),'paint','B')
def rugtuft(x,y): return .0025*(math.sin(x*61+3*math.sin(y*17))+math.sin(y*67+3*math.sin(x*13)))
@item(kind='rug',w=1.5,d=1.5,h=.014,cat='floor',A='#e8a99a',B='#6a2a35',round=1,rest=[[0,.1,'floor']])
def ruground(it):
    for q,c in(([(0,.013)]+[(.06*k,.013) for k in range(1,8)]+[(.44,.013)],'A'),([(.44,.013),(.50,.013),(.56,.013),(.60,.013)],'B'),([(.60,.013),(.66,.013),(.72,.013),(.745,.010),(.75,.004),(.75,0)],'A')): it.add(lathe(q[::-1],72),'rug',c,grain=0)
@item(kind='rug',w=2.1,d=1.4,h=.014,cat='floor',A='#e7d9bb',B='#34435e',rest=[[0,0,'floor'],[.6,.2,'floor']])
def rugrect(it):
    it.edge=.16
    def cell(x0,y0,x1,y1,c): it.add(box(x1-x0,y1-y0,.013,((x0+x1)/2,(y0+y1)/2,0),bev=0),'rug',c,grain=0)
    it.add(box(2.1,1.4,.013,(0,0,0),bev=.005),'rug','A',grain=0)
    for s in(-1,1):
        it.add(box(1.90,.045,.0136,(0,s*.60,0),bev=.0005),'rug','B',grain=0); it.add(box(.045,1.245,.0136,(s*.93,0,0),bev=.0005),'rug','B',grain=0)
        for k in range(46): it.add(tube([(s*1.045,-.68+k*.0302,.006),(s*1.10,-.68+k*.0302+rng.uniform(-.008,.008),.003)],.004,4,poly=True),'rug','A',edge=.2)
    for i in range(5):
        for j in range(3):
            x,y=-.64+.32*i,-.34+.34*j; o=box(.17,.17,.0138,(x,y,0),(0,0,45),bev=.0005); it.add(o,'rug','B' if (i+j)%2 else ('A',.86),grain=0)
@item(kind='floor',w=.70,d=.70,h=1.15,cat='green',A='#e9e2d2',B='#4f7a3f',round=1,solid=[[-.17,-.17,.17,.17]])
def monstera(it):
    it.add(lathe([(0,0),(.125,0),(.135,.008),(.165,.24),(.172,.27),(.168,.28),(.155,.278),(.150,.25),(0,.25)],44),'ceramic','A'); it.add(lathe([(.152,.252),(.10,.258),(0,.262)],30),'soil','#3a2a20'); r=random.Random(9)
    for k in range(13):
        a=k*137.5+r.uniform(-12,12); el=r.uniform(.18,1); R=.10+.24*(1-el*.6); H=.40+.62*el; ca,sa=math.cos(math.radians(a)),math.sin(math.radians(a)); q=(R*ca,R*sa,H)
        it.add(tube([(.03*ca,.03*sa,.255),(.05*ca,.05*sa,.25+(H-.25)*.6),q],.0055,6,taper=[1.2,1,.6]),'leaf',('B',.95),edge=.2)
        S=r.uniform(.15,.21)*(1.1-.2*el); bm=bmesh.new(); nn=22; ring=[]; mid=[]
        for i in range(nn+1):
            t=i/nn; w=S*.92*math.sin(math.pi*min(1,.10+.90*t)**.80)**.75*(1.0-.12*t); cut=1-.58*max(0,math.sin(t*math.pi*7.2-.4))**6*(.15<t<.9); y=S*1.9*t-.25*S; z=-.55*S*t*t+.02; L=[]
            for s in(-1,-.75,-.45,0,.45,.75,1):
                ww=w*s; 
                if abs(s)>.5: ww=w*(math.copysign(.45,s)+(s-math.copysign(.45,s))*cut)
                L.append(bm.verts.new((ww,y+(abs(s)**2)*(-.22*S if t<.25 else .02),z-.18*abs(ww)+.10*abs(ww)*(abs(s)<.5))))
            ring.append(L)
        for p,q2 in zip(ring,ring[1:]):
            for i in range(6): bm.faces.new((p[i],p[i+1],q2[i+1],q2[i]))
        me=bpy.data.meshes.new('m'); bm.to_mesh(me); bm.free(); o=link(me); m=o.modifiers.new('t','SOLIDIFY'); m.thickness=.0015; place(o,q,(r.uniform(-8,26)-14*(1-el),r.uniform(-12,12),a-90)); it.add(o,'leaf',('B',r.uniform(.82,1.18)),edge=.2,smooth=70)
@item(kind='top',w=.22,d=.22,h=.30,cat='green',A='#d0533b',B='#5b8a4a',round=1)
def plant(it):
    it.add(lathe([(0,0),(.048,0),(.052,.004),(.066,.095),(.072,.097),(.072,.115),(.064,.115),(.06,.10),(0,.10)],32),'ceramic','A'); it.add(lathe([(.062,.102),(0,.106)],20),'soil','#3a2a20'); foliage(it,(0,0,.10),.16,22,.024,seed=2,droop=.7,up=.62)
@item(kind='top',w=.16,d=.16,h=.36,cat='green',A='#efe8da',B='#e8a99a',round=1)
def flowers(it):
    P=[(.036,.001),(.043,.012),(.056,.05),(.052,.10),(.029,.138),(.022,.160),(.024,.172),(.030,.18)]; from scipy.interpolate import PchipInterpolator as C; import numpy as np
    f=C([z for r,z in P],[r for r,z in P]); V=[(float(f(z)),float(z)) for z in np.linspace(.001,.18,30)]
    it.add(lathe([(0,0),(.033,0)]+V+[(.027,.1815),(.024,.178),(.018,.165),(0,.12)],40),'ceramic','A',smooth=60); r=random.Random(3)
    for k in range(7):
        a=k*137.5; R=r.uniform(.02,.085); H=r.uniform(.26,.36); ca,sa=math.cos(math.radians(a)),math.sin(math.radians(a)); it.add(tube([(0,0,.12),(.012*ca,.012*sa,.2),(R*ca,R*sa,H)],.0018,5),'leaf','#5b7a45',edge=.2)
        for ring,n,l,w,up in((0,6,.030,.013,.45),(1,6,.024,.011,.85),(2,4,.015,.008,1.3)):
            for j in range(n): it.add(place(leafmesh(l,w,-.5,.25,4),(R*ca,R*sa,H-.004),(up*50,0,j*360/n+ring*25+k*11)),'card',('B',1.08-.10*ring+r.uniform(-.05,.05)),edge=.2,smooth=70)
        it.add(lathe([(0,0),(.006,.002),(.007,.006),(0,.010)],10,(R*ca,R*sa,H-.002)),'soil','#d8a94a')
    for k in range(6): it.add(place(leafmesh(.07,.012,.4),(0,0,.17),(48,0,k*61)),'leaf','#5b7a45',edge=.2)
@item(kind='wall',w=.62,d=.05,h=1.50,cat='wall',A=OAK,at=0,A2=1)
def mirror(it):
    def arch(r,h,n=22): return [(-r,0),(r,0)]+[(r*math.cos(math.pi*k/n),h-r+r*math.sin(math.pi*k/n)) for k in range(n+1)]
    P=arch(.295,1.48); it.add(tube([(x,-.018,z+.012) for x,z in P],.014,8,poly=True,cyclic=True),'wood','A'); bm=bmesh.new(); bm.faces.new([bm.verts.new((x,-.016,z+.012)) for x,z in arch(.288,1.474)]); me=bpy.data.meshes.new('m'); bm.normal_update(); 
    for f in bm.faces:
        if f.normal.y>0: f.normal_flip()
    bm.to_mesh(me); bm.free(); it.add(link(me),'mirror','#ffffff',edge=.12); it.add(box(.54,.008,1.2,(0,-.004,.05),bev=0),'card','#8a7a66',edge=.3)
def frame(it,w,h,fc,prints):
    for x in(-w/2+.010,w/2-.010): it.add(box(.020,.024,h,(x,-.012,-h/2),bev=.002,seg=1),'wood',fc)
    for z in(-h/2,h/2-.020): it.add(box(w-.04,.024,.020,(0,-.012,z),bev=.002,seg=1),'wood',fc)
    it.add(box(w-.036,.006,h-.036,(0,-.006,-h/2+.018),bev=0),'card','#f5f1e8')
    for o,c in prints: it.add(o,'print',c,edge=.05)
def disc(r,x,z,y,sx=1,sz=1,a0=0,a1=360,n=30):
    bm=bmesh.new(); V=[bm.verts.new((x+sx*r*math.cos(math.radians(a0+(a1-a0)*k/n)),y,z+sz*r*math.sin(math.radians(a0+(a1-a0)*k/n)))) for k in range(n+(a1-a0<360))]; f=bm.faces.new(V[::-1] if True else V); bm.normal_update()
    if f.normal.y>0: f.normal_flip()
    me=bpy.data.meshes.new('d'); bm.to_mesh(me); bm.free(); return link(me)
@item(kind='wall',w=.50,d=.03,h=.70,cat='wall',A='#d0533b',B='#23211f',at=1.50)
def printsun(it): frame(it,.50,.70,'B',[(disc(.135,0,.08,-.0100),'A'),(disc(.17,-.02,-.20,-.0104,1,.62,0,180),'#2f4b46'),(disc(.12,.10,-.20,-.0108,1,.5,0,180),'#e2b657'),(box(.40,.0008,.012,(0,-.0104,-.215),bev=0),'#23211f')])
@item(kind='wall',w=.42,d=.03,h=.42,cat='wall',A='#34435e',B=OAK,at=1.55)
def printpet(it): frame(it,.42,.42,'B',[(disc(.105,0,-.035,-.0100,1.05,.9),'A'),(disc(.045,-.072,.055,-.0100,.8,1.25),'A'),(disc(.045,.072,.055,-.0100,.8,1.25),'A'),(disc(.013,-.04,-.02,-.0106),'#f5f1e8'),(disc(.013,.04,-.02,-.0106),'#f5f1e8'),(disc(.012,0,-.055,-.0106,1.3,.8),'#e8a99a')])
@item(kind='wall',w=.80,d=.22,h=.26,cat='wall',A=OAK,B='#c79a52',at=1.35,tops=[[-.38,.01,.38,.19,.0]],shelf=1,mount=0,rest=[[0,.10,'perch']])
def shelf(it):
    it.add(box(.80,.20,.026,(0,-.10,-.026),bev=.004),'wood','A')
    for x in(-.28,.28): it.add(tube([(x,-.004,-.17),(x,-.004,-.034),(x,-.17,-.034)],.006,8,poly=True),'brass','B'); it.add(tube([(x,-.006,-.15),(x,-.15,-.036)],.004,8,poly=True),'brass','B')
@item(kind='floor',w=.56,d=.50,h=1.36,cat='pet',A='#d9cfb8',B=OAK,rest=[[.0,.0,'perch']],levels=[[-.12,.02,.50],[.10,.0,1.30]],mount=1.30)
def cattree(it):
    it.add(box(.56,.50,.035,(0,0,0),bev=.012,seg=3),'wood','B')
    def post(x,y,z0,z1):
        r=.040; n=int((z1-z0)/.012); it.add(lathe([(r+.0022*math.cos(k*math.pi),z0+(z1-z0)*k/(2*n)) for k in range(2*n+1)],18,(x,y,0)),'wicker','#c9ab7c',edge=.2,smooth=60)
    post(-.15,.02,.035,.48); post(.16,.0,.035,1.25)
    it.add(lathe([(0,.455),(.17,.455),(.18,.465),(.18,.478),(.17,.487),(0,.487)],36,(-.12,.02,0)),'wood','B'); it.add(lathe([(0,.487),(.155,.487),(.17,.497),(.165,.510),(.14,.513),(0,.507)],36,(-.12,.02,0)),'plush','A')
    it.add(lathe([(0,1.245),(.13,1.245),(.195,1.262),(.215,1.30),(.215,1.345),(.200,1.362),(.180,1.352),(.172,1.322),(.14,1.302),(0,1.298)],40,(.09,.0,0)),'plush','A')
    it.add(tube([(-.03,-.11,.465),(-.03,-.115,.40),(-.03,-.112,.36)],.0015,5),'card','#6a2a35'); it.add(lathe([(0,.315),(.016,.32),(.022,.338),(.016,.356),(0,.36)],14,(-.03,-.112,0)),'boucle','#d0533b')
@item(kind='floor',w=.64,d=.64,h=.17,cat='pet',A='#e8dcc6',B='#e8a99a',rest=[[0,0,'soft']],mount=.07,round=1)
def petbed(it):
    n=40; bm=bmesh.new(); R=[]
    for k in range(n):
        a=2*math.pi*k/n; dip=1-.42*math.exp(-((math.sin((a+math.pi/2)/2))/.22)**2); rr=.082*(1+.05*math.sin(a*9)+.03*math.sin(a*17+1)); R.append([bm.verts.new(((.235+rr*math.cos(b))*math.cos(a),(.235+rr*math.cos(b))*math.sin(a),max(.002,(.080+.086*math.sin(b))*dip))) for b in [2*math.pi*j/16 for j in range(16)]])
    for i in range(n):
        for j in range(16): bm.faces.new((R[i][j],R[(i+1)%n][j],R[(i+1)%n][(j+1)%16],R[i][(j+1)%16]))
    me=bpy.data.meshes.new('d'); bm.to_mesh(me); bm.free(); it.add(link(me),'plush','A',smooth=80); it.add(lathe([(.21,.045),(.17,.062),(.10,.068),(0,.066)],36),'plush','B',smooth=80)
@item(kind='floor',w=.44,d=.24,h=.07,cat='pet',A='#6f93a8',B=OAK,feed=1)
def bowls(it):
    it.add(box(.44,.22,.014,(0,0,0),bev=.006,seg=3),'wood','B')
    for x in(-.105,.105): it.add(lathe([(0,.014),(.066,.014),(.078,.020),(.072,.058),(.068,.062),(.063,.058),(.058,.030),(0,.026)],36,(x,0,0)),'ceramic','A')
    it.add(lathe([(.060,.050),(0,.050)],30,(.105,0,0)),'water','#dfeef2'); r=random.Random(8)
    for k in range(70): a=k*2.4; q=.050*math.sqrt(k/70); it.add(lathe([(0,0),(.0055,.001),(.0055,.004),(0,.0055)],7,(-.105+q*math.cos(a),q*math.sin(a),.036+.012*(1-k/70)),(r.uniform(-40,40),r.uniform(-40,40),0)),'soil',r.choice(['#8a5a34','#a56a3a','#6f4527']),edge=.2)
@item(kind='floor',w=.12,d=.12,h=.11,cat='pet',A='#d0533b',B='#efe8da',round=1,solid=[],toy=1)
def ball(it):
    pts=[(.055*math.sin(math.pi*k/22),.055-.055*math.cos(math.pi*k/22)) for k in range(23)]; it.add(lathe([(r*.955,.055+(z-.055)*.955) for r,z in pts],28),'linen',('A',.62),smooth=80)
    for b in range(7):
        ax=(b*67%180,b*103%180,0)
        for t in range(5):
            h=(t-2)*.0084; R=math.sqrt(.0545**2-h*h); it.add(place(tube([(R*math.cos(k*.7854),R*math.sin(k*.7854),h) for k in range(8)],.0040,4,cyclic=True),(0,0,.055),ax),'linen',('A',.90+.035*((b*3+t)%5)),edge=.3,smooth=80)
@item(kind='floor',w=.52,d=.52,h=.40,cat='rest',A='#d8a94a',B='#efe8da',round=1,rest=[[0,0,'soft']],mount=.38)
def pouf(it):
    n=48; bm=bmesh.new(); R=[]; pr=[(.0,.0),(.17,.0),(.225,.03),(.255,.12),(.262,.20),(.250,.29),(.215,.355),(.14,.385),(.04,.383),(0,.378)]
    for r,z in pr: R.append([bm.verts.new((max(r,.0005)*(1+.022*abs(math.sin(8*math.pi*k/n))-.014)*math.cos(2*math.pi*k/n),max(r,.0005)*(1+.022*abs(math.sin(8*math.pi*k/n))-.014)*math.sin(2*math.pi*k/n),z)) for k in range(n)])
    for a,b in zip(R,R[1:]):
        for k in range(n): bm.faces.new((a[k],a[(k+1)%n],b[(k+1)%n],b[k]))
    me=bpy.data.meshes.new('d'); bm.to_mesh(me); bm.free(); o=link(me); m=o.modifiers.new('s','SUBSURF'); m.levels=1; upd(); it.add(o,'knit','A',smooth=80)
@item(kind='top',w=.24,d=.18,h=.10,cat='small',A='#6a2a35',B='#e7d9bb')
def books(it):
    for k,(w,d,h,c,r) in enumerate(((.23,.165,.030,'A',2),(.21,.155,.022,'B',-5),(.19,.14,.026,'#8fa6a3',7))):
        z=[0,.030,.052][k]
        it.add(box(w,d,.0025,(0,0,z),(0,0,r),bev=.0008,seg=1),'card',c); it.add(box(w,d,.0025,(0,0,z+h-.0025),(0,0,r),bev=.0008,seg=1),'card',c); it.add(box(w-.008,d-.010,h-.005,(0,-.002,z+.0025),(0,0,r),bev=0),'card','#f3ecdc'); q=math.radians(r); it.add(box(w,.003,h,(-math.sin(q)*(d/2-.001),math.cos(q)*(d/2-.001),z),(0,0,r),bev=.0008,seg=1),'card',c)
@item(kind='top',w=.12,d=.10,h=.09,cat='small',A='#8fb0a8',B='#3a2318',round=1)
def mug(it):
    it.add(lathe([(0,0),(.032,0),(.037,.004),(.040,.02),(.040,.080),(.0385,.083),(.036,.080),(.036,.012),(0,.010)],32),'ceramic','A'); it.add(lathe([(.0365,.068),(0,.068)],24),'water','B'); it.add(tube([(.036,0,.066),(.062,0,.068),(.064,0,.034),(.036,0,.022)],.0055,8),'ceramic','A')
@item(kind='top',w=.40,d=.34,h=.16,cat='small',A='#8a4f2d',B='#23211f')
def records(it):
    it.add(box(.40,.34,.075,(0,0,.012),bev=.010,seg=3),'wood','A')
    for x in(-.16,.16):
        for y in(-.13,.13): it.add(cyl(.016,.014,(x,y,0)),'paint',BLACK)
    pr=[(0,.092),(.05,.092),(.0505,.0935)]+[(.052+.0021*k,.0935+.0004*(k%2)) for k in range(42)]+[(.146,.0935),(.148,.090),(.0,.089)]; it.add(lathe(pr[::-1],60,(-.035,0,0)),'paint','B',smooth=20,edge=.3); it.add(lathe([(.049,.0945),(0,.0945)],36,(-.035,0,0)),'card','#d0533b'); it.add(cyl(.003,.014,(-.035,0,.09)),'metal','#c9c9c9')
    it.add(cyl(.020,.026,(.155,.10,.087)),'metal','#c9c9c9'); it.add(tube([(.155,.10,.112),(.150,.0,.114),(.110,-.075,.103)],.0035,8),'metal','#c9c9c9'); it.add(box(.022,.030,.010,(.105,-.083,.095),(0,0,-28),bev=.002),'paint',BLACK)
    for y in(-.12,-.085): it.add(cyl(.011,.012,(.165,y,.087)),'brass','#c79a52')
@item(kind='top',w=.09,d=.09,h=.10,cat='light',A='#efe8da',B='#e8a99a',lamp=[0,.085,0,.16],round=1)
def candle(it):
    it.add(lathe([(0,0),(.036,0),(.040,.004),(.040,.075),(.038,.077),(.036,.075),(.036,.062),(0,.060)],30),'ceramic','A'); it.add(cyl(.0012,.012,(0,0,.060)),'soil','#23211f'); it.add(lathe([(0,.070),(.004,.074),(.0055,.080),(.003,.090),(0,.098)],12),'glow','#ffc36a')
@item(kind='wall',w=1.6,d=.06,h=.26,cat='light',A='#23211f',B='#ffd9a0',at=2.12,lamp=[0,-.10,.10,.5])
def stringlights(it):
    f=lambda t:(-.8+1.6*t,-.022,-.17*(1-(abs(2*(t*2%1)-1))**2)); it.add(tube([f(k/24) for k in range(25)],.0022,5,poly=True),'paint','A',edge=.2)
    for k in range(12): x,y,z=f((k+.5)/12); it.add(cyl(.007,.018,(x,y,z-.020)),'paint','A',edge=.2); it.add(lathe([(0,-.052),(.010,-.048),(.0155,-.034),(.011,-.018),(0,-.016)],14,(x,y,z)),'glow','B')
    for x in(-.8,0,.8): it.add(cyl(.005,.03,(x,-.001,0),(90,0,0)),'brass','#c79a52')
def blob(r,at,sc=(1,1,1),rot=(0,0,0),seg=26):
    k=16; return place(lathe([(r*math.sin(math.pi*i/k),-r*math.cos(math.pi*i/k)) for i in range(k+1)],seg),at,rot,sc)
def softtoy(it,ears):
    P=lambda o,c='A',m='plush':it.add(o,m,c,smooth=85,edge=.05)
    P(blob(.082,(0,.005,.085),(1,.88,1.05))); P(blob(.058,(0,-.028,.082),(.98,.86,1.0)),'B')
    P(blob(.074,(0,-.004,.222),(1.06,.94,.94))); P(blob(.032,(0,-.060,.205),(1.15,.80,.82)),'B')
    for s in(-1,1):
        P(blob(.034,(s*.052,-.078,.034),(.92,1.75,.95),(8,0,s*20))); P(blob(.026,(s*.074,-.136,.045),(1,.42,1.12),(0,0,s*20)),'B')
        P(blob(.026,(s*.086,-.028,.122),(.88,.95,1.95),(-20,-s*26,0)))
        if ears=='bear': P(blob(.028,(s*.058,.0,.284),(1,.55,1))); P(blob(.019,(s*.058,-.011,.283),(1,.42,1)),'B')
        else: P(blob(.024,(s*.034,.006,.345),(1.0,.48,3.1),(6,s*9,0))); P(blob(.015,(s*.034,-.0055,.342),(1.0,.36,3.5),(6,s*9,0)),'B')
        it.add(blob(.0078,(s*.030,-.066,.232),(1,.7,1.1),seg=14),'ceramic','#1e1a1c',smooth=85)
    it.add(blob(.0095,(0,-.0855,.213),(1.3,.7,.85),seg=14),'ceramic','#3a2226' if ears=='bear' else '#c9776f',smooth=85)
    if ears=='bear':
        it.add(tube([(.058*math.cos(a*math.pi/6),.052*math.sin(a*math.pi/6)-.002,.158) for a in range(12)],.0085,8,cyclic=True),'linen','#d0533b',edge=.05); it.add(blob(.012,(0,-.060,.156),(1,.7,1)),'linen','#d0533b')
        for s in(-1,1): it.add(blob(.017,(s*.024,-.061,.155),(1.35,.5,.95),(0,s*14,0)),'linen','#d0533b',smooth=85)
@item(kind='top',w=.20,d=.24,h=.32,cat='small',A='#b98a57',B='#e8d3ae')
def teddy(it): softtoy(it,'bear')
@item(kind='top',w=.20,d=.24,h=.42,cat='small',A='#f1ece0',B='#e8a99a')
def bunny(it): softtoy(it,'hare')
