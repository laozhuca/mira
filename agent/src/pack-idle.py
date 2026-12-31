"""Bake five-second idle actions against the Agent's last planted pose. Run from agent/."""
import gzip,json,base64
from pathlib import Path
import numpy as np
from scipy.interpolate import PchipInterpolator
from scipy.spatial.transform import Rotation as R
def block(stream):
 return json.loads(stream.read(int.from_bytes(stream.read(4),'little')))
with gzip.open('rig.bin') as f:
 block(f);f.read(12);n=int.from_bytes(f.read(4),'little');f.read(4);spec=json.loads(f.read(n))
with open('hands.bin','rb') as f: hands=block(f)
motion=json.loads(Path('src/motion.json').read_text())
names=motion['bones'];stride=3+4*len(names)
frames=np.frombuffer(gzip.decompress(base64.b64decode(motion['data'])),'<i2').reshape(-1,stride)
start,count,_=motion['clips']['stop'];rest=frames[start+count-1]
nodes=spec['nodes'];parent={names[j]:names[i] for i in range(len(names)) for j in nodes[i].get('children',[]) if j<len(names)}
offset={k:np.array(nodes[i]['translation']) for i,k in enumerate(names)}
for side in hands['sides']:
 for k,v in side['bones'].items():offset[k]=np.array(v['at'])
fps=24;t=np.arange(121)/fps
def unit(a):return a/np.linalg.norm(a,axis=-1,keepdims=True)
def dot(a,b):return (a*b).sum(-1,keepdims=True)
def aim(a,b):
 a,b=unit(a),unit(b);return R.from_quat(np.c_[np.cross(a,b),1+dot(a,b)])
def curve(*pairs):
 x,y=zip(*pairs);return PchipInterpolator(x,y)(t.clip(x[0],x[-1]))
def rot(axis,v):return R.from_rotvec(np.deg2rad(v[:,None])*axis)
def blend(a,b,w):return a*R.from_rotvec((a.inv()*b).as_rotvec()*w[:,None])
def fk(k):
 j=parent[k];p[k]=p[j]+r[j].apply(offset[k]);r[k]=r[j]*q[k]
def world(k,v):
 q[k]=r[parent[k]].inv()*v;fk(k)
def pose(frame):
 q={k:R.from_quat(np.tile(frame[3+i*4:7+i*4],(len(t),1))) for i,k in enumerate(names)}
 return q
def arm(side,keys,turn,wrist,release):
 a,e,h=[side+k for k in ('Arm','ForeArm','Hand')]
 # Interpolate directions rather than positions to keep arm lengths exact.
 u=P[e]-P[a];v=P[h]-P[e];base=np.r_[unit(u)[0],unit(v)[0]]
 path=curve((.18,base),*keys,(4.78,base))
 U,V=unit(path[:,:3]),unit(path[:,3:])
 world(a,aim(u,U)*B[a])
 # Transport the forearm with the changing flexion plane.
 front=np.tile([0.,0.,1.],(len(t),1));bend=aim(front,V)*aim(v,front)
 world(e,bend*B[e])
 world(h,rot(V,turn)*rot([1,0,0],wrist)*bend*B[h])
 for i,finger in enumerate(['Index','Middle','Ring','Pinky','Thumb']):
  for j in range(1,4):
   k=h+finger+str(j);op=poseOpen[k]
   delay=.043*i+.028*j
   q[k]=blend(q[k],op,np.interp(t-delay,t,release))
 print(side,'peak bend',np.rad2deg(np.arccos(dot(U,V).clip(-1,1))).max().round(1))
 for i in [36,52,70]:
  hand=p[h]+r[h].apply(offset[h+'Middle1'])
  print(i,'wrist',p[h][i].round(3),'knuckles',hand[i].round(3))
