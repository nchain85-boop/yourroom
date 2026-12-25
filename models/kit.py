"""A small modelling kit on top of Blender. Each part becomes triangles with a colour, a material and wood-grain-aware texture coordinates."""
import bpy,bmesh,math,random
import numpy as np
from mathutils import Vector,Matrix,Euler
MATS=['plaster','wood','linen','boucle','leather','paint','metal','brass','ceramic','glass','plush','leaf','knit','card','glow','soil','mirror','rug','wicker','twill','water','print','shade']
rng=random.Random(5)
def hexc(h): h=h.lstrip('#'); return tuple(int(h[i:i+2],16)/255 for i in(0,2,4))
class Item:
    def __init__(s): s.parts=[]; s.edge=.085
    def add(s,ob,mat,col,grain=None,smooth=35,edge=None,keep=False):
        """col: '#hex' fixed, 'A'/'B' the owner's colours, or ('A',.8) for a darker shade of it."""
        edge=edge or s.edge; dg=bpy.context.evaluated_depsgraph_get(); me=bpy.data.meshes.new_from_object(ob.evaluated_get(dg),depsgraph=dg); me.transform(ob.matrix_world)
        if ob.matrix_world.determinant()<0: me.flip_normals()
        bm=bmesh.new(); bm.from_mesh(me); bmesh.ops.triangulate(bm,faces=bm.faces)
        for _ in range(9):
            E=[e for e in bm.edges if e.calc_length()>edge]
            if not E: break
            bmesh.ops.subdivide_edges(bm,edges=E,cuts=1,use_grid_fill=False); bmesh.ops.triangulate(bm,faces=bm.faces)
        bm.normal_update(); bm.verts.ensure_lookup_table(); th=math.radians(smooth)
        F=list(bm.faces); fn=[f.normal.copy() for f in F]; ar=[f.calc_area() for f in F]
        P=[];N=[];UV=[];I=[];key={}; co=np.array([v.co[:] for v in bm.verts]); lo,hi=co.min(0),co.max(0)
        g=grain if grain is not None else int(np.argmax(hi-lo)); off=(rng.random()*3,rng.random()*3)
        for f in F:
            if ar[f.index if f.index>=0 else 0]<0: continue
            n0=f.normal; ax=max(range(3),key=lambda i:abs(n0[i])); o=[i for i in range(3) if i!=ax]; v=g if g in o else o[1]; u=[i for i in o if i!=v][0]; t=[]
            for l in f.loops:
                vt=l.vert; n=Vector((0,0,0))
                for h in vt.link_faces:
                    if h.normal.angle(n0,0)<th: n+=h.normal*h.calc_area()
                n=n.normalized() if n.length>1e-12 else n0
                k=(vt.index,ax,round(n.x,2),round(n.y,2),round(n.z,2)); i=key.get(k)
                if i is None: i=key[k]=len(P); P.append(vt.co[:]); N.append(n[:]); UV.append((vt.co[u]+off[0],vt.co[v]+off[1]))
                t.append(i)
            if len(set(t))==3: I.append(t)
        bm.free()
        if isinstance(col,tuple): slot,k=col; c=(k/2,k/2,k/2)
        elif col in('A','B'): slot,c=col,(.5,.5,.5)
        else: slot,c=None,hexc(col)
        s.parts.append(dict(p=np.array(P),n=np.array(N),uv=np.array(UV),i=np.array(I),c=c,s={None:0,'A':1,'B':2}[slot],m=MATS.index(mat)))
        if not keep: bpy.data.objects.remove(ob)
        return s
    def pack(s):
        o=0; P,N,U,I,C=[],[],[],[],[]
        for q in s.parts:
            n=len(q['p']); P.append(q['p']);N.append(q['n']);U.append(q['uv']);I.append(q['i']+o);o+=n; C.append(np.tile([*q['c'],q['s'],q['m']],(n,1)))
        # Blender is z up, facing -y; the page is y up, facing +z
        f=lambda a:np.c_[a[:,0],a[:,2],-a[:,1]]
        return f(np.vstack(P)),f(np.vstack(N)),np.vstack(U),np.vstack(I),np.vstack(C)
