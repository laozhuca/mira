import * as T from 'three';

// Moves the hands on top of whatever the body is doing, the three ways a wrist can move:
//  back - bends the hand back (+) or towards the palm (-)
//  side - tilts it towards the little finger (+) or the thumb (-)
//  turn - turns forearm and hand together, palm out (+) or in (-); elbows.js spreads it along the forearm
const FREE=.4,END=1; // how far the hand may already be bent (radians) before it moves less, and not at all
export function wrists(body,nodes){
 const {bones,boneInverses}=body.skeleton,q=new T.Quaternion(),spin=new T.Quaternion(),swing=new T.Quaternion(),v=new T.Vector3();
 const hands=['Left','Right'].map(side=>{
  const inverse=name=>boneInverses[bones.indexOf(nodes['mixamorig'+side+name])],at=name=>v.setFromMatrixPosition(inverse(name).clone().invert()).clone();
  const fore=inverse('ForeArm'),along=at('Hand').sub(at('ForeArm')).normalize();
  const across=at('HandIndex1').sub(at('HandPinky1'));across.addScaledVector(along,-across.dot(along)).normalize();
  const out=across.clone().cross(along);
  if(side==='Left')for(const a of [along,across])a.negate();
  for(const a of [along,across,out])a.transformDirection(fore).normalize();
  const flat=new T.Quaternion().setFromRotationMatrix(fore.clone().multiply(inverse('Hand').clone().invert())).invert();
  return {hand:nodes['mixamorig'+side+'Hand'],along,across,out,flat};
 });
 return moves=>hands.forEach(({hand,along,across,out,flat},i)=>{
  const [back,side,turn]=moves[i];
  q.copy(hand.quaternion).multiply(flat);
  const angle=2*Math.acos(Math.min(1,Math.hypot(q.w,q.x*along.x+q.y*along.y+q.z*along.z))),k=1-T.MathUtils.smoothstep(angle,FREE,END);
  swing.setFromAxisAngle(across,-back*k).multiply(q.setFromAxisAngle(out,side*k));
  hand.quaternion.premultiply(swing).premultiply(spin.setFromAxisAngle(along,-turn));
 });
}