clips={};extra=[]
for action in ['Shift','Glance','Inspect','Brush']:
 q=pose(rest);r={'Hips':q['Hips']};p={'Hips':np.tile(rest[:3]/20000,(len(t),1))}
 for k in names[::-1][1:]:fk(k)
 P=p.copy();B=r.copy()
 amp={'Shift':.050,'Glance':.019,'Inspect':.012,'Brush':.022}[action]
 w=curve((.12,0),(1.65,1),(2.45,.96),(3.18,1),(4.9,0))
 dx=amp*w
 p['Hips']=P['Hips']+np.c_[dx,-dx*.018,dx*.045]
 r['Hips']=q['Hips']=rot([0,0,1],-dx*60)*B['Hips']
 for k in names[::-1][1:]:fk(k)
 world('Spine',rot([0,0,1],dx*49)*B['Spine'])
 for k in ['Spine1','Spine2','Neck','Head']:fk(k)
 for side in ['Left','Right']:
  a,e,h=[side+k for k in ['UpLeg','Leg','Foot']]
  # Two-bone leg IK with planted ankles and fixed foot orientations.
  d=P[h]-p[a];axis=unit(d);length=np.linalg.norm(d,axis=1,keepdims=True)
  A=np.linalg.norm(offset[e]);C=np.linalg.norm(offset[h])
  along=(A*A-C*C+length*length)/(2*length)
  pole=P[e]-P[a];pole=unit(pole-axis*dot(pole,axis))
  knee=p[a]+axis*along+pole*np.sqrt(np.maximum(0,A*A-along*along))
  world(a,aim(P[e]-P[a],knee-p[a])*B[a]);fk(e)
  world(e,aim(P[h]-P[e],P[h]-p[e])*B[e]);fk(h);world(h,B[h])
  assert np.max(np.linalg.norm(p[h]-P[h],axis=1))<.0003
  for k in ['Shoulder','Arm','ForeArm','Hand']:fk(side+k)
  # Counterbalance the pelvis without letting the resting hand enter the skirt.
  a=side+'Arm';world(a,rot([0,0,1],dx*59)*B[a])
 look=curve((.22,0),(1.14,1),(3.25,.96),(4.55,0))
 yaw,pitch,roll=-4*w,1*w,-3*w
 if action=='Glance':
  yaw=curve((.25,0),(1.12,24),(1.95,21),(2.93,-16),(3.54,-14),(4.65,0))
  pitch=curve((0,0),(1.2,-4),(3.06,4),(4.75,0));roll=-yaw*.12
 if action=='Inspect':
  yaw=-17*look;pitch=21*look;roll=5*look
  poseOpen=pose(frames[motion['clips']['34'][0]+21])
  arm('Right',[(.72,[-.18,-.95,.25,.04,-.27,.96]),(1.39,[-.11,-.83,.55,.24,.62,.75]),(2.04,[-.08,-.8,.59,.33,.67,.68]),(2.74,[-.09,-.83,.55,.18,.62,.77]),(3.43,[-.12,-.85,.51,.24,.53,.81]),(4.18,[-.21,-.95,.23,.07,-.39,.91])],
    curve((.25,0),(1.35,65),(1.9,75),(2.75,39),(3.35,58),(4.7,0)),
    curve((.28,0),(1.38,-31),(2.72,-27),(3.5,-30),(4.72,0)),
    curve((.4,0),(1.47,.87),(1.95,.97),(2.52,.26),(3.17,.79),(4.5,0)))
 if action=='Brush':
  yaw=-9*look;pitch=3*look;roll=-7*look
  poseOpen=pose(frames[motion['clips']['34'][0]+21])
  arm('Left',[(.7,[.52,-.83,.26,.09,-.11,1]),(1.23,[.61,-.38,.70,-.28,.95,.15]),(1.71,[.57,-.31,.77,-.36,.84,-.30]),(2.26,[.60,-.45,.71,-.36,.81,-.35]),(2.96,[.63,-.57,.62,-.37,.86,-.21]),(3.48,[.62,-.6,.52,-.31,.91,.12]),(4.12,[.49,-.85,.21,.06,-.1,1])],
    curve((.22,0),(1.3,-24),(2.22,-5),(3.52,-23),(4.75,0)),
    curve((.22,0),(1.45,7),(2.36,10),(3.57,-4),(4.76,0)),
    curve((.25,0),(1.25,.83),(1.86,.76),(2.6,.35),(3.4,.68),(4.68,0)))
 for name,share in [('Neck',.36),('Head',1)]:
  world(name,rot([0,1,0],yaw*share)*rot([1,0,0],pitch*share)*rot([0,0,1],roll*share)*B[name])
 quat=np.stack([q[k].as_quat() for k in names],axis=1)
 quat[1:]*=np.cumprod(np.sign(dot(quat[1:],quat[:-1])),axis=0)
 row=np.c_[p['Hips']*20000,quat.reshape(len(t),-1)*32767].round().astype('<i2')
 print(action,'max change',np.rad2deg(2*np.arccos(dot(quat[1:],quat[:-1]).clip(-1,1))).max().round(2))
 row[[0,-1]]=rest
 clips[action]=[len(extra)*len(t),len(t),fps];extra.append(row)
Path('src/idle.json').write_text(json.dumps(dict(clips=clips,data=base64.b64encode(gzip.compress(np.vstack(extra).tobytes(),mtime=0)).decode()),separators=(',',':')))
