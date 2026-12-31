"""Fits the captured yoga (rt/cap.glb, from SAM 3D Body on Comfy Cloud) to Mira: writes yoga.bin.
rt/body.json is a dump of the body, hands and feet meshes from the running page (pos, si, sw, names, inv, bind)."""
import json,struct,numpy as np
from scipy.spatial.transform import Rotation as R
def load(f):
    b=open(f,'rb').read();n=struct.unpack('<I',b[12:16])[0];j=json.loads(b[20:20+n]);bi=b[28+n:]
    def acc(i):
        a=j['accessors'][i];v=j['bufferViews'][a['bufferView']];c={'SCALAR':1,'VEC3':3,'VEC4':4,'MAT4':16,'VEC2':2}[a['type']];t={5126:'<f4',5123:'<u2',5121:'u1',5125:'<u4',5122:'<i2'}[a['componentType']]
        return np.frombuffer(bi,t,a['count']*c,v.get('byteOffset',0)+a.get('byteOffset',0)).reshape(-1,c)
    return j,acc
j,acc=load('rt/cap.glb');N=j['nodes'];par={c:i for i,n in enumerate(N) for c in n.get('children',[])};F=697
an=j['animations'][0]
loc={i:(np.tile(n.get('translation',[0,0,0]),(F,1)).astype(float),np.tile(n.get('rotation',[0,0,0,1]),(F,1)).astype(float)) for i,n in enumerate(N)}
for c in an['channels']:
    s=an['samplers'][c['sampler']];i=c['target']['node'];p=c['target']['path']
    if p=='weights':continue
    v=acc(s['output']).astype(float);v=np.tile(v,(F,1)) if len(v)==1 else v
    if len(v)!=F:
        x=acc(s['input']).ravel();v=np.stack([np.interp(np.arange(F)/24,x,v[:,k]) for k in range(v.shape[1])],1)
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
body=json.load(open('rt/body.json'))['mesh'];mid=body['Midnight']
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
W={k:D[k][0]*D[k][1]*MQ[k] for k in names}
def cont(q):
    v=q.as_quat();return v*np.r_[1,np.cumprod(np.sign((v[1:]*v[:-1]).sum(1)))][:,None]
def smooth(q,s): v=gf(cont(q),s,axis=0,mode='nearest');return R.from_quat(v)
W={k:smooth(W[k],1.6 if 'Hand' not in k else 2.2) for k in names}
def fk(W,hip):
    p={'Hips':hip}
    for k in order[1:]: p[k]=p[par[k]]+W[par[k]].apply(off[k])
    return p
def pack(W,hip):
    q=np.stack([(W[par[k]].inv()*W[k] if k in par else W[k]).as_quat() for k in names],1)
    q[1:]*=np.cumprod(np.sign((q[1:]*q[:-1]).sum(-1,keepdims=True)),0);return hip,q
import sys
INTRO=40;fps=24
E=lambda x:(lambda x:x*x*x*(x*(6*x-15)+10))(np.clip(x,0,1))
t=np.arange(F)
def win(spans,r=5):
    w=np.zeros(F)
    for a,b in spans: w=np.maximum(w,E((t-a+r)/r)*E((b+r-t)/r))   # full inside the span, fades just outside it
    return w
