"""Fits a captured dance (DIR/cap.glb, from SAM 3D Body on Comfy Cloud) to Mira: python3 src/dance.py DIR, writes dance.bin.
With DIR/hips.json (how far to the side her hips are in the video, in metres) the video shows her only down to the thighs:
then the legs are made up here (see "The legs are made up"), and the result is sway.bin, or groove.bin if hips.json has the
tilt of her hips as well.
DIR/body.json is the dump that yoga.py describes; the first part, up to the turns of every bone, is the same as there."""
import sys,os
DIR=sys.argv[1];MADE=os.path.exists(DIR+'/hips.json');HIPS=__import__('json').load(open(DIR+'/hips.json')) if MADE else []
GROOVE=isinstance(HIPS,dict);CHEER=sys.argv[2:]==['cheer'];FRAMES,FPS=702 if CHEER else 390 if GROOVE else 232 if MADE else 394,30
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

q_=[R.from_quat(rest[3+i*4:7+i*4]/32767) for i in range(len(names))];g_={};h_={} # her neck above her ankles in her usual stance
for k in order: g_[k]=(g_[par[k]] if k in par else I)*q_[names.index(k)];h_[k]=h_[par[k]]+g_[par[k]].apply(off[k]) if k in par else np.zeros(3)
NECK_=h_['Neck']-(h_['LeftFoot']+h_['RightFoot'])/2
# The camera looked down on the studio a little: turn the capture until the floor under her feet is level.
if MADE: # no floor to be seen: she stands as upright as Mira does
    v=(CP(110)-CP(1)).mean(0);r_=MP['Neck']-MP['Hips'];TILT=R.from_rotvec([np.arctan2(v[1],v[2])-np.arctan2(r_[1],r_[2])+np.deg2rad(1.5),0,0]);print('camera tilt',np.rad2deg(TILT.as_rotvec()[0]).round(1))
elif CHEER: # the phone was held by hand, so the floor wanders: what is level comes from how she stands still at the start
    foot_=dict(Left=CP(7),Right=CP(23));v=(CP(110)-(CP(4)+CP(20))/2)[5:45].mean(0);r_=NECK_;TILT=R.from_rotvec([np.arctan2(v[1],v[2])-np.arctan2(r_[1],r_[2]),0,0]);print('camera tilt',np.rad2deg(TILT.as_rotvec()[0]).round(1))
else:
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
fast=np.exp(-((np.arange(F)-78)/7.)**2)*(not MADE and not CHEER)
for k in names:
    if k[4:] in('Arm','ForeArm','Hand') or k[5:] in('Arm','ForeArm','Hand'): W[k]=W[k]*R.from_rotvec((W[k].inv()*smooth(W[k],2)).as_rotvec()*fast[:,None])
E=lambda x:(lambda x:x*x*x*(x*(6*x-15)+10))(np.clip(x,0,1))
def mixR(a,b,w): return a*R.from_rotvec((a.inv()*b).as_rotvec()*np.asarray(w)[:,None])
tile=lambda r,n:R.from_quat(np.tile(r.as_quat(),(n,1)))
def fk(W,hip):
    p={'Hips':hip}
    for k in order[1:]: p[k]=p[par[k]]+W[par[k]].apply(off[k])
    return p
def ik(root,mid,tip,tgt,X,p,bend=None):
    a=p[root];A1=np.linalg.norm(off[mid]);C1=np.linalg.norm(off[tip]);dd=tgt-a;L0=np.linalg.norm(dd,axis=1,keepdims=True)
    # Near its full length the leg gives in softly, or the knee would snap straight.
    M=(A1+C1)*.998;s=M*.985;L=np.where(L0>s,s+(M-s)*(1-np.exp(-(L0-s)/(M-s))),L0);ax=u(dd)
    al=(A1*A1-C1*C1+L*L)/(2*L);pole=p[mid]-a;pole=u(pole-ax*(pole*ax).sum(1,keepdims=True))
    if bend: b_=np.array(bend[0]);pole=u(pole*(1-bend[1])+u(b_-ax*(ax@b_)[:,None])*bend[1]) # which way the elbow points, and how far to go by it
    kn=a+ax*al+pole*np.sqrt(np.maximum(0,A1*A1-al*al));tp=a+ax*L
    X[root]=aim(p[mid]-a,kn-a)*X[root];X[mid]=aim(p[tip]-p[mid],tp-kn)*X[mid];return (L0-L).max()
