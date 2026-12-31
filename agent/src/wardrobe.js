import { ivory } from './ivory.js';
import { fitWardrobe } from './wardrobe-fit.js';
import { gingham } from './gingham.js';
import * as T from 'three';
import { gunzipSync } from 'three/examples/jsm/libs/fflate.module.js';
import { load as stored } from './store.js';

// Garment packs contain only skin weights, materials and sparse cloth deformations.
// All looks use the already animated Sage skeleton, including the secondary motion.
const PACKS=['amber','vamp','riviera','cocoa'],CLOTHS=['sand','swim','yoga'];
export const packUrl=key=>new URL('./wardrobe/'+key+'.bin?v=1',import.meta.url).href;
const clothUrl=id=>new URL('./wardrobe/'+id+'.jpg?v=1',import.meta.url).href;
export const garmentFiles=()=>[...PACKS.map(packUrl),...CLOTHS.map(clothUrl),SHAPE];

const SHAPE=new URL('./wardrobe/yoga-shape.bin?v=1',import.meta.url).href;

function secondSkin(body,bytes){
 const n=new Uint32Array(bytes.buffer,bytes.byteOffset,1)[0],at=4+2*(n+n%2);
 const steps=new Uint16Array(bytes.buffer,bytes.byteOffset+4,n),move=new Int16Array(bytes.buffer,bytes.byteOffset+at,3*n),turn=new Int8Array(bytes.buffer,bytes.byteOffset+at+6*n,3*n);
 const {position,normal}=body.geometry.attributes,m=body.material,ids=new Uint32Array(n),before=new Float32Array(3*n);
 const own=Object.fromEntries(['normalMap','roughnessMap','metalnessMap','roughness','metalness'].map(k=>[k,m[k]]));
 for(let i=0,v=0;i<n;i++)ids[i]=v+=steps[i];
 // The skin repair and contour of wardrobe-fit.js are for the other looks.
 const fits=['hemOffset','hemNormal','liningTint'].flatMap(k=>{const o=body.geometry.attributes[k];return o?[[k,o,new T.BufferAttribute(new Float32Array(o.array.length),o.itemSize)]]:[]});
 // Changes the points as they are before the shapes that follow her pose; packed.js then builds on them.
 const add=sign=>{
  const P=position.rest??=position.array.slice(),N=normal.rest??=normal.array.slice();
  for(let i=0;i<n;i++)for(let c=0;c<3;c++){
   const d=ids[i]*3+c;P[d]+=sign*move[c*n+i]/50000;
   if(sign>0){before[i*3+c]=N[d];N[d]=turn[c*n+i]/127}else N[d]=before[i*3+c];
  }
  position.stale=normal.stale=true;
  for(const [k,own,none] of fits)body.geometry.setAttribute(k,sign>0?none:own);
  Object.assign(m,sign>0?{normalMap:null,roughnessMap:null,metalnessMap:null,roughness:.72,metalness:0}:own);m.needsUpdate=true;
 };
 return {on:()=>add(1),off:()=>add(-1)};
}

export function wardrobe(root,nodes,load,fit,drop){
 const body=nodes.Midnight,lining=body.material.map;
 const tailor=fitWardrobe(body);
 const bind=body.geometry.attributes.position.array.slice();
 const sage={parts:root.children.filter(o=>o.name.startsWith('Wear_Sage_')),map:lining,update(){}};
 tailor(sage.parts);
 const looks=new Map([['sage',Promise.resolve(sage)]]),textures=new Map();
 let current=sage,request=0;
 function fabric(id){
  if(!textures.has(id))textures.set(id,stored(clothUrl(id)).then(r=>r.blob()).then(async b=>{
   const link=URL.createObjectURL(b);try{return await new T.TextureLoader().loadAsync(link)}finally{URL.revokeObjectURL(link)}
  }).then(t=>{
   t.flipY=lining.flipY;t.colorSpace=lining.colorSpace;t.wrapS=lining.wrapS;t.wrapT=lining.wrapT;
   return t;
  }).catch(e=>{textures.delete(id);throw e}));
  return textures.get(id);
 }
 async function prepare(key){
  if(key==='ivory')return ivory(body,bind,await fabric('sand'));
  // Her yoga top and leggings fit like a second skin: they are painted on the body itself
  // (src/yogawear.py), and smooth the shape sculpted beneath the dresses while she wears them.
  if(key==='yoga'){
   const [map,shape]=await Promise.all([fabric('yoga'),stored(SHAPE).then(r=>r.arrayBuffer()).then(b=>gunzipSync(new Uint8Array(b)))]);
   return {parts:[],map,update(){},...secondSkin(body,shape)};
  }
  const [{file,update},map]=await Promise.all([load(key==='gingham'?'cocoa':key),fabric(['vamp','amber'].includes(key)?'sand':'swim')]);
  const parts=file.scene.children.filter(o=>o.isSkinnedMesh&&(key!=="gingham"||!/(Crochet|Ties)$/.test(o.name)));
  if(!parts.length)throw Error('Missing garment');
  for(const o of parts){
   if(o.skeleton.bones.some((b,i)=>b.name!==body.skeleton.bones[i]?.name))throw Error('Skeleton mismatch');
   fit(o);o.bind(body.skeleton,body.bindMatrix);
   o.frustumCulled=false;o.castShadow=true;o.visible=false;
   if(o.material.metalness>.4)o.material.metalness=.28;
   const swing=/^Wear_Cocoa_(Gold|Pearls|Ties)$/.test(o.name);
   o.morphTargetInfluences=(swing?nodes.Wear_Sage_Tier1:body).morphTargetInfluences;
  }
  const ties=key==='gingham'?gingham(parts,body):null;
  tailor(parts);
  return {parts,map,update:ties?()=>{update();ties()}:update};
 }
 // Only what she wears stays in memory (and her first dress, which comes with her model): a headset can't hold it all.
 function putAway(worn){
  for(const [key,look] of looks){
   if(key==='sage'||key===worn)continue;
   looks.delete(key); // at once: whoever asks for it from now on loads it afresh
   look.then(l=>{
    for(const o of l.parts){
     root.remove(o);drop(o);o.geometry.dispose();
     for(const t of Object.values(o.material))if(t?.isTexture){t.dispose();t.source.data?.close?.()}
    }
   }).catch(()=>{});
  }
  for(const [id,cloth] of textures)cloth.then(t=>{if(t!==current.map){if(textures.get(id)===cloth)textures.delete(id);t.dispose()}}).catch(()=>{});
  // These go to the graphics card again when they are needed.
  if(lining!==current.map)lining.dispose();
  if(current!==sage)for(const o of sage.parts){o.geometry.dispose();for(const t of Object.values(o.material))if(t?.isTexture&&t!==lining)t.dispose()}
 }
 async function wear(key){
  if(!['sage','amber','cocoa','riviera','vamp','gingham','ivory','yoga'].includes(key))throw Error('Unknown look');
  const id=++request;
  if(!looks.has(key))looks.set(key,prepare(key).catch(e=>{looks.delete(key);throw e}));
  const next=await looks.get(key);
  if(id!==request)return false;
  // Swap complete sets in one frame, including the matching opaque lining.
  if(next!==current){current.off?.();next.on?.()}
  for(const o of current.parts)o.visible=false;
  for(const o of next.parts){if(o.parent!==root)root.add(o);o.visible=true}
  body.material.map=next.map;
  current=next;
  putAway(key);
  return true;
 }
 return {wear,update:()=>current.update()};
}
