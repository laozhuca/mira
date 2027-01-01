"""The halter's edges (Cocoa Crochet, Riviera Stripes, Cherry Gingham) are jagged: its cloth was cut out of a scan.
Smooths both long edges along the surface, easing the cloth next to them: where its points are, and how much
each bone pulls them (or the teeth come back when she lifts an arm). It writes hems.json.
The packs for Cocoa and Riviera number their points alike, so one file serves both.
Usage: python3 hem.py halter.json body.json out.json   ({p: positions in m, n: normals, i: index, skin, weight} of each mesh, as worn at rest)"""
import sys,json,base64
import numpy as np
from collections import Counter,defaultdict
from scipy.sparse import coo_matrix,diags
from scipy.sparse.linalg import spsolve
from scipy.spatial import cKDTree
WIDE,SIDE,EASE=9.,20.,26. # mm: how long a tooth is smoothed away, and beside the arm; how far in the cloth follows
step=lambda x,a,b:(lambda t:t*t*(3-2*t))(np.clip((x-a)/(b-a),0,1))
def read(f):
    d=json.load(open(f));return np.array(d['p']).reshape(-1,3)*1000,np.array(d['i']).reshape(-1,3),np.array(d['n']).reshape(-1,3)
P,I,_=read(sys.argv[1]);B,_,BN=read(sys.argv[2])
_,first,inv=np.unique(np.round(P,2),axis=0,return_index=True,return_inverse=True);inv=inv.ravel();U=P[first];n=len(U)
F=inv[I];F=F[(F[:,0]!=F[:,1])&(F[:,1]!=F[:,2])&(F[:,0]!=F[:,2])]
E=np.sort(np.concatenate([F[:,[0,1]],F[:,[1,2]],F[:,[2,0]]]),1);count=Counter(map(tuple,E))
adj=defaultdict(list)
for (a,b),c in count.items():
    if c==1: adj[a].append(b);adj[b].append(a)
def loops():
    used=set()
    for s in adj:
        for t in adj[s]:
            if (s,t) in used: continue
            path=[s];a,b=s,t
            while True:
                used.add((a,b));used.add((b,a));path.append(b)
                go=[c for c in adj[b] if (b,c) not in used]
                if not go: break
                a,b=b,go[0]
            yield path
def beside(q): x,y=abs(q[:,0]),q[:,1];return step(x,88,108)*step(y,1383,1400)*(1-step(y,1478,1500))
def smooth(p,more):
    q=p[:-1];L=np.linalg.norm(np.diff(p,axis=0),axis=1);at=np.r_[0,np.cumsum(L)];size=at[-1]
    w=(np.r_[L[-1],L[:-1]]+L)/2;gap=np.abs(at[:-1,None]-at[None,:-1]);gap=np.minimum(gap,size-gap)
    y=q[:,1];wide=WIDE+(SIDE-WIDE)*beside(q)
    G=np.exp(-gap**2/(2*wide[:,None]**2))*w;G/=G.sum(1,keepdims=True)
    q=np.c_[q,more[:-1]];one=G@q;return q+(one+G@(q-one)-q)*(1-step(y,1500,1515))[:,None] # not the thin straps; the second pass gives the large curves back
J=np.array(json.load(open(sys.argv[1]))['skin']).reshape(-1,4);old=np.array(json.load(open(sys.argv[1]))['weight']).reshape(-1,4)
bones=np.unique(J);pull=np.zeros((len(P),len(bones)));
for c in range(4): np.add.at(pull,(np.arange(len(P)),np.searchsorted(bones,J[:,c])),old[:,c])
pull=pull[first];C=len(bones);D=np.zeros((n,3+C));edge=np.zeros(n,bool)
for l in loops():
    if len(l)<60: continue
    assert l[0]==l[-1];l=np.array(l);q=np.c_[U,pull][l]
    for again in range(4): # a big tooth beside the arm is a long detour the first time
        new=smooth(q[:,:3],q[:,3:]);new=np.r_[new,new[:1]];q+=(new-q)*(beside(q)[:,None] if again else 1)
    d=q[:-1]-np.c_[U,pull][l[:-1]];D[l[:-1]]=d;edge[l[:-1]]=True
    print('edge of',len(l),'points moves mm: mean %.2f most %.2f'%(np.linalg.norm(d[:,:3],axis=1).mean(),np.linalg.norm(d[:,:3],axis=1).max()))
# the cloth beside it follows, less and less
far=cKDTree(U[edge]).query(U)[0]
pairs=np.array(list(count));w=1/np.maximum(np.linalg.norm(U[pairs[:,0]]-U[pairs[:,1]],axis=1),.2)
W=coo_matrix((np.r_[w,w],(np.r_[pairs[:,0],pairs[:,1]],np.r_[pairs[:,1],pairs[:,0]])),(n,n)).tocsr()
M=(diags(np.asarray(W.sum(1)).ravel())-W).tocsr();held=edge|(far>EASE);free=~held
for k in range(3+C): D[free,k]=spsolve(M[free][:,free].tocsc(),-(M[free][:,held]@D[held,k]))
pull=np.maximum(pull+D[:,3:],0);D=D[:,:3]
# keep each point's height above her skin
tree=cKDTree(B)
def skin(q):
    d,i=tree.query(q,k=8);w=1/(d+.5)**2;w/=w.sum(1,keepdims=True);N=(BN[i]*w[...,None]).sum(1);N/=np.linalg.norm(N,axis=1,keepdims=True)
    return ((q-(B[i]*w[...,None]).sum(1))*N).sum(1),N
even=diags(1/np.maximum(np.asarray(W.sum(1)).ravel(),1e-9))@W;even=.5*even+diags(np.full(n,.5));h0,_=skin(U);V=U+D
for _ in range(3):
    h,N=skin(V);lift=(h0-h)*np.minimum(1,np.linalg.norm(D,axis=1)/.3)
    for _ in range(25): lift=even@lift
    V+=lift[:,None]*N
D=V-U;area=lambda X:np.cross(X[F[:,1]]-X[F[:,0]],X[F[:,2]]-X[F[:,0]])
a,b=area(U),area(V);turned=(a*b).sum(1)<0;big=np.linalg.norm(a,axis=1)>.2
print('moved',int((np.linalg.norm(D,axis=1)>.02).sum()),'most %.2f'%np.linalg.norm(D,axis=1).max(),'faces turned over',int((turned&big).sum()),'of',len(F),'height change most %.2f'%np.abs(skin(V)[0]-h0).max())
out=D[inv];q=np.round(out*25);assert np.abs(q).max()<128 # 1/25 mm
# the four bones that pull hardest, and how much of 65535 each
pull=pull[inv];four=np.argsort(-pull,axis=1)[:,:4];w=np.take_along_axis(pull,four,1);w/=w.sum(1,keepdims=True)
was=np.zeros_like(pull);now=np.zeros_like(pull)
for c in range(4): np.add.at(was,(np.arange(len(P)),np.searchsorted(bones,J[:,c])),old[:,c]);np.add.at(now,(np.arange(len(P)),four[:,c]),w[:,c])
ids=np.where(np.abs(now-was).max(1)>.003)[0];print('points with another pull',len(ids),'most %.3f'%np.abs(now-was).max())
text=lambda a:base64.b64encode(a.tobytes()).decode()
json.dump({'count':len(P),'moves':text(q.astype('i1')),'ids':text(ids.astype('<u2')),'bones':text(bones[four[ids]].astype('u1')),'pull':text(np.round(w[ids]*65535).astype('<u2'))},open(sys.argv[3],'w'))
