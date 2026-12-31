"""Sample the convex torso envelope from Midnight's bind positions (float32 XYZ)."""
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
t[:,1:]=gaussian_filter(t[:,1:],(1.6,1.1))+6
print(json.dumps(np.round(t*2).astype(int).tolist(),separators=(',',':')))
