import * as T from 'three';

// Pictures in memory. Unpacked, a picture takes some ten times its file, and once it is on the graphics card the
// page's own unpacked copy is only needed again if the card loses it. So the page keeps the small file, closes the
// unpacked copy when the card has it, and unpacks it again on demand (refill).
const files=new WeakMap(); // Source -> {blob, options, again}
const agent=navigator.userAgent,safari=/^((?!chrome|android).)*safari/i.test(agent)&&Number(agent.match(/Version\/(\d+)/)?.[1]);
const firefox=Number(agent.match(/Firefox\/(\d+)/)?.[1]);
// As in GLTFLoader: older browsers can't unpack a picture this way, and keep their own copy.
const able=typeof createImageBitmap!=='undefined'&&!(safari&&safari<17)&&!(firefox&&firefox<98);
const plain={premultiplyAlpha:'none',colorSpaceConversion:'none'};
const unpack=({blob,options})=>createImageBitmap(blob,options);

// A picture of its own. flip: for shapes made here; models from files have theirs the right way up.
export async function picture(blob,flip=true){
 if(able){
  const file={blob,options:flip?{...plain,imageOrientation:'flipY'}:plain},t=new T.Texture(await unpack(file));
  t.flipY=false;t.needsUpdate=true;files.set(t.source,file);return t;
 }
 const link=URL.createObjectURL(blob);
 try{const t=await new T.TextureLoader().loadAsync(link);t.flipY=flip;return t}finally{URL.revokeObjectURL(link)}
}
export function texturesOf(o){
 const found=new Set();
 o.traverse(m=>{
  for(const mat of [m.material].flat())if(mat){
   for(const t of Object.values(mat))if(t?.isTexture)found.add(t);
   for(const u of Object.values(mat.uniforms??{}))if(u.value?.isTexture)found.add(u.value);
  }
 });
 return found;
}
// Keep the files of a model's pictures; call it while the model still has its parser.
export async function remember({scene,parser}){
 const {json}=parser;
 for(const t of texturesOf(scene)){
  if(files.has(t.source)||typeof ImageBitmap==='undefined'||!(t.source.data instanceof ImageBitmap))continue;
  const def=json.textures[parser.associations.get(t)?.textures],image=json.images[def?.extensions?.EXT_texture_webp?.source??def?.source];
  if(image?.bufferView===undefined)continue;
  files.set(t.source,{blob:new Blob([await parser.getDependency('bufferView',image.bufferView)],{type:image.mimeType}),options:plain});
 }
}
// For a picture that is only ever seen small.
export async function shrink(t,size){
 const file=files.get(t?.source),old=t?.source.data;
 if(!file||old.width<=size)return;
 const options={...file.options,resizeWidth:size,resizeHeight:Math.round(size*old.height/old.width),resizeQuality:'high'};
 try{t.source.data=await unpack({blob:file.blob,options});file.options=options;old.close();t.needsUpdate=true}catch{/* keep the big one */}
}
function shut(source){
 const d=source.data;
 if(files.has(source)&&d?.close){source.data={width:d.width,height:d.height,gone:true};d.close()}
}
// Take a picture off the graphics card, and out of memory.
export function put(t){t.dispose();shut(t.source)}
// Close the copies of all pictures that the graphics card has by now.
export function slim(scene,renderer){
 const waiting=new Set(),sources=new Set();
 for(const t of texturesOf(scene)){
  sources.add(t.source);
  if(renderer.properties.get(t).__version!==t.version)waiting.add(t.source); // not drawn yet
 }
 for(const s of sources)if(!waiting.has(s))shut(s);
}
// Have them ready to go to the graphics card (again).
export async function refill(textures){
 await Promise.all([...textures].map(async t=>{
  const s=t.source;if(!s.data?.gone)return;
  const file=files.get(s);
  const bitmap=await(file.again??=unpack(file).finally(()=>{file.again=null}));
  if(s.data.gone)s.data=bitmap;
  t.needsUpdate=true;
 }));
}
