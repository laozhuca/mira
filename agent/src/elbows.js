import * as T from 'three';
import { gunzipSync } from 'three/examples/jsm/libs/fflate.module.js';
import data from './elbows.json';
import wristData from './wrists.json';

// Two bones alone make an elbow bend like a hose: the point caves in, the crease pinches, and all the
// turning of the hand is wrung out of the joint. Each arm gets three helper bones, as in a real one:
//  turn - the upper arm's lower end, turned so that the elbow always folds the way an elbow can
//  half - halfway through the bend
//  fore - the forearm at the elbow, without the turning of the hand, which builds up towards the wrist
// Four more carry the wrist. A forearm turns along its whole length, one bone rolling over the other, so
//  roll1-3 - share all the turning of forearm and hand between elbow and wrist, a third each
//  wrist1-3 - follow the curve of the wrist, a quarter of its bend each
// On top of them the skin takes sculpted shapes, stored for eight angles in elbows.json. They were fitted
// to the surface of a rigged arm model bent 75 to 120 degrees; her nearly straight arm is her own. The wrist has two more in wrists.json,
// for the skin that bunches up where the hand bends to the palm or back, measured on such models too.
const JOINT=.055,CORE=.004; // how far the half bone reaches along the arm on either side of the elbow (m)
const CUFF=.056; // the length of the wrist, over which the hand bends
const EDGE=.115; // and the sculpted shapes
const smooth=T.MathUtils.smoothstep;
const FOLD=new T.Vector3(-.905,-.425,0); // the hinge of the left elbow in the bind pose

function shapes({count,angles,data}){
 const raw=gunzipSync(Uint8Array.from(atob(data),c=>c.charCodeAt(0))).buffer,n=count*3*angles.length;
 return {ids:new Uint16Array(raw,0,count),angles,move:new Int16Array(raw,count*2,n),normal:new Int8Array(raw,count*2+n*2,n),size:count*3};
}

