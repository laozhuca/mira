import * as T from 'three';

// Her hands are a model of their own (painted by Gemini, built by Meshy) in hands.bin: one mesh for both,
// with the finger joints at the knuckles. The bones keep their names and only move to the new joints,
// so every recorded gesture still drives them. It starts above the wrist, lying on her own arm there.
const CUT=-.066; // where her old skin stops, measured along the arm from the wrist (m)

export const loadHands=()=>loadPart(new URL('./hands.bin?v=2',import.meta.url));

// A piece of her body in a file of its own: hands.bin, feet.bin.
export async function loadPart(url){
 const response=await fetch(url);
 if(!response.ok)throw Error(url.pathname+' '+response.status);
 const raw=await response.arrayBuffer(),n=new DataView(raw).getUint32(0,true),meta=JSON.parse(new TextDecoder().decode(new Uint8Array(raw,4,n)));
 const part=(name,Type=Uint8Array)=>{const [at,size]=meta.parts[name];return new Type(raw.slice(4+n+at,4+n+at+size))};
 const picture=async name=>{
  const link=URL.createObjectURL(new Blob([part(name)],{type:'image/jpeg'}));
  try{const t=await new T.TextureLoader().loadAsync(link);t.flipY=false;t.anisotropy=4;return t}finally{URL.revokeObjectURL(link)}
 };
 const [map,normalMap]=await Promise.all([picture('map'),picture('normalMap')]);
 map.colorSpace=T.SRGBColorSpace;
 return {meta,part,map,normalMap};
}

export function wearHands({meta,part,map,normalMap},body,nodes){
 const {skeleton}=body,{bones,boneInverses}=skeleton,geometry=new T.BufferGeometry();
 const number=name=>bones.indexOf(nodes['mixamorig'+name]),v=new T.Vector3();
 const joints=part('skinIndex'),position=part('position',Float32Array),color=Float32Array.from(part('color',Uint16Array),x=>x/16384);
 const old=body.geometry.attributes,cut=new Uint8Array(old.position.count);
 for(const {side,start,count,bones:moved} of meta.sides){
  const ids=meta.names.map(name=>number(side+name));
  for(let i=start*4;i<(start+count)*4;i++)joints[i]=ids[joints[i]];
  const at=name=>v.setFromMatrixPosition(boneInverses[number(side+name)].clone().invert()).clone();
  const wrist=at('Hand'),along=wrist.clone().sub(at('ForeArm')).normalize(),arm=new Set([...ids,number(side+'ForeArm')]);
  bones.forEach((b,i)=>{if(new RegExp('^'+side+'(Fore|Roll|Wrist)').test(b.name))arm.add(i)}); // from elbows.js
  for(let i=0;i<cut.length;i++){
   let own=0;for(let k=0;k<4;k++)if(arm.has(old.skinIndex.getComponent(i,k)))own+=old.skinWeight.getComponent(i,k);
   if(own>.5&&v.fromBufferAttribute(old.position,i).sub(wrist).dot(along)>CUT)cut[i]=1;
  }
  for(const [name,{at,inverse}] of Object.entries(moved)){nodes['mixamorig'+name].position.fromArray(at);boneInverses[number(name)].fromArray(inverse)}
 }
 const index=[...body.geometry.index.array],kept=[];
 for(let i=0;i<index.length;i+=3)if(!(cut[index[i]]||cut[index[i+1]]||cut[index[i+2]]))kept.push(index[i],index[i+1],index[i+2]);
 body.geometry.setIndex(new T.BufferAttribute(new Uint16Array(kept),1));
 geometry.setAttribute('position',new T.BufferAttribute(position,3));
 geometry.setAttribute('normal',new T.BufferAttribute(Float32Array.from(part('normal',Int8Array),x=>x/127),3));
 geometry.setAttribute('uv',new T.BufferAttribute(part('uv',Uint16Array),2,true));
 geometry.setAttribute('color',new T.BufferAttribute(color,3));
 geometry.setAttribute('skinIndex',new T.BufferAttribute(new Uint16Array(joints),4));
 geometry.setAttribute('skinWeight',new T.BufferAttribute(Float32Array.from(part('skinWeight'),x=>x/255),4));
 geometry.setIndex(new T.BufferAttribute(part('index',Uint16Array),1));
 const material=new T.MeshStandardMaterial({map,normalMap,vertexColors:true,roughness:.51,metalness:0});
 material.envMapIntensity=body.material.envMapIntensity;
 const mesh=new T.SkinnedMesh(geometry,material);
 mesh.name='Hands';mesh.frustumCulled=false;mesh.castShadow=true;
 body.parent.add(mesh);mesh.bind(skeleton,body.bindMatrix);
 return mesh;
}
