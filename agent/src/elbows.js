import * as T from 'three';
import { gunzipSync } from 'three/examples/jsm/libs/fflate.module.js';
import data from './elbows.json';

// Two bones alone make an elbow bend like a hose: the point caves in, the crease pinches, and all the
// turning of the hand is wrung out of the joint. Each arm gets three helper bones, as in a real one:
//  turn - the upper arm's lower end, turned so that the elbow always folds the way an elbow can
//  half - halfway through the bend
//  fore - the forearm at the elbow, without the turning of the hand, which builds up towards the wrist
// On top of them the skin takes sculpted shapes, stored for seven angles in elbows.json. They were fitted
// to the outlines of bent arms painted by Gemini and built by Meshy.
const JOINT=.055,CORE=.004; // how far the half bone reaches along the arm on either side of the elbow (m)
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
  const first=skeleton.bones.length,helpers=['Turn','Half','Fore'].map(name=>{
   const bone=new T.Bone();bone.name=side+name;bone.matrixAutoUpdate=false;
   skeleton.bones.push(bone);skeleton.boneInverses.push(skeleton.boneInverses[a].clone());return bone;
  });
  arms.push({arm,fore,e,u,r,hinge,front:hinge.clone().cross(u),straight,helpers,a,f,first,elbow,along,reach,shape:shapes(data[side]),bend:0});
 }
 skeleton.boneTexture?.dispose();skeleton.boneTexture=null;skeleton.init();

 // Share the skin around the elbows, or a sleeve over it, among the helpers, and tie it to the shapes.
 function fit(mesh){
  const {geometry}=mesh,{position,skinIndex,skinWeight}=geometry.attributes;
  const index=new Uint16Array(skinIndex.count*4),weight=new Float32Array(index.length);
  for(let i=0;i<index.length;i++){index[i]=skinIndex.getComponent(i>>2,i&3);weight[i]=skinWeight.getComponent(i>>2,i&3)}
  for(const {a,f,first,elbow,along,reach,shape} of arms){
   const near=[];
   for(let i=0;i<position.count;i++){
    let own=0;const parts=[];
    for(let k=i*4;k<i*4+4;k++)if(index[k]===a||index[k]===f)own+=weight[k];else if(weight[k]>0)parts.push([index[k],weight[k]]);
    if(own<.01)continue;
    const t=v.fromBufferAttribute(position,i).sub(elbow).dot(along);
    const joint=1-smooth(Math.abs(t),CORE,JOINT),far=1-joint;
    if(t<0){const turn=smooth(t,-.2,-.07);parts.push([a,own*far*(1-turn)],[first,own*far*turn])}
    else{const twist=smooth(t,.05,reach*.92);parts.push([first+2,own*far*(1-twist)],[f,own*far*twist])}
    parts.push([first+1,own*joint]);
    parts.sort((x,y)=>y[1]-x[1]).length=Math.min(4,parts.length);
    const sum=parts.reduce((s,p)=>s+p[1],0);
    for(let k=0;k<4;k++){index[i*4+k]=parts[k]?.[0]??0;weight[i*4+k]=(parts[k]?.[1]??0)/sum}
    if(own>.5&&Math.abs(t)<EDGE)near.push(i);
   }
   // Each point of the skin has its own shape; cloth takes the shape of the skin right under it.
   let ids=shape.ids,from=null;
   if(mesh!==body){
    if(!near.length)continue;
    ids=Uint32Array.from(near);from=near.map(i=>{
     const best=[];v.fromBufferAttribute(position,i);
     for(let k=0;k<shape.ids.length;k++){
      const j=shape.ids[k],d=(rest.getX(j)-v.x)**2+(rest.getY(j)-v.y)**2+(rest.getZ(j)-v.z)**2;
      if(best.length<4||d<best[3][1]){best.push([k,d]);best.sort((x,y)=>x[1]-y[1]);best.length=Math.min(4,best.length)}
     }
     const all=best.reduce((s,b)=>s+1/(b[1]+1e-6),0);return best.map(([k,d])=>[k*3,1/(d+1e-6)/all]);
    });
   }
   const make=(name,values,unit)=>({name,values,unit,now:new Float32Array(ids.length*3),version:-1,bend:-1,tuck:0,fresh:true});
   const runs=[]; // the points as a few stretches, so that only those are sent to the graphics card
   for(const i of ids){const last=runs.at(-1);if(last&&i>=last[0]&&i-last[1]<64)last[1]=Math.max(last[1],i);else runs.push([i,i])}
   skins.push({runs,mesh,geometry,arm:arms.find(o=>o.first===first),ids,from,layers:[make('position',shape.move,1/2e5),make('normal',shape.normal,1/63)]});
  }
  geometry.setAttribute('skinIndex',new T.BufferAttribute(index,4));
  geometry.setAttribute('skinWeight',new T.BufferAttribute(weight,4));
 }
 fit(body);

 const dir=new T.Vector3(),start=new T.Vector3(),pos=new T.Vector3(),one=new T.Vector3(1,1,1);
 const turn=new T.Quaternion(),bent=new T.Quaternion(),half=new T.Quaternion();
 // Run after the other shapes of the body: they write the same points, and start over when they change.
 function sculpt(skin){
  const {mesh,geometry,arm,ids,from,layers,runs}=skin;if(!mesh.visible)return;
  const {angles,size}=arm.shape,x=arm.bend;
  let k=0;while(k<angles.length-1&&x>angles[k])k++;
  const low=k?angles[k-1]:0,w=Math.min(1.15,(x-low)/(angles[k]-low));
  // Skin under a sleeve sinks in a little at strong bends, or it shows through where the cloth folds.
  const sleeve=mesh===body&&skins.some(o=>o.arm===arm&&o.mesh!==body&&o.mesh.visible&&o.ids.length>200);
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
 function update(){
  for(const o of arms){
   const {arm,fore,e,u,r,hinge,front,straight,helpers}=o;
   dir.copy(r).applyQuaternion(bent.copy(fore.quaternion).multiply(straight)).normalize();
   const bend=Math.acos(Math.max(-1,Math.min(1,dir.dot(u))));
   const side=Math.atan2(dir.dot(hinge),dir.dot(front));
   turn.setFromAxisAngle(u,Math.max(-1.2,Math.min(1.2,side))*smooth(bend,.25,.9));
   start.copy(r).applyQuaternion(turn);o.bend=start.angleTo(dir);
   bent.setFromUnitVectors(start,dir).multiply(turn);half.slerpQuaternions(turn,bent,.5);
   [turn,half,bent].forEach((q,i)=>{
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
