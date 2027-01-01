"""Fits the captured dance (DIR/cap.glb, from SAM 3D Body on Comfy Cloud) to Mira: python3 src/dance.py DIR, writes dance.bin.
DIR/body.json is the dump that yoga.py describes; the first part, up to the turns of every bone, is the same as there."""
import sys
DIR=sys.argv[1];FRAMES,FPS=394,30
import json,struct,numpy as np
from scipy.spatial.transform import Rotation as R
def load(f):
    b=open(f,'rb').read();n=struct.unpack('<I',b[12:16])[0];j=json.loads(b[20:20+n]);bi=b[28+n:]
    def acc(i):
        a=j['accessors'][i];v=j['bufferViews'][a['bufferView']];c={'SCALAR':1,'VEC3':3,'VEC4':4,'MAT4':16,'VEC2':2}[a['type']];t={5126:'<f4',5123:'<u2',5121:'u1',5125:'<u4',5122:'<i2'}[a['componentType']]
        return np.frombuffer(bi,t,a['count']*c,v.get('byteOffset',0)+a.get('byteOffset',0)).reshape(-1,c)
    return j,acc
j,acc=load(DIR+'/cap.glb');N=j['nodes'];par={c:i for i,n in enumerate(N) for c in n.get('children',[])};F=FRAMES
an=j['animations'][0]
loc={i:(np.tile(n.get('translation',[0,0,0]),(F,1)).astype(float),np.tile(n.get('rotation',[0,0,0,1]),(F,1)).astype(float)) for i,n in enumerate(N)}
for c in an['channels']:
    s=an['samplers'][c['sampler']];i=c['target']['node'];p=c['target']['path']
    if p=='weights':continue
    v=acc(s['output']).astype(float);v=np.tile(v,(F,1)) if len(v)==1 else v
    if len(v)!=F:
        x=acc(s['input']).ravel();v=np.stack([np.interp(np.arange(F)/FPS,x,v[:,k]) for k in range(v.shape[1])],1)
    t,r=loc[i];loc[i]=(v,r) if p=='translation' else (t,v)
P={};Q={};BP={};BQ={}
inv=acc(j['skins'][0]['inverseBindMatrices']).reshape(-1,4,4).transpose(0,2,1);J=j['skins'][0]['joints']
for k,i in enumerate(J):
    m=np.linalg.inv(inv[k]);n=N[i]['name'];BP[n]=m[:3,3];BQ[n]=R.from_matrix(m[:3,:3])
def go(i):
    n=N[i]['name'];t,r=loc[i];r=R.from_quat(r)
    if i in par: a=N[par[i]]['name'];P[n]=P[a]+Q[a].apply(t);Q[n]=Q[a]*r
    else: P[n]=t;Q[n]=r
    for c in N[i].get('children',[]): 
        if 'mesh' not in N[c]: go(c)
go(0)
b=lambda k:'bone_%03d'%k


import json,gzip,base64
from scipy.ndimage import gaussian_filter1d as gf
from pathlib import Path
A=Path('.')
def block(s): return json.loads(s.read(int.from_bytes(s.read(4),'little')))
with gzip.open(A/'rig.bin') as f:
    block(f);f.read(12);n=int.from_bytes(f.read(4),'little');f.read(4);spec=json.loads(f.read(n))
with open(A/'hands.bin','rb') as f: hands=block(f)
mo=json.loads((A/'src/motion.json').read_text());names=mo['bones'];stride=3+4*len(names)
fr=np.frombuffer(gzip.decompress(base64.b64decode(mo['data'])),'<i2').reshape(-1,stride);s0,c0,_=mo['clips']['stop'];rest=fr[s0+c0-1]
no=spec['nodes'];par={names[q]:names[i] for i in range(len(names)) for q in no[i].get('children',[]) if q<len(names)}
off={k:np.array(no[i]['translation']) for i,k in enumerate(names)}
body=json.load(open(DIR+'/body.json'))['mesh'];mid=body['Midnight']
B={}
for k,m in zip(mid['names'],mid['inv']):
    if k.startswith('mixamorig'): B[k[9:]]=np.linalg.inv(np.array(m).reshape(4,4).T)
