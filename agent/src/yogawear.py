"""Mira's yoga top and leggings: moves the body's own points (smooth fabric instead of the sculpted swimsuit) and paints them.
Writes wardrobe/yoga-shape.bin (offsets and normals) and wardrobe/yoga.jpg."""
import json,numpy as np,gzip,os
from PIL import Image
from scipy.sparse import coo_matrix,diags,identity
from scipy.sparse.linalg import splu
from scipy.ndimage import gaussian_filter,distance_transform_edt
from scipy.spatial import ConvexHull
b=json.load(open('rt/body.json'))['mesh']['Midnight'];A=lambda k,n:np.array(b[k]).reshape(-1,n)
P0=A('pos',3);N0=A('nor',3);uv=A('uv',2);T=A('idx',3).astype(int)
_,w=np.unique(np.round(P0,4),axis=0,return_inverse=True);w=w.ravel();n=w.max()+1;t=w[T];t=t[(t[:,0]!=t[:,1])&(t[:,1]!=t[:,2])&(t[:,0]!=t[:,2])]
Q=np.zeros((n,3));Q[w]=P0
NECK=1.462
S=lambda v,e:1/(1+np.exp(-np.clip(v/e,-40,40)))
st=lambda a,b_,x:(lambda x:x*x*(3-2*x))(np.clip((x-a)/(b_-a),0,1))
def lap(Q):
    W=0
    r=[];c=[];v=[]
    for i,j,k in((0,1,2),(1,2,0),(2,0,1)):
        a=Q[t[:,i]]-Q[t[:,k]];d=Q[t[:,j]]-Q[t[:,k]];co=(a*d).sum(1)/np.maximum(1e-12,np.linalg.norm(np.cross(a,d),axis=1));co=np.clip(co,.05,5)/2
        r+=[t[:,i],t[:,j]];c+=[t[:,j],t[:,i]];v+=[co,co]
    W=coo_matrix((np.concatenate(v),(np.concatenate(r),np.concatenate(c))),(n,n)).tocsr();return diags(np.asarray(W.sum(1)).ravel())-W
def mass(Q):
    a=np.linalg.norm(np.cross(Q[t[:,1]]-Q[t[:,0]],Q[t[:,2]]-Q[t[:,0]]),axis=1)/6;return np.maximum(np.bincount(t.ravel(),np.repeat(a,3),n),1e-9)
def normals(Q):
    f=np.cross(Q[t[:,1]]-Q[t[:,0]],Q[t[:,2]]-Q[t[:,0]]);o=np.stack([np.bincount(t.ravel(),np.repeat(f[:,k],3),n) for k in range(3)],1);return o/np.maximum(1e-12,np.linalg.norm(o,axis=1,keepdims=True))
def dist(x,y,z):
    """signed distance to the edges of leggings and top, inside positive"""
    ax=np.abs(x);arm=np.where(y<1.2,.215-ax,.195-ax)
    legs=np.minimum(np.minimum(y-.135,1.075-y),arm);fr=S(z+.045,.006)
    neck=(NECK+(ax/.085)**2.6*.075)*fr+(1.485+(ax/.085)**2*.05)*(1-fr)
    hole=.166-.056*np.clip((y-1.37)/.12,0,1)**1.1-ax
    seam=np.minimum(neck-y,np.where(y>1.35,hole,arm))
    return legs,np.minimum(y-1.03,seam),seam
x,y,z=Q.T;ax=np.abs(x)
# fabric spans the hollow at the front
B=Q.copy();front=(z>-.02)&(y>1.20)&(y<1.47)&(ax<.115)
for i in np.nonzero(front)[0]:
    s=(np.abs(y-y[i])<.006)&(z>-.03)&(ax<.13)
    a,c=np.round(x[s],3),z[s]
    if s.sum()<8: continue
    pts=np.c_[a,c];h=pts[ConvexHull(pts,qhull_options='QJ').vertices];h=h[np.argsort(h[:,0])];up=[]
    for p in h:
        while len(up)>1 and (lambda a,c:a[0]*c[1]-a[1]*c[0])(up[-1]-up[-2],p-up[-2])>=0: up.pop()
        up.append(p)
    up=np.array(up);hz=np.interp(x[i],up[:,0],up[:,1])
    B[i,2]=z[i]+max(0,hz-z[i])*.8*st(1.20,1.25,y[i])*(1-st(1.385,1.45,y[i]))*(1-st(.085,.115,ax[i]))
