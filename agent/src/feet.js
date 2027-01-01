import * as T from 'three';
import { loadPart } from './hands.js';

// Her feet, too, are a model of their own (painted by Gemini, built by Meshy, rigged in Blender) in feet.bin,
// with real toes: two joints in the big toe and three in each of the others. Her recorded walk only knows one
// joint for all toes, so each toe bends at its own root by as much as that one does.
const CUT=.165; // where her old skin stops, above the floor (m)

export const feetUrl=new URL('./feet.bin?v=2',import.meta.url).href;
export const loadFeet=()=>loadPart(feetUrl);

export function wearFeet({meta,part,map,normalMap},body,nodes){
 const own=body.skeleton,bones=[],inverses=[],roots=[],geometry=new T.BufferGeometry();
 const inverse=name=>own.boneInverses[own.bones.indexOf(nodes['mixamorig'+name])];
 const joints=part('skinIndex');
 for(const {side,start,count,joints:places} of meta.sides){
  const base=bones.length,foot=nodes['mixamorig'+side+'Foot'],toFoot=inverse(side+'Foot');
  let parent=foot,before=null;
  for(const name of meta.names){
   if(!places[name]){bones.push(nodes['mixamorig'+side+name]);inverses.push(inverse(side+name).clone());continue}
   const at=new T.Vector3(...places[name]).applyMatrix4(toFoot),bone=new T.Bone(); // turned like the foot itself
   bone.name=side+name;
   const root=name.endsWith('A');if(root){parent=foot;before=null;roots.push([bone,side])}
   bone.position.copy(at);if(before)bone.position.sub(before);
   parent.add(bone);parent=bone;before=at;
   bones.push(bone);inverses.push(new T.Matrix4().makeTranslation(-at.x,-at.y,-at.z).multiply(toFoot));
  }
  for(let i=start*4;i<(start+count)*4;i++)joints[i]+=base;
 }
 // the old feet go
 const {position,skinIndex,skinWeight}=body.geometry.attributes,cut=new Uint8Array(position.count);
 const leg=new Set(own.bones.flatMap((b,i)=>/(Left|Right)(Leg|Foot|ToeBase)$/.test(b.name)?[i]:[]));
 for(let i=0;i<cut.length;i++){
  let w=0;for(let k=0;k<4;k++)if(leg.has(skinIndex.getComponent(i,k)))w+=skinWeight.getComponent(i,k);
  if(w>.5&&position.getY(i)<CUT)cut[i]=1;
 }
 const index=body.geometry.index.array,kept=[];
 for(let i=0;i<index.length;i+=3)if(!(cut[index[i]]||cut[index[i+1]]||cut[index[i+2]]))kept.push(index[i],index[i+1],index[i+2]);
 body.geometry.setIndex(new T.BufferAttribute(new Uint16Array(kept),1));
 geometry.setAttribute('position',new T.BufferAttribute(part('position',Float32Array),3));
 geometry.setAttribute('normal',new T.BufferAttribute(Float32Array.from(part('normal',Int8Array),x=>x/127),3));
 geometry.setAttribute('uv',new T.BufferAttribute(part('uv',Uint16Array),2,true));
 geometry.setAttribute('color',new T.BufferAttribute(Float32Array.from(part('color',Uint16Array),x=>x/16384),3));
 geometry.setAttribute('skinIndex',new T.BufferAttribute(new Uint16Array(joints),4));
 geometry.setAttribute('skinWeight',new T.BufferAttribute(Float32Array.from(part('skinWeight'),x=>x/255),4));
 geometry.setIndex(new T.BufferAttribute(part('index',Uint16Array),1));
 const material=new T.MeshStandardMaterial({map,normalMap,vertexColors:true,roughness:.51,metalness:0});
 material.envMapIntensity=body.material.envMapIntensity;
 const mesh=new T.SkinnedMesh(geometry,material);
 mesh.name='Feet';mesh.frustumCulled=false;mesh.castShadow=true;
 body.parent.add(mesh);mesh.bind(new T.Skeleton(bones,inverses),body.bindMatrix);
 const rest={},bend={};
 for(const side of ['Left','Right']){
  rest[side]=new T.Quaternion().setFromRotationMatrix(inverse(side+'Foot').clone().multiply(inverse(side+'ToeBase').clone().invert())).invert();
  bend[side]=new T.Quaternion();
 }
 return {mesh,update(){
  for(const side in bend)bend[side].copy(nodes['mixamorig'+side+'ToeBase'].quaternion).multiply(rest[side]);
  for(const [bone,side] of roots)bone.quaternion.copy(bend[side]);
 }};
}