for side in hands['sides']:
    for k,v in side['bones'].items(): off[k]=np.array(v['at']);B[k]=np.linalg.inv(np.array(v['inverse']).reshape(4,4).T)
order=names[::-1]
MP={k:B[k][:3,3] for k in names};MQ={k:R.from_matrix(np.linalg.svd(B[k][:3,:3])[0]@np.linalg.svd(B[k][:3,:3])[2]) for k in names}
u=lambda a:a/np.linalg.norm(a,axis=-1,keepdims=True)
def aim(a,b):
    a,b=u(np.asarray(a,float)),u(np.asarray(b,float));return R.from_quat(np.concatenate([np.cross(a,b),1+(a*b).sum(-1,keepdims=True)],-1))
C=lambda k:BP['bone_%03d'%k];CQ=lambda k:Q['bone_%03d'%k]*BQ['bone_%03d'%k].inv();CP=lambda k:P['bone_%03d'%k]
def frame(d,s):
    x=u(d);y=u(s-x*(s@x));return R.from_matrix(np.stack([x,y,np.cross(x,y)],1))
D={} # bone -> (captured world turn, alignment of the two bind poses)
I=R.identity()
def put(k,c,al): D[k]=(CQ(c),al)
put('Hips',1,I);put('Spine',35,I);put('Spine1',36,I);put('Spine2',37,I);put('Neck',110,I);put('Head',113,I)
for s,(ul,ll,ft,toe,cl,ua,fa,ha,fing) in dict(Left=(2,3,6,8,74,75,76,78,dict(Pinky=80-1+0,Ring=84,Middle=88,Index=92,Thumb=96)),Right=(18,19,22,24,38,39,40,42,dict(Pinky=43,Ring=48,Middle=52,Index=56,Thumb=60))).items():
    an=4 if s=='Left' else 20;wr=77 if s=='Left' else 41
    put(s+'UpLeg',ul,aim(MP[s+'Leg']-MP[s+'UpLeg'],C(ll)-C(ul)));put(s+'Leg',ll,aim(MP[s+'Foot']-MP[s+'Leg'],C(an)-C(ll)))
    put(s+'Foot',ft,I);put(s+'ToeBase',toe,I)
    put(s+'Shoulder',cl,aim(MP[s+'Arm']-MP[s+'Shoulder'],C(ua)-C(cl)) if False else I)
    put(s+'Arm',ua,aim(MP[s+'ForeArm']-MP[s+'Arm'],C(fa)-C(ua)));put(s+'ForeArm',fa,aim(MP[s+'Hand']-MP[s+'ForeArm'],C(wr)-C(fa)))
    f=fing;pk=f['Pinky']+1 # the little finger has an extra bone in the palm
    H=frame(C(f['Middle'])-C(wr),C(f['Index'])-C(pk))*frame(MP[s+'HandMiddle1']-MP[s+'Hand'],MP[s+'HandIndex1']-MP[s+'HandPinky1']).inv()
    put(s+'Hand',ha,H)
    for n_,b0 in f.items():
        b0=pk if n_=='Pinky' else b0+(1 if n_=='Thumb' else 0)
        for q in (1,2,3):
            m=MP[s+'Hand'+n_+str(min(q+1,3))]-MP[s+'Hand'+n_+str(min(q,2))]
            c=C(b0+min(q,3))-C(b0+min(q,3)-1)
            put(s+'Hand'+n_+str(q),b0+q-1,aim(H.apply(m),c)*H)

# The camera looked down on the studio a little: turn the capture until the floor under her feet is level.
foot_=dict(Left=CP(7),Right=CP(23))
c_=np.concatenate([foot_[s] for s in foot_]);low=np.ones(len(c_),bool)
for _ in range(8):
    k=np.polyfit(c_[low,2],c_[low,1],1);low=c_[:,1]-np.polyval(k,c_[:,2])<.012
