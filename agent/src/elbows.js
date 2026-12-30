import * as T from 'three';

// Two bones alone make an elbow bend like a hose: the point caves in, the crease pinches, and all the
// turning of the hand is wrung out of the joint. Each arm gets four helpers, as in a real one:
//  turn  - the upper arm's lower end, turned so that the elbow always folds the way an elbow can
//  point, crease - halfway through the bend and stretched across it, to keep the point firm and the crease full;
//    the crease is squeezed along the arm too
//  fore  - the forearm at the elbow, without the turning of the hand, which builds up towards the wrist
// Shaped after a bent arm painted by Gemini and built by Meshy.
const POINT=.5,TIP=.004,CREASE=1.2,FILL=.004; // how much each is stretched, and how far it moves outwards (m)
const SQUEEZE=1; // how much shorter the fold gets inside the crease
const JOINT=.052,CORE=.004; // how far they reach along the arm on either side of the elbow (m)
const smooth=T.MathUtils.smoothstep;
const FOLD=new T.Vector3(-.905,-.425,0); // the hinge of the left elbow in the bind pose

export function elbows(body,nodes){
 const {skeleton}=body;
 const v=new T.Vector3(),m=new T.Matrix4(),arms=[];
 for(const side of ['Left','Right']){
  const arm=nodes['mixamorig'+side+'Arm'],fore=nodes['mixamorig'+side+'ForeArm'],hand=nodes['mixamorig'+side+'Hand'];
  const a=skeleton.bones.indexOf(arm),f=skeleton.bones.indexOf(fore),h=skeleton.bones.indexOf(hand);
  const bind=i=>skeleton.boneInverses[i].clone().invert(),A=bind(a),F=bind(f),H=bind(h);
  const shoulder=new T.Vector3().setFromMatrixPosition(A),elbow=new T.Vector3().setFromMatrixPosition(F),wrist=new T.Vector3().setFromMatrixPosition(H);
  const upper=elbow.clone().sub(shoulder),lower=wrist.clone().sub(elbow),reach=lower.length();
  const along=upper.clone().normalize().add(lower.clone().normalize()).normalize();
  // Everything below is in the upper arm's own space.
  const local=new T.Matrix4().copy(A).invert(),e=elbow.clone().applyMatrix4(local);
  const u=upper.normalize().transformDirection(local),r=lower.normalize().transformDirection(local);
  const hinge=FOLD.clone();if(side==='Right')hinge.y*=-1;
  const ahead=hinge.clone().cross(along).normalize(); // the side the arm folds to
  hinge.transformDirection(local);hinge.addScaledVector(u,-hinge.dot(u)).normalize();
  const rest=new T.Quaternion().setFromRotationMatrix(m.multiplyMatrices(local,F)).invert();
  const first=skeleton.bones.length,helpers=['Turn','Point','Crease','Fore'].map(name=>{
   const bone=new T.Bone();bone.name=side+name;bone.matrixAutoUpdate=false;
   skeleton.bones.push(bone);skeleton.boneInverses.push(skeleton.boneInverses[a].clone());return bone;
  });
  arms.push({arm,fore,e,u,r,hinge,front:hinge.clone().cross(u),rest,helpers,a,f,first,elbow,along,ahead,reach});
 }
 skeleton.boneTexture?.dispose();skeleton.boneTexture=null;skeleton.init();

 // Share the skin around the elbows, or a sleeve over it, among the helpers.
 function fit({geometry}){
  const {position,skinIndex,skinWeight}=geometry.attributes;
  const index=new Uint16Array(skinIndex.count*4),weight=new Float32Array(index.length);
  for(let i=0;i<index.length;i++){index[i]=skinIndex.getComponent(i>>2,i&3);weight[i]=skinWeight.getComponent(i>>2,i&3)}
  for(const {a,f,first,elbow,along,ahead,reach} of arms)
   for(let i=0;i<position.count;i++){
    let own=0;const parts=[];
    for(let k=i*4;k<i*4+4;k++)if(index[k]===a||index[k]===f)own+=weight[k];else if(weight[k]>0)parts.push([index[k],weight[k]]);
    if(own<.01)continue;
    v.fromBufferAttribute(position,i).sub(elbow);const t=v.dot(along),back=smooth(-v.dot(ahead),-.018,.018);
    const joint=1-smooth(Math.abs(t),CORE,JOINT),far=1-joint;
    if(t<0){const turn=smooth(t,-.2,-.07);parts.push([a,own*far*(1-turn)],[first,own*far*turn])}
    else{const twist=smooth(t,.05,reach*.92);parts.push([first+3,own*far*(1-twist)],[f,own*far*twist])}
    parts.push([first+1,own*joint*back],[first+2,own*joint*(1-back)]);
    parts.sort((x,y)=>y[1]-x[1]).length=Math.min(4,parts.length);
    const sum=parts.reduce((s,p)=>s+p[1],0);
    for(let k=0;k<4;k++){index[i*4+k]=parts[k]?.[0]??0;weight[i*4+k]=(parts[k]?.[1]??0)/sum}
   }
  geometry.setAttribute('skinIndex',new T.BufferAttribute(index,4));
  geometry.setAttribute('skinWeight',new T.BufferAttribute(weight,4));
 }
 fit(body);

 const dir=new T.Vector3(),start=new T.Vector3(),axis=new T.Vector3(),across=new T.Vector3(),mid=new T.Vector3(),pos=new T.Vector3(),one=new T.Vector3(1,1,1);
 const turn=new T.Quaternion(),bent=new T.Quaternion(),half=new T.Quaternion(),still=new T.Quaternion(),stretch=new T.Matrix4();
 function update(){
  for(const {arm,fore,e,u,r,hinge,front,rest,helpers} of arms){
   dir.copy(r).applyQuaternion(bent.copy(fore.quaternion).multiply(rest)).normalize();
   const bend=Math.acos(Math.max(-1,Math.min(1,dir.dot(u))));
   const side=Math.atan2(dir.dot(hinge),dir.dot(front));
   turn.setFromAxisAngle(u,Math.max(-1.2,Math.min(1.2,side))*smooth(bend,.25,.9));
   start.copy(r).applyQuaternion(turn);
   still.setFromUnitVectors(start,dir);const angle=start.angleTo(dir);
   axis.crossVectors(start,dir);if(axis.lengthSq()<1e-9)axis.copy(hinge);axis.normalize();
   bent.multiplyQuaternions(still,turn);half.slerpQuaternions(turn,bent,.5);
   mid.copy(start).add(dir).normalize();across.copy(mid).cross(axis).normalize(); // out through the point of the elbow
   const {x,y,z}=across;
   const place=(bone,q,wide=0,out=0,less=0)=>{
    const more=wide*(1/Math.cos(Math.min(angle,2.1)/2)-1);
    stretch.set(1+more*x*x,more*x*y,more*x*z,0,more*x*y,1+more*y*y,more*y*z,0,more*x*z,more*y*z,1+more*z*z,0,0,0,0,1);
    m.compose(pos.set(0,0,0),q,one);if(more)m.premultiply(stretch);
    if(less){const {x,y,z}=mid;m.premultiply(stretch.set(1-less*x*x,-less*x*y,-less*x*z,0,-less*x*y,1-less*y*y,-less*y*z,0,-less*x*z,-less*y*z,1-less*z*z,0,0,0,0,1))}
    v.copy(e).applyMatrix4(m);m.setPosition(pos.copy(e).addScaledVector(across,out).sub(v));
    bone.matrixWorld.multiplyMatrices(arm.matrixWorld,m);
   };
   place(helpers[0],turn);place(helpers[1],half,POINT,TIP*smooth(angle,.2,1.4));place(helpers[2],half,CREASE,-FILL*smooth(angle,.8,1.6),Math.min(.85,SQUEEZE*Math.sin(angle/2)));place(helpers[3],bent);
  }
 }
 return {fit,update};
}
