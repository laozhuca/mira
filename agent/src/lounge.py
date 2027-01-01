# Cloud Lounge: a cropped tee, sweatpants and the straps above their waistband. lounge.py in.json, writes wardrobe/lounge.bin.
# in.json holds rest shapes dumped in the browser: bone names and the inverses of the bind matrices, the body after all
# helper bones are in (pos = suitRest, normal, I, W, idx), and the top of Honey Linen (Tee, Collar), whose cut the tee starts from.
import json,sys,os,gzip,struct,numpy as np,scipy.sparse as sp
from scipy.spatial import cKDTree,ConvexHull
from scipy.ndimage import gaussian_filter,gaussian_filter1d
d=json.load(open(sys.argv[1]));N=d['names'];rng=np.random.default_rng(4)
OUT=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','wardrobe','lounge.bin')
sm=lambda x,a,b:(lambda t:t*t*(3-2*t))(np.clip((np.asarray(x,float)-a)/(b-a),0,1));mix=lambda a,b,t:a+(b-a)*t
def mesh(o): return np.array(o['pos']).reshape(-1,3)*1000,np.array(o['I'],int).reshape(-1,4),np.array(o['W']).reshape(-1,4),np.array(o['idx']).reshape(-1,3)
def full(I,W):
    a=np.zeros((len(I),len(N)),'f4');np.add.at(a,(np.arange(len(I))[:,None],I),W);return a
B,BI,BW,BF=mesh(d['body']);used,first=np.unique(B.round(1),axis=0,return_index=True);B0=B[first];BA=full(BI,BW)[first]
arm=BA[:,[i for i,n in enumerate(N) if any(k in n for k in('Arm','Hand','Turn','Half','Fore','Roll','Wrist'))]].sum(1)
def grid_noise(h,w,sy,sx): # tiles across
    a=gaussian_filter(rng.normal(size=(h,w)),(sy,sx),mode=('nearest','wrap'));return a/a.std()

# ---------------------------------------------------------------- sweatpants
TOP,BAND,CROTCH,CUFF,END=1066,1032,858,138,98
n,m=84,36 # points from the middle of the front round the side to the back, and back along the inside
trunk=(arm<.3)&(abs(B0[:,0])<215)
levels=np.arange(700,1150,6.);angles=np.linspace(0,np.pi,n);C=-24. # centre, front to back
R=[]
for y in levels: # convex outline of both legs or the hips at each height, the same left and right
    q=B0[trunk&(abs(B0[:,1]-y)<7)][:,[0,2]];q=np.r_[q,q*[-1,1]];q=q[ConvexHull(q).vertices]-[0,C]
    u=np.c_[np.sin(angles),np.cos(angles)];a,b=q,np.roll(q,-1,0);e=b-a;r=[]
    for v in u:
        den=v[0]*e[:,1]-v[1]*e[:,0];s=(a[:,0]*e[:,1]-a[:,1]*e[:,0])/np.where(abs(den)<1e-9,1e-9,den);t=(a[:,0]*v[1]-a[:,1]*v[0])/np.where(abs(den)<1e-9,1e-9,den)
        r.append(s[(s>0)&(t>=-1e-6)&(t<=1+1e-6)].max())
    R.append(r)
R=gaussian_filter(np.array(R),(3,2.5),mode='nearest')
k=levels<985 # below the fullest part the cloth hangs
top=R[~k][0];R[k]=np.maximum(R[k],top*mix(.93,1,sm(levels[k],780,985))[:,None])
R=gaussian_filter(R,(3,1.5),mode='nearest')
hip=lambda y:np.array([np.interp(y,levels,R[:,j]) for j in range(n)])
legs=B0[(B0[:,0]>0)&(B0[:,0]<215)&(B0[:,1]<900)]
def cloth(y): # outline of the left half at this height, and how far down the leg we are
    ease=mix(5.5,12,sm(-y,-BAND,-BAND+45));r=hip(y)+ease;return np.c_[r*np.sin(angles),np.full(n,y),C+r*np.cos(angles)]
