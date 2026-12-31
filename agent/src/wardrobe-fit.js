import * as T from 'three';

// Fit only the narrow band occupied by the baked swimsuit. Sample across UV
// seams in bind space. Keep both the source geometry and the animation intact.
export function fitWardrobe(body,ivoryWorn){
 const {position,normal,uv}=body.geometry.attributes;
 const cells=new Map(),samples=[],size=.027;
 const key=(x,y,z)=>Math.floor(x/size)*10000+Math.floor(y/size)*100+Math.floor(z/size);
 const vec=(a,i)=>new T.Vector3().fromBufferAttribute(a,i);
 for(let i=0;i<position.count;i++){
  const p=vec(position,i);
  if(p.y<.79||p.y>1.21||Math.abs(p.x)>.22)continue;
  const k=key(p.x,p.y,p.z),s={i,p,n:vec(normal,i)};
  if(!cells.has(k))cells.set(k,[]);
  cells.get(k).push(s);samples.push(s);
 }

 // Interpolate the correction onto nearby outer panels, fading out at
 // 2 cm clearance. This keeps the designed ease and folds of loose fabric.
 function transfer(g){
  const {hemOffset,hemNormal}=body.geometry.attributes;
  const pos=g.attributes.position,dp=new Float32Array(pos.count*3),dn=new Float32Array(dp.length);
  for(let i=0;i<pos.count;i++){
   const p=vec(pos,i);
   if(p.y<.844||p.y>1.152||Math.abs(p.x)>.227)continue;
   const base=key(p.x,p.y,p.z);
   let sum=0,closest=.0004;
   for(let x=-1;x<=1;x++)for(let y=-1;y<=1;y++)for(let z=-1;z<=1;z++){
    const cell=cells.get(base+x*10000+y*100+z);
    if(!cell)continue;
    for(const s of cell){
     const d=s.p.distanceToSquared(p);
     if(d>=.0004)continue;
     const a=Math.exp(-d/.000065);
     sum+=a;closest=Math.min(closest,d);
     for(let k=0;k<3;k++){
      dp[3*i+k]+=a*hemOffset.array[3*s.i+k];
      dn[3*i+k]+=a*hemNormal.array[3*s.i+k];
     }
    }
   }
   if(!sum)continue;
   const w=(1-T.MathUtils.smoothstep(Math.sqrt(closest),.004,.020))/sum;
   for(let k=0;k<3;k++){dp[3*i+k]*=w;dn[3*i+k]*=.55*w}
  }
  g.setAttribute('hemOffset',new T.BufferAttribute(dp,3));
  g.setAttribute('hemNormal',new T.BufferAttribute(dn,3));
 }
 function field(g,skin){
  const count=g.attributes.position.count;
  const dp=new Float32Array(count*3),dn=new Float32Array(count*3),tint=skin?new Float32Array(count*4):null;
  const smooth=T.MathUtils.smoothstep;
  const avg=new T.Vector3(),axis=new T.Vector3(),diff=new T.Vector3(),color=new T.Color();
  for(let i=0;i<count;i++){
   const p=vec(g.attributes.position,i);
   const mask=smooth(p.y,.864,.907)*(1-smooth(p.y,1.093,1.132))*(1-smooth(Math.abs(p.x),.186,.207));
   if(!mask)continue;
   const n=vec(g.attributes.normal,i).normalize();
   let sum=0,projection=0,skinSum=0,dark=0;
   avg.set(0,0,0);axis.set(0,0,0);color.setRGB(0,0,0);
   const base=key(p.x,p.y,p.z);
   for(let x=-2;x<=2;x++)for(let y=-2;y<=2;y++)for(let z=-2;z<=2;z++){
    const cell=cells.get(base+x*10000+y*100+z);
    if(!cell)continue;
    for(const s of cell){
     const d=diff.subVectors(s.p,p).lengthSq();
     if(d>.0029||s.n.dot(n)<-.38)continue;
     const a=Math.exp(-d/.00085);
     sum+=a;axis.addScaledVector(s.n,a);avg.addScaledVector(s.p,a);
     projection+=a*diff.dot(s.n);
     if(s.color.r<.41)dark+=a;
     else if(skin){
      color.r+=a*s.color.r;color.g+=a*s.color.g;color.b+=a*s.color.b;skinSum+=a;
     }
    }
   }
   if(!sum)continue;
   // Average point and tangent-plane estimates to cancel broad curvature.
   axis.normalize();
   const lift=(avg.multiplyScalar(1/sum).sub(p).dot(axis)+projection/sum)*.5;
   const amount=mask*smooth(dark/sum,.015,.22);
   const offset=T.MathUtils.clamp(lift+(skin?0:.0033),-.005,.004);
   diff.copy(axis).multiplyScalar(offset*amount).toArray(dp,3*i);
   axis.sub(n).multiplyScalar(amount).toArray(dn,3*i);
   if(skin){
    const prior=1.5;
    color.r=(color.r+prior*.525)/(skinSum+prior);
    color.g=(color.g+prior*.346)/(skinSum+prior);
    color.b=(color.b+prior*.302)/(skinSum+prior);
    color.toArray(tint,4*i);tint[4*i+3]=amount;
   }
  }
  g.setAttribute('hemOffset',new T.BufferAttribute(dp,3));
  g.setAttribute('hemNormal',new T.BufferAttribute(dn,3));
  if(skin)g.setAttribute('liningTint',new T.BufferAttribute(tint,4));
 }
 // Use the embedded lining at startup. Its UVs match the swim and linen
 // maps, so no extra download is needed and the fit never depends on order.
 const map=body.material.map;
 const canvas=document.createElement('canvas'),{width,height}=map.image;
 canvas.width=width;canvas.height=height;
 const ctx=canvas.getContext('2d');ctx.drawImage(map.image,0,0);
 const pixels=ctx.getImageData(0,0,width,height).data;
 for(const s of samples){
  const u=Math.floor(T.MathUtils.euclideanModulo(uv.getX(s.i),1)*width);
  const v=Math.floor(T.MathUtils.euclideanModulo(uv.getY(s.i),1)*height);
  const k=4*(u+width*v);
  s.color=new T.Color().setRGB(pixels[k]/255,pixels[k+1]/255,pixels[k+2]/255,T.SRGBColorSpace);
 }
 field(body.geometry,true);
 body.material.onBeforeCompile=shader=>{
  contour(shader);
  // Cull only fully covered lining fragments inside the suit, leaving a
  // strip of skin behind the leg binding and the waist cutouts.
  shader.uniforms.ivoryWorn=ivoryWorn;
  shader.vertexShader='varying vec3 liningPoint;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nliningPoint=position;');
  shader.fragmentShader='uniform bool ivoryWorn; varying vec3 liningPoint;\n'+shader.fragmentShader.replace('#include <clipping_planes_fragment>',`#include <clipping_planes_fragment>
   if(ivoryWorn && abs(liningPoint.x)<.21 && liningPoint.y>.926 && liningPoint.y<1.142){
    float y=liningPoint.y;
    float center=-.026+.086*(y-.9);
    float angle=atan(abs(liningPoint.x),abs(liningPoint.z-center));
    float opening=.391+6.3*(y-.925)+4.*max(0.,y-1.)+15.*max(0.,y-1.02);
    if(liningPoint.z<center)opening+=.11;
    if(y>1.04||angle<opening-.095+.085*smoothstep(.96,1.,y))discard;
   }`);
  shader.vertexShader='attribute vec4 liningTint; varying vec4 baseTint;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nbaseTint=liningTint;');
  shader.fragmentShader='varying vec4 baseTint;\n'+shader.fragmentShader
   .replace('#include <map_fragment>',`#include <map_fragment>
    float replaceHem=baseTint.a;
    diffuseColor.rgb=mix(diffuseColor.rgb,baseTint.rgb,replaceHem);`)
   .replace('#include <roughnessmap_fragment>',`#include <roughnessmap_fragment>
    roughnessFactor=mix(roughnessFactor,.82,baseTint.a);`)
   .replace('#include <metalnessmap_fragment>',`#include <metalnessmap_fragment>
    metalnessFactor*=1.-baseTint.a;`)
   .replace('#include <normal_fragment_maps>',`vec3 clothNormal=normal;
    #include <normal_fragment_maps>
    normal=normalize(mix(normal,clothNormal,baseTint.a));`);
 };
 const fitted=new WeakSet(); // Sage tiers share one material.
 return parts=>{
  for(const mesh of parts){
   if(!/^Wear_(Sage_Bodice|Sage_Braid|Sage_Tier[123]|Shorts|Sash|Amber_Shorts|Amber_Waistband|Vamp_Dress|Cocoa_Briefs)$/.test(mesh.name))continue;
   if(mesh.name==='Wear_Cocoa_Briefs')field(mesh.geometry,false);
   else transfer(mesh.geometry);
   if(fitted.has(mesh.material))continue;
   fitted.add(mesh.material);
   const mat=mesh.material,prior=mat.onBeforeCompile,cache=mat.customProgramCacheKey();
   mat.onBeforeCompile=(shader,renderer)=>{
    prior.call(mat,shader,renderer);
    contour(shader);
   };
   mat.customProgramCacheKey=()=>cache+'-wardrobe-fit';
  }
 };
}
function contour(shader){
 shader.vertexShader='attribute vec3 hemOffset,hemNormal;\n'+shader.vertexShader
  .replace('#include <beginnormal_vertex>','#include <beginnormal_vertex>\nobjectNormal=normalize(objectNormal+hemNormal);')
  .replace('#include <begin_vertex>','#include <begin_vertex>\ntransformed+=hemOffset;');
}