def mixR(a,b,w): return a*R.from_rotvec((a.inv()*b).as_rotvec()*np.asarray(w)[:,None])
tile=lambda r:R.from_quat(np.tile(r.as_quat(),(F,1)))
# her usual stance
q0={k:R.from_quat(rest[3+i*4:7+i*4]/32767) for i,k in enumerate(names)};h0=rest[:3]/20000
W0={'Hips':q0['Hips']};p0={'Hips':h0}
for k in order[1:]: W0[k]=W0[par[k]]*q0[k];p0[k]=p0[par[k]]+W0[par[k]].apply(off[k])
# the last seconds settle into that stance
end=E((t-604)/46)
for k in names: W[k]=mixR(W[k],tile(W0[k]),end)
# palms together
pw=win([(-9,147)],9)
def handframe(s,X): return X[s+'Hand']*MQ[s+'Hand'].inv()
dirs={s:(u(MP[s+'HandMiddle1']-MP[s+'Hand']),u(MP[s+'HandIndex1']-MP[s+'HandPinky1'])) for s in('Left','Right')}
d=u(sum(handframe(s,W).apply(dirs[s][0]) for s in dirs));c=sum(handframe(s,W).apply(dirs[s][1]) for s in dirs)
d[:,0]*=.3;d=u(gf(d,3,axis=0));c[:,0]=0;c=u(gf(c,3,axis=0));c=u(c-d*(c*d).sum(1,keepdims=True))
Fr=R.from_matrix(np.stack([d,c,np.cross(d,c)],2));n=np.cross(d,c);n*=np.sign(n[:,:1])  # towards her left
palm={}
hm=body['Hands'];hv=np.array(hm['pos']).reshape(-1,3)
bindm=np.array(hm['bind']).reshape(4,4).T;hv=hv@bindm[:3,:3].T+bindm[:3,3]
for s in dirs:
    G=Fr*frame(*dirs[s]).inv();W[s+'Hand']=mixR(W[s+'Hand'],G*MQ[s+'Hand'],pw)
    for f_ in('Index','Middle','Ring','Pinky'):
        for q in(1,2,3):
            k=s+'Hand'+f_+str(q);m=MP[s+'Hand'+f_+str(min(q+1,3))]-MP[s+'Hand'+f_+str(min(q,2))]
            fan=dict(Index=.05,Middle=0,Ring=-.03,Pinky=-.07)[f_]
            W[k]=mixR(W[k],aim(G.apply(m),d+c*fan)*G*MQ[k],pw)
    G2=G*MQ[s+'Hand'];  # thumbs rest along the index fingers
    for q in(1,2,3):
        k=s+'HandThumb'+str(q);m=MP[s+'HandThumb'+str(min(q+1,3))]-MP[s+'HandThumb'+str(min(q,2))]
        W[k]=mixR(W[k],aim(G.apply(m),d*.88+c*[.55,.35,.2][q-1])*G*MQ[k],pw)
    al,ac=dirs[s];nn=np.cross(al,ac);nn*=-np.sign(nn@np.array([1 if s=='Left' else -1,0,0])) if False else 1
    side=1 if s=='Left' else -1;v=hv[np.sign(hv[:,0])==side]-MP[s+'Hand'];L=v@al;ex=v@nn;A_=np.abs(v@u(ac-al*(al@ac)))
    near=(L>.03)&(L<.10)&(A_<.035);palm[s]=(ex[near].min(),ex[near].max())
print('palm extents',palm)
# legs
def ik(root,mid,tip,tgt,X,p,w=None):
    a=p[root];A1=np.linalg.norm(off[mid]);C1=np.linalg.norm(off[tip]);dd=tgt-a;L=np.linalg.norm(dd,axis=1,keepdims=True)
    miss=np.maximum(0,L-(A1+C1)*.9995);L=np.minimum(L,(A1+C1)*.9995);ax=u(dd)
    al=(A1*A1-C1*C1+L*L)/(2*L);pole=p[mid]-a;pole=u(pole-ax*(pole*ax).sum(1,keepdims=True))
    kn=a+ax*al+pole*np.sqrt(np.maximum(0,A1*A1-al*al));tp=a+ax*L
    X[root]=aim(p[mid]-a,kn-a)*X[root];X[mid]=aim(p[tip]-p[mid],tp-kn)*X[mid]
    return miss
an={s:p0[s+'Foot'] for s in dirs};zero=np.zeros((F,3))
S=1.05
spans=dict(Right=[((-9,169),0,0),((183,206),-.30*S,0),((214,319),-.385*S,0),((330,387),0,0),((544,F+9),0,0)],
           Left=[((-9,10),0,0),((168,331),.535*S,.0),((344,387),0,0),((544,F+9),0,0)])
