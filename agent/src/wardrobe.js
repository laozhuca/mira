import { ivory,weaveUrl } from './ivory.js';
import { hideUnder,lounge,loungeUrl,loungeWorn } from './lounge.js';
import { fitWardrobe } from './wardrobe-fit.js';
import { gingham } from './gingham.js';
import hems from './hems.json';
import * as T from 'three';
import { load as stored } from './store.js';
import { picture, put, refill } from './lean.js';

// Garment packs contain only skin weights, materials and sparse cloth deformations.
// All looks use the already animated Sage skeleton, including the secondary motion.
const PACKS=['amber','vamp','riviera','cocoa'],CLOTHS=['sand','swim'];
export const packUrl=key=>new URL('./wardrobe/'+key+'.bin?v=1',import.meta.url).href;
const clothUrl=id=>new URL('./wardrobe/'+id+'.jpg?v=1',import.meta.url).href;
export const garmentFiles=()=>[...PACKS.map(packUrl),...CLOTHS.map(clothUrl),weaveUrl,loungeUrl];

// The halters come with a detached patch on the inside of the left arm.
// Drop only its faces; the vertices keep their numbers for the sparse pose updates.
// Their edges are jagged: hems.py worked out how far each point moves to make them smooth.
function trim(g){
 const index=g.index.array,p=g.attributes.position,keep=[];
 for(let i=0;i<index.length;i+=3){
  const [a,b,c]=index.subarray(i,i+3);
  if(Math.min(p.getX(a),p.getX(b),p.getX(c))<=.15)keep.push(a,b,c);
 }
 g.setIndex(keep);
 if(p.count!==hems.count)throw Error('The hems belong to another halter');
 const read=(text,Type)=>new Type(Uint8Array.from(atob(text),c=>c.charCodeAt(0)).buffer);
 const moves=read(hems.moves,Int8Array),bones=read(hems.bones,Uint8Array),pull=read(hems.pull,Uint16Array),{skinIndex,skinWeight}=g.attributes;
 for(let i=0;i<moves.length;i++)p.array[i]+=moves[i]/25e3;
 read(hems.ids,Uint16Array).forEach((id,i)=>{for(let k=0;k<4;k++){skinIndex.setComponent(id,k,bones[4*i+k]);skinWeight.setComponent(id,k,pull[4*i+k]/65535)}});
}

export function wardrobe(root,nodes,load,fit,drop){
 const body=nodes.Midnight,lining=body.material.map;
 const ivoryWorn={value:false,gingham:{value:false},pits:{value:false},texture:{value:null}};
 const tailor=fitWardrobe(body,ivoryWorn);
 hideUnder(body);
 const bind=body.geometry.attributes.position.array.slice();
 const sage={parts:root.children.filter(o=>o.name.startsWith('Wear_Sage_')),map:lining,update(){}};
 tailor(sage.parts);
 const sagePictures=new Set(sage.parts.flatMap(o=>Object.values(o.material).filter(t=>t?.isTexture)));
 const looks=new Map([['sage',Promise.resolve(sage)]]),textures=new Map();
 let current=sage,request=0;
 function fabric(id){
  if(!textures.has(id))textures.set(id,stored(clothUrl(id)).then(r=>r.blob()).then(b=>picture(b,lining.flipY)).then(t=>{
   t.colorSpace=lining.colorSpace;t.wrapS=lining.wrapS;t.wrapT=lining.wrapT;
   return t;
  }).catch(e=>{textures.delete(id);throw e}));
  return textures.get(id);
 }
 async function prepare(key){
  if(key==='lounge'){const [look,map]=await Promise.all([lounge(body,bind),fabric('sand')]);return {...look,map}}
  if(key==='ivory')return ivory(body,bind,await fabric('sand'));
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
  for(const o of parts)if(/Halter$/.test(o.name))trim(o.geometry);
  const ties=key==='gingham'?gingham(parts,body):null;
  tailor(parts);
  return {parts,map,weave:ties?parts[0].material.map:null,update:ties?()=>{update();ties()}:update};
 }
 // Only what she wears stays in memory (and her first dress, which comes with her model): a headset can't hold it all.
 function putAway(worn){
  for(const [key,look] of looks){
   if(key==='sage'||key===worn)continue;
   looks.delete(key); // at once: whoever asks for it from now on loads it afresh
   look.then(l=>{
    for(const o of l.parts){
     root.remove(o);drop(o);o.geometry.dispose();
     o.userData.net?.dispose();for(const t of Object.values(o.material))if(t?.isTexture)put(t)
    }
   }).catch(()=>{});
  }
  for(const [id,cloth] of textures)cloth.then(t=>{if(t!==current.map){if(textures.get(id)===cloth)textures.delete(id);put(t)}}).catch(()=>{});
  // These are unpacked again when they are needed (refill, below).
  if(lining!==current.map)put(lining);
  if(current!==sage)for(const o of sage.parts)o.geometry.dispose();
  if(current!==sage)for(const t of sagePictures)if(t!==lining)put(t);
 }
 async function wear(key){
  if(!['sage','amber','cocoa','riviera','vamp','gingham','ivory','lounge'].includes(key))throw Error('Unknown look');
  const id=++request;
  if(!looks.has(key))looks.set(key,prepare(key).catch(e=>{looks.delete(key);throw e}));
  const next=await looks.get(key);
  if(next===sage&&current!==sage)await refill([...sagePictures,lining]);
  if(id!==request)return false;
  // Swap complete sets in one frame, including the matching opaque lining.
  for(const o of current.parts)o.visible=false;
  for(const o of next.parts){if(o.parent!==root)root.add(o);o.visible=true}
  ivoryWorn.value=key==='ivory';loungeWorn.value=key==='lounge';
  ivoryWorn.gingham.value=key==='gingham';
  ivoryWorn.pits.value=['ivory','gingham','cocoa','riviera'].includes(key);
  ivoryWorn.texture.value=next.weave??null;
  body.material.map=next.map;
  current=next;
  putAway(key);
  return true;
 }
 return {wear,update:()=>current.update(),settle:(dt,ground)=>current.settle?.(dt,ground)};
}
