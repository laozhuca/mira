"""Fits her idle movements to Mira. Run from agent/: python3 src/idle.py DIR, writes src/idle.json.
DIR/body.json is the dump that yoga.py describes; DIR/head.json has the points of her hair and face as seen from her head bone; DIR/<video>/cap.glb are captures (SAM 3D Body on Comfy Cloud) of five
second videos that begin and end with a woman standing still. Each clip begins and ends in Mira's own stance: her trunk, head and
legs take the turns since the first frame, and an arm goes over to the captured pose itself, as seen from the chest, when it is used."""
import sys,json,gzip,base64,struct
from pathlib import Path
import numpy as np
from scipy.spatial.transform import Rotation as R
from scipy.spatial import cKDTree
from scipy.interpolate import PchipInterpolator
from scipy.ndimage import gaussian_filter1d
DIR=sys.argv[1];FPS=24
CLIPS={'Nails':'01-check-nails','Hair':'02-play-with-hair','Shift':'03-shift-weight','Hip':'04-check-hip','Shoulder':'05-check-shoulder','Neck':'08-stretch-neck','Behind':'09-hands-behind-back',
       'Tuck':'11-tuck-both-sides','Sweep':'12-fingers-through-hair','Twirl':'14-twirl-a-strand','Fringe':'16-brush-fringe-aside'}
USES={'Nails':['Left'],'Hair':['Right'],'Shift':[],'Hip':['Right'],'Shoulder':['Left'],'Neck':['Left'],'Behind':['Left','Right'],'Tuck':['Left','Right'],'Sweep':['Left'],'Twirl':['Right'],'Fringe':['Right']} # the hand she does it with
# Mira's head is larger and her shoulders are narrower: where the wrist goes instead, in metres (her left, up, forward) at some frames
AIM={'Hair':[(12,0,0,0),(22,-.035,.02,-.03),(30,-.045,.03,-.075),(36,-.042,.03,-.065),(44,-.035,.012,-.02),(54,-.02,0,0),(66,-.035,-.01,-.02),(78,-.05,-.02,-.03),(94,0,0,0)],
     'Shoulder':[(14,0,0,0),(28,-.03,.03,-.01),(70,-.03,.03,-.01),(92,0,0,0)],
     'Neck':[(10,0,0,0),(20,.02,0,-.02),(33,0,-.01,-.04),(46,.01,-.025,-.085),(60,.01,-.025,-.085),(70,.015,-.02,-.075),(78,.03,-.01,-.03),(90,0,0,0)],
     'Behind Left':[(10,0,0,0),(22,.05,.03,0),(74,.05,.03,0),(88,0,0,0)],'Behind Right':[(10,0,0,0),(22,-.05,.03,0),(74,-.05,.03,0),(88,0,0,0)]}
HEAD=['Tuck','Sweep','Twirl','Fringe'] # near her head the hand keeps its distance from it: the performer has none of Mira's hair
# The capture bends her head too little, so as seen from the head her hands are too low and too far forward: moved by this, like AIM
SHIFT={'Tuck':[(0,0,.045,-.05),(34,0,.045,-.05),(46,0,.04,-.035),(58,0,.01,0),(76,0,0,0)],'Sweep':[(0,0,.035,0),(30,.01,.03,0),(40,.06,0,0),(54,.09,-.01,0),(66,.08,-.03,0),(86,.02,0,0)],
       'Twirl':[(0,0,.05,-.05),(60,0,.05,-.05),(80,0,.02,0)],'Fringe':[(0,0,.045,-.01),(40,0,.035,-.02),(60,0,.01,-.03),(84,0,0,0)]}
# The hand lies on her skin between the middle two frames, or this far off it: her right hand lies in her left.
RESTS={'Shoulder':(24,36,70,80,0),'Behind Left':(12,22,76,88,0),'Behind Right':(12,22,76,88,.036)}
ROUND=['Behind'] # her hands go round her body: they leave it sideways on the way, and backwards once they are there
# The capture turns her head less than she does in the videos: (from, fully from, fully until, until, degrees to her left, degrees down)
TURNS={'Nails':(12,28,78,96,12,9),'Hip':(6,24,78,94,-5,9),'Shoulder':(12,26,76,92,-4,8),'Tuck':(8,20,36,54,0,9)}
gf=lambda a,s:gaussian_filter1d(a,s,axis=0,mode='nearest')
u=lambda a:a/np.linalg.norm(a,axis=-1,keepdims=True)
E=lambda x:(lambda x:x*x*x*(x*(6*x-15)+10))(np.clip(x,0,1))
def aim(a,b):
    a,b=np.broadcast_arrays(u(np.asarray(a,float)),u(np.asarray(b,float)));return R.from_quat(np.concatenate([np.cross(a,b),1+(a*b).sum(-1,keepdims=True)],-1))