rowsT=np.r_[np.linspace(TOP,BAND,9),np.linspace(BAND,CROTCH,40)[1:]]
rowsL=np.r_[CROTCH-np.array([.6,2,4.5,8,12,16.5]),np.linspace(CROTCH-21,CUFF,136),np.linspace(CUFF,END,10)[1:]]
up=np.array([cloth(y) for y in rowsT]);front,back=up[-1][0,2],up[-1][-1,2]
Yk=[END,CUFF,CUFF+25,220,330,527,700,CROTCH];interp=lambda v,y:np.interp(y,Yk,v)
side=gaussian_filter1d;leg=[]
for y in rowsL:
    yy=max(y,CUFF-6);outer=interp([106,110,133,142,152,168,192,203],yy);inner=interp([29,27,15,10,8,7,8,8],yy)
    zc=interp([-52,-54,-56,-60,-58,-36,-26,-24],yy);zr=interp([44,46,66,74,80,80,94,104],yy)
    th=np.r_[np.linspace(-.5*np.pi-.62,.5*np.pi+.62,n)] # from the inner front corner round the outside
    th=np.linspace(np.pi/2+.75,-np.pi/2-.75,n);tin=np.linspace(-np.pi/2-.75,-np.pi*1.5+.75,m+2)[1:-1]
    p=2.35;se=lambda t:np.c_[(outer+inner)/2+(outer-inner)/2*np.sign(np.cos(t))*abs(np.cos(t))**(2/p),np.full(len(t),y),zc+zr*np.sign(np.sin(t))*abs(np.sin(t))**(2/p)]
    S=np.r_[se(th),se(tin)]
    t=np.clip((CROTCH-y)/24,0,1);gap=8*np.sqrt(1-(1-t)**2)
    h=cloth(max(y,720));h[:,1]=y;h[:,0]=np.maximum(h[:,0],gap);dip=np.linspace(0,1,m+2)[1:-1];line=np.c_[np.full(m,gap),y-7*np.sin(np.pi*dip)*(1-t)**2,np.linspace(h[-1,2],h[0,2],m+2)[1:-1]];D=np.r_[h,line]
    leg.append(mix(D,S,sm(CROTCH-y,0,190)))
leg=np.array(leg)
# The seam between the legs: a saddle, a little lower in the middle.
sx=np.linspace(0,1,m+2)[1:-1];seam=np.c_[np.zeros(m),CROTCH-7*np.sin(np.pi*sx),np.linspace(up[-1][-1,2],up[-1][0,2],m+2)[1:-1]]
# Folds. h is how far the cloth stands out (mm); hems and seams stay calm.
def folds():
    H,Wd=len(rowsL),n+m;y=rowsL[:,None];u=np.arange(Wd)[None]/Wd*2*np.pi
    wob=grid_noise(H,Wd,16,11);w2=grid_noise(H,Wd,9,14);fine=grid_noise(H,Wd,4,7)
    ridge=lambda p:1-2*abs(np.sin(p))**.8
    ank=sm(-y,-360,-215)*sm(y,CUFF+2,CUFF+22);knee=np.exp(-((y-530)/95)**2);thigh=sm(y,620,760)
    h=3.6*ank*ridge(y/21+1.5*wob+.9*np.sin(u+1))+2.3*knee*ridge(y/27+1.6*w2+1.3*np.sin(u))+1.7*thigh*ridge(y/40+1.1*np.cos(u-.6)+1.3*wob)
    h+=1.7*w2*sm(y,CUFF,CUFF+60)+.5*fine*sm(y,CUFF,CUFF+30)+5*ank*(1+.3*np.sin(2*u))
    return h+1.1*np.cos(u*Wd/4)*sm(-y,-CUFF-22,-CUFF)*sm(y,END-2,END+6)
def put(grid,h,centre):
    v=grid-centre;v[...,1]=0;v/=np.maximum(np.linalg.norm(v,axis=-1,keepdims=True),1e-6);return grid+v*h[...,None]
parts=[]
for s in(1,-1):
    h=folds()*sm(CROTCH-rowsL,0,50)[:,None];centre=leg.mean(1,keepdims=True);g=put(leg,h,centre);g[...,0]=np.maximum(g[...,0],.4)
    y=rowsT[:,None];w=grid_noise(len(rowsT),n,7,9);j=np.arange(n)[None]
    hu=1.5*w*sm(-y,-BAND,-BAND+50)*np.clip(np.sin(np.pi*j/(n-1)),0,1)**.3+1.3*np.cos(j*2.1)*sm(-y,-BAND-1,-BAND+6)*sm(y,BAND-60,BAND-8)+.9*np.cos(j*np.pi)*(y>=BAND)
    hu=hu*sm(y,CROTCH,CROTCH+45);U=put(up,hu,np.array([0,0,C]));U[:,0,0]=U[:,-1,0]=0
    parts.append((s,U,g,np.r_[hu.ravel(),np.zeros(m),h.ravel()]))