sides=('Left','Right')
# her usual stance
q0={k:R.from_quat(rest[3+i*4:7+i*4]/32767) for i,k in enumerate(names)};h0=rest[:3]/20000
W0={'Hips':q0['Hips']};p0={'Hips':h0}
for k in order[1:]: W0[k]=W0[par[k]]*q0[k];p0[k]=p0[par[k]]+W0[par[k]].apply(off[k])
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
if MADE:
    # The legs are made up: her hips swing over one foot, whose leg carries her, and that side of the pelvis rises; the other knee
    # softens inwards with the heel off the floor, and that light foot takes a small step now and then.
    t=np.arange(F);walk=np.zeros((F,2)) # + = her left
    if GROOVE: # she also walks about: her feet follow the slow part of her way, and the quick part is the swing
        side=np.array(HIPS['side']);walk[:,0]=gf(side,26);side=side-walk[:,0];side*=1.5;walk[:,0]-=walk[0,0]
        z=gf(TILT.apply(CP(1))[:,2],9)*.7;walk[:,1]=z-z[0];n_=np.clip(side/.06,-1.2,1.2)
    else: side=np.array(HIPS)*1.35;n_=np.clip(side/.08,-1.2,1.2)
    up_=W['Hips']*MQ['Hips'].inv();f=up_.apply([0,0,1.]);yaw=gf(np.arctan2(f[:,0],f[:,2]),3) # which way her hips face: everything below turns with them
    W['Hips']=R.from_rotvec(np.c_[0*t,0*t,np.deg2rad(np.array(HIPS['tilt'])*1.2 if GROOVE else 10*gf(n_,1.5))])*W['Hips']
    mid0=(p0['LeftToeBase']+p0['RightToeBase'])/2
    # (foot, first frame, last frame, to the side, forward), from the middle between her feet, as her hips face
    FEET=dict(Left=(.105,.02),Right=(-.105,-.02))
    STEPS=[('Right',43,58,-.05,.085),('Left',68,84,.15,.05),('Right',97,113,-.13,-.04),('Left',134,150,.06,.07),('Left',158,172,.13,-.02),('Right',180,195,-.05,.08),('Left',213,228,.11,.03)]
    if GROOVE: STEPS=[('Right',5,19,-.10,-.02),('Left',27,42,.10,.03),('Right',54,68,-.05,.06),('Left',76,90,.14,.02),('Right',119,133,-.04,.08),('Left',134,148,.12,-.02),('Right',155,169,-.13,-.02),
        ('Left',174,189,.05,.09),('Right',201,216,-.13,.03),('Left',246,261,.13,0),('Right',291,305,-.13,0),('Left',307,321,.04,.09),('Right',326,339,-.10,-.02),('Left',341,354,.11,.03)]
    ball={};air={};faces={};spans={s:[] for s in sides}
    turned=lambda x,z,y:np.array([x*np.cos(y)+z*np.sin(y),0,z*np.cos(y)-x*np.sin(y)])
    for s in sides:
        own=[q for q in STEPS if q[0]==s];ends=[q[1] for q in own]+[F] # a foot comes down facing as her hips will while it stands
        y0=yaw[:ends[0]].mean();at=np.tile(turned(*FEET[s],y0),(F,1));face=np.full(F,y0);air[s]=np.zeros(F);z0=0
        for (_,a,b,x,z),c in zip(own,ends[1:]):
            y1=yaw[b-4:c].mean()
            y=np.clip((t-a)/(b-a),0,1);e=E(y)[:,None];at=at*(1-e)+(turned(x,z,y1)+[walk[min(b+8,F-1),0],0,walk[min(b+8,F-1),1]])*e;face=face*(1-e[:,0])+y1*e[:,0];air[s]+=np.sin(np.pi*y)**2*(y<1);spans[s].append([z0,a]);z0=b
        faces[s]=face;spans[s].append([z0,F]);ball[s]=at+[mid0[0],p0[s+'ToeBase'][1],mid0[2]];ball[s][:,1]+=.035*air[s]
    down=spans;on={s:1-np.clip(air[s]*3,0,1) for s in sides}
    back=TILT.apply(CP(1))[:,2];back=walk[:,1] if GROOVE else gf(back-back.mean(),3)*.45
    hip=np.c_[mid0[0]+walk[:,0]+side,h0[1]-.022-.026*(1-np.abs(np.clip(n_,-1,1)))**1.5,h0[2]+back];hip[:,1]=gf(hip[:,1],2.5)
    need=np.zeros(F);tg={};pole={}
    for s in sides:
        o_=1 if s=='Left' else -1;free=gf(np.clip(-o_*n_*.95+.12,0,1),2.5);free=np.maximum(free,.8*air[s])
        # in between she swivels on the ball of her foot, the light one more
        fy=faces[s]+gf((.5+.3*free)*(yaw-faces[s]),4);Y=R.from_rotvec(np.c_[0*t,fy-o_*.10*free,0*t]);ky=(yaw+fy)/2;tip_=R.from_rotvec(np.c_[np.deg2rad(36)*free,0*t,0*t])
        W[s+'Foot']=Y*tip_*tile(W0[s+'Foot'],F);W[s+'ToeBase']=Y*R.from_rotvec(np.c_[np.deg2rad(12)*air[s],0*t,0*t])*tile(W0[s+'ToeBase'],F)
        tg[s]=ball[s]-W[s+'Foot'].apply(off[s+'ToeBase'])
        B_=R.from_rotvec(np.c_[0*t,ky,0*t]);pole[s]=u(B_.apply(np.c_[-o_*(.12*np.ones(F)+.62*free)+o_*.22,0*t,1+0*t]))
        for k in(s+'UpLeg',s+'Leg'): W[k]=B_*tile(W0[k],F)
    M_=np.linalg.norm(off['LeftLeg'])+np.linalg.norm(off['LeftFoot'])
    for _ in range(4):
        p=fk(W,hip);need=np.max([np.linalg.norm(tg[s]-p[s+'UpLeg'],axis=1)-.988*M_ for s in sides],0);hip[:,1]-=gf(np.maximum(0,need),2)*1.3
    W1=dict(W);p=fk(W1,hip)
    for s in sides: # point the knees before bending the legs
        a_=p[s+'UpLeg'];ax=u(tg[s]-a_);q_=u(pole[s]-ax*(pole[s]*ax).sum(1,keepdims=True));G=aim(p[s+'Leg']-a_,ax+.35*q_)
        W1[s+'UpLeg']=G*W1[s+'UpLeg'];W1[s+'Leg']=aim(W1[s+'Leg'].apply(off[s+'Foot']),ax-.35*q_)*W1[s+'Leg']
    p=fk(W1,hip)
    for s in sides: print(s,'leg short by',ik(s+'UpLeg',s+'Leg',s+'Foot',tg[s],W1,p).round(3))