def mix(a,b,w): return a*R.from_rotvec((a.inv()*b).as_rotvec()*np.asarray(w)[:,None])
def smooth(q,s):
    v=q.as_quat();v*=np.r_[1,np.cumprod(np.sign((v[1:]*v[:-1]).sum(1)))][:,None];return R.from_quat(gf(v,s))
tile=lambda r,n:R.from_quat(np.tile(r.as_quat(),(n,1)))
far=lambda a,b:(a.inv()*b).magnitude()

def capture(file):
    """World place and turn of every captured bone in every frame, and in the bind pose."""
    b=Path(file).read_bytes();n=struct.unpack('<I',b[12:16])[0];j=json.loads(b[20:20+n]);bi=b[28+n:]
    def acc(i):
        a=j['accessors'][i];v=j['bufferViews'][a['bufferView']];c={'SCALAR':1,'VEC3':3,'VEC4':4,'MAT4':16,'VEC2':2}[a['type']];t={5126:'<f4',5123:'<u2',5121:'u1',5125:'<u4',5122:'<i2'}[a['componentType']]
        return np.frombuffer(bi,t,a['count']*c,v.get('byteOffset',0)+a.get('byteOffset',0)).reshape(-1,c)
    N=j['nodes'];up={c:i for i,n in enumerate(N) for c in n.get('children',[])};an=j['animations'][0]
    F=max(j['accessors'][s['input']]['count'] for s in an['samplers'])
    loc={i:[np.tile(n.get('translation',[0,0,0]),(F,1)).astype(float),np.tile(n.get('rotation',[0,0,0,1]),(F,1)).astype(float)] for i,n in enumerate(N)}
    for c in an['channels']:
        s=an['samplers'][c['sampler']];p=c['target']['path']
        if p in('weights','scale'): continue
        v=acc(s['output']).astype(float);x=acc(s['input']).ravel()
        loc[c['target']['node']][p=='rotation']=np.stack([np.interp(np.arange(F)/FPS,x,v[:,k]) for k in range(v.shape[1])],1) if len(v)>1 else np.tile(v,(F,1))
    P={};Q={};BP={};BQ={};inv=acc(j['skins'][0]['inverseBindMatrices']).reshape(-1,4,4).transpose(0,2,1)
    for k,i in enumerate(j['skins'][0]['joints']): m=np.linalg.inv(inv[k]);BP[N[i]['name']]=m[:3,3];BQ[N[i]['name']]=R.from_matrix(m[:3,:3])
    def go(i):
        n=N[i]['name'];t,r=loc[i];r=R.from_quat(r)
        if i in up: a=N[up[i]]['name'];P[n]=P[a]+Q[a].apply(t);Q[n]=Q[a]*r
        else: P[n]=t;Q[n]=r
        for c in N[i].get('children',[]):
            if 'mesh' not in N[c]: go(c)
    go(next(i for i in range(len(N)) if i not in up))
    b=lambda k:'bone_%03d'%k
    a=j['meshes'][0]['primitives'][0]['attributes'];V,J,Wt=(acc(a[k]) for k in('POSITION','JOINTS_0','WEIGHTS_0'))
    own=(Wt*(J==[N[i]['name'] for i in j['skins'][0]['joints']].index(b(113)))).sum(1)>.9
    return F,V[own]-BP[b(113)],(lambda k:P[b(k)]),(lambda k:BP[b(k)]),(lambda k:Q[b(k)]*BQ[b(k)].inv())