TILT=R.from_rotvec([np.arctan(k[0]),0,0]);print('floor slope',np.rad2deg(np.arctan(k[0])).round(1),'deg, feet on it',low.mean().round(2))
W={k:TILT*D[k][0]*D[k][1]*MQ[k] for k in names}
def cont(q):
    v=q.as_quat();return v*np.r_[1,np.cumprod(np.sign((v[1:]*v[:-1]).sum(1)))][:,None]
def smooth(q,s): return R.from_quat(gf(cont(q),s,axis=0,mode='nearest'))
W={k:smooth(W[k],.9 if 'Hand' not in k else 1.5) for k in names}
# the arms fly down fastest here, blurred in the video: a little more smoothing
fast=np.exp(-((np.arange(F)-78)/7.)**2)
for k in names:
    if k[4:] in('Arm','ForeArm','Hand') or k[5:] in('Arm','ForeArm','Hand'): W[k]=W[k]*R.from_rotvec((W[k].inv()*smooth(W[k],2)).as_rotvec()*fast[:,None])
E=lambda x:(lambda x:x*x*x*(x*(6*x-15)+10))(np.clip(x,0,1))
def mixR(a,b,w): return a*R.from_rotvec((a.inv()*b).as_rotvec()*np.asarray(w)[:,None])
tile=lambda r,n:R.from_quat(np.tile(r.as_quat(),(n,1)))
def fk(W,hip):
    p={'Hips':hip}
    for k in order[1:]: p[k]=p[par[k]]+W[par[k]].apply(off[k])
    return p
def ik(root,mid,tip,tgt,X,p):
    a=p[root];A1=np.linalg.norm(off[mid]);C1=np.linalg.norm(off[tip]);dd=tgt-a;L0=np.linalg.norm(dd,axis=1,keepdims=True)
    # Near its full length the leg gives in softly, or the knee would snap straight.
    M=(A1+C1)*.998;s=M*.985;L=np.where(L0>s,s+(M-s)*(1-np.exp(-(L0-s)/(M-s))),L0);ax=u(dd)
    al=(A1*A1-C1*C1+L*L)/(2*L);pole=p[mid]-a;pole=u(pole-ax*(pole*ax).sum(1,keepdims=True))
    kn=a+ax*al+pole*np.sqrt(np.maximum(0,A1*A1-al*al));tp=a+ax*L
    X[root]=aim(p[mid]-a,kn-a)*X[root];X[mid]=aim(p[tip]-p[mid],tp-kn)*X[mid];return (L0-L).max()
sides=('Left','Right')
# her usual stance
q0={k:R.from_quat(rest[3+i*4:7+i*4]/32767) for i,k in enumerate(names)};h0=rest[:3]/20000
W0={'Hips':q0['Hips']};p0={'Hips':h0}
for k in order[1:]: W0[k]=W0[par[k]]*q0[k];p0[k]=p0[par[k]]+W0[par[k]].apply(off[k])
# Two body waves (seconds 3 to 5 of the video): hips tucked under with the chest hollow, then the chest out and up with the
# hips back. The capture has them in time but far too shallow, so make each part of them as deep as in the video.
WA,WB=81,143;tt=np.arange(F);wave=E((tt-WA+7)/12)*E((WB+7-tt)/14);mid_=slice(WA+4,WB-4)
def heading(k):
    f=(W[k]*MQ[k].inv()).apply([0,0,1.]);return np.arctan2(f[:,0],f[:,2]),np.arcsin(np.clip(f[:,1],-1,1))
