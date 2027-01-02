import * as T from 'three';
import { gunzipSync } from 'three/examples/jsm/libs/fflate.module.js';
import data from './motion.json';
import actions from './idle.json';
import {press,share} from './hair-touch.js';

const ease=x=>T.MathUtils.smootherstep(x,0,1);
const stride=3+4*data.bones.length;
const decode=source=>new Int16Array(gunzipSync(Uint8Array.from(atob(source.data),c=>c.charCodeAt(0))).buffer);
// packed: every channel on its own, as changes from frame to frame.
function spread(packed){
 const count=packed.length/stride,frames=new Int16Array(packed.length);
 for(let j=0,n=0;j<stride;j++)for(let i=0,v=0;i<count;i++)frames[i*stride+j]=v+=packed[n++];
 return frames;
}
const speech=decode(data),resting=spread(decode(actions));
const temp=new T.Quaternion(),next=new T.Quaternion();
const learnt={}; // longer sequences, loaded when they are first asked for
function read(key,t){
 const [start,count,fps]=learnt[key]?.clip??actions.clips[key]??data.clips[key];
 const frames=learnt[key]?.frames??(actions.clips[key]?resting:speech);
 const f=T.MathUtils.clamp(t*fps,0,count-1),i=Math.min(count-2,Math.floor(f));
 const a=(start+i)*stride,b=a+stride,w=f-i,out=new Float32Array(stride);
 for(let j=0;j<3;j++)out[j]=T.MathUtils.lerp(frames[a+j],frames[b+j],w)/20000;
 for(let j=3;j<stride;j+=4)
  temp.fromArray(frames,a+j).normalize().slerp(next.fromArray(frames,b+j).normalize(),w).toArray(out,j);
 return out;
}
function blend(a,b,w){
 const out=new Float32Array(stride);
 for(let j=0;j<3;j++)out[j]=T.MathUtils.lerp(a[j],b[j],w);
 for(let j=3;j<stride;j+=4)T.Quaternion.slerpFlat(out,j,a,j,b,j,w);
 return out;
}
export function motion(nodes,period){
 const bones=data.bones.map(k=>nodes['mixamorig'+k]);
 const idle=read('stop',Infinity),hips=nodes.mixamorigHips;
 // She stands in the last frame of the walk's stop.
 // Midnight's fitted Sage head has seven degrees of pitch baked into the walk.
 const pitch=new T.Quaternion().setFromAxisAngle(new T.Vector3(1,0,0),-7*Math.PI/180);
 const duration=period+3.85;
 const clips={Elegant:{duration}};
 for(const key of ['34','35','36','37'])clips[key]={duration:5};
 for(const [key,[,count,fps]] of Object.entries(actions.clips))clips[key]={duration:(count-1)/fps};
 function learn(key,packed,fps=24){
  const count=packed.length/stride,frames=spread(packed);
  learnt[key]={frames,clip:[0,count,fps]};clips[key]={duration:(count-1)/fps};
 }
 const forget=key=>{delete learnt[key]};
 function sample(key,t){
  if(key!=='Elegant')return {entry:duration,pose:key==='Idle'?idle:read(key,t),hair:press(key,t),floor:learnt[key]?1:0,lively:['Dance','Sway','Groove','Cheer'].includes(key)?1:0};
  const stop=t-period;
  const pose=read('stop',stop);
  return {entry:t,pose:stop<2.91?pose:blend(pose,idle,ease((stop-2.91)/.94))};
 }
 function apply({entry,pose},root){
  const u=entry-period,weight=ease((u+.14)/.28);
  // Travel along the diagonal for the first stride. Carry the final step's
  // recorded translation in the hip track, pivoting around the landing point.
  const angle=.39*(1-ease((u+.42)/1.05));
  root.rotation.y=angle;
  const travel=1.14*Math.min(0,u)/period;
  hips.position.z+=travel-.51;
  hips.position.lerp(new T.Vector3().fromArray(pose),weight);
  for(let j=0;j<bones.length;j++){
   temp.fromArray(pose,3+j*4);
   if(bones[j]===nodes.mixamorigHead)temp.multiply(pitch);
   bones[j].quaternion.slerp(temp,weight);
  }
  root.position.set(0,0,0);
  return 1-ease((u+.4)/1.05);
 }
 const rest=Object.fromEntries(bones.map((b,j)=>[b.name,new T.Quaternion().fromArray(idle,3+j*4)]));
 return {apply,sample,learn,forget,clips,rest,mix:(a,b,w)=>({entry:b.entry,pose:blend(a.pose,b.pose,w),hair:share(a.hair,b.hair,w),floor:T.MathUtils.lerp(a.floor||0,b.floor||0,w),lively:T.MathUtils.lerp(a.lively||0,b.lively||0,w)})};
}
