import {Vector3,Quaternion} from 'three';
import {touched} from './motion.js';

// Filter a moving point on the posed skeleton. Substep along the measured
// path so that a slow frame doesn't inject an impulse into the springs.
function follower(node,offset,frequency,damping){
 const prev=new Vector3(),point=new Vector3(),pos=new Vector3(),velocity=new Vector3();
 const target=new Vector3(),error=new Vector3();
 let started=false;
 return dt=>{
  point.copy(offset).applyMatrix4(node.matrixWorld);
  if(!started||dt>.15||point.distanceToSquared(prev)>.04){
   pos.copy(point);velocity.setScalar(0);started=true;
  }else if(dt>0){
   const count=Math.ceil(dt*150),h=dt/count,decay=Math.exp(-2*damping*frequency*h);
   for(let i=1;i<=count;i++){
    target.lerpVectors(prev,point,i/count);
    error.subVectors(target,pos);
    velocity.multiplyScalar(decay).addScaledVector(error,frequency*frequency*h);
    pos.addScaledVector(velocity,h);
   }
  }
  prev.copy(point);
  return error.subVectors(pos,point);
 };
}

export function secondary(nodes){
 const head=nodes.mixamorigHead;
 const inverse=new Quaternion(),locks=[];
 for(const [name,bone] of Object.entries(nodes)){
  const match=/^Lock_(\d+)_(\d+)$/.exec(name);
  if(!match)continue;
  const id=Number(match[1]),u=Number(match[2])/7;
  const freq=31-16*u+1.6*Math.sin(id*2.4);
  locks.push({bone,u,lag:follower(head,bone.position.clone(),freq,.56+.04*Math.cos(id*1.7))});
 }
 const follow=(key,offset,freq)=>follower(nodes['mixamorig'+key],new Vector3(...offset),freq,.61);
 const trunk=follow('Spine2',[0,.06,.1],23),pelvis=follow('Hips',[0,.02,.04],26);
 const sides=['Left','Right'].map((s,i)=>({
  suffix:i?'.R':'.L',shoulder:follow(s+'Arm',[0,0,0],21),
  arm:follow(s+'Arm',[0,.16,0],26),hip:follow(s+'UpLeg',[0,0,0],24),
  thigh:follow(s+'UpLeg',[0,.18,0],29),calf:follow(s+'Leg',[0,.16,0],33)
 }));
 // The walk resets each weight array and lock position every frame.
 // Garment packs share the body's arrays. Sage has its own signed pairs.
 const meshes=Object.values(nodes).filter(o=>o.name==='Midnight'||o.name.startsWith('Wear_Sage_'));
 const channels=new Map();
 function drive(name,value){
  if(!channels.has(name)){
   const pairs=[];
   for(const mesh of meshes){
    const d=mesh.morphTargetDictionary,a=d?.[name],b=d?.['Return '+name];
    if(a!=null&&b!=null)pairs.push([mesh,a,b]);
   }
   channels.set(name,pairs);
  }
  for(const [mesh,a,b] of channels.get(name)){
   const w=mesh.morphTargetInfluences;
   w[value>=0?a:b]+=Math.abs(value);
  }
 }
 const under=touched.map(name=>nodes[name]);
 let active=false;
 return (dt,amount,hair)=>{
  if(!amount){active=false;return}
  if(!active)dt=Infinity; // reset after idle or a new entrance
  active=true;
  head.getWorldQuaternion(inverse).invert();
  for(const {bone,u,lag} of locks){
   const delta=lag(dt).applyQuaternion(inverse);
   delta.y*=.65;
   bone.position.addScaledVector(delta.clampLength(0,.024),amount*.84*u**1.55);
  }
  // The hand presses on her hair and pulls it along.
  if(hair)under.forEach((bone,i)=>{
   bone.position.x+=hair[i*3]*amount;bone.position.y+=hair[i*3+1]*amount;bone.position.z+=hair[i*3+2]*amount;
  });
  for(const {bone} of locks)bone.updateMatrixWorld(true);
  const chest=trunk(dt),hips=pelvis(dt);
  const soft=(key,x,max)=>drive(key,amount*max*Math.tanh(x));
  soft('Upper torso sway',chest.x*108,.36);
  soft('Lower torso sway',hips.x*112,.22);
  soft('Abdomen settle',(chest.y+hips.y-chest.z)*68,.20);
  for(const s of sides){
   const shoulder=s.shoulder(dt),arm=s.arm(dt),hip=s.hip(dt),thigh=s.thigh(dt),calf=s.calf(dt);
   const apply=(name,x,max)=>soft(name+s.suffix,x,max);
   apply('Chest settle',(shoulder.y*.7+chest.y*.3)*115,.39);
   apply('Upper arm follow',arm.z*76,.23);
   apply('Upper arm roll',arm.x*78,.20);
   apply('Hip settle',hip.y*130,.16);
   apply('Hip sway',hip.x*125,.20);
   apply('Thigh follow',thigh.z*120,.14);
   apply('Thigh roll',thigh.x*120,.14);
   apply('Calf follow',calf.z*128,.10);
   apply('Calf roll',calf.x*128,.10);
  }
 };
}