V,T,UV,H,SIDE=[],[],[],[],[]
for s,U,g,h in parts:
    o=sum(map(len,V));a,b=len(rowsT),len(rowsL);P=np.r_[U.reshape(-1,3),seam,g.reshape(-1,3)]
    idu=lambda i,j:i*n+j;ids=a*n;idl=lambda i,j:ids+m+i*(n+m)+j%(n+m)
    t=[]
    for i in range(a-1):
        for j in range(n-1):t+=[(idu(i,j),idu(i+1,j),idu(i,j+1)),(idu(i,j+1),idu(i+1,j),idu(i+1,j+1))]
    ring=[idu(a-1,j) for j in range(n)]+[ids+j for j in range(m)]
    for i in range(b):
        prev=ring if i==0 else [idl(i-1,j) for j in range(n+m)]
        for j in range(n+m):
            j2=(j+1)%(n+m);t+=[(prev[j],idl(i,j),prev[j2]),(prev[j2],idl(i,j),idl(i,j2))]
    t=np.array(t)+o
    P=P*[s,1,1];T.append(t if s>0 else t[:,::-1]);V.append(P);H.append(h)
    arc=np.r_[np.tile(np.arange(n)/(n+m),a),np.arange(n,n+m)/(n+m),np.tile(np.arange(n+m)/(n+m),b)];UV.append(np.c_[arc*520,P[:,1]]);SIDE.append(np.full(len(P),s))
PV,PT,PUV,PH,PS=map(np.concatenate,(V,T,UV,H,SIDE))
# The seam between the legs runs up at the front and the back, and draws the cloth in there.
zc=(front+back)/2;zr=(front-back)/2;out=np.clip(abs(PV[:,2]-zc)/zr,0,1.1);mid=np.exp(-(PV[:,0]/48)**2)
fall=np.where(PV[:,1]>CROTCH,sm(-PV[:,1],-CROTCH-115,-CROTCH),sm(PV[:,1],CROTCH-150,CROTCH))
PV[:,1]+=26*out**2.5*mid*fall;PV[:,2]-=np.sign(PV[:,2]-zc)*9*out**2*np.exp(-(PV[:,0]/24)**2)*fall

def weld(V):
    _,f,g=np.unique(V.round(1),axis=0,return_index=True,return_inverse=True);return f,g.ravel()
def normals(V,T):
    f,g=weld(V);c=np.cross(V[T[:,1]]-V[T[:,0]],V[T[:,2]]-V[T[:,0]]);a=np.zeros((len(f),3))
    for k in range(3):np.add.at(a,g[T[:,k]],c)
    a=a[g];return a/np.maximum(np.linalg.norm(a,axis=1,keepdims=True),1e-9)
def edge(V,T,UV,extra,inset=2.2,depth=11): # turn every open edge inwards, so that the cloth has a thickness
    f,g=weld(V);e=g[np.r_[T[:,[0,1]],T[:,[1,2]],T[:,[2,0]]]];raw=np.r_[T[:,[0,1]],T[:,[1,2]],T[:,[2,0]]]
    key=np.minimum(e[:,0],e[:,1])*10**6+np.maximum(e[:,0],e[:,1]);_,inv,c=np.unique(key,return_inverse=True,return_counts=True);open_=raw[(c[inv.ravel()]==1)&(e[:,0]!=e[:,1])]
    nrm=normals(V,T);tri=np.r_[range(len(T)),range(len(T)),range(len(T))][(c[inv.ravel()]==1)&(e[:,0]!=e[:,1])]
    far=V[T[tri]].sum(1)-V[open_].sum(1)-V[open_].mean(1) # into the cloth, away from the edge
    dirs=np.zeros((len(f),3))
    for k in range(2):np.add.at(dirs,g[open_[:,k]],far)
    dirs/=np.maximum(np.linalg.norm(dirs,axis=1,keepdims=True),1e-9)
    ids=np.unique(open_);at={j:k for k,j in enumerate(ids)};o=len(V);r1=V[ids]-nrm[ids]*inset;r2=r1+dirs[g[ids]]*depth
    q=np.array([[at[a],at[b]] for a,b in open_]);L=len(ids);a,b=open_.T;a1,b1=q.T+o;a2,b2=a1+L,b1+L
    T=np.r_[T,np.c_[b,a,a1],np.c_[b,a1,b1],np.c_[b1,a1,a2],np.c_[b1,a2,b2]]
    grow=lambda x:np.r_[x,x[ids],x[ids]]
    return np.r_[V,r1,r2],T,grow(UV),[grow(x) for x in extra]