yaw_,tuck=heading('Hips');tuck=gf(tuck,1);tuck=(tuck-tuck[mid_].mean())
turn_=R.from_rotvec(np.c_[0*wave,wave*np.deg2rad(TURN:=10),0*wave]);side_=turn_.apply(np.c_[np.cos(yaw_),0*yaw_,-np.sin(yaw_)]);ahead=turn_.apply(np.c_[np.sin(yaw_),0*yaw_,np.cos(yaw_)])
def deepen(k,more,lift,early=0,who=()):
    # early: the capture trails the video there by that many frames
    a=heading(k)[1];a=a-a[mid_].mean();a=(1+more)*gf(np.interp(tt+early,tt,a),1.2)-a
    G=R.from_rotvec(-side_*(wave*(a+np.deg2rad(lift)))[:,None])*turn_
    for q_ in (k,*who): W[q_]=G*W[q_]
deepen('Hips',1.3,0,1);deepen('Spine',1,2,3);deepen('Spine1',1.6,6,4);deepen('Spine2',2.5,9,4,('LeftShoulder','RightShoulder'));deepen('Neck',0,3)
bend=np.mean([np.linalg.norm(CP(a_)-CP(c_),axis=1) for a_,c_ in((2,4),(18,20))],0);bend=gf(bend-bend[mid_].mean(),1)
sway=ahead*(wave*tuck/np.deg2rad(6)*.045)[:,None];sway[:,1]+=wave*(.9*np.clip(bend,-.05,.05)-.025)
# When is a foot down? Seen from the camera it then hardly moves. (How far away she is, the capture knows less well.)
cap={s:TILT.apply(foot_[s]) for s in sides};down={}
for s in sides:
    v=np.linalg.norm(np.gradient(gf(cap[s][:,:2],1.2,axis=0),axis=0),axis=1)*FPS;up=cap[s][:,1]-np.percentile(cap[s][:,1],15)
    d=(v<.28)&(up<.05);r=np.flatnonzero(np.diff(np.r_[0,d,0]));a=r.reshape(-1,2).tolist();j_=[]
    for x in a:
        if j_ and x[0]-j_[-1][1]<3: j_[-1][1]=x[1]
        else: j_.append(x)
    down[s]=[x for x in j_ if x[1]-x[0]>=5];print(s,'down',down[s])
t=np.arange(F)
win=lambda spans,r:np.max([np.zeros(F)]+[E((t-a+r)/r)*E((b-1+r-t)/r) for a,b in spans],0)
on={s:win(down[s],4) for s in sides}
# She danced in heels; Mira is barefoot. Turn each foot by what it takes to lie flat when it stands.
flat={s:R.from_matrix(np.eye(3)) for s in sides}
for s in sides:
    T=W[s+'Foot']*W0[s+'Foot'].inv();f=T.apply([0,0,1.]);up=T.apply([0,1.,0]);w=on[s]>.9
    pitch=np.median(np.arctan2(-f[w,1],np.hypot(f[w,0],f[w,2])));roll=np.median(np.arcsin(T.apply([1.,0,0])[w,1]))
    print(s,'heel',np.rad2deg(pitch).round(1),'roll',np.rad2deg(roll).round(1))
    fix=R.from_euler('xz',[-pitch,-roll]);flatT=T*fix
    # fully flat while it carries her, except for a heel that is clearly raised
    f2=flatT.apply([0,0,1.]);yaw=gf(np.unwrap(np.arctan2(f2[:,0],f2[:,2])),3);Y=R.from_rotvec(np.c_[0*yaw,yaw,0*yaw])
    lift_=np.arcsin(np.clip(-f2[:,1],-1,1));keep_=E((np.abs(lift_)-np.deg2rad(8))/np.deg2rad(14))
    G=mixR(flatT,Y,on[s]*(1-keep_));W[s+'Foot']=G*tile(W0[s+'Foot'],F)
    toe=mixR(G,Y,on[s]*keep_);W[s+'ToeBase']=smooth(toe,1)*tile(W0[s+'ToeBase'],F)
