import * as T from 'three';
const {smoothstep,degToRad}=T.MathUtils,V=T.Vector3;

// A hanging hand curls softly, more towards the little finger, and is never quite still. Where an arm is
// near its resting place, the fingers leave the recorded pose for this one; a gesture takes them back.
const CURL=[[12,22,10],[17,27,12],[21,30,14],[24,30,14]]; // knuckle, middle and last joint, index to little finger
const FAN=[3,.5,-2,-5];                                   // how far each finger points towards the thumb
const NEAR=.12,FAR=.6;                                    // radians the arm has moved from rest

const random=n=>{const x=Math.sin(n*127.1+31.7)*43758.5453;return x-Math.floor(x)};
const bump=(t,length)=>t<=0||t>=length?0:Math.sin(Math.PI*t/length)**2;
// Bending of each finger (index to little finger, then thumb) at a time, in degrees on top of the curl.
function stir(t,hand,out){
 const p=hand*2.3;
 for(let i=0;i<5;i++)out[i]=2.6*Math.sin(.47*t+.55*i+p)+1.6*Math.sin(1.03*t+.8*i+2*p);
 const slot=6.2,s=t/slot+hand*.43,n=Math.floor(s),seed=n*2+hand,at=(s-n)*slot-.2-1.5*random(seed);
 const size=.75+.5*random(seed+.3),kind=random(seed+.6);
 if(kind<.36)for(let i=0;i<4;i++)out[i]+=17*size*bump(at-.16*(3-i),1.7);        // a wave from the little finger
 else if(kind<.56)for(let i=0;i<5;i++)out[i]-=12*size*bump(at-.06*i,2.3);        // a gentle stretch
 else if(kind<.8){out[0]+=13*size*bump(at,2.6);out[1]+=6*size*bump(at-.1,2.4);   // thumb and index finger rub
  out[4]+=size*bump(at,2.8)*(9+5*Math.sin(5.2*at))}
 else{out[2]+=13*size*bump(at,1.1);out[1]+=10*size*bump(at-.35,1.2);out[3]+=9*size*bump(at-.1,1.3)}
}
export function relax(nodes,meta,rest){
 const {bones:body,boneInverses}=nodes.Midnight.skeleton;
 const hands=meta.sides.map(({side,bones},hand)=>{
  const bind=k=>(k?new T.Matrix4().fromArray(bones[side+'Hand'+k].inverse):boneInverses[body.indexOf(nodes['mixamorig'+side+'Hand'])].clone()).invert();
  const at=k=>new V().setFromMatrixPosition(bind(k)),bone=k=>nodes['mixamorig'+side+k];
  const along=at('Middle1').sub(at('')).normalize(),across=at('Index1').sub(at('Pinky1'));
  across.addScaledVector(along,-across.dot(along)).normalize();
  const palm=across.clone().cross(along).multiplyScalar(side==='Left'?-1:1),fan=along.clone().cross(across);
  const inParent=(axis,k)=>axis.clone().applyQuaternion(new T.Quaternion().setFromRotationMatrix(bind(k)).invert());
  const fingers=['Index','Middle','Ring','Pinky'].map((name,i)=>{
   const a=at(name+1),b=at(name+2),c=at(name+3),one=b.clone().sub(a).normalize(),two=c.clone().sub(b).normalize();
   const down=v=>Math.atan2(v.dot(palm),Math.hypot(v.dot(along),v.dot(across)));
   const has=[down(one),down(two)-down(one),0]; // the bend the model itself has
   const hinge=one.clone().cross(palm).normalize();
   const spread=degToRad(FAN[i])-Math.atan2(one.dot(across),one.dot(along));
   return [1,2,3].map((j,m)=>{
    const parent=j===1?'':name+(j-1),q=new T.Quaternion().setFromRotationMatrix(bind(parent).invert().multiply(bind(name+j)));
    if(j===1)q.premultiply(new T.Quaternion().setFromAxisAngle(inParent(fan,parent),spread));
    return {bone:bone('Hand'+name+j),q,axis:inParent(hinge,parent),angle:degToRad(CURL[i][m])-has[m],i,share:[.8,1,.55][m]};
   });
  }).flat();
  const t1=at('Thumb1'),t2=at('Thumb2'),way=t2.clone().sub(t1).normalize(),to=at('Index2').sub(t2).normalize();
  const close=way.clone().cross(to).normalize();
  const thumb=[1,2,3].map((j,m)=>({bone:bone('HandThumb'+j),q:rest['mixamorig'+side+'HandThumb'+j],axis:inParent(close,j===1?'':'Thumb'+(j-1)),angle:0,i:4,share:[.45,.7,.9][m]}));
  const arm=['Arm','ForeArm'].map(k=>({bone:bone(k),q:rest['mixamorig'+side+k]}));
  return {hand,joints:[...fingers,...thumb],arm,bends:[0,0,0,0,0]};
 });
 const turn=new T.Quaternion(),goal=new T.Quaternion();let t=0;
 return (dt,amount,life=1)=>{
  t+=Math.min(dt,.1);
  if(!amount)return;
  for(const {hand,joints,arm,bends} of hands){
   const away=arm.reduce((s,{bone,q})=>s+bone.quaternion.angleTo(q),0),w=amount*(1-smoothstep(away,NEAR,FAR));
   if(!w)continue;
   stir(t,hand,bends);
   for(const {bone,q,axis,angle,i,share} of joints){
    turn.setFromAxisAngle(axis,angle+degToRad(bends[i])*share*life);
    bone.quaternion.slerp(goal.multiplyQuaternions(turn,q),w);
   }
  }
 };
}