PV,PT,PUV,(PH,PS)=edge(PV,PT,PUV,[PH,PS])

# ---------------------------------------------------------------- skin under the cloth: weights, and what it follows
keep=np.ones(len(B0),bool);order=rng.permutation(len(B0));tree=cKDTree(B0);free=np.ones(len(B0),bool);spread=[]
for i in order:
    if free[i]:spread.append(i);free[tree.query_ball_point(B0[i],9)]=False
spread=np.array(spread);skin=B0[spread];skinW=BA[spread]
def borrow(V,S,ok,sig,count=60):
    K=np.where(ok)[0];dist,j=cKDTree(skin[K]).query(V,count);j=K[j];other=(skin[j,0]*S[:,None]<-1)*sm(-V[:,1],-CROTCH+8,-CROTCH+45)[:,None]
    base=dist[:,:1];w=np.exp(-(dist**2-base**2)/(2*sig*sig))*(1-other)+1e-12;w/=w.sum(1,keepdims=True)
    A=np.einsum('ij,ijk->ik',w,skinW[j]);return A,j,w
def links(j,w):
    k=np.argsort(-w,1)[:,:4];a,b=np.take_along_axis(j,k,1),np.take_along_axis(w,k,1);return spread[a],b/b.sum(1,keepdims=True)
PA,pj,pw=borrow(PV,PS,(skinW[:,[i for i,n_ in enumerate(N) if 'Hand' in n_ or 'Arm' in n_]].sum(1)<.1)&(abs(skin[:,0])<220),26)

# The halves meet along the middle and between the legs: there both must move as one.
f,g=weld(PV);c=np.bincount(g)
def same(x):
    a=np.zeros((len(f),x.shape[1]));np.add.at(a,g,x);return (a/c[:,None])[g]
PA=same(PA);pj,pw=pj[f][g],pw[f][g]
# From hip to thigh and from leg to leg the cloth passes the movement on gradually: no sharp folds in her lap.
t=g[PT];e=np.r_[t[:,[0,1]],t[:,[1,2]],t[:,[2,0]]];e=e[e[:,0]!=e[:,1]];e=np.r_[e,e[:,::-1]];G=sp.coo_matrix((np.ones(len(e)),(e[:,0],e[:,1])),(len(f),)*2).tocsr();G.data[:]=1
G=sp.diags(1/np.maximum(np.asarray(G.sum(1)).ravel(),1))@G;P=PV[f];a=PA[f].astype(float)
# The middle stays with her pelvis, as the seam of real pants does, while the thighs turn away from it.
k=(.92*np.exp(-(P[:,0]/58)**2)*sm(P[:,1],CROTCH-75,CROTCH+5)*sm(-P[:,1],-1040,-1000))[:,None];hips=np.zeros(len(N));hips[N.index('mixamorigHips')]=1;a=a*(1-k)+k*hips
soft_=(.6*sm(P[:,1],700,800)*sm(-P[:,1],-1015,-950)*(.25+.75*np.exp(-(P[:,0]/95)**2)))[:,None]
for _ in range(160):a+=soft_*(G@a-a)
PA=a[g]

# ---------------------------------------------------------------- tee
def load(o):
    V,I,W,T=mesh(o);return V,full(I,W),T,np.array(o['uv']).reshape(-1,2)
tv,ta,tt,_=load(d['Tee']);cv,ca,ct,_=load(d['Collar'])
inv=lambda name:np.linalg.inv(np.array(d['inv'][N.index('mixamorig'+name)]).reshape(4,4).T)[:3,3]*1000
J,E=inv('LeftArm'),inv('LeftForeArm');axis=(E-J)/np.linalg.norm(E-J)
def along(V):
    q=V*np.c_[np.sign(V[:,0]),np.ones((len(V),2))];return (q-J)@axis
