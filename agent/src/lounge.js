import * as T from 'three';
import { gunzipSync } from 'three/examples/jsm/libs/fflate.module.js';
import { load as stored } from './store.js';
import { drape } from './drape.js';

// Cloud Lounge: a cropped tee, sweatpants, and the straps above their waistband. lounge.py makes lounge.bin.
export const loungeUrl=new URL('./wardrobe/lounge.bin?v=4',import.meta.url).href;
export const loungeWorn={value:false},armsDown={value:new T.Vector2()}; // left, right

// Skin well inside the loose cloth isn't drawn, so that it can't show through when she sits or kneels.
export function hideUnder(body){
 const material=body.material,under=`if(loungeWorn&&abs(suitPoint.x)<.24&&suitPoint.y<1.43){
    if(suitPoint.y>.135&&suitPoint.y<1.052||suitPoint.y>1.305&&abs(suitPoint.x)<.15)discard;
   }
   // The front of her shoulder folds out through the sleeve when her arms close in front of her. It is only seen, through the sleeve, with the arm up.
   if(loungeWorn&&(suitPoint.x>0.?armsDown.x:armsDown.y)>.5&&abs(suitPoint.x)>.178&&abs(suitPoint.x)<.265&&suitPoint.y>1.345&&suitPoint.y<1.52)discard;`;
 // Nor does it cast a shadow: that darkened the cloth wherever it touches her, as in her lap.
 const depth=body.customDepthMaterial=new T.MeshDepthMaterial({depthPacking:T.RGBADepthPacking});
 depth.onBeforeCompile=shader=>{
  shader.uniforms.loungeWorn=loungeWorn;shader.uniforms.armsDown=armsDown;
  shader.vertexShader='attribute vec3 suitRest; varying vec3 suitPoint;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nsuitPoint=suitRest;');
  shader.fragmentShader='uniform bool loungeWorn; uniform vec2 armsDown; varying vec3 suitPoint;\n'+shader.fragmentShader.replace('#include <map_fragment>',under+'\n#include <map_fragment>');
 };
 const prior=material.onBeforeCompile;
 material.onBeforeCompile=(shader,renderer)=>{
  prior.call(material,shader,renderer);shader.uniforms.loungeWorn=loungeWorn;shader.uniforms.armsDown=armsDown;
  shader.fragmentShader='uniform bool loungeWorn; uniform vec2 armsDown;\n'+shader.fragmentShader.replace('#include <map_fragment>',under+'\n#include <map_fragment>');
 };
}
// Cloth seen up close, as heights: fine knitted rows for the tee, soft fleece for the pants.
function weave(fleece){
 const size=256,canvas=document.createElement('canvas');canvas.width=canvas.height=size;
 const c=canvas.getContext('2d'),image=c.createImageData(size,size);let seed=7;
 const random=()=>(seed=seed*16807%2147483647)/2147483647;
 const noise=Float32Array.from({length:size*size},random),at=(x,y)=>noise[(y&255)*size+(x&255)];
 for(let y=0;y<size;y++)for(let x=0;x<size;x++){
  let soft=0;for(let b=-2;b<=2;b++)for(let a=-1;a<=1;a++)soft+=at(x+a,y+b)/15;
  const v=fleece?128+330*(soft-.5)+30*(at(x,y)-.5):128+46*Math.sin(x*Math.PI/4)*(.75+.25*Math.sin(y*Math.PI/4+(x>>3)*Math.PI))+110*(soft-.5);
  image.data.set([v,v,v,255],4*(y*size+x));
 }
 c.putImageData(image,0,0);
 const map=new T.CanvasTexture(canvas);map.wrapS=map.wrapT=T.RepeatWrapping;map.anisotropy=4;return map;
}
export async function lounge(body,bind){
 const raw=gunzipSync(new Uint8Array(await (await stored(loungeUrl)).arrayBuffer())),from=raw.byteOffset;
 const length=new DataView(raw.buffer,from).getUint32(0,true),head=JSON.parse(new TextDecoder().decode(raw.subarray(4,4+length)));
 if(head.body!==body.geometry.attributes.position.count)throw Error('The clothes belong to another body');
 let at=4+length;const buffer=from%4?raw.slice().buffer:raw.buffer,start=from%4?0:from;
 const take=(Type,n)=>{const a=new Type(buffer,start+at,n);at+=Math.ceil(a.byteLength/4)*4;return a};
 const looks={
  Tee:{color:0xae987c,roughness:.93,bumpMap:weave(false),bumpScale:.8,repeat:.055},
  Pants:{color:0xd3d0cc,roughness:.97,bumpMap:weave(true),bumpScale:1.1,repeat:.03},
  Straps:{color:0xfbfbfb,roughness:.7}
 };
 const parts=[],updates=[],cloths=[];
 for(const {name,count,index,net} of head.parts){
  const place=Float32Array.from(take(Int16Array,count*3),v=>v/2e4),uv=take(Int16Array,count*2),links=take(Uint16Array,count*4),tri=take(Uint16Array,index).slice();
  const normal=take(Int8Array,count*3).slice(),bones=take(Uint8Array,count*4),weights=take(Uint8Array,count*4),pull=take(Uint8Array,count*4),shade=take(Uint8Array,count);
  const {repeat=1,...look}=looks[name],g=new T.BufferGeometry(),p=new T.BufferAttribute(place.slice(),3);
  g.setAttribute('position',p);g.setAttribute('normal',new T.BufferAttribute(normal,3,true));
  g.setAttribute('uv',new T.BufferAttribute(Float32Array.from(uv,v=>v/10*repeat),2));
  g.setAttribute('skinIndex',new T.BufferAttribute(Uint16Array.from(bones),4));
  const share=new Float32Array(count*4),follow=new Float32Array(count*4);
  for(let i=0;i<count*4;i+=4){
   let a=0,b=0;for(let k=i;k<i+4;k++){a+=weights[k];b+=pull[k]}
   for(let k=i;k<i+4;k++){share[k]=weights[k]/a;follow[k]=pull[k]/b}
  }
  g.setAttribute('skinWeight',new T.BufferAttribute(share,4));
  g.setAttribute('color',new T.BufferAttribute(Float32Array.from({length:count*3},(_,i)=>shade[i/3|0]/200),3));
  g.setIndex(new T.BufferAttribute(tri,1));
  const o=new T.SkinnedMesh(g,new T.MeshStandardMaterial({...look,vertexColors:true,side:T.DoubleSide}));
  // Away from the hems the inside of the pants isn't drawn: it came through the deep folds of her lap when she sat.
  // Brushed cotton: the fibres standing on the surface catch the light where it turns away from the eye.
  if(name!=='Straps')o.material.onBeforeCompile=shader=>{
   shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',`outgoingLight*=1.+${name==='Pants'?'.3':'.55'}*pow(1.-clamp(abs(dot(normal,normalize(vViewPosition))),0.,1.),2.2);
   #include <opaque_fragment>`);
   if(name==='Pants')shader.fragmentShader=shader.fragmentShader.replace('#include <map_fragment>',`if(!gl_FrontFacing&&vBumpMapUv.y>${(125*repeat).toFixed(3)}&&vBumpMapUv.y<${(1045*repeat).toFixed(3)})discard;
   #include <map_fragment>`)};
  o.name='Wear_Lounge_'+name;o.bind(body.skeleton,body.bindMatrix);o.visible=false;o.castShadow=o.receiveShadow=true;o.frustumCulled=false;parts.push(o);
  if(net){
   const pull={};for(const [key,Type,n] of [['nodes',Uint16Array,net.nodes],['tri',Uint16Array,net.tri*3],['edges',Uint16Array,net.edges*2],['across',Uint16Array,net.across*2],
    ['skin',Uint16Array,net.skin],['touch',Uint16Array,net.nodes*12],['gap',Uint8Array,net.nodes],['reach',Uint8Array,net.nodes],['near',Uint16Array,count*4],['w',Uint8Array,count*4]])pull[key]=take(Type,n).slice();
   cloths.push(drape(o,body,bind,{...pull,links,follow}));continue;
  }
  // The straps move along with the soft movement of the skin nearest to them.
  const near=links.slice(),dst=p.array;
  updates.push(()=>{
   const now=body.geometry.attributes.position.array;
   for(let i=0;i<count;i++)for(let c=0;c<3;c++){
    let v=place[3*i+c];for(let k=4*i;k<4*i+4;k++){const j=near[k]*3+c;v+=follow[k]*(now[j]-bind[j])}
    dst[3*i+c]=v;
   }
   p.needsUpdate=true;
  });
 }
 const bone=key=>body.skeleton.bones.find(b=>b.name==='mixamorig'+key),spine=bone('Spine2'),arms=['Left','Right'].map(s=>bone(s+'Arm')),up=new T.Vector3(),along=new T.Vector3();
 const lowered=()=>{
  up.setFromMatrixColumn(spine.matrixWorld,1).normalize();
  arms.forEach((b,i)=>armsDown.value.setComponent(i,along.setFromMatrixColumn(b.matrixWorld,1).normalize().dot(up)<-.5?1:0));
 };
 return {parts,update:()=>{for(const run of updates)run()},settle:(dt,ground)=>{lowered();for(const c of cloths)c(dt,ground)}};
}