else:
    # When is a foot down? Seen from the camera it then hardly moves. (How far away she is, the capture knows less well.)
    cap={s:TILT.apply(foot_[s]) for s in sides};down={}
    if CHEER: # ...and its height is that of the lower foot, over a second or so
        from scipy.ndimage import minimum_filter1d
        ground=gf(minimum_filter1d(np.minimum(cap['Left'][:,1],cap['Right'][:,1]),31),8)
    for s in sides:
        v=np.linalg.norm(np.gradient(gf(cap[s][:,:2],1.2,axis=0),axis=0),axis=1)*FPS;up=cap[s][:,1]-(ground if CHEER else np.percentile(cap[s][:,1],15))
        d=(v<(.4 if CHEER else .28))&(up<.05);r=np.flatnonzero(np.diff(np.r_[0,d,0]));a=r.reshape(-1,2).tolist();j_=[]
        for x in a:
            if j_ and x[0]-j_[-1][1]<3: j_[-1][1]=x[1]
            else: j_.append(x)
        if CHEER: j_=[x for x in j_ if x[1]<690]+[[min([690]+[x[0] for x in j_ if x[1]>=690]),F]] # too near for her feet to be seen at the end: they stay put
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
    p=fk(W,hip);low={s:sole(s,W,p)-floor for s in sides}
    w=np.stack([on[s]+1e-4*np.exp(-low[s]*40+40*min(low[s].min(),0)) for s in sides]);l=np.stack([low[s] for s in sides])
    # of two standing feet the lower one carries her
    hip[:,1]-=gf((w*np.exp(-l*60)*l).sum(0)/(w*np.exp(-l*60)).sum(0),2.2)
    if CHEER: # she also hops and runs on the spot: whatever the smoothing left in the air comes down
        for q in(3,2.2): p=fk(W,hip);hip[:,1]-=gf(np.min([sole(s,W,p)-floor for s in sides],0),q)
    p=fk(W,hip);tg={}
    for s in sides:
        toe=p[s+'ToeBase'];g=np.zeros((F,3));tot=np.zeros(F)
        for a,b in down[s]:
            k=win([(a,b)],4)+1e-12;g+=k[:,None]*toe[a:b].mean(0);tot+=k
        g=g/np.maximum(tot,1e-9)[:,None];o=on[s][:,None];move=(g-toe)*o;move[:,1]=0
        lo=sole(s,W,p)-floor;move[:,1]=-lo*on[s]+np.maximum(0,-lo)*(1-on[s]);move[:,1]=gf(move[:,1],.8)
        tg[s]=p[s+'Foot']+move;print(s,'moved by at most',np.abs(move).max(0).round(3))
    if CHEER: # she walks two metres away and back; Mira has less room, so she takes the same steps, shorter
        d=(hip-hip.mean(0))*[.25,0,.62]+[0,0,(hip[:,2].mean()-h0[2])];d=gf(d,14,axis=0,mode='nearest');hip=hip-d;hip[:,[0,2]]=gf(hip[:,[0,2]],2.5,axis=0,mode='nearest') # a foot that lands doesn't stop her at once
        for s in sides:
            e=d.copy()
            for a,b in down[s]: k=win([(a,b)],4)[:,None];e=e*(1-k)+d[a:b].mean(0)*k
            tg[s]=tg[s]-e
    W1=dict(W);p=fk(W1,hip)
    for s in sides: print(s,'leg short by',ik(s+'UpLeg',s+'Leg',s+'Foot',tg[s],W1,p).round(3))

if MADE and not GROOVE: # the dancer's hand is in her long hair; beside Mira's face it needs more room
    p=fk(W1,hip);ik('RightArm','RightForeArm','RightHand',p['RightHand']+(1-E((t-38)/16))[:,None]*[-.085,-.035,.015],W1,p)
