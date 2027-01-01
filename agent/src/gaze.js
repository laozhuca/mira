import * as T from 'three';

// She keeps her eyes on whoever watches: the eyes first, and her neck and head for what is too far to the
// side for them. Only within 60 degrees of straight ahead of her body; past that she looks where the
// movement has her look, as she does while `free` is given for a moment of her own.
const RAD=180/Math.PI,ACROSS=13,UPWARD=9,STRAIGHT=.28; // degrees of eye per unit of the gaze shapes; unmoved, her eyes point a little to her right
const FRONT=60,BACK=57; // where she lets go, and where she takes up again
const clamp=T.MathUtils.clamp,V=T.Vector3,Q=T.Quaternion;
const soft=(a,free)=>Math.sign(a)*Math.max(0,Math.abs(a)-free); // what is left for the head
export function gaze(nodes){
 const hips=nodes.mixamorigHips,chest=nodes.mixamorigSpine2,neck=nodes.mixamorigNeck,head=nodes.mixamorigHead;
 // The way each bone faces: her rest pose looks along +z.
 const {bones,boneInverses}=nodes.Midnight.skeleton,facing=new Map();
 for(const b of [hips,chest,head])facing.set(b,new Q().setFromRotationMatrix(new T.Matrix4().extractRotation(boneInverses[bones.indexOf(b)])));
 const middle=new V(0,.089,.1),ahead=new V(),eye=new V(),to=new V(),d=new V(),q=new Q(),h=new Q(),turned=new Q(),n=new Q(),part=new Q(),none=new Q(),euler=new T.Euler(0,0,0,'YXZ');
 const world=(b,out)=>b.getWorldQuaternion(out).multiply(facing.get(b));
 const angles=(frame,out)=>{d.copy(to).applyQuaternion(q.copy(frame).invert());out.yaw=Math.atan2(d.x,d.z)*RAD;out.pitch=Math.asin(clamp(d.y,-1,1))*RAD;return out};
 const body={},left={},spin={yaw:0,pitch:0},speed={yaw:0,pitch:0},look={x:0,y:0};
 let met=false,hold=0;
 // amount: how much she looks at the camera; move: the most degrees her head may add for it.
 return (camera,dt,amount,move)=>{
  head.updateWorldMatrix(true,false);
  eye.copy(middle).applyQuaternion(world(head,h)).add(d.setFromMatrixPosition(head.matrixWorld));
  // Straight ahead is between her hips and her chest, which twist against each other as she dances, and
  // taken over a second or so: a swing of the hips is no reason to look away.
  d.set(0,0,1).applyQuaternion(world(chest,turned).slerp(world(hips,part),.5));
  if(ahead.lengthSq())ahead.lerp(d,1-Math.exp(-dt*1.2));else ahead.copy(d);
  to.setFromMatrixPosition(camera.matrixWorld).sub(d.setFromMatrixPosition(chest.matrixWorld));
  const level=Math.hypot(to.x,to.z)*Math.hypot(ahead.x,ahead.z),off=level?Math.acos(clamp((to.x*ahead.x+to.z*ahead.z)/level,-1,1))*RAD:180;
  to.setFromMatrixPosition(camera.matrixWorld).sub(eye);const far=to.length();to.normalize();
  met=far>.15&&off<(met?FRONT:BACK);
  const want=met?amount:0;
  hold+=(want-hold)*(1-Math.exp(-dt*6));
  angles(h,left);
  const side=(angles(world(chest,turned),body),body.yaw-left.yaw); // how far her head is turned already
  const aim={yaw:clamp(soft(left.yaw,8)*.9,-move,move),pitch:clamp(soft(left.pitch,5)*.8,-Math.min(move,18),Math.min(move,18))};
  aim.yaw=clamp(aim.yaw+side,-52,52)-side;if(Math.abs(aim.yaw)>move)aim.yaw=Math.sign(aim.yaw)*move;
  for(const k of ['yaw','pitch']){ // a soft start and a soft stop
   for(let t=Math.min(dt,.1);t>0;t-=.02){const s=Math.min(t,.02);speed[k]+=s*(36*(aim[k]*want-spin[k])-12*speed[k]);spin[k]+=s*speed[k]}
  }
  euler.set(-spin.pitch/RAD,spin.yaw/RAD,-.1*spin.yaw/RAD);
  // The turn in the world, shared by neck and head.
  turned.copy(h).multiply(q.setFromEuler(euler)).multiply(part.copy(h).invert());
  neck.getWorldQuaternion(n).premultiply(part.copy(none).slerp(turned,.4));
  const was=head.getWorldQuaternion(part).premultiply(turned);
  neck.quaternion.copy(neck.parent.getWorldQuaternion(q).invert()).multiply(n);
  head.quaternion.copy(n).invert().multiply(was);
  // The eyes take the rest, and give up when that is more than eyes can turn.
  angles(h.premultiply(turned),left);
  const able=hold*(1-T.MathUtils.smoothstep(Math.hypot(left.yaw,left.pitch*1.3),32,48)),k=1-Math.exp(-dt*16);
  look.x+=(clamp(left.yaw/ACROSS+STRAIGHT,-1.4,1.4)*able-look.x)*k;look.y+=(clamp(left.pitch/UPWARD,-1.2,1.2)*able-look.y)*k;
  return look;
 };
}
