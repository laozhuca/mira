export function unpack(packed){
 const len=new DataView(packed.buffer).getUint32(0,true);
 const dec=new TextDecoder();
 const [size,n,formats]=JSON.parse(dec.decode(packed.subarray(4,4+len)));
 let k=len+4;
 const raw=new Uint8Array(size);
 raw.set(packed.subarray(k,k+28+n));k+=28+n;
 const spec=JSON.parse(dec.decode(raw.subarray(20,n+20)));
 const jpg=new Map();
 formats.forEach(([kind,count,scale],i)=>{
  const view=spec.bufferViews[i],pos=28+n+view.byteOffset;
  const src=packed.subarray(k,k+count);k+=count;
  if(kind==='q'){
   const a=new Float32Array(raw.buffer,pos,count/2);
   for(let j=0;j<a.length;j++)a[j]=((src[j]|(src[j+a.length]<<8))<<16>>16)/scale;
  }else{
   raw.set(src,pos);
   if(kind==='jpg')jpg.set(i,count);
   if(kind.startsWith('i')){
    const Type=kind==='i5123'?Uint16Array:kind==='i5125'?Uint32Array:Uint8Array;
    const a=new Type(raw.buffer,pos,count/Type.BYTES_PER_ELEMENT);
    for(let j=1;j<a.length;j++)a[j]+=a[j-1];
   }
  }
 });
 if(k!==packed.length)throw Error('Invalid model length');
 return {raw,jpg,spec,n};
}
// Use one lightweight binding per mesh. Read only nonzero shape deltas
// from the packed model instead of allocating an entire texture per pose.
export function sparseLoader(loader,jpg){
 loader.register(parser=>({name:'MiraSparse',beforeRoot(){
  const g=parser.json;
  for(const image of g.images)if(jpg.has(image.bufferView)){
   image.mimeType='image/jpeg';g.bufferViews[image.bufferView].byteLength=jpg.get(image.bufferView);
  }
  for(const m of g.meshes)for(const p of m.primitives){
   if(!p.targets?.length)continue;
   const count=g.accessors[p.attributes.POSITION].count;
   const zero=g.accessors.push({componentType:5126,type:'VEC3',count,min:[0,0,0],max:[0,0,0]})-1;
   p.targets=p.targets.map(()=>({POSITION:zero}));
  }
 }}));return loader;
}
export function sparseUpdates(file,spec,raw,n){
 const bindings=[];
 function view(Type,id,count){
  return new Type(raw.buffer,28+n+spec.bufferViews[id].byteOffset,count).slice(); // a copy, so that the whole file can go
 }
 file.scene.traverse(obj=>{
  if(!obj.isSkinnedMesh||!obj.morphTargetInfluences)return;
  const index=file.parser.associations.get(obj).meshes;
  const prim=spec.meshes[index].primitives[0];
  const geo=obj.geometry;
  geo.morphAttributes={};
  for(const key of ['POSITION','NORMAL']){
   const parts=[];
   prim.targets.forEach((t,j)=>{
    const a=spec.accessors[t[key]];if(!a)return;
    if(a.sparse){
     const {count,indices,values}=a.sparse;
     const Type=indices.componentType===5123?Uint16Array:indices.componentType===5125?Uint32Array:Uint8Array;
     parts.push({j,ids:view(Type,indices.bufferView,count),v:view(Float32Array,values.bufferView,count*3)});
    }else if(a.bufferView!==undefined)parts.push({j,ids:null,v:view(Float32Array,a.bufferView,a.count*3)});
   });
   if(!parts.length)continue;
   const name=key.toLowerCase(); // att.rest: the points before any shape; att.stale: they were changed
   let previous=null;const weights=[];
   bindings.push(()=>{
    if(!obj.visible)return;
    const att=geo.attributes[name],dst=att.array,w=obj.morphTargetInfluences;
    let changed=previous!==att||att.stale;
    for(const {j} of parts)if(weights[j]!==w[j]){changed=true;break}
    if(!changed)return;
    previous=att;att.stale=false;
    dst.set(att.rest??=dst.slice());
    for(const {j,ids,v} of parts){
     const f=w[j];weights[j]=f;if(!f)continue;
     if(ids)for(let a=0,b=0;a<ids.length;a++,b+=3){
      const d=ids[a]*3;dst[d]+=v[b]*f;dst[d+1]+=v[b+1]*f;dst[d+2]+=v[b+2]*f;
     }
     else for(let a=0;a<v.length;a++)dst[a]+=v[a]*f;
    }
    att.clearUpdateRanges();att.needsUpdate=true;
   });
  }
 });
 file=spec=raw=null;
 return ()=>{for(const update of bindings)update()};
}