if CHEER:
    # Where one arm hides behind her, or both do, the capture guesses. (from, fully from, fully until, until, a, b): then her arm is
    # held against her chest as it is at frame a, or goes from that to how it is at frame b.
    HELD=dict(Right=[(-9,-8,65,70,64,64),(535,539,552,556,539,553),(662,669,F+8,F+9,64,64)],Left=[(-9,-8,65,70,64,64),(551,559,606,614,300,300),(662,669,F+8,F+9,64,64)])
    for s in sides:
        arm=[k for k in order if k in(s+'Shoulder',s+'Arm',s+'ForeArm') or k.startswith(s+'Hand')];chest=W['Spine2'];own={k:chest.inv()*W1[k] for k in arm}
        for a,b,c,d,fa,fb in HELD[s]:
            w=E((t-a)/(b-a))*E((d-t)/(d-c));e=E((t-b)/(c-b))
            for k in arm: W1[k]=mixR(W1[k],chest*mixR(tile(own[k][fa],F),tile(own[k][fb],F),e),w)
SWAY=MADE and not GROOVE and not CHEER
if SWAY:
    # She starts with her right hand on the side of her neck, under the hair; the capture leaves it in the air beside her cheek.
    # Her wrist stays in front of her shoulder, with the elbow down, and the fingers reach back from there; with the wrist any nearer her arm folds flat and the elbow swings about.
    p=fk(W1,hip);w=(1-E((t-30)/11))[:,None];at=p['RightArm']+(W1['Spine2']*W0['Spine2'].inv()).apply([.05,.045,.155])
    ik('RightArm','RightForeArm','RightHand',p['RightHand']*(1-w)+at*w,W1,p,([-.35,-1,.15],w))