# Where she is: the standing feet stay where they are, and the capture only says roughly where that is.
import scipy.sparse as sp
from scipy.sparse.linalg import spsolve
zero=np.zeros((F,3));p=fk(W,zero);size=np.linalg.norm(off['LeftLeg'])+np.linalg.norm(off['LeftFoot']);size/=np.linalg.norm(CP(3)[0]-CP(2)[0])+np.linalg.norm(CP(4)[0]-CP(3)[0]);print('size',size.round(3))
root=TILT.apply(CP(1))*size;hip=np.zeros((F,3));Df=sp.diags([-1.,1.],[0,1],shape=(F-1,F),dtype=float);D2=sp.diags([1.,-2.,1.],[0,1,2],shape=(F-2,F),dtype=float)
for c,pull in((0,.03),(2,.004)):
    A=[pull*sp.eye(F),1.2*D2];b=[pull*root[:,c],np.zeros(F-2)]
    for s in sides:
        w=sp.diags(6*on[s][1:]*on[s][:-1]);A.append(w@Df);b.append(-(w@Df)@p[s+'ToeBase'][:,c])
    A=sp.vstack(A).tocsr();hip[:,c]=spsolve((A.T@A).tocsc(),A.T@np.concatenate(b))
hip[:,0]-=.5*(hip[:,0].min()+hip[:,0].max());hip[:,2]+=h0[2]-hip[:,2].mean()
# soles, to find what touches the floor
m=body['Feet'];bm=np.array(m['bind']).reshape(4,4).T;v_=np.array(m['pos']).reshape(-1,3)@bm[:3,:3].T+bm[:3,3]
si,sw=np.array(m['si'],int).reshape(-1,4),np.array(m['sw']).reshape(-1,4)
def sole(s,X,p):
    pick=np.flatnonzero((v_[:,0]>0)==(s=='Left'));pick=pick[v_[pick,1]<.06][::3];o=np.zeros((len(X[s+'Foot']),len(pick)));tw=np.zeros(len(pick))
    for bi,nm in enumerate(m['names']):
        k=nm.replace('mixamorig','');w=(sw[pick]*(si[pick]==bi)).sum(1)
        if not w.any(): continue
        k=k if k in MP else s+'ToeBase'
        o+=((X[k]*MQ[k].inv()).as_matrix()[:,1]@(v_[pick]-MP[k]).T+p[k][:,1:2])*w;tw+=w
    return (o/tw).min(1)
floor=min(sole(s,{k:tile(W0[k],1) for k in names},{k:p0[k][None] for k in names})[0] for s in sides)
p=fk(W,hip);low={s:sole(s,W,p)-floor for s in sides}
w=np.stack([on[s]+1e-4*np.exp(-low[s]*40+40*min(low[s].min(),0)) for s in sides]);l=np.stack([low[s] for s in sides])
# of two standing feet the lower one carries her
hip[:,1]-=gf((w*np.exp(-l*60)*l).sum(0)/(w*np.exp(-l*60)).sum(0),2.2)
hip+=sway
p=fk(W,hip);tg={}
for s in sides:
    toe=p[s+'ToeBase'];g=np.zeros((F,3));tot=np.zeros(F)
    for a,b in down[s]:
        k=win([(a,b)],4)+1e-12;g+=k[:,None]*toe[a:b].mean(0);tot+=k
    g=g/np.maximum(tot,1e-9)[:,None];o=on[s][:,None];move=(g-toe)*o;move[:,1]=0
    lo=sole(s,W,p)-floor;move[:,1]=-lo*on[s]+np.maximum(0,-lo)*(1-on[s]);move[:,1]=gf(move[:,1],.8)
    tg[s]=p[s+'Foot']+move;print(s,'moved by at most',np.abs(move).max(0).round(3))
# where a leg would be too short for it, lower the hips
for _ in range(3):
    need=np.max([np.linalg.norm(tg[s]-p[s+'UpLeg'],axis=1)-.985*(np.linalg.norm(off[s+'Leg'])+np.linalg.norm(off[s+'Foot'])) for s in sides],0)*(wave>0);hip[:,1]-=1.5*gf(np.maximum(0,need),2.5);p=fk(W,hip)
