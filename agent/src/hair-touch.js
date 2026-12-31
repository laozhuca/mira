import * as T from 'three';
import {gunzipSync} from 'three/examples/jsm/libs/fflate.module.js';
import touch from './hair-touch.json';

// Her hair gives way to her hand in the Brush clip. A Blender cloth simulation, with the moving
// hand as the collider, gives the displacement of the hair's outer surface on a grid of height
// and angle around her head; each point of the hair takes it by its depth above the skin.
const {rows,columns,frames,height,angle}=touch,size=rows*columns*3;
const track=new Int16Array(gunzipSync(Uint8Array.from(atob(touch.data),c=>c.charCodeAt(0))).buffer);
for(let i=size;i<track.length;i++)track[i]+=track[i-size];

export function press(clip,t){
 const f=(t-touch.start)*touch.fps;
 if(clip!==touch.clip||f<=0||f>=frames-1)return null;
 const i=Math.floor(f),out=new Float32Array(size);
 for(let j=0;j<size;j++)out[j]=T.MathUtils.lerp(track[i*size+j],track[(i+1)*size+j],f-i)/1e5;
 return out;
}
export function share(a,b,w){
 if(!a&&!b)return null;
 return Float32Array.from({length:size},(_,j)=>T.MathUtils.lerp(a?.[j]??0,b?.[j]??0,w));
}
export function giveWay(meshes){
 const field=new T.DataTexture(new Uint16Array(rows*columns*4),columns,rows,T.RGBAFormat,T.HalfFloatType);
 field.minFilter=field.magFilter=T.LinearFilter;field.needsUpdate=true;
 const turn={value:new T.Matrix3()},map={value:field},v=new T.Vector3(),m=new T.Matrix4();
 const look=(table,x,y)=>{
  const i=Math.min(columns-2,Math.floor(x)),j=Math.min(rows-2,Math.floor(y)),a=x-i,b=y-j,k=j*columns+i;
  return ((table[k]*(1-a)+table[k+1]*a)*(1-b)+(table[k+columns]*(1-a)+table[k+columns+1]*a)*b)/1e4;
 };
 const materials=new Set();
 for(const mesh of meshes){
  const {bones,boneInverses}=mesh.skeleton,at=mesh.geometry.attributes.position,place=new Float32Array(at.count*3);
  m.multiplyMatrices(boneInverses[bones.findIndex(b=>b.name==='mixamorigHead')],mesh.bindMatrix);
  for(let i=0;i<at.count;i++){
   v.fromBufferAttribute(at,i).applyMatrix4(m);
   const x=(Math.atan2(v.x,v.z)-angle[0])/(angle[1]-angle[0])*(columns-1),y=(v.y-height[0])/(height[1]-height[0])*(rows-1);
   if(x<=0||x>=columns-1||y>=rows-1)continue;
   const low=Math.max(0,y),skin=look(touch.skin,x,low),hair=look(touch.hair,x,low);
   place.set([(x+.5)/columns,(low+.5)/rows,T.MathUtils.clamp((Math.hypot(v.x,v.z)-skin)/(hair-skin),0,1)],i*3);
  }
  mesh.geometry.setAttribute('touchPlace',new T.BufferAttribute(place,3));
  turn.value.setFromMatrix4(m.invert());materials.add(mesh.material);
 }
 for(const material of materials){
  material.onBeforeCompile=shader=>{
   shader.uniforms.touchField=map;shader.uniforms.touchTurn=turn;
   shader.vertexShader='attribute vec3 touchPlace;uniform sampler2D touchField;uniform mat3 touchTurn;\n'+shader.vertexShader.replace('#include <skinning_vertex>',
    'if(touchPlace.z>0.)transformed+=touchTurn*(texture2D(touchField,touchPlace.xy).xyz*touchPlace.z);\n#include <skinning_vertex>');
  };
  material.needsUpdate=true;
 }
 let still=true;
 return (hair,amount)=>{
  if(!hair&&still)return;
  const d=field.image.data;
  for(let i=0,j=0;j<size;i+=4)for(let c=0;c<3;c++,j++)d[i+c]=T.DataUtils.toHalfFloat(hair?hair[j]*amount:0);
  field.needsUpdate=true;still=!hair;
 };
}
