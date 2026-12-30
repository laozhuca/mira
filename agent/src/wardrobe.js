import * as T from 'three';

// Garment packs contain only skin weights, materials and sparse cloth deformations.
// All looks use the already animated Sage skeleton, including the secondary motion.
export function wardrobe(root,nodes,load,fit){
 const body=nodes.Midnight,lining=body.material.map;
 const sage={parts:root.children.filter(o=>o.name.startsWith('Wear_Sage_')),map:lining,update(){}};
 const looks=new Map([['sage',Promise.resolve(sage)]]),textures=new Map();
 let current=sage,request=0;
 function fabric(id){
  if(!textures.has(id))textures.set(id,new T.TextureLoader().loadAsync(new URL('./wardrobe/'+id+'.jpg',import.meta.url).href).then(t=>{
   t.flipY=lining.flipY;t.colorSpace=lining.colorSpace;t.wrapS=lining.wrapS;t.wrapT=lining.wrapT;
   return t;
  }).catch(e=>{textures.delete(id);throw e}));
  return textures.get(id);
 }
 async function prepare(key){
  const [{file,update},map]=await Promise.all([load(key),fabric(['vamp','amber'].includes(key)?'sand':'swim')]);
  const parts=file.scene.children.filter(o=>o.isSkinnedMesh);
  if(!parts.length)throw Error('Missing garment');
  for(const o of parts){
   if(o.skeleton.bones.some((b,i)=>b.name!==body.skeleton.bones[i]?.name))throw Error('Skeleton mismatch');
   fit(o);o.bind(body.skeleton,body.bindMatrix);
   o.frustumCulled=false;o.castShadow=true;o.visible=false;
   if(o.material.metalness>.4)o.material.metalness=.28;
   const swing=/^Wear_Cocoa_(Gold|Pearls|Ties)$/.test(o.name);
   o.morphTargetInfluences=(swing?nodes.Wear_Sage_Tier1:body).morphTargetInfluences;
  }
  return {parts,map,update};
 }
 async function wear(key){
  if(!['sage','amber','cocoa','riviera','vamp'].includes(key))throw Error('Unknown look');
  const id=++request;
  if(!looks.has(key))looks.set(key,prepare(key).catch(e=>{looks.delete(key);throw e}));
  const next=await looks.get(key);
  if(id!==request)return false;
  // Swap complete sets in one frame, including the matching opaque lining.
  for(const o of current.parts)o.visible=false;
  for(const o of next.parts){if(o.parent!==root)root.add(o);o.visible=true}
  body.material.map=next.map;
  current=next;
  return true;
 }
 return {wear,update:()=>current.update()};
}