W1=dict(W);p=fk(W1,hip)
for s in sides: print(s,'leg short by',ik(s+'UpLeg',s+'Leg',s+'Foot',tg[s],W1,p).round(3))

# In from her usual stance, and back to it: first one foot steps, then the other, and her arms swing along.
IN,OUT=34,44
def bridge(n,A,B,ha,hb,fa,fb,steps,arc=.045):
    x=np.arange(n)/(n-1);e=E(x);X={}
    for k in names: X[k]=mixR(tile(A[k],n),tile(B[k],n),e)
    h=ha*(1-e[:,None])+hb*e[:,None];h[:,1]-=.018*np.sin(np.pi*x)**2;T={}
    for s,(a,b) in steps.items():
        y=np.clip((x-a)/(b-a),0,1);z=E(y)[:,None];T[s]=fa[s]*(1-z)+fb[s]*z;T[s][:,1]+=arc*np.sin(np.pi*y)**2
        for k in(s+'Foot',s+'ToeBase'): X[k]=mixR(tile(A[k],n),tile(B[k],n),z[:,0])
    p=fk(X,h)
    for s in steps: ik(s+'UpLeg',s+'Leg',s+'Foot',T[s],X,p)
    return X,h
a0={k:W1[k][0] for k in names};a1={k:W1[k][-1] for k in names};pp=fk(W1,hip);f0={s:p0[s+'Foot'] for s in sides}
other={'Left':'Right','Right':'Left'};first=max(sides,key=lambda s:on[s][:4].sum());last=min(sides,key=lambda s:np.linalg.norm(pp[s+'Foot'][-1]-f0[s]))
Xi,hi=bridge(IN,W0,a0,h0,hip[0],f0,{s:pp[s+'Foot'][0] for s in sides},{first:(.12,.55),other[first]:(.5,1.)})
Xo,ho=bridge(OUT,a1,W0,hip[-1],h0,{s:pp[s+'Foot'][-1] for s in sides},f0,{last:(.15,.52),other[last]:(.5,.88)})
Wf={};hf=np.concatenate([hi[:-1],hip,ho[1:]]);N=len(hf)
# the two joins: no sudden stops
join=np.zeros(N)
for c in(IN-1,IN-1+F-1): join=np.maximum(join,np.exp(-((np.arange(N)-c)/5.)**2))
for k in names:
    q=R.from_quat(np.concatenate([Xi[k][:-1].as_quat(),W1[k].as_quat(),Xo[k][1:].as_quat()]));Wf[k]=mixR(q,smooth(q,3.2),join)
hf=hf*(1-join[:,None])+gf(hf,3.2,axis=0,mode='nearest')*join[:,None]
p=fk(Wf,hf)
# and the feet where they were meant to be
plan={s:np.concatenate([fk(Xi,hi)[s+'Foot'][:-1],pp[s+'Foot'],fk(Xo,ho)[s+'Foot'][1:]]) for s in sides}
for s in sides: ik(s+'UpLeg',s+'Leg',s+'Foot',plan[s],Wf,p)
p=fk(Wf,hf);lo={s:sole(s,Wf,p)-floor for s in sides};print('lowest sole',np.minimum(*lo.values()).min().round(3),'highest lower sole',np.minimum(*lo.values()).max().round(3))
for s in sides: print(s,'drift while down',[round(float(np.ptp(p[s+'ToeBase'][IN-1+a:IN-1+b][:,[0,2]],axis=0).max()),3) for a,b in down[s]])
# Her hips are not the dancer's: move a hand that would sink into her body, or her clothes, out to the side.
from scipy.spatial import cKDTree
bm=np.array(mid['bind']).reshape(4,4).T;bv=np.array(mid['pos']).reshape(-1,3)@bm[:3,:3].T+bm[:3,3];bn=np.array(mid['nor']).reshape(-1,3)@bm[:3,:3].T
bi=np.array(mid['si'],int).reshape(-1,4);bw=np.array(mid['sw']).reshape(-1,4);trunk=[i for i,x in enumerate(mid['names']) if x.endswith(('Hips','UpLeg','Spine','Spine1','Spine2'))]
tr=np.flatnonzero((bw*np.isin(bi,trunk)).sum(1)>.95)[::5];bw,bi,bv,bn=bw[tr],bi[tr],bv[tr],bn[tr]
def trunkskin(f):
    o=np.zeros_like(bv);n=np.zeros_like(bv)
    for i in trunk:
        k=mid['names'][i].replace('mixamorig','');w=(bw*(bi==i)).sum(1)[:,None]
        if k not in MP or not w.any(): continue
        T=Wf[k][f]*MQ[k].inv();o+=w*(T.apply(bv-MP[k])+p[k][f]);n+=w*T.apply(bn)
    return o/bw.sum(1)[:,None],u(n)
