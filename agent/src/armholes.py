# Where Ivory Tide's armholes run on her skin: armholes.py body.json [smoothing], writes armholes.json.
# body.json is a dump of the Midnight mesh in the browser after fitWardrobe ran: pos (suitRest), hem (hemOffset),
# I, W (skinning), idx, and B, the skeleton's boneMatrices standing, and 5, 13 and 10 s into the yoga clip.
import json,sys,os,base64,numpy as np
SIG=float(sys.argv[2]) if len(sys.argv)>2 else 2600
from scipy.spatial import cKDTree
OUT=os.path.join(os.path.dirname(os.path.abspath(__file__)),'armholes.json')
d=json.load(open(sys.argv[1]))
p=np.array(d['pos']).reshape(-1,3);hem=np.array(d['hem']).reshape(-1,3);I=np.array(d['I'],int).reshape(-1,4);W=np.array(d['W']).reshape(-1,4);F=np.array(d['idx']).reshape(-1,3)
B=[np.array(b).reshape(-1,4,4).transpose(0,2,1) for b in d['B']]
q=p+np.where(p[:,1:2]>1.4,hem,0);h=np.c_[q,np.ones(len(q))]
pose=[q*1000]+[np.einsum('nk,nkij,nj->ni',W,b[I],h)[:,:3]*1000 for b in B[:4]]
sm=lambda x,a,b:(lambda t:t*t*(3-2*t))(np.clip((x-a)/(b-a),0,1))
def raw(s):
    x,y,z=abs(q[:,0])*1000,q[:,1]*1000,q[:,2]*1000
    az=abs(z-(12-67*sm(y,1230,1525)));t=sm(y,1390,1552);e=157+((124 if s>0 else 133)-157)*t-x;u=sm(y,1400,1510)
    return np.clip(np.minimum(e,(1404+.009*az*az-y)*(1-u)+e*u),-45,45)
area=np.zeros(len(p));fa=np.linalg.norm(np.cross(q[F[:,1]]-q[F[:,0]],q[F[:,2]]-q[F[:,0]]),axis=1)*5e5/3
for k in range(3):np.add.at(area,F[:,k],fa)
out=np.full(len(p),45.)
for s in(1,-1):
    P=p*1000;box=(P[:,0]*s>50)&(P[:,0]*s<270)&(P[:,1]>1290)&(P[:,1]<1630);ids=np.where(box)[0]
    _,f,g=np.unique(P[ids].round(2),axis=0,return_index=True,return_inverse=True);g=g.ravel();u=ids[f];n=len(u)
    A=np.zeros(n);np.add.at(A,g,area[ids]);A=np.maximum(A,1)
    X=[a[u] for a in pose];val=raw(s)[u]
    # level each pose: drop the distance to the local plane, so the old suit's ridge doesn't count
    near=cKDTree(X[0]).query_ball_point(X[0],26);L=[x.copy() for x in X]
    for i,nb in enumerate(near):
        nb=np.array(nb);nb=nb[sum(np.linalg.norm(x[nb]-x[i],axis=1)<45 for x in X)==len(X)]
        for x,l in zip(X,L):
            w=A[nb]*np.exp(-((x[nb]-x[i])**2).sum(1)/400);c=(x[nb]*w[:,None]).sum(0)/w.sum();m=x[nb]-c
            e,v=np.linalg.eigh((m*w[:,None]).T@m);N=v[:,0];l[i]=x[i]-((x[i]-c)@N)*N
    wp=[.15,.15,.35,.35,0]
    def D(Y,Z): return sum(k*((Y[j][:,None]-Z[j][None])**2).sum(2) for j,k in enumerate(wp) if k)
    dd=D(L,L).astype('f4');K=np.exp(-dd/SIG)*A[None];r=(K@val)/K.sum(1)
    out[ids]=r[g]
    print(s,n,'verts')
ids=np.where(out<30)[0];v=np.clip(out[ids]*3,-127,127).round().astype('i1')
json.dump(dict(count=len(p),ids=base64.b64encode(np.diff(ids,prepend=0).astype('<u2').tobytes()).decode(),inside=base64.b64encode(v.tobytes()).decode()),open(OUT,'w'),separators=(',',':'))
print(len(ids),os.path.getsize(OUT))