def link(me,name='o'): ob=bpy.data.objects.new(name,me); bpy.context.scene.collection.objects.link(ob); return ob
def upd(): bpy.context.view_layer.update()
def place(ob,at=(0,0,0),rot=(0,0,0),scale=(1,1,1)): ob.matrix_world=Matrix.Translation(at)@Euler([math.radians(a) for a in rot]).to_matrix().to_4x4()@Matrix.Diagonal((*scale,1)); upd(); return ob
def box(w,d,h,at=(0,0,0),rot=(0,0,0),bev=.006,seg=2,taper=None):
    """at: middle of the bottom."""
    bm=bmesh.new(); bmesh.ops.create_cube(bm,size=1); 
    for v in bm.verts: 
        v.co=Vector((v.co.x*w,v.co.y*d,(v.co.z+.5)*h))
        if taper and v.co.z<h*.5: v.co.x*=taper; v.co.y*=taper
    me=bpy.data.meshes.new('b'); bm.to_mesh(me); bm.free(); ob=link(me)
    if bev: m=ob.modifiers.new('b','BEVEL'); m.width=min(bev,.49*min(w,d,h)); m.segments=seg; m.limit_method='NONE'
    return place(ob,at,rot)
def lathe(pts,seg=32,at=(0,0,0),rot=(0,0,0),scale=(1,1,1)):
    """pts: (radius,height) from bottom to top along the outside."""
    bm=bmesh.new(); R=[]
    for r,z in pts:
        R.append([bm.verts.new((max(r,1e-5)*math.cos(2*math.pi*k/seg),max(r,1e-5)*math.sin(2*math.pi*k/seg),z)) for k in range(seg)])
    for a,b in zip(R,R[1:]):
        for k in range(seg): bm.faces.new((a[k],a[(k+1)%seg],b[(k+1)%seg],b[k]))
    bmesh.ops.remove_doubles(bm,verts=bm.verts,dist=2e-5); me=bpy.data.meshes.new('l'); bm.to_mesh(me); bm.free(); return place(link(me),at,rot,scale)
def cyl(r,h,at=(0,0,0),rot=(0,0,0),r2=None,bev=.003,seg=28):
    r2=r if r2 is None else r2; b=min(bev,r*.4,h*.4); return lathe([(0,0),(r-b,0),(r-b*.3,b*.3),(r,b),(r2,h-b),(r2-b*.3,h-b*.3),(r2-b,h),(0,h)],seg,at,rot)
