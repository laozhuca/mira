import * as T from 'three';
import {gunzipSync} from 'three/examples/jsm/libs/fflate.module.js';
import touch from './hair-touch.json';

// Her hair gives way to her hand when she plays with it. hair-touch.py finds how far the hand pushes the hair's
// outer surface in or lifts it, on a grid of height and angle around her head; each point of the hair
// takes that by its depth above the skin.
const V=T.Vector3;
const {rows,columns,height,angle}=touch,size=rows*columns*3,cells=rows*columns;
const tracks=Object.fromEntries(Object.entries(touch.clips).map(([clip,{start,frames,data}])=>{
 const track=new Int16Array(gunzipSync(Uint8Array.from(atob(data),c=>c.charCodeAt(0))).buffer);
 for(let i=cells;i<track.length;i++)track[i]+=track[i-cells];
 return [clip,{start,frames,track}];
}));

const outward=Array.from({length:columns},(_,c)=>{const a=angle[0]+(angle[1]-angle[0])*c/(columns-1);return [Math.sin(a),Math.cos(a)]});

export function press(clip,t){
 if(!tracks[clip])return null;
 const {start,frames,track}=tracks[clip],f=(t-start)*touch.fps;
 if(f<=0||f>=frames-1)return null;
 const i=Math.floor(f),out=new Float32Array(size);
 for(let n=0;n<cells;n++){
  const r=T.MathUtils.lerp(track[i*cells+n],track[(i+1)*cells+n],f-i)/1e5,[x,z]=outward[n%columns];
  out[n*3]=r*x;out[n*3+2]=r*z;
 }
 return out;
}
export function share(a,b,w){
 if(!a&&!b)return null;
 return Float32Array.from({length:size},(_,j)=>T.MathUtils.lerp(a?.[j]??0,b?.[j]??0,w));
}
// The dent alone would be lifeless. Springs on the same grid add what follows from it: hair catches on the
// fingers, comes along with them until it slips off, then swings about its resting shape and settles.
// Neighbours along a strand are tied closely and those beside it loosely, so a push travels to the tips.
// Two sets with different rhythms are mixed from strand to strand, so that the hair doesn't move as one sheet.
const STEP=1/180,HANG=4000,SIDE=260,CALM=10,PULL=70;
export function springs(){
 const sets=[{pace:1,damping:.07},{pace:1.35,damping:.09}].map(s=>({...s,x:new Float32Array(size),v:new Float32Array(size)}));
 const from=new Float32Array(size),to=new Float32Array(size),drag=new T.Vector3();
 const grip=new Float32Array(cells),hold=new Float32Array(cells);let awake=false,left=0;
 function step(press,hand){
  for(let n=0,j=0;n<cells;n++,j+=3){
   const [ox,oz]=outward[n%columns],touching=Math.min(1,Math.max(0,-(press[j]*ox+press[j+2]*oz)/.01));
   grip[n]=touching>grip[n]?touching:Math.max(touching,grip[n]-STEP/.5); // it takes a moment to slip off
  }
  for(let n=columns+1;n<cells-columns-1;n++)hold[n]=(4*grip[n]+2*(grip[n-1]+grip[n+1]+grip[n-columns]+grip[n+columns])
   +grip[n-columns-1]+grip[n-columns+1]+grip[n+columns-1]+grip[n+columns+1])/16;
  for(const {pace:beat,damping,x,v} of sets){
   for(let r=0;r<rows-1;r++){
    const up=r/(rows-1),w=2*Math.PI*beat*(1.15+3*up*up),k=w*w,c=2*damping*w,low=r?columns*3:0;
    for(let n=1;n<columns-1;n++)for(let a=0;a<3;a++){
     // Fingers lift the hair better than they shift it sideways, where it slips between them.
     const side=a===1?0:outward[n][a>>1],lift=hand.x*outward[n][0]+hand.z*outward[n][1],own=hand.getComponent(a);
     const pull=a===1?.4*own:.2*own+.8*lift*side;
     const i=(r*columns+n)*3+a,q=i+columns*3,z=i-low;
     v[i]+=STEP*(k*(press[i]-x[i])+HANG*(x[q]+x[z]-2*x[i])+SIDE*(x[i-3]+x[i+3]-2*x[i])
      +CALM*(v[q]+v[z]+v[i-3]+v[i+3]-4*v[i])-c*v[i]+hold[r*columns+n]*PULL*(pull-v[i]));
    }
   }
   for(let r=0;r<rows-1;r++){
    for(let n=1;n<columns-1;n++){
     const j=(r*columns+n)*3,[ox,oz]=outward[n],want=press[j]*ox+press[j+2]*oz;
     for(let a=0;a<3;a++)x[j+a]+=STEP*v[j+a];
     // The hand is solid: hair may swing away from it, never back through it. Nor does it enter her skin.
     const at=x[j]*ox+x[j+2]*oz,floor=(touch.skin[r*columns+n]-touch.hair[r*columns+n])/1e4+.004;
     const limit=want+.026*T.MathUtils.smoothstep(want,-.022,.0),to=Math.max(Math.min(at,limit),Math.min(floor,want));
     if(to!==at){
      x[j]+=(to-at)*ox;x[j+2]+=(to-at)*oz;
      const speed=v[j]*ox+v[j+2]*oz;if(speed*(to-at)<0){v[j]-=speed*ox;v[j+2]-=speed*oz}
     }
    }
   }
  }
 }
 // The press for this frame, and how fast the hand moves, both in the space of her head.
 return (dt,press,hand)=>{
  if(!press&&!awake)return null;
  from.set(to);press?to.set(press):to.fill(0);
  drag.copy(hand).clampLength(0,.28);
  const run=left+Math.min(dt,.1),count=Math.floor(run/STEP);left=run-count*STEP;
  const now=new Float32Array(size);
  for(let s=1;s<=count;s++){for(let i=0;i<size;i++)now[i]=from[i]+(to[i]-from[i])*s/count;step(now,drag)}
  awake=!!press||sets.some(({x,v})=>x.some(a=>Math.abs(a)>1e-4)||v.some(a=>Math.abs(a)>2e-3));
  if(!awake)for(const {x,v} of sets){x.fill(0);v.fill(0)}
  return sets.map(s=>s.x);
 };
}
export function giveWay(meshes,nodes){
 const field=new T.DataTexture(new Uint16Array(cells*8),columns*2,rows,T.RGBAFormat,T.HalfFloatType);
 field.minFilter=field.magFilter=T.LinearFilter;field.needsUpdate=true;
 const turn={value:new T.Matrix3()},map={value:field},v=new T.Vector3(),m=new T.Matrix4();
 const look=(table,x,y)=>{
  const i=Math.min(columns-2,Math.floor(x)),j=Math.min(rows-2,Math.floor(y)),a=x-i,b=y-j,k=j*columns+i;
  return ((table[k]*(1-a)+table[k+1]*a)*(1-b)+(table[k+columns]*(1-a)+table[k+columns+1]*a)*b)/1e4;
 };
 const materials=new Set();
 for(const mesh of meshes){
  const {bones,boneInverses}=mesh.skeleton,at=mesh.geometry.attributes.position,place=new Float32Array(at.count*4);
  m.multiplyMatrices(boneInverses[bones.findIndex(b=>b.name==='mixamorigHead')],mesh.bindMatrix);
  for(let i=0;i<at.count;i++){
   v.fromBufferAttribute(at,i).applyMatrix4(m);
   const x=(Math.atan2(v.x,v.z)-angle[0])/(angle[1]-angle[0])*(columns-1),y=(v.y-height[0])/(height[1]-height[0])*(rows-1);
   if(x<=0||x>=columns-1||y>=rows-1)continue;
   const low=Math.max(0,y),skin=look(touch.skin,x,low),hair=look(touch.hair,x,low);
   const strand=.5+.5*Math.sin(41*Math.atan2(v.x,v.z)+9*v.y+3*Math.sin(17*Math.atan2(v.x,v.z)));
   place.set([(x+.5)/columns/2,(low+.5)/rows,T.MathUtils.clamp((Math.hypot(v.x,v.z)-skin)/(hair-skin),0,1),strand],i*4);
  }
  mesh.geometry.setAttribute('touchPlace',new T.BufferAttribute(place,4));
  turn.value.setFromMatrix4(m.invert());materials.add(mesh.material);
 }
 for(const material of materials){
  material.onBeforeCompile=shader=>{
   shader.uniforms.touchField=map;shader.uniforms.touchTurn=turn;
   shader.vertexShader='attribute vec4 touchPlace;uniform sampler2D touchField;uniform mat3 touchTurn;\n'+shader.vertexShader.replace('#include <skinning_vertex>',
    'if(touchPlace.z>0.)transformed+=touchTurn*(mix(texture2D(touchField,touchPlace.xy).xyz,texture2D(touchField,touchPlace.xy+vec2(.5,0.)).xyz,touchPlace.w)*touchPlace.z);\n#include <skinning_vertex>');
  };
  material.needsUpdate=true;
 }
 const swing=springs(),head=nodes.mixamorigHead,fingers=['Left','Right'].map(k=>nodes[`mixamorig${k}HandMiddle2`]),at=new V(),other=new V(),last=new V(),speed=new V(),scaled=new Float32Array(size);
 let still=true,seen=-1;
 return (dt,hair,amount)=>{
  if(!hair&&still){seen=-1;return}
  // The hand that is nearer to her head is the one in her hair.
  head.worldToLocal(at.setFromMatrixPosition(fingers[0].matrixWorld));head.worldToLocal(other.setFromMatrixPosition(fingers[1].matrixWorld));
  const which=other.lengthSq()<at.lengthSq()?1:0;if(which)at.copy(other);
  if(seen===which&&dt>0)speed.subVectors(at,last).divideScalar(dt);else speed.setScalar(0);
  last.copy(at);seen=which;
  if(hair)for(let i=0;i<size;i++)scaled[i]=hair[i]*amount;
  const sets=swing(dt,hair?scaled:null,speed),d=field.image.data;
  for(let r=0,j=0;r<rows;r++)for(let c=0;c<columns;c++,j+=3)for(let s=0;s<2;s++)for(let a=0;a<3;a++)
   d[(r*columns*2+s*columns+c)*4+a]=T.DataUtils.toHalfFloat(sets?sets[s][j+a]:0);
  field.needsUpdate=true;still=!sets;
 };
}