export function elbows(body,nodes){
 const {skeleton}=body,rest=body.geometry.attributes.position.clone(),out=body.geometry.attributes.normal.clone();
 const v=new T.Vector3(),m=new T.Matrix4(),arms=[],skins=[];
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
  hinge.transformDirection(local);hinge.addScaledVector(u,-hinge.dot(u)).normalize();
  const straight=new T.Quaternion().setFromRotationMatrix(m.multiplyMatrices(local,F)).invert();
  const first=skeleton.bones.length,helpers=['Turn','Half','Fore','Roll1','Roll2','Roll3','Wrist1','Wrist2','Wrist3'].map(name=>{
   const bone=new T.Bone();bone.name=side+name;bone.matrixAutoUpdate=false;
   skeleton.bones.push(bone);skeleton.boneInverses.push(skeleton.boneInverses[name.startsWith('Wrist')?f:a].clone());return bone;
  });
  // and the wrist in the forearm's
  const near=new T.Matrix4().copy(F).invert(),w=wrist.clone().applyMatrix4(near),axis=wrist.clone().sub(elbow).normalize(),spin=axis.clone().transformDirection(near);
  const flat=new T.Quaternion().setFromRotationMatrix(m.multiplyMatrices(near,H)).invert();
  const palm=new T.Vector3().setFromMatrixPosition(bind(skeleton.bones.indexOf(nodes['mixamorig'+side+'HandIndex1']))).sub(v.setFromMatrixPosition(bind(skeleton.bones.indexOf(nodes['mixamorig'+side+'HandPinky1']))));
  palm.cross(axis).multiplyScalar(side==='Right'?1:-1).normalize().transformDirection(near);palm.addScaledVector(spin,-palm.dot(spin)).normalize();
  arms.push({hand,h,w,axis,spin,flat,wrist,arm,fore,e,u,r,hinge,front:hinge.clone().cross(u),straight,helpers,a,f,first,elbow,along,reach,shape:shapes(data[side]),bend:0,wristShape:shapes(wristData[side]),fold:[0,0],palm});
 }
 skeleton.boneTexture?.dispose();skeleton.boneTexture=null;skeleton.init();

 // Share the skin around the elbows, or a sleeve over it, among the helpers, and tie it to the shapes.
 function fit(mesh){
  const {geometry}=mesh,{position,skinIndex,skinWeight}=geometry.attributes;
  const index=new Uint16Array(skinIndex.count*4),weight=new Float32Array(index.length);
  for(let i=0;i<index.length;i++){index[i]=skinIndex.getComponent(i>>2,i&3);weight[i]=skinWeight.getComponent(i>>2,i&3)}
  for(const {a,f,h,first,elbow,wrist,axis,along,reach,shape:elbowShape,wristShape} of arms){
   const close=[],cuff=[];
   for(let i=0;i<position.count;i++){
    let own=0,palm=0;const parts=[];
    for(let k=i*4;k<i*4+4;k++)if(index[k]===a||index[k]===f)own+=weight[k];else if(index[k]===h)palm+=weight[k];else if(weight[k]>0)parts.push([index[k],weight[k]]);
    if(own+palm<.01)continue;
    const t=v.fromBufferAttribute(position,i).sub(elbow).dot(along);
    const joint=1-smooth(Math.abs(t),CORE,JOINT),far=1-joint;
    own+=palm;
    if(t<0){const turn=smooth(t,-.2,-.07);parts.push([a,own*far*(1-turn)],[first,own*far*turn])}
    else{
     const s=v.fromBufferAttribute(position,i).sub(wrist).dot(axis);
     const x=4*(s/CUFF+.5),k=Math.floor(x),bone=k=>k<4?first+5+k:h; // roll3, wrist1-3, hand
     if(x>=4)parts.push([h,own*far]);
     else if(x>0)parts.push([bone(k),own*far*(k+1-x)],[bone(k+1),own*far*(x-k)]);
     else{const x=3*Math.max(0,Math.min(1,(t-.045)/(reach-.045-CUFF/2))),k=Math.min(2,Math.floor(x));parts.push([first+2+k,own*far*(k+1-x)],[first+3+k,own*far*(x-k)])}
    }
    parts.push([first+1,own*joint]);
    parts.sort((x,y)=>y[1]-x[1]).length=Math.min(4,parts.length);
    const sum=parts.reduce((s,p)=>s+p[1],0);
    for(let k=0;k<4;k++){index[i*4+k]=parts[k]?.[0]??0;weight[i*4+k]=(parts[k]?.[1]??0)/sum}
    if(own>.5&&Math.abs(t)<EDGE)close.push(i);
    if(own>.5&&t>0&&Math.abs(v.fromBufferAttribute(position,i).sub(wrist).dot(axis))<.06)cuff.push(i);
   }
   for(const [shape,near,fold] of [[elbowShape,close,false],[wristShape,cuff,true]]){
    // Each point of the skin has its own shape; cloth takes the shape of the skin right under it.
    let ids=shape.ids,from=null;
    if(mesh!==body){
     if(!near.length)continue;
     const [many,soft]=mesh.name==='Hands'?[24,6e-5]:[4,1e-6]; // her own hands are finer: spread it evenly
     ids=Uint32Array.from(near);from=near.map(i=>{
      const best=[];v.fromBufferAttribute(position,i);
      for(let k=0;k<shape.ids.length;k++){
       const j=shape.ids[k],d=(rest.getX(j)-v.x)**2+(rest.getY(j)-v.y)**2+(rest.getZ(j)-v.z)**2;
       if(best.length<many||d<best[many-1][1]){best.push([k,d]);best.sort((x,y)=>x[1]-y[1]);best.length=Math.min(many,best.length)}
      }
      const all=best.reduce((s,b)=>s+1/(b[1]+soft),0);return best.map(([k,d])=>[k*3,1/(d+soft)/all]);
     });
    }
    const make=(name,values,unit)=>({name,values,unit,now:new Float32Array(ids.length*3),version:-1,bend:-1,tuck:0,fresh:true});
    const runs=[]; // the points as a few stretches, so that only those are sent to the graphics card
    for(const i of ids){const last=runs.at(-1);if(last&&i>=last[0]&&i-last[1]<64)last[1]=Math.max(last[1],i);else runs.push([i,i])}
    skins.push({fold,shape,runs,mesh,geometry,arm:arms.find(o=>o.first===first),ids,from,layers:[make('position',shape.move,1/2e5),make('normal',shape.normal,1/63)]});
   }
  }
  geometry.setAttribute('skinIndex',new T.BufferAttribute(index,4));
  geometry.setAttribute('skinWeight',new T.BufferAttribute(weight,4));
 }
 fit(body);

 const dir=new T.Vector3(),start=new T.Vector3(),pos=new T.Vector3(),one=new T.Vector3(1,1,1);
 const about=(q,axis)=>2*Math.atan2(q.x*axis.x+q.y*axis.y+q.z*axis.z,q.w),wrap=x=>x-2*Math.PI*Math.round(x/(2*Math.PI));
 const tip=new T.Vector3(),all=new T.Quaternion(),roll=new T.Quaternion();
 const turn=new T.Quaternion(),bent=new T.Quaternion(),half=new T.Quaternion(),rolls=[0,1,2].map(()=>new T.Quaternion());
 // Run after the other shapes of the body: they write the same points, and start over when they change.
 function sculpt(skin){
  if(skin.fold)return crease(skin);
  const {mesh,geometry,arm,ids,from,layers,runs}=skin;if(!mesh.visible)return;
  const {angles,size}=arm.shape,x=arm.bend;
  let k=0;while(k<angles.length-1&&x>angles[k])k++;
  const low=k?angles[k-1]:0,w=Math.min(1.15,(x-low)/(angles[k]-low));
  // Skin under a sleeve sinks in a little at strong bends, or it shows through where the cloth folds.
  const sleeve=mesh===body&&skins.some(o=>o.arm===arm&&o.mesh!==body&&o.mesh.visible&&!o.fold&&o.ids.length>200);
  for(const layer of layers){
   const tuck=sleeve&&layer.name==='position'?.022*smooth(x,1.5,2.2):0;
   const att=geometry.attributes[layer.name],dst=att.array,{values,unit,now,fresh}=layer;
   if(!fresh&&tuck===layer.tuck&&Math.abs(x-layer.bend)<1e-4)continue;
   layer.bend=x;layer.tuck=tuck;
   const A=(k-1)*size,B=k*size,at=c=>((k?values[A+c]*(1-w):0)+values[B+c]*w)*unit;
   for(let i=0;i<ids.length;i++)for(let c=0;c<3;c++){
    let y=0;if(from)for(const [j,s] of from[i])y+=at(j+c)*s;else y=at(i*3+c);
    if(tuck)y-=tuck*out.getComponent(ids[i],c);
    const n=i*3+c;dst[ids[i]*3+c]+=y-(fresh?0:now[n]);now[n]=y;
   }
   if(fresh)att.clearUpdateRanges();else for(const [i,j] of runs)att.addUpdateRange(i*3,(j-i+1)*3);
   att.needsUpdate=true;
  }
 }
 // The folds of the wrist: to the palm, and back.
 function crease({mesh,geometry,arm,shape,ids,from,layers,runs}){
  if(!mesh.visible)return;
  const [a,b]=arm.fold;
  for(const layer of layers){
   const att=geometry.attributes[layer.name],dst=att.array,{values,unit,now,fresh}=layer;
   if(!fresh&&Math.abs(a-layer.bend)<1e-3&&Math.abs(b-layer.tuck)<1e-3)continue;
   layer.bend=a;layer.tuck=b;
   const mild=mesh.name==='Hands'?.6:1,at=c=>(values[c]*a+values[shape.size+c]*b)*unit*mild;
   for(let i=0;i<ids.length;i++)for(let c=0;c<3;c++){
    let y=0;if(from)for(const [j,s] of from[i])y+=at(j+c)*s;else y=at(i*3+c);
    const n=i*3+c;dst[ids[i]*3+c]+=y-(fresh?0:now[n]);now[n]=y;
   }
   if(fresh)att.clearUpdateRanges();else for(const [i,j] of runs)att.addUpdateRange(i*3,(j-i+1)*3);
   att.needsUpdate=true;
  }
 }
 function update(){
  for(const o of arms){
   const {arm,fore,hand,e,u,r,w,spin,flat,hinge,front,straight,helpers}=o;
   dir.copy(r).applyQuaternion(bent.copy(fore.quaternion).multiply(straight)).normalize();
   const bend=Math.acos(Math.max(-1,Math.min(1,dir.dot(u))));
   const side=Math.atan2(dir.dot(hinge),dir.dot(front));
   turn.setFromAxisAngle(u,Math.max(-1.2,Math.min(1.2,side))*smooth(bend,.25,.9));
   start.copy(r).applyQuaternion(turn);o.bend=start.angleTo(dir);
   bent.setFromUnitVectors(start,dir).multiply(turn);
   // What is left of the forearm's turning after the bend, and the hand's own.
   const own=wrap(about(roll.copy(bent).invert().multiply(all.copy(fore.quaternion).multiply(straight)),r));
   all.copy(hand.quaternion).multiply(flat);const more=wrap(about(all,spin)),sum=own+more;
   roll.setFromAxisAngle(spin,more);if(roll.dot(all)<0)all.set(-all.x,-all.y,-all.z,-all.w);
   // The middle line of the wrist is a curve that leaves the forearm and meets the hand in their own directions.
   tip.copy(spin).applyQuaternion(all).applyQuaternion(half.copy(roll).invert()); // as seen from the turned forearm
   const back=Math.asin(Math.max(-1,Math.min(1,-tip.dot(o.palm))));
   o.fold[0]=Math.min(1.5,Math.max(0,-back)/.55);o.fold[1]=Math.min(1.35,Math.max(0,back)/.85);
   tip.copy(spin).applyQuaternion(all).multiplyScalar(CUFF/2);
   for(let k=1;k<4;k++){
    const x=k/4;half.slerpQuaternions(roll,all,x);
    pos.copy(w).addScaledVector(spin,-CUFF/2*(1-x)*(1-x)).addScaledVector(tip,x*x);
    v.copy(w).addScaledVector(spin,CUFF*(x-.5)).applyQuaternion(half);
    m.compose(pos.sub(v),half,one);helpers[5+k].matrixWorld.multiplyMatrices(fore.matrixWorld,m);
   }
   half.slerpQuaternions(turn,bent,.5);
   const thirds=[1,2,3].map((k,i)=>rolls[i].copy(bent).multiply(roll.setFromAxisAngle(r,sum*k/3)));
   [turn,half,bent,...thirds].forEach((q,i)=>{
    m.compose(pos.set(0,0,0),q,one);v.copy(e).applyQuaternion(q);m.setPosition(pos.copy(e).sub(v));
    helpers[i].matrixWorld.multiplyMatrices(arm.matrixWorld,m);
   });
  }
  // Both arms share their mesh, so look at who wrote last before the first, and note it after the second.
  const each=run=>{for(const {geometry,layers} of skins)for(const layer of layers)run(layer,geometry.attributes[layer.name].version)};
  each((layer,version)=>{layer.fresh=layer.version!==version});
  for(const skin of skins)sculpt(skin);
  each((layer,version)=>{layer.version=version});
 }
 // Forget a garment that is put away.
 const drop=mesh=>{for(let i=skins.length;i--;)if(skins[i].mesh===mesh)skins.splice(i,1)};
 return {fit,drop,update};
}
