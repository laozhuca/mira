# Where Ivory Tide's leg openings run on her skin: legline.py body.json [smoothing] [rounds], writes legline.json.
# body.json is the same kind of dump as for armholes.py. Also evens out what is left of the old swimsuit's shape
# under the strip between her legs: how far to move each point there (seat), and its normal.
import json,sys,os,base64,numpy as np,scipy.sparse as sp
from scipy.spatial import cKDTree
SIG=float(sys.argv[2]) if len(sys.argv)>2 else 1300
FINE=24 # rounds along the surface at the end, in the strip only
ROUNDS=int(sys.argv[3]) if len(sys.argv)>3 else 120
OUT=os.path.join(os.path.dirname(os.path.abspath(__file__)),'legline.json')
d=json.load(open(sys.argv[1]))
q=np.array(d['pos']).reshape(-1,3);I=np.array(d['I'],int).reshape(-1,4);W=np.array(d['W']).reshape(-1,4);F=np.array(d['idx']).reshape(-1,3)
B=[np.array(b).reshape(-1,4,4).transpose(0,2,1) for b in d['B']][1:4]
WP=[.2,.25,.25,.3]
sm=lambda x,a,b:(lambda t:t*t*(3-2*t))(np.clip((x-a)/(b-a),0,1))
P=q*1000;ids=np.where((abs(P[:,0])<200)&(P[:,1]>825)&(P[:,1]<1040))[0]
_,f,g=np.unique(P[ids].round(2),axis=0,return_index=True,return_inverse=True);g=g.ravel();u=ids[f];n=len(u)
new=np.full(len(q),-1);new[ids]=g;T=new[F];T=T[(T>=0).all(1)]
def line_at(Q): # the same formula as in wardrobe-fit.js
    x,y,z=abs(Q[:,0]),Q[:,1],Q[:,2];rear=1-sm(z,-50,-8)
    return y-(875+(1.38*x-.00265*x*x)*(1-rear)+(.595*x+.00165*x*x)*rear)
x,y=abs(P[u,0]),P[u,1]
fa=np.linalg.norm(np.cross(P[u][T[:,1]]-P[u][T[:,0]],P[u][T[:,2]]-P[u][T[:,0]]),axis=1)/6
A=np.zeros(n)
for k in range(3):np.add.at(A,T[:,k],fa)
A=np.maximum(A,.5)
def posed(Q):
    h=np.c_[Q/1000,np.ones(n)];return [Q]+[np.einsum('nk,nkij,nj->ni',W[u],b[I[u]],h)[:,:3]*1000 for b in B]
e=np.unique(np.sort(np.concatenate([T[:,[0,1]],T[:,[1,2]],T[:,[2,0]]]),1),axis=0);e=e[e[:,0]!=e[:,1]]
L=sp.coo_matrix((np.ones(2*len(e)),(np.r_[e[:,0],e[:,1]],np.r_[e[:,1],e[:,0]])),(n,n)).tocsr();L=sp.diags(1/np.maximum(np.asarray(L.sum(1)).ravel(),1))@L
def field(Q,strip=0):
    raw=line_at(Q)
    # Level each pose: drop the distance to the local plane, so the old swimsuit's ridge doesn't count.
    V=posed(Q);flat=[X.copy() for X in V]
    for i,nb in enumerate(cKDTree(V[0]).query_ball_point(V[0],24)):
        nb=np.array(nb);nb=nb[np.all([np.linalg.norm(X[nb]-X[i],axis=1)<42 for X in V],0)]
        for X,l in zip(V,flat):
            w=A[nb]*np.exp(-((X[nb]-X[i])**2).sum(1)/300);c=(X[nb]*w[:,None]).sum(0)/w.sum();m=X[nb]-c
            v=np.linalg.eigh((m*w[:,None]).T@m)[1][:,0];l[i]=X[i]-((X[i]-c)@v)*v
    Y=np.concatenate([X*w**.5 for X,w in zip(flat,WP)],1)
    # True distance from the line, over her skin in all the poses at once.
    c=e[(raw[e[:,0]]>0)!=(raw[e[:,1]]>0)];t=(raw[c[:,0]]/(raw[c[:,0]]-raw[c[:,1]]))[:,None]
    line=Y[c[:,0]]*(1-t)+Y[c[:,1]]*t
    val=np.sign(raw)*np.minimum(cKDTree(line).query(Y)[0],45)
    yy=(Y**2).sum(1);D=np.maximum(yy[:,None]+yy[None]-2*Y@Y.T,0).astype('f4')
    K=np.exp(-D/SIG)*A[None];K/=K.sum(1,keepdims=True);r=K@val;r+=K@(val-r) # twice, or the narrow strip shrinks
    for _ in range(FINE):r=r+.5*strip*(L@r-r)
    return r
# The strip: smooth its shape first, then draw the line on that.
r=field(P[u])
mask=sm(r,-22,-8)*(1-sm(y,925,975))*(1-sm(x,45,75));X=P[u].copy()
for _ in range(ROUNDS):X+=.5*mask[:,None]*(L@X-X)
r=field(X,mask)
def normals(X):
    fn=np.cross(X[T[:,1]]-X[T[:,0]],X[T[:,2]]-X[T[:,0]]);N=np.zeros((n,3))
    for k in range(3):np.add.at(N,T[:,k],fn)
    for _ in range(3):N=N+mask[:,None]*(L@N)
    return N/np.maximum(np.linalg.norm(N,axis=1,keepdims=True),1e-9)
move=X-P[u];N=normals(X);print(n,'points, moved at most',np.linalg.norm(move,axis=1).max().round(1),'mm')
pack=lambda a,t:base64.b64encode(np.ascontiguousarray(a).astype(t).tobytes()).decode()
E=r[g];M=move[g];k=E<40;s=mask[g]>.01
json.dump(dict(count=len(q),ids=pack(np.diff(ids[k],prepend=0),'<u2'),inside=pack(np.clip(E[k]*3,-127,127).round(),'i1'),
 seat=pack(np.diff(ids[s],prepend=0),'<u2'),move=pack(np.clip(M[s]*7,-127,127).round(),'i1'),normal=pack((N[g][s]*127).round(),'i1'),mix=pack(((mask*sm(r,-1,5))[g][s]*255).round(),'u1')),open(OUT,'w'),separators=(',',':'))
print(k.sum(),s.sum(),os.path.getsize(OUT))
