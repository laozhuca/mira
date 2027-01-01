import {Vector3,Quaternion} from 'three';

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

// Where the weight of each part pulls when she isn't upright: the shape, the bone that carries it, which
// way the shape moves the skin (on the left; the right one mirrors it) and how much of it to give at most.
const WEIGHT=[
 ['Chest settle',null,[-.11,.96,.24],.5,1],['Abdomen settle','Hips',[0,.93,-.38],.4],
 ['Upper torso sway','Spine2',[1,0,0],.5],['Lower torso sway','Hips',[1,0,0],.45],
 ['Upper arm follow','Arm',[.05,.13,.99],.5,1],['Upper arm roll','Arm',[.98,.16,.02],.5,1],
 ['Hip settle','Hips',[-.05,.97,.23],.3,1],['Hip sway','Hips',[.98,-.17,-.08],.35,1],
 ['Thigh follow','UpLeg',[.05,.21,.98],.35,1],['Thigh roll','UpLeg',[.83,-.56,0],.35,1],
 ['Calf follow','Leg',[.07,.3,.95],.4,1],['Calf roll','Leg',[.87,-.48,.04],.4,1]
];

// Soft parts hang down wherever a part of her is turned. Everything is relative to how she stands, since
// her shape already has that weight in it.
function gravity(nodes,rest){
 const {bones,boneInverses}=nodes.Midnight.skeleton,scratch=new Vector3(),size=new Vector3();
 const upright=bone=>{ // turned as when she stands
  const q=new Quaternion();
  for(let b=bone;b;b=b.parent)q.premultiply(rest[b.name]??b.quaternion);
  return q;
 };
 const parts=new Map();
 function part(key){
  if(parts.has(key))return parts.get(key);
  const bone=nodes['mixamorig'+key],stand=upright(bone),bind=new Quaternion();
  boneInverses[bones.indexOf(bone)].clone().invert().decompose(scratch,bind,size);
  const p={bone,stand,bind,turn:new Quaternion(),base:new Vector3(0,-1,0).applyQuaternion(stand.clone().invert()).applyQuaternion(bind),
   pull:new Vector3(),speed:new Vector3()};
  parts.set(key,p);return p;
 }
 const shapes=[];
 for(const [name,key,dir,max,paired] of WEIGHT)for(const side of paired?['Left','Right']:['']){
  const own=!key?'Spine2':/^(Arm|UpLeg|Leg)$/.test(key)?side+key:key;
  shapes.push({name:name+(side?'.'+side[0]:''),part:part(own),dir:new Vector3(side==='Right'?-dir[0]:dir[0],dir[1],dir[2]),max});
 }
 const want=new Vector3(),h=1/120;
 return {
  // A movement in the room, seen from a part of her as if she stood upright.
  local:(v,key)=>{const p=part(key);return v.applyQuaternion(p.turn.copy(p.bone.getWorldQuaternion(p.turn)).invert()).applyQuaternion(p.stand)},
  update(dt,on){ // the weight shifts with a little delay and swings past before it rests
   for(const p of parts.values()){
    p.bone.getWorldQuaternion(p.turn).invert();
    want.set(0,-1,0).applyQuaternion(p.turn).applyQuaternion(p.bind).sub(p.base).multiplyScalar(on);
    if(dt>.15){p.pull.copy(want);p.speed.setScalar(0);continue}
    for(let left=dt;left>1e-6;left-=h){
     const step=Math.min(h,left);
     p.speed.multiplyScalar(Math.exp(-9*step)).addScaledVector(want,81*step).addScaledVector(p.pull,-81*step);
     p.pull.addScaledVector(p.speed,step);
    }
   }
  },
  shapes
 };
}