def clip(V,A,T,f): # keep f>=0
    f=np.where(abs(f)<1e-6,1e-6,f);new={};Vn,An=[V],[A];cnt=len(V);out=[]
    def cut(a,b):
        nonlocal cnt
        k=(min(a,b),max(a,b))
        if k not in new:
            a,b=k;t=f[a]/(f[a]-f[b]);Vn.append(mix(V[a],V[b],t)[None]);An.append(mix(A[a],A[b],t)[None]);new[k]=cnt;cnt+=1
        return new[k]
    for t in T:
        s=f[t]>0
        if s.all():out.append(t);continue
        poly=[]
        for k in range(3):
            a,b=t[k],t[(k+1)%3]
            if f[a]>0:poly.append(a)
            if (f[a]>0)!=(f[b]>0):poly.append(cut(a,b))
        for k in range(1,len(poly)-1):out.append((poly[0],poly[k],poly[k+1]))
    T=np.array(out);V,A=np.concatenate(Vn),np.concatenate(An);u,inv_=np.unique(T,return_inverse=True);return V[u],A[u],inv_.reshape(-1,3)
def merged(V,A,T):
    f,g=weld(V);T=g[T];T=T[(T[:,0]!=T[:,1])&(T[:,1]!=T[:,2])&(T[:,0]!=T[:,2])];return V[f],A[f],T
tv,ta,tt=merged(tv,ta,tt)
HEM,SLEEVE=1246,105
LONGER=1+(205-SLEEVE)/(SLEEVE-45) # the sleeves reach further down than hers
tv,ta,tt=clip(tv,ta,tt,tv[:,1]-HEM-2.*np.sin(tv[:,0]/31));t=along(tv);far=abs(tv[:,0])>150
tv,ta,tt=clip(tv,ta,tt,np.where(far,SLEEVE-t,50.))
tv,ta,tt=merged(tv,ta,tt)
def lap(V,T):
    e=np.r_[T[:,[0,1]],T[:,[1,2]],T[:,[2,0]]];e=np.r_[e,e[:,::-1]];A=sp.coo_matrix((np.ones(len(e)),(e[:,0],e[:,1])),(len(V),)*2).tocsr();A.data[:]=1;return sp.diags(1/np.maximum(np.asarray(A.sum(1)).ravel(),1))@A
def rim(V,T):
    e=np.sort(np.r_[T[:,[0,1]],T[:,[1,2]],T[:,[2,0]]],1);k,c=np.unique(e,axis=0,return_counts=True);r=np.zeros(len(V),bool);r[k[c==1].ravel()]=True;return r
L=lap(tv,tt);edge_=rim(tv,tt);print('tee',len(tv),len(tt),'open edge points',edge_.sum())
def even(V,rounds):
    w=np.where(edge_,0,.5)[:,None]
    for _ in range(rounds):V=V+w*(L@V-V);V=V-1.02*w*(L@V-V)
    return V
tv=even(tv,40)
for _ in range(14):tv=tv+np.where(edge_,0,.5)[:,None]*(L@tv-tv) # the swimsuit under it must not show
# Loose: it hangs from the chest and the shoulder blades, and the sleeves stand off.
sleeve=sm(along(tv),25,95)*sm(abs(tv[:,0]),150,185);body_=(1-sleeve)*sm(-tv[:,1],-1455,-1395)
ang=np.arctan2(tv[:,0],tv[:,2]+14);rad=np.hypot(tv[:,0],tv[:,2]+14);na,ny=96,50
ia=((ang/(2*np.pi)+.5)*na).astype(int)%na;iy=np.clip((tv[:,1]-1235)/5,0,ny-1).astype(int);M=np.full((ny,na),np.nan)
for a,y,r in zip(ia[sleeve<.1],iy[sleeve<.1],rad[sleeve<.1]):M[y,a]=np.nanmax([M[y,a],r])
for a in range(na):
    k=~np.isnan(M[:,a]);M[:,a]=np.interp(np.arange(ny),np.where(k)[0],M[k,a])