# Mira
block=lambda s:json.loads(s.read(int.from_bytes(s.read(4),'little')))
with gzip.open('rig.bin') as f: block(f);f.read(12);n=int.from_bytes(f.read(4),'little');f.read(4);no=json.loads(f.read(n))['nodes']
with open('hands.bin','rb') as f: hands=block(f)
mo=json.loads(Path('src/motion.json').read_text());names=mo['bones'];order=names[::-1];stride=3+4*len(names)
fr=np.frombuffer(gzip.decompress(base64.b64decode(mo['data'])),'<i2').reshape(-1,stride);s0,c0,_=mo['clips']['stop'];rest=fr[s0+c0-1]
par={names[q]:names[i] for i in range(len(names)) for q in no[i].get('children',[]) if q<len(names)};off={k:np.array(no[i]['translation']) for i,k in enumerate(names)}
body=json.load(open(DIR+'/body.json'))['mesh'];mid=body['Midnight'];B={k[9:]:np.linalg.inv(np.array(m).reshape(4,4).T) for k,m in zip(mid['names'],mid['inv']) if k.startswith('mixamorig')}
for side in hands['sides']:
    for k,v in side['bones'].items(): off[k]=np.array(v['at']);B[k]=np.linalg.inv(np.array(v['inverse']).reshape(4,4).T)
MP={k:B[k][:3,3] for k in names};MQ={}
for k in names: a,_,c=np.linalg.svd(B[k][:3,:3]);MQ[k]=R.from_matrix(a@c)
W0={};p0={}
for k in order:
    q=R.from_quat(rest[3+names.index(k)*4:][:4]/32767);W0[k]=W0[par[k]]*q if k in par else q;p0[k]=p0[par[k]]+W0[par[k]].apply(off[k]) if k in par else rest[:3]/20000
def fk(W,hip):
    p={'Hips':hip}
    for k in order[1:]: p[k]=p[par[k]]+W[par[k]].apply(off[k])
    return p
def ik(root,mid,tip,goal,W,p,elbow=None):
    """Two bones reach for the goal, bending the way they already do, or the way given."""
    a=p[root];A,C=np.linalg.norm(off[mid]),np.linalg.norm(off[tip]);d=goal-a;L0=np.linalg.norm(d,axis=1,keepdims=True)
    M=(A+C)*.9985;s=M*.985;L=np.where(L0>s,s+(M-s)*(1-np.exp(-(L0-s)/(M-s))),L0);ax=u(d);al=(A*A-C*C+L*L)/(2*L)
    pole=p[mid]-a if elbow is None else elbow;pole=u(pole-ax*(pole*ax).sum(1,keepdims=True));kn=a+ax*al+pole*np.sqrt(np.maximum(0,A*A-al*al))
    W[root]=aim(p[mid]-a,kn-a)*W[root];W[mid]=aim(p[tip]-p[mid],a+ax*L-kn)*W[mid];return (L0-L).max()
# her skin, for what her hands may not enter
bm=np.array(mid['bind']).reshape(4,4).T;bv=np.array(mid['pos']).reshape(-1,3)@bm[:3,:3].T+bm[:3,3];bn=np.array(mid['nor']).reshape(-1,3)@bm[:3,:3].T
bi=np.array(mid['si'],int).reshape(-1,4);bw=np.array(mid['sw']).reshape(-1,4)
def skin(W,p,side):
    """Her body without the arm of that side: its points and normals, in a frame."""
    own=[i for i,x in enumerate(mid['names']) if x.startswith('mixamorig') and x[9:] in MP and not(x[9:].startswith(side) and any(y in x for y in('Arm','Hand','Shoulder'))) and 'Hand' not in x]
    pick=np.flatnonzero((bw*np.isin(bi,own)).sum(1)>.97)[::4]
    def at(f):
        o=np.zeros((len(pick),3));n=o.copy()
        for i in own:
            w=(bw[pick]*(bi[pick]==i)).sum(1)[:,None]
            if w.any(): k=mid['names'][i][9:];T=W[k][f]*MQ[k].inv();o+=w*(T.apply(bv[pick]-MP[k])+p[k][f]);n+=w*T.apply(bn[pick])
        return o/bw[pick].sum(1,keepdims=True),u(n)
    return at

# the surface of a head: how far it reaches from its middle, by direction
def globe(pts,mid,q):
    d=pts-mid;r=np.linalg.norm(d,axis=1);tree=cKDTree(d/r[:,None]);c=[];g=[]
    for a in np.radians(np.arange(-87,90,6)):
        for o in np.radians(np.arange(0,360,6)): c.append([np.cos(a)*np.sin(o),np.sin(a),np.cos(a)*np.cos(o)])
    c=np.array(c);near=tree.query_ball_point(c,.16);R0=np.array([np.percentile(r[i],q) if len(i)>3 else np.nan for i in near]);ok=~np.isnan(R0);t=cKDTree(c[ok]);R0=R0[ok]
    def reach(u):
        x,i=t.query(u,24);w=np.exp(-(x/.14)**2);return (R0[i]*w).sum(-1)/w.sum(-1)
    return reach