def tube(pts,r=.01,seg=10,at=(0,0,0),rot=(0,0,0),cyclic=False,res=6,taper=None,poly=False):
    cu=bpy.data.curves.new('t','CURVE'); cu.dimensions='3D'; cu.bevel_depth=r; cu.bevel_resolution=max(1,seg//4); cu.use_fill_caps=True; cu.resolution_u=res
    sp=cu.splines.new('POLY' if poly else 'NURBS'); sp.points.add(len(pts)-1)
    for i,(q,p) in enumerate(zip(sp.points,pts)): q.co=(*p,1); q.radius=taper[i] if taper else 1
    sp.use_cyclic_u=cyclic
    if not poly: sp.order_u=min(4,len(pts)); sp.use_endpoint_u=not cyclic
    ob=bpy.data.objects.new('t',cu); bpy.context.scene.collection.objects.link(ob); return place(ob,at,rot)
def grid(w,d,nx,ny,at=(0,0,0),f=None):
    bm=bmesh.new(); V=[[bm.verts.new((w*(i/nx-.5),d*(j/ny-.5),0)) for i in range(nx+1)] for j in range(ny+1)]
    for j in range(ny):
        for i in range(nx): bm.faces.new((V[j][i],V[j][i+1],V[j+1][i+1],V[j+1][i]))
    if f:
        for v in bm.verts: v.co=Vector(f(*v.co))
    me=bpy.data.meshes.new('g'); bm.to_mesh(me); bm.free(); return place(link(me),at)
def soft(w,d,h,at=(0,0,0),rot=(0,0,0),r=.06,puff=.02,n=10,wr=.004,seed=0,pipe=False):
    """An upholstered block: rounded, a little swollen, faintly uneven."""
    bm=bmesh.new(); bmesh.ops.create_cube(bm,size=2); bmesh.ops.subdivide_edges(bm,edges=bm.edges,cuts=n,use_grid_fill=True); H=Vector((w/2,d/2,h/2)); r=min(r,w/2*.98,d/2*.98,h/2*.98); rr=random.Random(seed); ph=[rr.random()*6 for _ in range(6)]
    for v in bm.verts:
        u=v.co.copy(); p=Vector((u.x*H.x,u.y*H.y,u.z*H.z)); q=Vector([max(-H[i]+r,min(H[i]-r,p[i])) for i in range(3)]); dn=p-q
        if dn.length>1e-9: p=q+dn.normalized()*r
        k=[1-abs(u[i])**2.4 for i in range(3)]; a=max(range(3),key=lambda i:abs(u[i])); b=[i for i in range(3) if i!=a]; s=1 if u[a]>0 else -1; p[a]+=s*puff*k[b[0]]*k[b[1]]*(1 if a!=2 or s>0 else .2)
        w_=wr*(math.sin(p.x*23+ph[0]+3*math.sin(p.y*9+ph[1]))+math.sin(p.y*27+ph[2]+3*math.sin(p.x*7+p.z*8+ph[3]))); p[a]+=s*w_*.6; v.co=p+Vector((0,0,H.z))
    me=bpy.data.meshes.new('s'); bm.to_mesh(me); bm.free(); ob=link(me); m=ob.modifiers.new('s','SUBSURF'); m.levels=0 if n>9 else 1; me.polygons.foreach_set('use_smooth',[True]*len(me.polygons)); return place(ob,at,rot)
def sim(ob,frames,colliders=(),pressure=None,quality=6,stiff=12,bend=.6,mass=.25,pins=None,shrink=0,friction=12,selfc=False,thick=.006):
    sc=bpy.context.scene
    for c in colliders: m=c.modifiers.new('c','COLLISION'); c.collision.thickness_outer=thick; c.collision.cloth_friction=friction
    m=ob.modifiers.new('cl','CLOTH'); s=m.settings; s.quality=quality; s.mass=mass; s.tension_stiffness=s.compression_stiffness=stiff; s.shear_stiffness=stiff*.5; s.bending_stiffness=bend; s.air_damping=2; s.shrink_min=shrink
    if pressure is not None: s.use_pressure=True; s.uniform_pressure_force=pressure; s.effector_weights.gravity=0
    if pins: s.vertex_group_mass=pins
    m.collision_settings.distance_min=thick; m.collision_settings.use_self_collision=selfc; m.collision_settings.self_distance_min=.004
    m.point_cache.frame_start=1; m.point_cache.frame_end=frames
    for f in range(1,frames+1): sc.frame_set(f)
    dg=bpy.context.evaluated_depsgraph_get(); me=bpy.data.meshes.new_from_object(ob.evaluated_get(dg),depsgraph=dg); mw=ob.matrix_world.copy(); bpy.data.objects.remove(ob); o=link(me); o.matrix_world=mw; upd(); sc.frame_set(1); return o
_pc={}
def pillow(w,d,puff=5.,seed=1,n=22):
    """Two sheets sewn at the edge and blown up, so the creases are real. Lies flat, middle at 0."""
    k=(w,d,puff,seed)
    if k not in _pc:
        bm=bmesh.new(); rr=random.Random(seed); nx=n; ny=max(6,round(n*d/w)); L=[]
        for s in(1,-1):
            V=[[None]*(nx+1) for _ in range(ny+1)]
            for j in range(ny+1):
                for i in range(nx+1):
                    x,y=i/nx*2-1,j/ny*2-1; e=max(abs(x),abs(y)); V[j][i]=bm.verts.new((w/2*x*(1-.03*(1-abs(y))),d/2*y*(1-.03*(1-abs(x))),0 if e>.999 else s*(.012+.004*rr.random())))
            for j in range(ny):
                for i in range(nx): q=(V[j][i],V[j][i+1],V[j+1][i+1],V[j+1][i]); bm.faces.new(q if s>0 else q[::-1])
        bmesh.ops.remove_doubles(bm,verts=bm.verts,dist=1e-5); me=bpy.data.meshes.new('p'); bm.to_mesh(me); bm.free(); ob=sim(link(me),26,pressure=puff,stiff=15,bend=.3,mass=.2)
        m=ob.modifiers.new('s','SUBSURF'); m.levels=1; dg=bpy.context.evaluated_depsgraph_get(); _pc[k]=bpy.data.meshes.new_from_object(ob.evaluated_get(dg),depsgraph=dg); bpy.data.objects.remove(ob)
    return link(_pc[k].copy())