hang=M.copy()
for y in range(36,-1,-1):hang[y]=np.maximum(M[y],hang[y+1]*.9975)
hang=gaussian_filter(M+.82*(hang-M),(4,3.5),mode=('nearest','wrap'))
from scipy.ndimage import map_coordinates
at=lambda F:map_coordinates(F,[np.clip((tv[:,1]-1237.5)/5,0,ny-1),(ang/(2*np.pi)+.5)*na-.5],order=1,mode='grid-wrap')
low=sm(-tv[:,1],-1390,-1260);cloud=grid_noise(ny,na,3.2,6);pull=at(cloud)
fold=1.5*pull*sm(-tv[:,1],-1470,-1420)+1.3*np.sin((tv[:,1]+abs(tv[:,0])*1.15)/11+1.1*pull)*np.exp(-((tv[:,1]-1385)/42)**2)*sm(abs(tv[:,0]),55,110)
fold=fold+low*(3.4*np.sin(ang*9+1.2*np.sin(ang*2)+.6)+1.7*np.sin(ang*16+2+pull))+1.2*np.sin(tv[:,1]/17+ang*3)*low*(1-low)*3
move=body_*(at(hang)-at(M)+4+fold);tv=tv+np.c_[np.sin(ang)*move,np.zeros(len(tv)),np.cos(ang)*move]
q=tv*np.c_[np.sign(tv[:,0]),np.ones((len(tv),2))];s=(q-J)@axis;rv=q-J-s[:,None]*axis;rl=np.linalg.norm(rv,axis=1,keepdims=True)
spin=np.arctan2(rv[:,2],rv@np.cross(axis,[0,0,1]));sf=1.3*np.sin(spin*3+s/24)*sm(s,60,150)
q=q+axis*(np.maximum(s-45,0)*(LONGER-1)*sleeve)[:,None]+sleeve[:,None]*rv/np.maximum(rl,1)*(3+13*sm(s,40,SLEEVE)+sf)[:,None];tv=q*np.c_[np.sign(tv[:,0]),np.ones((len(tv),2))]
for _ in range(3):tv=tv+np.where(edge_,0,.5)[:,None]*(L@tv-tv);ta=ta+.5*(L@ta-ta)
heights=fold+sf*sleeve
cv,ca,ct=merged(cv,ca,ct);o=len(tv);TV=np.r_[tv,cv];TA=np.r_[ta,ca];TT=np.r_[tt,ct+o];TH=np.r_[heights,np.zeros(len(cv))]
TUV=np.c_[np.where(abs(TV[:,2]+14)>1e9,0,np.arctan2(TV[:,0],abs(TV[:,2]+14))*150),TV[:,1]]
_,tj,tw=borrow(TV,np.zeros(len(TV)),np.ones(len(skin),bool),14)