if GROOVE or CHEER or SWAY:
    # This dance is told with the hands, and the capture can't read fingers this small and blurred: it opens them, and often turns
    # the hand over. So these are read off the video by eye. TURN: (frame, where the hand points, where its back faces), in the
    # camera's directions (her left, up, towards it); None leaves it to the capture. SHAPE: (frame, hand shape or None).
    POINTS={'open':dict(Index=(6,10,6,1),Middle=(5,9,6,0),Ring=(6,10,6,-.5),Pinky=(8,12,8,-2),Thumb=((.8,.55,.15),(.92,.32,.18),(.95,.25,.12))),
        'point':dict(Index=(2,6,4,2),Middle=(62,38,20,0),Ring=(70,42,24,-1),Pinky=(66,38,22,-4),Thumb=((.72,.42,.55),(.86,.05,.5),(.88,-.15,.45))),
        'heart':dict(Index=(44,66,22,-9),Middle=(80,98,58,-1),Ring=(84,100,60,-1),Pinky=(86,98,58,-2),Thumb=((.85,.22,.47),(.87,.24,.43),(.78,.52,.34)))}
    flat=((-.1,1,.1),(.1,.1,-1));rest_=((.35,-.25,.9),(0,.9,.3));hang=((0,-.95,.3),(0,.3,.95));face_=((.1,1,.1),(0,.1,-1))
    sweepR=((-1,.15,.2),(0,-.95,-.25));sweepL=((.95,-.2,.2),(0,-.5,-.85))
    TURN=dict(Right=[(61,None),(66,*flat),(71,*sweepR),(73,*sweepR),(77,None),(97,None),(101,(-.1,1,0),(-.7,0,.7)),(108,(-.15,1,0),(-.6,.1,.8)),(120,(.02,1,0),(-.5,.1,.85)),(126,(.15,1,0),(-.35,.2,.9)),(132,(.3,.95,0),(-.25,.3,.9)),
            (138,(.35,.9,0),(-.25,.3,.9)),(150,(.3,.95,0),(-.3,.25,.9)),(162,(.4,.9,0),(-.3,.3,.9)),(166,(.3,.9,.2),(-.3,.3,.9)),(171,None),(199,None),(204,*flat),(209,*sweepR),(211,*sweepR),(215,None),(241,None),
            (246,(-.1,1,0),(-.5,.1,.85)),(252,(0,1,0),(-.3,.1,.95)),(258,(0,1,0),(-.2,.1,.97)),(264,(-.25,1,0),(-.2,.25,.93)),(270,(-.35,.9,0),(-.1,.25,.95)),(276,(-.35,.9,0),(-.1,.25,.95)),(282,(-.1,1,-.2),(-.2,.35,.9)),
            (288,(0,1,0),(-.3,.1,.95)),(294,(-.05,1,0),(-.3,.1,.95)),(300,(-.6,.75,0),(-.2,.3,.93)),(307,(-.75,-.6,.25),(-.45,.5,.75)),(312,(-.85,-.4,.2),(-.3,.5,.8)),(318,(-.75,.65,0),(-.1,.35,.93)),(324,(-.75,.65,0),(-.1,.35,.93)),(330,(-.85,.5,0),(-.1,.35,.93)),
            (342,(-.88,.42,0),(-.05,.35,.93)),(348,(-.95,0,.05),(0,.4,.9)),(354,(-.7,.7,0),(-.05,.3,.95)),(360,(-.82,.5,0),(-.05,.35,.93)),(366,(-.88,.4,0),(-.05,.35,.93)),(372,(-.65,.75,0),(-.05,.3,.95)),(389,(-.65,.75,0),(-.05,.3,.95))],
        Left=[(43,None),(48,*rest_),(54,*hang),(60,*face_),(66,*rest_),(71,*sweepL),(73,*sweepL),(77,None),(97,None),(102,(-.1,1,0),(.55,.05,.8)),(108,(.3,.95,0),(.5,.2,.85)),(120,(.15,1,-.05),(.45,.2,.87)),(132,(.15,.95,-.2),(.35,.3,.88)),
            (150,(.1,.95,-.2),(.35,.3,.88)),(162,(-.1,1,0),(.4,.3,.85)),(166,(-.05,.9,.2),(.4,.3,.85)),(171,None),(181,None),(186,*rest_),(192,*hang),(198,*face_),(204,*rest_),(209,*sweepL),(211,*sweepL),(215,None),(241,None),(246,(.15,1,-.1),(.4,.3,.85)),
            (252,(.1,1,-.05),(.3,.2,.93)),(258,(.05,1,-.05),(.3,.2,.93)),(264,(.45,.85,-.1),(.2,.3,.93)),(270,(.35,.93,0),(.1,.15,.98)),(276,(.1,1,0),(.1,.1,1)),(282,(.45,.8,-.25),(.2,.4,.88)),(288,(.4,.85,-.25),(.2,.4,.88)),
            (294,(.1,1,-.1),(.2,.2,.95)),(300,(.4,.9,.1),(.1,.05,1)),(308,None),(342,None),(348,(.75,.65,0),(0,.3,.95)),(353,None),(355,None),(360,(.75,.6,0),(0,.3,.95)),(366,(.72,.65,0),(0,.3,.95)),(371,None),(389,None)])
    if SWAY: # two fingers and the thumb out, later a fist with the tip of the thumb over the index finger, and a plain fist
        POINTS.update(neck=dict(Index=(10,24,14,3),Middle=(12,26,14,0),Ring=(14,28,15,-2),Pinky=(16,28,15,-6),Thumb=((.72,.62,.3),(.8,.5,.32),(.85,.42,.3))),
            two=dict(Index=(4,5,3,-4),Middle=(4,6,3,2),Ring=(48,72,38,-1),Pinky=(56,70,36,-3),Thumb=((.66,.72,.2),(.8,.6,.05),(.88,.47,-.03))),
            fist=dict(Index=(76,96,55,1),Middle=(80,98,58,0),Ring=(84,98,58,-1),Pinky=(86,96,56,-3),Thumb=((.74,.35,.58),(.62,-.3,.72),(.45,-.72,.53))))
        POINTS['drop']=dict(Index=(52,34,18,1),Middle=(56,36,18,0),Ring=(60,38,20,-1),Pinky=(62,40,20,-3),Thumb=((.66,.72,.2),(.8,.6,.05),(.88,.47,-.03)))
        up_=(-.5,0,.86);ul=(.5,0,.86) # the backs of both hands, turned outwards a little
        TURN=dict(Right=[(-9,(.25,.6,-.76),(-.8,.3,.5)),(31,(.25,.6,-.76),(-.8,.3,.5)),(36,(.85,.45,-.25),(-.45,.85,.3)),(41,None),(143,None),(147,(.5,.87,0),up_),(151,(.5,.87,0),up_),(154,(.33,.94,0),up_),(158,(.22,.97,0),up_),(160,(.12,.95,.3),(-.3,-.3,.9)),(162,(0,.7,.7),(-.2,-.7,.7)),(164,(-.2,0,1),(0,-1,0)),(166,(-.4,-.75,.5),(0,-.5,-.85)),(168,(-.5,-.8,.2),(.1,-.3,-.95)),(170,(-.6,-.75,.1),(.2,-.3,-.9)),(174,None),
                (219,None),(224,(-.03,1,0),(0,0,1)),(F+9,(0,1,0),(0,0,1))],
            Left=[(143,None),(147,(-.5,.87,0),ul),(151,(-.5,.87,0),ul),(154,(-.25,.97,0),ul),(158,(-.05,1,0),ul),(160,(0,.95,.3),(.3,-.3,.9)),(162,(.05,.7,.7),(.2,-.7,.7)),(164,(0,0,1),(.3,-1,0)),(166,(-.35,-.85,.4),(.7,-.5,-.5)),(168,(-.7,-.68,.2),(.6,-.7,-.4)),(170,(-.3,-.95,.1),(.7,-.4,-.6)),(174,None)])
        SHAPES=dict(Right=[(-9,'neck'),(36,'neck'),(44,None),(130,None),(137,'two'),(159,'two'),(164,'drop'),(170,'drop'),(175,None),(178,None),(184,'heart'),(223,'heart'),(227,'fist'),(F+9,'fist')],
            Left=[(114,None),(119,'two'),(159,'two'),(164,'drop'),(170,'drop'),(175,None),(178,None),(184,'heart'),(213,'heart'),(218,'fist'),(F+9,'fist')])
    SHAPE=[(46,None),(51,'open'),(75,'open'),(80,None),(96,None),(100,'point'),(165,'point'),(171,None),(184,None),(189,'open'),(213,'open'),(218,None),(234,None),(238,'point'),(249,'point'),(254,'heart'),(304,'heart'),(308,None),(312,None),(317,'heart'),(389,'heart')]
    if CHEER: # a thumb to the side and over her head, fists, a finger that points away and then at her temple, and so on
        POINTS.update(fist=dict(Index=(76,96,55,1),Middle=(80,98,58,0),Ring=(84,98,58,-1),Pinky=(86,96,56,-3),Thumb=((.74,.35,.58),(.62,-.3,.72),(.45,-.72,.53))),
            thumb=dict(Index=(74,96,55,1),Middle=(80,98,58,0),Ring=(84,98,58,-1),Pinky=(86,96,56,-3),Thumb=((.5,.84,.2),(.3,.95,.05),(.22,.97,0))))
        fwd=(0,0,-1);pump=((0,.65,.75),(0,.75,-.65));side_=((-.12,.12,1),(0,-1,.12));over=((0,.1,1),(.35,.93,-.1));
        TURN=dict(Right=[(72,None),(79,*side_),(94,*side_),(100,(-.2,-.05,1),(-.1,-1,0)),(106,(0,.1,1),(-.55,.83,0)),(112,*over),(119,*over),(124,(0,.5,.85),(.1,.85,-.5)),(130,*pump),(137,*pump),(142,None),(173,None),(180,(.1,.9,.4),(-.1,.4,-.9)),(186,(-.5,.8,.2),(-.6,-.5,-.5)),(192,(-.9,.4,.1),(-.35,-.9,.1)),
                (204,(-1,.1,.1),(0,-1,.1)),(210,(-1,0,.2),(0,-1,.1)),(216,(-.85,.15,.5),(0,-1,.2)),(222,None),(231,None),(236,(.3,.95,.1),fwd),(240,(.5,.85,.1),fwd),(246,(-.75,.65,.1),fwd),(252,(-.95,.3,.1),fwd),(258,(-.85,.5,.1),fwd),(264,(-.92,.38,.1),fwd),(270,(-.85,.5,.1),fwd),
                (276,(.45,.88,0),fwd),(282,(.5,.85,0),fwd),(288,(.55,.83,0),fwd),(294,(-.8,.6,.1),fwd),(300,(-.97,.2,.1),fwd),(306,(-.95,.25,.1),fwd),(312,(-.3,.95,.1),fwd),(318,(.6,.8,0),fwd),(324,(-.9,.4,.1),fwd),(330,(-.25,.95,.1),fwd),(336,(.6,.8,0),fwd),(341,None),
                (613,None),(618,(-.9,.3,.2),(-.3,-.95,.1)),(621,(-.8,.6,.2),(-.3,-.9,-.2)),(626,None)],
            Left=[(F,None),(F+8,(0,1,0),fwd),(F+9,(0,1,0),fwd)]) # the capture has her left hand right throughout
        SHAPES=dict(Right=[(72,None),(78,'thumb'),(119,'thumb'),(125,'fist'),(178,'fist'),(184,None),(190,'open'),(220,'open'),(226,None),(234,'open'),(240,'point'),(337,'point'),(342,None),(350,'open'),(395,'open'),(401,'fist'),(405,'fist'),(410,None),(427,None),(431,'fist'),(494,'fist'),(500,'open'),(514,'open'),(520,None),
                (584,None),(588,'point'),(611,'point'),(617,'open'),(625,'open'),(630,None)],
            Left=[(427,None),(431,'fist'),(494,'fist'),(500,None)])
    from scipy.spatial.transform import Slerp
    def track(keys,make,blank):
        w=gf(np.interp(t,[k[0] for k in keys],[float(k[1] is not None) for k in keys]),1);k_=[k for k in keys if k[1] is not None]
        q=Slerp([k[0] for k in k_],R.concatenate([make(k) for k in k_]))(np.clip(t,k_[0][0],k_[-1][0]));return smooth(q,1.3),w
    for s in sides:
        F_=u(MP[s+'HandMiddle1']-MP[s+'Hand']);x=MP[s+'HandIndex1']-MP[s+'HandPinky1'];T_=u(x-F_*(x@F_));o_=1 if s=='Left' else -1;K_=np.cross(T_,F_)*o_
        base=R.from_matrix(np.stack([F_,K_,np.cross(F_,K_)],1))
        def aimed(k):
            d=u(np.array(k[1],float));b_=np.array(k[2],float);b_=u(b_-d*(b_@d));return R.from_matrix(np.stack([d,b_,np.cross(d,b_)],1))*base.inv()
        q,w=track(TURN[s],aimed,None);cur=W1[s+'Hand']*MQ[s+'Hand'].inv();H=mixR(cur,q,w)
        hb={k:W1[s+'Hand'].inv()*W1[k] for k in names if k.startswith(s+'Hand') and k!=s+'Hand'}
        W1[s+'Hand']=H*MQ[s+'Hand']
        for k in hb: W1[k]=W1[s+'Hand']*hb[k]
        bend=np.cross(F_,-K_) # closes the fingers
        for fn in('Index','Middle','Ring','Pinky','Thumb'):
            bones=[s+'Hand'+fn+str(i) for i in(1,2,3)];dirs=[u(MP[bones[1]]-MP[bones[0]]),u(MP[bones[2]]-MP[bones[1]])];dirs.append(u(2*dirs[1]-dirs[0]) if fn!='Thumb' else dirs[1])
            for i,k in enumerate(bones):
                def shaped(key,i=i,fn=fn):
                    v=POINTS[key[1]][fn]
                    if fn=='Thumb': return aim(dirs[i],u(F_*v[i][0]+T_*v[i][1]-K_*v[i][2]))
                    a0=np.rad2deg(np.arctan2(-dirs[i]@K_,dirs[i]@F_));side_=np.rad2deg(np.arctan2(dirs[i]@T_,dirs[i]@F_))
                    return R.from_rotvec(bend*np.deg2rad(sum(v[:i+1])-a0))*R.from_rotvec(np.cross(F_,T_)*np.deg2rad(v[3]-side_))
                if CHEER or SWAY: # joint by joint, each against the one before: a closed finger has turned by more than half a circle in all
                    if i==0: was=old=now_=H;make=shaped
                    else: make=lambda key,a=before,b=shaped: a(key).inv()*b(key)
                    q,w=track(SHAPES[s],make,None);own=W1[k]*MQ[k].inv();now_=now_*mixR(old.inv()*own,q,w);old=own;before=shaped;W1[k]=now_*MQ[k];continue
                q,w=track(SHAPE,shaped,None);W1[k]=mixR(W1[k],H*q*MQ[k],w)
        # How far that turns her forearm: none when the thumb lies in the plane in which the elbow bends, about a right angle at most
        # either way. Where it is more, her elbow swings a little round the line from shoulder to wrist
        # (not far, or it would cut into her ribs), and the hand stops short of the dancer's.
        # Bone and wrist take half each of what is left, or the wrist would be wrung.
        D_=lambda k:W1[k]*MQ[k].inv();fb=u(MP[s+'Hand']-MP[s+'ForeArm']);z0=u(np.array([0,0,1.])-fb*fb[2])
        def forearm():
            ax=u(W1[s+'ForeArm'].apply(off[s+'Hand']));ua=u(W1[s+'Arm'].apply(off[s+'ForeArm']));flat_=lambda v:u(v-ax*(v*ax).sum(1,keepdims=True));ang=lambda a,b:np.arctan2((np.cross(a,b)*ax).sum(1),(a*b).sum(1))
            into=flat_(np.cross(D_(s+'Arm').apply(np.cross(fb,z0)),ax));bent=np.rad2deg(np.arccos(np.clip((ua*ax).sum(1),-1,1)));w=E((bent-25)/30)[:,None]
            into=flat_(gf(u(into*(1-w)+flat_(-ua)*w),2,axis=0));hd=D_(s+'Hand').apply(F_);v=-o_*ang(into,flat_(aim(hd,ax).apply(D_(s+'Hand').apply(T_))))
            return ax,into,flat_,ang,hd,np.where(v<-np.deg2rad(110),v+2*np.pi,v) # + = palm up
        ax,into,flat_,ang,hd,v=forearm();back_=gf(np.clip(v-np.deg2rad(95),0,np.deg2rad(14)),5);p=fk(W1,hip);line=u(p[s+'Hand']-p[s+'Arm']);sw_=R.from_rotvec(line*(-o_*back_)[:,None])
        for k in(s+'Arm',s+'ForeArm'): W1[k]=sw_*W1[k]
        print(s,'palm turned up',np.rad2deg(v)[::6].round().astype(int).tolist())
        ax,into,flat_,ang,hd,v=forearm();lim=np.deg2rad(150);ok=np.where(v>lim-.3,lim-.3*np.exp(-(v-lim+.3)/.3),v);less=R.from_rotvec(hd*(-o_*gf(ok-v,2.5))[:,None])
        for k in names:
            if k.startswith(s+'Hand'): W1[k]=less*W1[k]
        ax,into,flat_,ang,hd,v=forearm();print(s,'after',np.rad2deg(v)[::6].round().astype(int).tolist())
        if CHEER: j_=np.flatnonzero(np.abs(np.diff(v))>.6);print(s,'forearm turns fast at',[(int(x),int(np.rad2deg(v[x])),int(np.rad2deg(v[x+1]))) for x in j_])
        half=R.from_rotvec(ax*(-o_*gf(v,2)*.5)[:,None]).apply(into);now=flat_(D_(s+'ForeArm').apply(z0));W1[s+'ForeArm']=R.from_rotvec(ax*ang(now,half)[:,None])*W1[s+'ForeArm']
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
    if MADE and not(GROOVE and A is a1): # the hand goes up to her face, and down again, around her and not through her
        for k in order: # wrists and fingers turn with the forearm
            if 'Hand' in k: a=par[k];X[k]=X[a]*mixR(tile(A[a].inv()*A[k],n),tile(B[a].inv()*B[k],n),e)
        H_,o_=('Left',-1) if GROOVE else ('Right',1)
        p=fk(X,h);v=np.sin(np.pi*x)[:,None];tgt=p[H_+'Hand']+v**2*[-.10*o_,0,.15] # elbow down and out
        a_=p[H_+'Arm'];ax=u(tgt-a_);q_=u(p[H_+'ForeArm']-a_-ax*((p[H_+'ForeArm']-a_)*ax).sum(1,keepdims=True));d_=np.array([-.75*o_,-.6,-.25]);d_=u(d_-ax*(ax@d_)[:,None])
        m=np.minimum(1,1.6*v);q_=u(q_*(1-m)+d_*m);L=np.linalg.norm(tgt-a_,axis=1,keepdims=True);A1,C1=np.linalg.norm(off[H_+'ForeArm']),np.linalg.norm(off[H_+'Hand']);L=np.minimum(L,(A1+C1)*.995)
        al=(A1*A1-C1*C1+L*L)/(2*L);kn=a_+ax*al+q_*np.sqrt(np.maximum(0,A1*A1-al*al))
        loc={k:X[par[k]].inv()*X[k] for k in names if k.startswith(H_+'Hand')}
        X[H_+'Arm']=aim(p[H_+'ForeArm']-a_,kn-a_)*X[H_+'Arm'];X[H_+'ForeArm']=aim(p[H_+'Hand']-p[H_+'ForeArm'],a_+ax*L-kn)*X[H_+'ForeArm']
        for k in order:
            if k in loc: X[k]=X[par[k]]*loc[k]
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
            if d[j]<CLEAR:
                away=u(n[i[j]].mean(0))
                if CHEER: # her hand rests on her hip: outwards from the middle of her, as the nearest skin may be on the wrong side of it
                    c_=pts[j]-(p['Hips'][f]+(p['Spine2'][f]-p['Hips'][f])*np.clip((pts[j][1]-p['Hips'][f][1])/(p['Spine2'][f][1]-p['Hips'][f][1]),0,1));c_[1]=0;away=u(u(c_)+.3*away*[1,0,1])
                push[s][f]=away*(CLEAR-d[j])
    print('hands too deep',{s:(deep[s].min().round(3),int((deep[s]<-.004).sum())) for s in sides})
    for s in sides:
        m_=np.linalg.norm(push[s],axis=1);g=gf(push[s],3,axis=0);k=np.maximum(1,np.max(m_)/max(1e-6,np.linalg.norm(g,axis=1).max()));ik(s+'Arm',s+'ForeArm',s+'Hand',p[s+'Hand']+g*min(k,1.6),Wf,p)
    p=fk(Wf,hf)