# stiffness of the old shape: loose where the swimsuit is sculpted in
neckback=(1-st(1.60,1.64,y))
loose=np.maximum(st(1.13,1.2,y)*neckback*(1-st(.135,.17,ax)),st(.78,.86,y)*(1-st(1.10,1.16,y))*S(.215-ax,.004))
loose=np.maximum(loose,.8*st(1.06,1.10,y)*(1-st(1.18,1.24,y))*S(.215-ax,.004))
M=mass(Q);L=lap(Q);Mi=diags(1/M)
ell=.0145
k=M/ell**4*10**(5*(1-loose))
sol=splu((L@Mi@L+diags(k)).tocsc());R_=sol.solve(k[:,None]*B)
nr=normals(R_);lg,tp,_s=dist(*R_.T);cover=np.maximum(S(lg,.0015),S(tp,.0015))
G=R_+nr*(.0012*cover+.0016*S(tp,.0015))[:,None]
ng=normals(G)
mv=np.linalg.norm(G-Q,axis=1);print('moved max',mv.max().round(4),'points',(mv>2e-4).sum())
# colours: skin where a strap or the lining was
img=np.asarray(Image.open('rt/map.png').convert('RGB')).astype(float);H,Wd=img.shape[:2]
U=np.c_[uv[:,0]*Wd-.5,uv[:,1]*H-.5]
blur=np.stack([gaussian_filter(img[...,c],1.2) for c in range(3)],-1)
vc=blur[np.clip(U[:,1].round().astype(int),0,H-1),np.clip(U[:,0].round().astype(int),0,Wd-1)]
C=np.stack([np.bincount(w,vc[:,c],n)/np.bincount(w,minlength=n) for c in range(3)],1)
strap=((np.linalg.norm(R_-Q,axis=1)>.0007)&(loose>.05))
adj=(L!=0).astype(float);grow=strap.astype(float)
for _ in range(3): grow=(adj@grow>0).astype(float)
good=(1-grow)*((C[:,0]-C[:,1]>12)&(C[:,0]-C[:,1]<70)&(C[:,0]>120))
Cs=splu((L+diags(good*M/.004**2+1e-9)).tocsc()).solve((good*M/.004**2)[:,None]*C)
names=b['names'];part=np.array([any(k in q for k in('Arm','Hand','Turn','Half','Fore','Roll','Wrist')) for q in names])
limb=(part[A('si',4).astype(int)]*A('sw',4)).sum(1)
# paint
pos=np.zeros((H,Wd,3));sk=np.zeros((H,Wd,3));gm=np.zeros((H,Wd));am=np.zeros((H,Wd));hit=np.zeros((H,Wd),bool)
for q,tr in enumerate(T):
    a,c,d=U[tr];x0,y0=np.floor(np.minimum(np.minimum(a,c),d)).astype(int);x1,y1=np.ceil(np.maximum(np.maximum(a,c),d)).astype(int)
    x0,y0=max(x0,0),max(y0,0);x1,y1=min(x1,Wd-1),min(y1,H-1);D=(c[1]-d[1])*(a[0]-d[0])+(d[0]-c[0])*(a[1]-d[1])
    if x1<x0 or y1<y0 or abs(D)<1e-9: continue
    X,Y=np.meshgrid(np.arange(x0,x1+1),np.arange(y0,y1+1));w0=((c[1]-d[1])*(X-d[0])+(d[0]-c[0])*(Y-d[1]))/D;w1=((d[1]-a[1])*(X-d[0])+(a[0]-d[0])*(Y-d[1]))/D;w2=1-w0-w1
    m=(w0>=-.02)&(w1>=-.02)&(w2>=-.02);yy,xx=Y[m],X[m];wt=np.stack([w0[m],w1[m],w2[m]],1);v=w[tr]
    pos[yy,xx]=wt@R_[v];sk[yy,xx]=wt@Cs[v];gm[yy,xx]=wt@grow[v];am[yy,xx]=wt@limb[tr];hit[yy,xx]=True
lg,tp,seam=dist(pos[...,0],pos[...,1],pos[...,2]);py=pos[...,1]
off=np.where(py<1.3,(.4-am)*.05,np.where(py<1.38,(.85-am)*.05,1.));lg,tp,seam=np.minimum(lg,off),np.minimum(tp,off),np.minimum(seam,off) # never on her arms
rng=np.random.default_rng(1);weave=gaussian_filter(rng.normal(size=(H,Wd)),.7);weave/=weave.std()
o=img*(1-gm[...,None])+(sk+weave[...,None]*1.2)*gm[...,None]
cloth=lambda c,d:np.array(c,float)*(1+.016*weave[...,None])*(1-.16*np.exp(-((d-.0085)/.0010)**2)[...,None])*(1-.12*np.exp(-np.clip(d,0,1)/.0012)[...,None])
a=S(lg,.0009)[...,None];o=o*(1-a)+cloth((104,121,98),py-.135)*a
o*=1-(.32*np.exp(-np.clip(1.03-py,0,1)/.0045)*(py<1.03)*S(lg,.001))[...,None]
a=S(tp,.0009)[...,None];o=o*(1-a)+cloth((121,141,114),np.minimum(py-1.03,seam))*a
i=distance_transform_edt(~hit,return_distances=False,return_indices=True);o=o[i[0],i[1]]
Image.fromarray(o.clip(0,255).astype('uint8')).save('wardrobe/yoga.jpg',quality=88,subsampling=0)
ids=np.nonzero(mv[w]>1.5e-4)[0]
d=(G-Q)[w[ids]];nn=ng[w[ids]]
# offsets in 1/50 mm, normals /127, delta-coded indices
out=np.uint32(len(ids)).tobytes()+np.diff(ids,prepend=0).astype('<u2').tobytes()+(b'\0\0' if len(ids)%2 else b'')+(d*50000).round().astype('<i2').T.tobytes()+(nn*127).round().astype('i1').T.tobytes()
z_=gzip.compress(out,9,mtime=0);open('wardrobe/yoga-shape.bin','wb').write(z_);print('points',len(ids),'max index step',np.diff(ids,prepend=0).max(),'bytes',len(z_),os.path.getsize('wardrobe/yoga.jpg'),'max offset',np.abs(d).max())