hd=json.load(open(DIR+'/head.json'));hp=np.vstack([np.array(hd[k]).reshape(-1,3) for k in('hair','face')]);hp=hp[~((abs(hp[:,0])>.095)&(hp[:,1]>.135))] # without the cat ears
MID=np.array([0,.10,.005]);HAIR=globe(hp,MID,90);PITCH=R.from_euler('X',-7,degrees=True)
FINGERS=dict(Left=(77,78,dict(Pinky=80,Ring=84,Middle=88,Index=92,Thumb=97)),Right=(41,42,dict(Pinky=44,Ring=48,Middle=52,Index=56,Thumb=61)))
LIMBS=dict(Left=(2,3,4,75,76),Right=(18,19,20,39,40))
def frame(d,s): x=u(d);y=u(s-x*(s@x));return R.from_matrix(np.stack([x,y,np.cross(x,y)],1))
def fit(clip):
    F,skull,P,BP,T=capture(f'{DIR}/{CLIPS[clip]}/cap.glb');t=np.arange(F);I=R.identity()
    # level: she stands as upright at the start as Mira does
    v=(P(110)-(P(4)+P(20))/2)[:6].mean(0);r=p0['Neck']-(p0['LeftFoot']+p0['RightFoot'])/2
    L=R.from_rotvec([np.arctan2(v[1],v[2])-np.arctan2(r[1],r[2]),0,0]);print(clip,F,'camera tilt',np.rad2deg(L.as_rotvec()[0]).round(1))
    start=lambda q:q[:4].mean()
    since=lambda c:(lambda q:q*start(q).inv())(smooth(L*T(c),1)) # the turn in the world since she stood still
    W={k:since(c)*tile(W0[k],F) for k,c in dict(Hips=1,Spine=35,Spine1=36,Spine2=37,Neck=110,Head=113,LeftShoulder=74,RightShoulder=38).items()}
    if clip in TURNS:
        a,b_,c,d_,left,down=TURNS[clip];w=E((t-a)/(b_-a))*E((d_-t)/(d_-c))
        for k,part in(('Neck',.4),('Head',1)): W[k]=R.from_euler('YX',np.deg2rad(np.c_[left*w,down*w]*part))*W[k]
    chest=W['Spine2']*MQ['Spine2'].inv()*(smooth(L*T(37),1)).inv()
    used={}
    for s in('Left','Right'):
        ul,ll,an,ua,fa=LIMBS[s];wr,ha,fing=FINGERS[s]
        for k,c in((s+'UpLeg',ul),(s+'Leg',ll)): W[k]=since(c)*tile(W0[k],F)
        for k in(s+'Foot',s+'ToeBase'): W[k]=tile(W0[k],F)
        C={s+'Arm':(ua,aim(MP[s+'ForeArm']-MP[s+'Arm'],BP(fa)-BP(ua))),s+'ForeArm':(fa,aim(MP[s+'Hand']-MP[s+'ForeArm'],BP(wr)-BP(fa)))}
        H=frame(BP(fing['Middle'])-BP(wr),BP(fing['Index'])-BP(fing['Pinky']))*frame(MP[s+'HandMiddle1']-MP[s+'Hand'],MP[s+'HandIndex1']-MP[s+'HandPinky1']).inv();C[s+'Hand']=(ha,H)
        for fn,b0 in fing.items():
            for q in(1,2,3): C[f'{s}Hand{fn}{q}']=(b0+q-1,aim(H.apply(MP[f'{s}Hand{fn}{min(q+1,3)}']-MP[f'{s}Hand{fn}{min(q,2)}']),BP(b0+min(q,3))-BP(b0+min(q,3)-1))*H)
        near=(lambda a:E((gf(a,2)-.10)/.55))(sum(far(tile(start(x),F),x) for x in(T(37).inv()*T(ua),T(37).inv()*T(fa))))
        used[s]=near if s in USES[clip] else 0*near
        for k,(c,al) in C.items():
            own=chest*smooth(L*T(c),1 if 'Hand' not in k else 1.5)*al*MQ[k]
            still=since(c)*tile(W0[k],F) if k in(s+'Arm',s+'ForeArm') else W[par[k]]*tile(W0[par[k]].inv()*W0[k],F)
            W[k]=mix(still,own,used[s])
    # her hips against her planted feet
    way=L.apply(P(1)-(P(4)+P(20))/2);way=gf(way-way[:4].mean(0),1.5);size=(np.linalg.norm(off['LeftLeg'])+np.linalg.norm(off['LeftFoot']))/(np.linalg.norm(P(3)[0]-P(2)[0])+np.linalg.norm(P(4)[0]-P(3)[0]))
    hip=p0['Hips']+way*size
    # exactly her own stance at both ends
    ends=E(t/10)*E((F-1-t)/10)
    for k in names: W[k]=mix(tile(W0[k],F),W[k],ends)
    hip=p0['Hips']+(hip-p0['Hips'])*ends[:,None]
    full=np.linalg.norm(off['LeftLeg'])+np.linalg.norm(off['LeftFoot'])
    reach=.992*full # legs never quite straight, or the knee would snap
    for _ in range(4):
        p=fk(W,hip);need=np.max([np.linalg.norm(p0[s+'Foot']-p[s+'UpLeg'],axis=1)-max(reach,np.linalg.norm(p0[s+'Foot']-p0[s+'UpLeg'])) for s in LIMBS],0);hip[:,1]-=gf(np.maximum(0,need),2)*1.2
    p=fk(W,hip);short=[ik(s+'UpLeg',s+'Leg',s+'Foot',np.tile(p0[s+'Foot'],(F,1)),W,p).round(4) for s in LIMBS];p=fk(W,hip)
    print('  hips move, cm',(np.ptp(hip,axis=0)*100).round(1),'legs short by',short,'used',{s:[int(x) for x in np.flatnonzero(np.diff(np.r_[0,used[s]>.5,0]))] for s in USES[clip]})
    # her hands stay out of her body
    for s in USES[clip]:
        both=clip if clip in AIM else clip+' '+s
        if both in AIM: a=np.array(AIM[both],float);h={k:W[k] for k in names if k.startswith(s+'Hand')};ik(s+'Arm',s+'ForeArm',s+'Hand',p[s+'Hand']+gf(PchipInterpolator(a[:,0],a[:,1:])(t.clip(a[0,0],a[-1,0])),1.5),W,p);W.update(h);p=fk(W,hip)
        if clip in HEAD:
            wr,ha,fing=FINGERS[s];bald=globe(skull,MID-[0,.005,0],90)
            H=W['Head']*PITCH;move=0;h={k:W[k] for k in names if k.startswith(s+'Hand')};x=np.array(SHIFT[clip],float);shift=PchipInterpolator(x[:,0],x[:,1:])(t.clip(0,x[-1,0]))
            seen=lambda c:gf(T(113).inv().apply(P(c)-P(113))-(MID-[0,.005,0])+shift,1)
            pts={k:fing[k[:-1]]+int(k[-1])-1 for k in('Middle1','Index1','Pinky1','Index3','Middle3','Ring3','Pinky3')};out={}
            for k,c in pts.items(): q=seen(c);out[k]=np.linalg.norm(q,axis=1)-bald(u(q))
            close=gf(E((.17-out['Middle3'])/.11)*(E((u(seen(pts['Middle3']))[:,1]+.95)/.35) if clip=='Tuck' else 1),2) # not once they slide down to her neck
            for k in('Middle1','Index3','Middle3'): q=u(seen(pts[k]));move=move+(p['Head']+H.apply(MID+q*(HAIR(q)+out[k])[:,None])-p[s+'Hand'+k])/3
            # while her hands are at her ears the elbows hang down and out, or they would cross her chest
            out_=1 if s=='Left' else -1;bend=p[s+'ForeArm']-p[s+'Arm'];goal=p[s+'Hand']+gf(move*close[:,None],1.5);way=u(goal-p[s+'Arm']);side=lambda v:u(v-way*(v*way).sum(1,keepdims=True))
            if clip=='Tuck': free=gf(close*used[s],2)[:,None];bend=side(bend)*(1-free)+side(np.tile([.55*out_,-1.,-.1],(F,1)))*free
            ik(s+'Arm',s+'ForeArm',s+'Hand',goal,W,p,bend);W.update(h);p=fk(W,hip)
            # where she touches her head the nearest finger lies in the surface of Mira's hair, and elsewhere as far off as it was
            want=np.maximum(0,gf(np.min(list(out.values()),0),1)-.02)+{'Sweep':-.012,'Tuck':-.006,'Fringe':0,'Twirl':0}[clip]
            for it in range(10):
                q={k:H.inv().apply(p[s+'Hand'+k]-p['Head'])-MID for k in pts};gap=np.min([np.linalg.norm(v,axis=1)-HAIR(u(v)) for v in q.values()],0);way=H.apply(u(q['Middle1']+q['Middle3']))
                for at,thick in((1,.024),(.75,.03),(.5,.036)): v=H.inv().apply(p[s+'ForeArm']+(p[s+'Hand']-p[s+'ForeArm'])*at-p['Head'])-MID;x=np.linalg.norm(v,axis=1)-HAIR(u(v))-thick;gap=np.where(x<0,np.minimum(gap,np.maximum(x,-.03)+want),gap) if clip=='Sweep' else gap
                if it in(0,9): print('  ',s,'off her hair, mm',(gap*1000)[::6].round().astype(int).tolist(),'close',(close*9)[::6].astype(int).tolist())
                ik(s+'Arm',s+'ForeArm',s+'Hand',p[s+'Hand']+way*gf((want-gap)*close*used[s],1.5)[:,None],W,p);W.update(h);p=fk(W,hip)
        lie=np.zeros(F)
        gap=0
        if both in RESTS: a,b_,c,d_,gap=RESTS[both];lie=E((t-a)/(b_-a))*E((d_-t)/(d_-c))
        at=skin(W,p,s);tips=[s+'Hand'+x for x in('','Middle1','Index1','Pinky1','Index3','Middle3','Ring3','Pinky3')]
        near=[(o,n,cKDTree(o)) for o,n in map(at,range(F))]
        for it in range(12):
            push=np.zeros((F,3));deep=np.full(F,1.)
            for f in range(F):
                o,n,tree=near[f];pts=np.stack([p[k][f] for k in tips]);dd,i=tree.query(pts,4);d=((pts[:,None]-o[i])*n[i]).sum(-1).mean(1)-np.array([.032,.018,.016,.016,.011,.011,.011,.011]);d=np.where(dd[:,0]>.14,1,d)-gap*lie[f];j=d.argmin();deep[f]=d[j]
                if d[j]<0 or lie[f]: push[f]=-d[j]*(u(u((p[s+'Hand'][f]-hip[f])*[1,0,1])*(1-lie[f])-np.array([0,0,1])*lie[f]) if clip in ROUND else u(n[i[j]].mean(0)))*(1 if d[j]<0 else lie[f])
            if it in(0,11): print('  ',s,'hand nearest to skin, mm',(deep[::6]*1000).clip(-99,99).round().astype(int).tolist())
            g=gf(push,2)*(ends*np.maximum(used[s],.0))[:,None];k=min(1.7,np.abs(push).max()/max(1e-6,np.abs(g).max()));h={k:W[k] for k in names if k.startswith(s+'Hand')};ik(s+'Arm',s+'ForeArm',s+'Hand',p[s+'Hand']+g*k,W,p);W.update(h);p=fk(W,hip)
    q=np.stack([(W[par[k]].inv()*W[k] if k in par else W[k]).as_quat() for k in names],1);q*=np.sign((q[0]*rest[3:].reshape(-1,4)).sum(-1))[None,:,None];q[1:]*=np.cumprod(np.sign((q[1:]*q[:-1]).sum(-1,keepdims=True)),0)
    step=np.rad2deg(2*np.arccos(np.clip(np.abs((q[1:]*q[:-1]).sum(-1)),0,1)));i=np.unravel_index(step.argmax(),step.shape);print('   fastest joint',step.max().round(1),'deg/frame',names[i[1]],'at',i[0])
    row=np.c_[hip*20000,q.reshape(F,-1)*32767].round().astype('<i2');row[[0,-1]]=rest;return row
from multiprocessing import Pool
rows=dict(zip(CLIPS,Pool(4).map(fit,CLIPS,1)));clips={};n=0
for k,r in rows.items(): clips[k]=[n,len(r),FPS];n+=len(r)
# every channel on its own, as changes from frame to frame
data=gzip.compress(np.diff(np.vstack(list(rows.values())),axis=0,prepend=0).astype('<i2').T.tobytes(),9,mtime=0)
Path('src/idle.json').write_text(json.dumps(dict(clips=clips,data=base64.b64encode(data).decode()),separators=(',',':')));print('bytes',len(data))