wf={};tg={}
for s,L in spans.items():
    wf[s]=win([x[0] for x in L],6);g=np.zeros((F,3));tot=np.zeros(F)
    for sp,dx,dz in L:
        k=win([sp],6)+1e-9*np.exp(-np.maximum(0,np.maximum(sp[0]-t,t-sp[1]))/30);g+=k[:,None]*(an[s]+[dx,0,dz]);tot+=k
    tg[s]=g/tot[:,None]
# planted feet lie flat, turned as captured
for s in dirs:
    turn=(W[s+'Foot']*MQ[s+'Foot'].inv()).apply([0,0,1.]);yaw=gf(np.unwrap(np.arctan2(turn[:,0],turn[:,2])),6)
    r0=(W0[s+'Foot']*MQ[s+'Foot'].inv()).apply([0,0,1.]);y0=np.arctan2(r0[0],r0[2]);yaw=yaw*(1-end)+y0*end
    st=1-E((t-4)/20);yaw=yaw*(1-st)+y0*st
    Y=R.from_rotvec(np.c_[0*yaw,yaw-y0,0*yaw])
    print(s,'yaw',np.rad2deg(yaw[[0,120,200,260,360,560,690]]).round())
    for k in('Foot','ToeBase'): W[s+k]=mixR(W[s+k],Y*tile(W0[s+k]),wf[s])
p=fk(W,zero)
seat=win([(396,540)],12)
wR,wL=wf['Right'],wf['Left']
sat=an['Right']*.5+an['Left']*.5-gf(.5*(p['RightFoot']+p['LeftFoot']),6,axis=0)[545]
cand=[(wR*(1-seat),tg['Right']-p['RightFoot']),(wL*(1-seat),tg['Left']-p['LeftFoot']),(seat+1e-6,np.tile(sat,(F,1)))]
hip=sum(w[:,None]*v for w,v in cand)/sum(w for w,_ in cand)[:,None]
capy=P['bone_001'][:,1];hip[:,1]=(hip[:,1]*(wR+wL)*(1-seat)+0)/np.maximum(1e-6,(wR+wL)*(1-seat)) if False else hip[:,1]
hip[:,0]*=1;hip=np.c_[gf(hip[:,0],3),gf(hip[:,1],2),gf(hip[:,2],5)]
hip=hip*(1-end[:,None])+h0*end[:,None]
def legs(hip):
    X=dict(W);p=fk(X,hip)
    for s in dirs:
        w=wf[s][:,None];T=p[s+'Foot']*(1-w)+tg[s]*w
        m=ik(s+'UpLeg',s+'Leg',s+'Foot',T,X,p)
        print(s,'leg short by max',m.max().round(3),'at',int(m.argmax()))
    return X
# skin, to find what touches the floor
V=[];
for name,step in(('Midnight',9),('Feet',4),('Hands',6)):
    m=body[name];bm=np.array(m['bind']).reshape(4,4).T;v=np.array(m['pos']).reshape(-1,3)@bm[:3,:3].T+bm[:3,3]
    si=np.array(m['si'],int).reshape(-1,4);sw=np.array(m['sw']).reshape(-1,4)
    base=[re_ for re_ in m['names']]
    V.append((name,v,si,sw,m))
def boneof(nm):
    k=nm.replace('mixamorig','')
    return k if k in MP else None