q=np.stack([(Wf[par[k]].inv()*Wf[k] if k in par else Wf[k]).as_quat() for k in names],1);q*=np.sign((q[0]*rest[3:].reshape(-1,4)).sum(-1))[None,:,None]
q[1:]*=np.cumprod(np.sign((q[1:]*q[:-1]).sum(-1,keepdims=True)),0)
step=np.rad2deg(2*np.arccos(np.clip(np.abs((q[1:]*q[:-1]).sum(-1)),0,1)));i=np.unravel_index(step.argmax(),step.shape);print('fastest joint',step.max().round(1),'deg/frame',names[i[1]],'at',i[0])
row=np.c_[hf*20000,q.reshape(N,-1)*32767].round();assert np.abs(row).max()<32768;row=row.astype('<i2');row[0]=rest
e2=np.sign((row[-1,3:].reshape(-1,4).astype(float)*rest[3:].reshape(-1,4)).sum(1));r_=rest.copy();r_[3:]=(rest[3:].reshape(-1,4)*e2[:,None]).ravel();row[-1]=r_
out=gzip.compress(np.diff(row,axis=0,prepend=0).astype('<i2').T.tobytes(),9,mtime=0);open('groove.bin' if GROOVE else 'sway.bin' if MADE else 'cheer.bin' if CHEER else 'dance.bin','wb').write(out);print('frames',N,'bytes',len(out),'hip x',hf[:,0].min().round(2),hf[:,0].max().round(2),'z',hf[:,2].min().round(2),hf[:,2].max().round(2))
# how evenly everything moves
for k in('LeftHand','RightHand','Hips','Head'):
    a=np.linalg.norm(np.diff(p[k],3,axis=0),axis=1)*1000;print(k,'jerk mm/frame^3: usual',np.median(a).round(1),'most',a.max().round(1),'at',int(a.argmax()))
