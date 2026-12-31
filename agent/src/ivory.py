"""Sample the elastic torso panels from Midnight's bind positions (float32 XYZ)."""
import numpy as np,sys,json
from scipy.spatial import ConvexHull
from scipy.ndimage import gaussian_filter
p=np.fromfile(sys.argv[1],'<f4').reshape(-1,3)*1000
p[:,0]=abs(p[:,0])
p=np.concatenate([p,p*[-1,1,1]])
a=np.linspace(0,np.pi,65)
table=[]
for y in range(900,1581,5):
 limit=np.interp(y,[900,1280,1380,1410,1450,1580],[208,154,151,153,159,160])
 q=p[(abs(p[:,1]-y)<10)&(abs(p[:,0])<limit)][:,[0,2]]
 center=np.interp(y,[900,1040,1200,1400,1580],[-26,-14,16,-6,-58])
 q[:,1]-=center
 planes=ConvexHull(q).equations
 r=np.min(-planes[:,2,None]/np.maximum(1e-6,planes[:,:2]@np.array([np.sin(a),np.cos(a)])),axis=0)
 table.append([center,*r])
t=np.array(table)
# Fit a continuous fabric surface to the skin. Retain tension across
# deep hollows and bridge the underlying swimsuit's narrow raised edges.
from scipy.ndimage import map_coordinates
hull=gaussian_filter(t[:,1:],(1.6,1.1))
x,y,z=p[p[:,0]>=0].T
cy=np.interp(y,np.arange(900,1581,5),t[:,0])
theta=np.arctan2(x,z-cy)*64/np.pi
row=(y-900)/5
radius=np.hypot(x,z-cy)
gap=map_coordinates(hull,[row,theta],order=1,mode='nearest')-radius
valid=(row>=0)&(row<=136)&(gap>-5)&(gap<40)
indices=np.rint([row[valid],theta[valid]]).astype(int)
weight=np.zeros_like(hull)
delta=np.zeros_like(hull)
np.add.at(weight,tuple(indices),1)
np.add.at(delta,tuple(indices),gap[valid])
def smooth(v):
 return gaussian_filter(v,(1.9,1.55))
pull=smooth(delta)/np.maximum(.01,smooth(weight))
# Leave room for motion near the shoulder joints.
blend=np.interp(np.arange(900,1581,5),[900,935,980,1470,1520,1580],[0,.6,1,1,.65,0])[:,None]
t[:,1:]=hull+6-blend*(2.6+np.clip(pull*.73,0,13))
# Enforce clearance at the raised seams, feathering each local correction.
from scipy.ndimage import maximum_filter
for _ in range(2):
 fitted=map_coordinates(t[:,1:],[row[valid],theta[valid]],order=1,mode="nearest")
 error=np.maximum(0,radius[valid]+2.4-fitted)
 correction=np.zeros_like(hull)
 np.maximum.at(correction,tuple(indices),error)
 t[:,1:]+=gaussian_filter(maximum_filter(correction,(5,5)),(1.45,1.35))*blend
# Stretch across narrow seams without bringing the old hem back.
height=np.arange(900,1581,5)[:,None]
mask=np.interp(height,[920,970,1100,1170,1310,1360,1470,1530],[0,.94,.94,0,0,.57,.57,0])
sheet=gaussian_filter(t[:,1:],(3.25,1.95))
t[:,1:]+=mask*(np.maximum(-1.4,sheet-t[:,1:])+.65)
print(json.dumps(np.round(t*10).astype(int).tolist(),separators=(',',':')))