# ---------------------------------------------------------------- straps
def strap(s):
    way=np.array([[64,1058,1],[86,1073,1],[110,1091,.95],[133,1107,.72],[150,1117,.33],[154,1118,-.3],[140,1112,-.75],[112,1092,-1],[86,1070,-1],[70,1054,-1]],float)
    from scipy.interpolate import CubicSpline
    f=CubicSpline(np.arange(len(way)),way);P=f(np.linspace(0,len(way)-1,90));near=B0[(arm<.2)&(B0[:,1]>1030)&(B0[:,1]<1150)&(B0[:,0]>0)]
    out=[]
    for x,y,z in P: # onto her skin
        a=np.arctan2(x,z*85);v=np.array([np.sin(a),0,np.cos(a)]);c=np.array([0,y,-12.]);r=near-c;u=r@v;w=np.linalg.norm(r-u[:,None]*v,axis=1);u=u[(u>0)];w=w[(r@v)>0];k=np.argsort(w)[:6];out.append(c+v*u[k].mean())
    P=gaussian_filter1d(np.array(out),2.5,axis=0);t=np.gradient(P,axis=0);t/=np.linalg.norm(t,axis=1,keepdims=True);o=P-[0,0,-12];o[:,1]=0;o/=np.linalg.norm(o,axis=1,keepdims=True);b=np.cross(t,o);P=P+o*1.6
    c=np.linspace(0,2*np.pi,8,endpoint=False);V=np.array([P+o*1.3*np.cos(k)+b*3.4*np.sin(k) for k in c]).transpose(1,0,2).reshape(-1,3);T=[]
    for i in range(len(P)-1):
        for k in range(8):a,b_=i*8+k,i*8+(k+1)%8;T+=[(a,b_,a+8),(b_,b_+8,a+8)]
    T=np.array(T);g=np.cross(V[T[:,1]]-V[T[:,0]],V[T[:,2]]-V[T[:,0]]);ctr=P[T[:,0]//8]
    if ((V[T].mean(1)-ctr)*g).sum()<0:T=T[:,::-1]
    return V*[s,1,1],T if s>0 else T[:,::-1]
a,b=strap(1),strap(-1);SV=np.r_[a[0],b[0]];ST=np.r_[a[1],b[1]+len(a[0])];SA,sj,sw=borrow(SV,np.zeros(len(SV)),skinW[:,N.index('mixamorigHips')]>=0,7,12)

# ---------------------------------------------------------------- what moves
# A coarse net over each garment is simulated in the browser (drape.js), and the cloth hangs on it. A net point is one of
# the garment's own points: how freely it moves depends on its distance along the cloth from where the garment is held.
from scipy.sparse.csgraph import dijkstra
bodytree=cKDTree(B0);BN=np.array(d['body']['normal']).reshape(-1,3)[first];BN/=np.linalg.norm(BN,axis=1,keepdims=True)
def net(V,T,A,held,space,reach,far,least,calm=None):
    f,g=weld(V);P=V[f];t=g[T];t=t[(t[:,0]!=t[:,1])&(t[:,1]!=t[:,2])&(t[:,0]!=t[:,2])];n=len(P)
    e=np.unique(np.sort(np.r_[t[:,[0,1]],t[:,[1,2]],t[:,[2,0]]],1),axis=0);G=sp.coo_matrix((np.linalg.norm(P[e[:,0]]-P[e[:,1]],axis=1)+1e-3,(e[:,0],e[:,1])),(n,n)).tocsr();G=G+G.T
    seen=np.full(n,np.inf);nodes=[];k=int(rng.integers(n)) # the next point is the one furthest from all others
    left,name=sp.csgraph.connected_components(G);main=np.bincount(name).argmax();seen[name!=main]=-1;k=int(np.where(name==main)[0][0])
    while True:
        nodes.append(k);d_=dijkstra(G,indices=k,limit=space*4 if len(nodes)>40 else np.inf);seen=np.minimum(seen,d_);k=int(seen.argmax())
        if seen[k]<space:break
    nodes=np.array(nodes);D=dijkstra(G,indices=nodes,limit=space*6);own=D.argmin(0);lost=~np.isfinite(D.min(0))
    if lost.any():own[lost]=cKDTree(P[nodes]).query(P[lost])[1];D[own[lost],np.where(lost)[0]]=0
    tri=own[t];tri=tri[(tri[:,0]!=tri[:,1])&(tri[:,1]!=tri[:,2])&(tri[:,0]!=tri[:,2])]
    _,first_=np.unique(np.sort(tri,1),axis=0,return_index=True);tri=tri[first_]
    edges,across={},[]
    for q in tri:
        for a,b,c in((q[0],q[1],q[2]),(q[1],q[2],q[0]),(q[2],q[0],q[1])):edges.setdefault((min(a,b),max(a,b)),[]).append(c)
    for o in edges.values():
        if len(o)==2 and o[0]!=o[1]:across.append(o)
    edges=rng.permutation(np.array(list(edges)));across=rng.permutation(np.array(across))
    near=np.argsort(D,0)[:5];dn=np.take_along_axis(D,near,0);dn[~np.isfinite(dn)]=space*6;w=np.maximum(dn[4]-dn[:4],0)**2+1e-9;w/=w.sum(0)
    away=dijkstra(G,indices=np.unique(g[held]),min_only=True)[nodes];free=sm(away,8,far)
    # The skin it can touch: points all over her body, and for each net point the nearest ones that face the same way on the same limb.
    top=P[nodes];nn=normals(V,T)[f][nodes];ok_=cKDTree(top).query(B0)[0]<75;fr=np.ones(len(B0),bool);sk=[]
    for i in order:
        if fr[i] and ok_[i]:sk.append(i);fr[bodytree.query_ball_point(B0[i],20)]=False
    sk=np.array(sk);near_d,c=cKDTree(B0[sk]).query(top,60);bad=np.einsum('ijk,ik->ij',BN[sk[c]],nn)<-.1
    low_=top[:,1]<CROTCH+20;bad|=low_[:,None]&(B0[sk[c],0]*top[:,:1]<0);limb=lambda a:a/np.maximum(np.linalg.norm(a,axis=1,keepdims=True),1e-9);bad|=np.einsum('ijk,ik->ij',limb(BA[sk])[c],limb(A[f][nodes]))<.45
    k=np.argsort(near_d+1e3*bad,1)[:,:12];touch=np.take_along_axis(c,k,1)
    gap=np.clip(np.einsum('ij,ij->i',top-B0[sk[touch[:,0]]],BN[sk[touch[:,0]]]),3,40);gap=np.maximum(least,np.minimum(gap,5+.55*np.maximum(gap-5,0)));print('  skin',len(sk))
    # Where it can't move far it mustn't ask for much room either: in her lap, when she sits, there is none.
    if calm is not None:free=free*calm(top);gap=np.where(top[:,1]>CROTCH-60,np.minimum(gap,least+.15*free*reach/2),gap)
    print('  net',len(nodes),'edges',len(edges),'across',len(across))
    return dict(nodes=f[nodes],tri=tri,edges=edges,across=across,gap=gap,skin=first[sk],touch=touch,reach=free*reach,near=near[:4].T[g],w=w.T[g])
# ---------------------------------------------------------------- pack
head=dict(body=len(B),parts=[]);blob=b''
def add(name,V,T,A,UV,h,j,w,held=None,**how):
    global blob
    k=np.argsort(-A,1)[:,:4];W=np.take_along_axis(A,k,1);W/=W.sum(1,keepdims=True);W=(W*255).round()
    li,lw=links(j,w);nrm=normals(V,T);shade=np.clip(1-.045*np.clip(-h,-1,4),.8,1.03)
    head['parts'].append(dict(name=name,count=len(V),index=T.size))
    for a,t in((V*20,'<i2'),(UV*10,'<i2'),(first[li],'<u2'),(T.ravel(),'<u2'),(nrm*127,'i1'),(k,'u1'),(W,'u1'),(lw*255,'u1'),(shade*200,'u1')):
        a=np.asarray(a).round();assert a.min()>=np.iinfo(np.dtype(t)).min and a.max()<=np.iinfo(np.dtype(t)).max,(name,t,a.min(),a.max());x=np.ascontiguousarray(a).astype(t).tobytes();blob+=x+bytes(-len(x)%4)
    if held is not None:
        q=net(V,T,A,held,**how);head['parts'][-1]['net']={k:int(len(q[k])) for k in('nodes','tri','edges','across','skin')}
        for a,t in((q['nodes'],'<u2'),(q['tri'],'<u2'),(q['edges'],'<u2'),(q['across'],'<u2'),(q['skin'],'<u2'),(q['touch'],'<u2'),(q['gap']*4,'u1'),(q['reach']*2,'u1'),(q['near'],'<u2'),(q['w']*255,'u1')):
            x=np.ascontiguousarray(np.asarray(a).round()).astype(t).tobytes();blob+=x+bytes(-len(x)%4)
    print(name,len(V),len(T),V.min(0).round(),V.max(0).round())
add('Tee',TV,TT,TA,TUV,TH,tj,tw,np.where(cKDTree(cv).query(TV)[0]<9)[0],space=24,reach=75,far=150,least=8);add('Pants',PV,PT,PA,PUV,PH,pj,pw,np.where((PV[:,1]>BAND-4)|(PV[:,1]<CUFF+4))[0],space=31,reach=55,far=170,least=4,calm=lambda p:1-.8*np.exp(-(p[:,0]/60)**2)*sm(p[:,1],CROTCH-150,CROTCH-50)*sm(-p[:,1],-CROTCH-130,-CROTCH-50));add('Straps',SV,ST,SA,SV[:,:2],np.zeros(len(SV)),sj,sw)
h=json.dumps(head).encode();h+=b' '*(-len(h)%4);open(OUT,'wb').write(gzip.compress(struct.pack('<I',len(h))+h+blob,9,mtime=0));print(os.path.getsize(OUT))