def skin(X,p,step=9,frames=None,part=None):
    fr_=np.arange(F) if frames is None else frames;out=[]
    for name,v,si,sw,m in V:
        if part and name!=part: continue
        idx=np.arange(0,len(v),step if name=='Midnight' else max(1,step//2));res=np.zeros((len(fr_),len(idx),3));tw=np.zeros(len(idx))
        for bi,nm in enumerate(m['names']):
            w=(sw[idx]*(si[idx]==bi)).sum(1);use=np.nonzero(w>1e-4)[0]
            if not len(use):continue
            k=boneof(nm)
            if k is None:
                k=next((x for x in ('LeftToeBase','RightToeBase') if x[:4] in nm or (nm.endswith('L') if x[0]=='L' else nm.endswith('R'))),None)
                if name=='Feet': k=('LeftToeBase' if np.mean(v[idx[use],0])>0 else 'RightToeBase')
                else: continue
            T=(X[k]*MQ[k].inv())[fr_];o=v[idx[use]]-MP[k]
            res[:,use]+=(T.as_matrix()@o.T).transpose(0,2,1)*w[use][None,:,None]+p[k][fr_][:,None]*w[use][None,:,None];tw[use]+=w[use]
        ok=tw>.6;out.append(res[:,ok]/tw[ok][None,:,None])
    return np.concatenate(out,1)
W1=legs(hip);p=fk(W1,hip)
low=skin(W1,p)[...,1].min(1);low0=low[-1]
print('lowest',{f:round(float(low[f]-low0),3) for f in range(0,697,24)})
# seated: her seat on the floor, and her feet lifted to lie on it too
sit=win([(394,541)],16)
v=V[0][1];si,sw=V[0][2],V[0][3];nm=V[0][4]['names'];hipb=[i for i,x in enumerate(nm) if x.endswith(('Hips','UpLeg'))]
near=(v[:,1]>.84)&(v[:,1]<1.1)&(np.abs(v[:,0])<.19)
def lowof(X,p,part,mask=None):
    keep=[(n_,v_[mask],a_[mask],b_[mask],m_) if mask is not None else (n_,v_,a_,b_,m_) for n_,v_,a_,b_,m_ in V if n_==part]
    global V_;old=V[:];V[:]=keep;o=skin(X,p,9 if mask is None else 4);V[:]=old;return o[...,1].min(1)-low0
rump=gf(lowof(W1,p,'Midnight',near),2);hip[:,1]-=rump*sit+0
lift={s:np.zeros(F) for s in dirs}
fv={s:(V[1][1][:,0]>0)==(s=='Left') for s in dirs}
for it in range(6):
    W1=dict(W);p=fk(W1,hip)
    for s in dirs:
        w=wf[s][:,None];T_=p[s+'Foot']+np.c_[zero[:,0],lift[s],zero[:,0]];T_=T_*(1-w)+tg[s]*w;ik(s+'UpLeg',s+'Leg',s+'Foot',T_,W1,p)
    p=fk(W1,hip)
    for s in dirs:
        l=lowof(W1,p,'Feet',fv[s]);lift[s]=gf(lift[s]+(-l)*np.maximum(sit,0)*(1-wf[s]),1.2)
print('seat height',{f:round(float(lowof(W1,p,'Midnight',near)[f]),3) for f in range(384,560,12)})
for s in dirs: print(s,'foot',{f:round(float(lowof(W1,p,'Feet',fv[s])[f]),3) for f in range(384,560,12)},'lift',lift[s].max().round(3))
low=skin(W1,p)[...,1].min(1)-low0;rest_=gf(np.maximum(0,-low),2);hip[:,1]+=rest_;print('deepest',low.min().round(3),'at',low.argmin())
for s in dirs: tg[s]=tg[s]
W1=dict(W);p=fk(W1,hip)
for s in dirs:
    w=wf[s][:,None];T_=p[s+'Foot']+np.c_[zero[:,0],lift[s],zero[:,0]];T_=T_*(1-w)+tg[s]*w;ik(s+'UpLeg',s+'Leg',s+'Foot',T_,W1,p)
low=skin(W1,fk(W1,hip))[...,1].min(1)-low0;print('lowest after',{f:round(float(low[f]),3) for f in range(0,697,12)})
# palms meet: move the wrists apart to the thickness of her hands
half={s:abs(palm[s][0] if True else 0) for s in dirs}
def arms(X,hip,gap):
    X=dict(X);p=fk(X,hip);mid=.5*(p['LeftHand']+p['RightHand']);mid[:,0]=gf(mid[:,0],2)
    for s,sg in(('Left',1),('Right',-1)):
        T=p[s+'Hand']*(1-pw[:,None])+(mid+sg*n*gap)*pw[:,None];ik(s+'Arm',s+'ForeArm',s+'Hand',T,X,p)
    return X
gap=float(sys.argv[1]) if len(sys.argv)>1 else .012
W2=arms(W1,hip,gap)
# lead-in: from her stance to palms together, forearms swinging up in front
N=INTRO;a=E(np.arange(N)/(N-1));lead={}
keys=np.array([0,.5,1])
from scipy.spatial.transform import Slerp
sw_=R.from_rotvec([np.deg2rad(78),0,0])
for k in names:
    A0,Z=W0[k],W2[k][0]
    if 'ForeArm' in k or 'Hand' in k: ks,rs=[0,.52,1],[A0,sw_*Z,Z]
    else: ks,rs=[0,1],[A0,Z]
    r=Slerp(ks,R.from_quat(np.stack([x.as_quat() for x in rs])))(a);lead[k]=smooth(r,3.5) if len(ks)==3 else r
    if len(ks)==3:
        b_=E(np.arange(N)/8);e_=E((N-1-np.arange(N))/8);w_=np.minimum(b_,e_);lead[k]=r*R.from_rotvec((r.inv()*lead[k]).as_rotvec()*w_[:,None])
Wf={k:R.from_quat(np.concatenate([lead[k][:-1].as_quat(),W2[k].as_quat()])) for k in names}
hf=np.concatenate([(h0*(1-a[:,None])+hip[0]*a[:,None])[:-1],hip]);F2=len(hf)
# feet stay put in the lead-in too
t=np.arange(F2);F=F2
pp=fk(Wf,hf)
for s in dirs:
    T=pp[s+'Foot'].copy();T[:N-1]=an[s]*(1-a[:-1,None])+T[N-1]*a[:-1,None];ik(s+'UpLeg',s+'Leg',s+'Foot',T,Wf,pp)
h,q=pack(Wf,hf)
rowmax=np.rad2deg(2*np.arccos(np.clip((q[1:]*q[:-1]).sum(-1),-1,1)))
i=np.unravel_index(rowmax.argmax(),rowmax.shape);print('fastest joint',rowmax.max().round(1),'deg/frame',names[i[1]],'at',i[0])
row=np.c_[h*20000,q.reshape(F2,-1)*32767].round().astype('<i2')
sg=np.sign((q[0]*rest[3:].reshape(-1,4)).sum(1));row[:,3:]=(row[:,3:].reshape(F2,-1,4)*sg[None,:,None]).reshape(F2,-1)
row[0]=rest
e2=np.sign((row[-1,3:].reshape(-1,4).astype(float)*rest[3:].reshape(-1,4)).sum(1));r_=rest.copy();r_[3:]=(rest[3:].reshape(-1,4)*e2[:,None]).ravel();row[-1]=r_
np.save('rt/row.npy',row);pp=fk(Wf,hf);np.savez('rt/final.npz',low=low-low0)
body_=gzip.compress(np.diff(row,axis=0,prepend=0).astype('<i2').T.tobytes(),9,mtime=0)
open('yoga.bin','wb').write(body_);print('frames',F2,'bytes',len(body_), 'max |hip|',np.abs(h).max())
for s in dirs: print(s,'ankle drift while planted',np.round([np.ptp(pp[s+'Foot'][N-1+a_:N-1+min(b_,696)],axis=0).max() for (a_,b_),*_ in [(( max(x[0][0],0),x[0][1]),) for x in spans[s]]],3))
