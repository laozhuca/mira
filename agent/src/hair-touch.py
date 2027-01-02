"""Where her hand meets her hair in the Hair and Neck clips: python3 src/hair-touch.py HAIR NECK, writes src/hair-touch.json.
Each is a dump of that clip and holds, in the space of her head, the points of the hair (hair, hairTri), the face and the hands (hand, handTri) in every
frame (frames[i]), 24 a second. Her fingers press on the hair beside her ear, slip under it, and lift it on their way out."""
import json,sys,gzip,base64,numpy as np
from multiprocessing import Pool
from scipy.interpolate import RegularGridInterpolator
from scipy.ndimage import gaussian_filter,gaussian_filter1d,minimum_filter,maximum_filter
dumps=[json.load(open(f)) for f in sys.argv[1:3]];d=dumps[0];R=lambda x:np.array(x).reshape(-1,3);first=d['frames'][0];FPS=24
# first frame, when her fingers slip under, last frame, and the side of her hand
CLIPS={'Hair':(20,(34,39),92,-1),'Neck':(10,(14,19),90,1)}
# the outer surface of her hair, as seen from the axis of the head
A=np.vstack([R(x) for x in first['hair']]);T=np.vstack([R(t)+o for t,o in zip(d['hairTri'],(0,len(first['hair'][0])//3))]);rng=np.random.default_rng(0)
P=np.vstack([A]+[(A[T]*w[...,None]).sum(1) for w in rng.dirichlet([1,1,1],(6,len(T)))]);area=np.linalg.norm(np.cross(A[T[:,1]]-A[T[:,0]],A[T[:,2]]-A[T[:,0]]),axis=1)/2
wt=np.r_[np.full(len(A),np.median(area)),np.tile(area,6)];pa=np.arctan2(P[:,0],P[:,2]);pr=np.hypot(P[:,0],P[:,2])
NY,NT=28,76;y=np.linspace(-.075,.16,NY);th=np.radians(np.linspace(-170,170,NT));rs=np.zeros((NY,NT))
for i in range(NY):
    m=abs(P[:,1]-y[i])<.022
    for j in range(NT):
        dt=(pa[m]-th[j]+np.pi)%(2*np.pi)-np.pi;w=wt[m]*np.exp(-(dt/.13)**2-((P[m,1]-y[i])/.01)**2);o=np.argsort(pr[m]);c=np.cumsum(w[o]);rs[i,j]=pr[m][o][min(len(o)-1,np.searchsorted(c,.88*c[-1]))]
rs=gaussian_filter(rs,(1,.7),mode='nearest')
def grid(P,fn,ry,rt,empty):
    a=np.arctan2(P[:,0],P[:,2]);r=np.hypot(P[:,0],P[:,2]);o=np.full((NY,NT),empty)
    for i in range(NY):
        m=abs(P[:,1]-y[i])<ry
        for j in range(NT):
            q=r[m&(abs((a-th[j]+np.pi)%(2*np.pi)-np.pi)<rt)]
            if len(q): o[i,j]=fn(q)
    return o
rh=grid(R(first['face']),np.max,.009,.09,0.);rh=np.where(rh<.045,.07,rh);rh=np.minimum(gaussian_filter(rh,1.2),rs-.012);back=rh+.004-rs # hair never goes deeper than this
def meet(clip,d):
    F0,UNDER,F1,side=CLIPS[clip]
    T=R(d['handTri']);mine=R(d['frames'][40]['hand'])[:,0]*side>0;T=T[mine[T].all(1)]
    push=[]
    for k in range(F0,F1+1):
        H=R(d['frames'][k]['hand']);H=np.vstack([H[mine],H[T].mean(1)]);lo=grid(H,np.min,.008,.06,1.);hi=grid(H,np.max,.008,.06,0.)
        under=np.clip((k-UNDER[0])/(UNDER[1]-UNDER[0]),0,1)
        press=np.maximum(np.minimum(0,lo-.003-rs),back);press=np.minimum(press,gaussian_filter(minimum_filter(press,3),1.1))
        out=hi+.004-rs;lift=np.where((hi>0)&(lo<rs),np.clip(out,0,.03)*np.clip((.075-out)/.03,0,1),0);lift=np.maximum(lift,gaussian_filter(maximum_filter(lift,3),1.1))
        push.append(press*(1-under)+lift*under)
    t=np.arange(F0,F1+1)/FPS;push=gaussian_filter1d(np.stack(push),1.1,axis=0)
    ramp=(np.clip((side*th-np.radians(25))/.25,0,1)*np.clip((np.radians(165)-side*th)/.25,0,1))[None]*np.clip((.155-y)/.03,0,1)[:,None]
    push*=ramp*(np.clip((t-t[0])/.15,0,1)*np.clip((t[-1]-t)/.25,0,1))[:,None,None]
    print('pressed in, mm',(-push.min((1,2))*1000).round().astype(int)[::4].tolist());print('lifted, mm',(push.max((1,2))*1000).round().astype(int)[::4].tolist());print('fastest mm a frame',(abs(np.diff(push,axis=0)).max()*1000).round(1))
    q=(np.stack([push*np.sin(th),0*push,push*np.cos(th)],-1)*1e5).round().astype('<i2')
    return dict(start=float(t[0]),frames=len(t),data=base64.b64encode(gzip.compress(np.diff(q,axis=0,prepend=np.zeros_like(q[:1])).astype('<i2').tobytes(),9,mtime=0)).decode())
json.dump(dict(fps=FPS,rows=NY,columns=NT,height=[round(float(v),4) for v in(y[0],y[-1])],angle=[round(float(v),4) for v in(th[0],th[-1])],
    hair=(rs*1e4).round().astype(int).ravel().tolist(),skin=(rh*1e4).round().astype(int).ravel().tolist(),clips=dict(zip(CLIPS,Pool(2).starmap(meet,zip(CLIPS,dumps))))),open('src/hair-touch.json','w'),separators=(',',':'))