export function secondary(nodes,rest){
 const head=nodes.mixamorigHead;
 const inverse=new Quaternion(),locks=[];
 for(const [name,bone] of Object.entries(nodes)){
  const match=/^Lock_(\d+)_(\d+)$/.exec(name);
  if(!match)continue;
  const id=Number(match[1]),u=Number(match[2])/7;
  const freq=31-16*u+1.6*Math.sin(id*2.4);
  locks.push({bone,u,lag:follower(head,bone.position.clone(),freq,.56+.04*Math.cos(id*1.7)),
   sweep:follower(head,bone.position.clone(),freq*.62,.3+.04*Math.cos(id*1.7))}); // for dancing
 }
 // Two sets of springs: stiff ones for everyday movement, and for dancing soft ones, which trail behind, swing
 // past and take a moment to settle. share: how much of their longer way counts.
 let loose=0;
 const follow=(key,offset,freq,soft,share)=>{
  const node=nodes['mixamorig'+key],at=new Vector3(...offset),tight=follower(node,at,freq,.61),slack=follower(node,at,soft,.22),calm=new Vector3(),even=new Vector3();
  return dt=>{
   // Evened out twice over a few hundredths of a second, or every step between two captured poses would show as a jolt.
   const a=tight(dt),b=slack(dt),k=dt>.15?1:1-Math.exp(-dt/.026);
   calm.lerp(b,k);even.lerp(calm,k);
   return a.multiplyScalar(1-loose).addScaledVector(even,loose*share);
  };
 };
 const trunk=follow('Spine2',[0,.06,.1],23,12,.24),pelvis=follow('Hips',[0,.02,.04],26,11.5,.24);
 const sides=['Left','Right'].map((s,i)=>({
  side:s,suffix:i?'.R':'.L',shoulder:follow(s+'Arm',[0,0,0],21,i?12.6:12.1,.24), // never quite in step
  arm:follow(s+'Arm',[0,.16,0],26,i?16:15.4,.4),hip:follow(s+'UpLeg',[0,0,0],24,i?11.6:12.1,.27),
  thigh:follow(s+'UpLeg',[0,.18,0],29,i?13.6:13.1,.3),calf:follow(s+'Leg',[0,.16,0],33,i?17:17.6,.45)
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
 const weight=gravity(nodes,rest);
 let active=false;
 return (dt,amount,heavy=0,lively=0)=>{
  if(!amount){active=false;return}
  if(!active)dt=Infinity; // reset after idle or a new entrance
  active=true;loose=lively;
  head.getWorldQuaternion(inverse).invert();
  for(const {bone,u,lag,sweep} of locks){
   const delta=lag(dt),wide=sweep(dt);delta.lerp(wide,loose).applyQuaternion(inverse);
   delta.y*=.65;
   bone.position.addScaledVector(delta.clampLength(0,.024+.03*loose),amount*.84*u**1.55);
   bone.updateMatrixWorld(true);
  }
  const chest=weight.local(trunk(dt),'Spine2'),hips=weight.local(pelvis(dt),'Hips');
  const soft=(key,x,max)=>drive(key,amount*max*Math.tanh(x));
  const more=k=>1+(k-1)*loose; // room for the wider swing
  soft('Upper torso sway',chest.x*108,.36*more(2.8));
  soft('Lower torso sway',hips.x*112,.22*more(5));
  soft('Abdomen settle',(chest.y+hips.y-chest.z)*68,.20*more(5.5));
  for(const s of sides){
   const at=(name,key)=>weight.local(s[name](dt),key);
   const shoulder=at('shoulder','Spine2'),arm=at('arm',s.side+'Arm'),hip=at('hip','Hips'),thigh=at('thigh',s.side+'UpLeg'),calf=at('calf',s.side+'Leg');
   const apply=(name,x,max)=>soft(name+s.suffix,x,max),out=s.side==='Left'?1:-1; // sideways shapes are mirrored
   apply('Chest settle',(shoulder.y*.7+chest.y*.3)*115,.39*more(4.2));
   apply('Upper arm follow',arm.z*76,.23*more(3.4));
   apply('Upper arm roll',out*arm.x*78,.20*more(3.4));
   apply('Hip settle',hip.y*130,.16*more(7));
   apply('Hip sway',out*hip.x*125,.20*more(5));
   apply('Thigh follow',thigh.z*120,.14*more(6.5));
   apply('Thigh roll',out*thigh.x*120,.14*more(6.5));
   apply('Calf follow',calf.z*128,.10*more(5));
   apply('Calf roll',out*calf.x*128,.10*more(5));
  }
  weight.update(dt,heavy);
  for(const {name,part,dir,max} of weight.shapes)soft(name,part.pull.dot(dir)*.9,max*more(.6));
 };
}