CLEAR=.03
for it in range(9):
    push={s:np.zeros((N,3)) for s in sides};deep={s:np.zeros(N) for s in sides}
    for f in range(N):
        o,n=trunkskin(f);tree=cKDTree(o)
        for s in sides:
            pts=np.stack([p[s+'Hand'+k][f] for k in('','Middle1','Index1','Pinky1','Middle3','Index3','Pinky3')]);dd,i=tree.query(pts,3)
            if dd.min()>.16: continue
            d=((pts[:,None]-o[i])*n[i]).sum(-1).mean(1);j=d.argmin();deep[s][f]=d[j]-CLEAR
            if d[j]<CLEAR: push[s][f]=u(n[i[j]].mean(0))*(CLEAR-d[j])
    print('hands too deep',{s:(deep[s].min().round(3),int((deep[s]<-.004).sum())) for s in sides})
    for s in sides:
        m_=np.linalg.norm(push[s],axis=1);g=gf(push[s],3,axis=0);k=np.maximum(1,np.max(m_)/max(1e-6,np.linalg.norm(g,axis=1).max()));ik(s+'Arm',s+'ForeArm',s+'Hand',p[s+'Hand']+g*min(k,1.6),Wf,p)
    p=fk(Wf,hf)
q=np.stack([(Wf[par[k]].inv()*Wf[k] if k in par else Wf[k]).as_quat() for k in names],1);q*=np.sign((q[0]*rest[3:].reshape(-1,4)).sum(-1))[None,:,None]
q[1:]*=np.cumprod(np.sign((q[1:]*q[:-1]).sum(-1,keepdims=True)),0)
step=np.rad2deg(2*np.arccos(np.clip(np.abs((q[1:]*q[:-1]).sum(-1)),0,1)));i=np.unravel_index(step.argmax(),step.shape);print('fastest joint',step.max().round(1),'deg/frame',names[i[1]],'at',i[0])
row=np.c_[hf*20000,q.reshape(N,-1)*32767].round();assert np.abs(row).max()<32768;row=row.astype('<i2');row[0]=rest
e2=np.sign((row[-1,3:].reshape(-1,4).astype(float)*rest[3:].reshape(-1,4)).sum(1));r_=rest.copy();r_[3:]=(rest[3:].reshape(-1,4)*e2[:,None]).ravel();row[-1]=r_
out=gzip.compress(np.diff(row,axis=0,prepend=0).astype('<i2').T.tobytes(),9,mtime=0);open('dance.bin','wb').write(out);print('frames',N,'bytes',len(out),'hip x',hf[:,0].min().round(2),hf[:,0].max().round(2),'z',hf[:,2].min().round(2),hf[:,2].max().round(2))
# how evenly everything moves
for k in('LeftHand','RightHand','Hips','Head'):
    a=np.linalg.norm(np.diff(p[k],3,axis=0),axis=1)*1000;print(k,'jerk mm/frame^3: usual',np.median(a).round(1),'most',a.max().round(1),'at',int(a.argmax()))
