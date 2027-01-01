import { edges,knitNormals,shadeKnit } from './ivory.js';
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
 knitNormals(body);
 // The old halter is embossed in Midnight's mesh. Fit a local tangent
 // plane from skin on both sides, in a frame facing up and forward.
 function flattenHalter(){
  const {hemOffset,hemNormal,liningTint,knitNormal}=body.geometry.attributes;
  const band=[],skin=[],smooth=T.MathUtils.smoothstep;
  for(let i=0;i<position.count;i++){
   const x=position.getX(i)*1000,y=position.getY(i)*1000,z=position.getZ(i)*1000;
   const t=y-z,h=y+z;
   if(t<1380||t>1730||h<1495||h>1630||Math.abs(x)>150)continue;
   const center=t<1490?96:96-.205*(t-1490);
   const d=Math.abs(Math.abs(x)-center);
   if(d>13 && normal.getY(i)+normal.getZ(i)>.55)skin.push({x,t,h});
   const w=(1-smooth(d,10,24))*smooth(t,1420,1475)*(1-smooth(t,1640,1690));
   if(w)band.push({i,x,t,h,w});
  }
  for(const {i,x,t,h,w} of band){
   let a=0,b=0,c=0,e=0,f=0,g=0,r=0,s=0,u=0;
   for(const p of skin){
    const dx=p.x-x,dt=p.t-t,dh=p.h-h;
    const dist=dx*dx+.5*dt*dt;
    if(dist>2400||Math.abs(dh)>45)continue;
    const k=Math.exp(-dist/360);
    a+=k;b+=k*dx;c+=k*dt;e+=k*dx*dx;f+=k*dx*dt;g+=k*dt*dt;
    r+=k*dh;s+=k*dx*dh;u+=k*dt*dh;
   }
   if(a<.01)continue;
   e+=a*8-b*b/a;g+=a*8-c*c/a;f-=b*c/a;s-=r*b/a;u-=r*c/a;
   const det=e*g-f*f,dx=(s*g-u*f)/det,dt=(u*e-s*f)/det;
   const shift=w*T.MathUtils.clamp((r-b*dx-c*dt)/a,-24,12)/2000;
   hemOffset.setXYZ(i,0,shift,shift);
   const n=new T.Vector3(-dx,1-dt,1+dt).normalize();
   n.sub(vec(normal,i)).multiplyScalar(w).toArray(hemNormal.array,3*i);
   knitNormal.setW(i,knitNormal.getW(i)*(1-w));
   liningTint.setXYZW(i,.525,.346,.302,w);
  }
 }
 flattenHalter();
 // Continue the halter correction around the nape. Each quarter-radian
 // sample gives the strap height, skin radius and radial slope (mm)
 // measured between the clean rings above and below the original tie.
 function cleanNape(){
  const {hemOffset,hemNormal,liningTint}=body.geometry.attributes;
  const {smoothstep,lerp}=T.MathUtils;
  const profile=[[1640,40,-.39],[1639,41,-.4],[1636,44,-.45],
   [1633,48,-.55],[1628,53,-.67],[1620,57,-.76],[1605,62,-.9],
   [1588,67,-1.03],[1572,74,-1.1],[1550,80,-1.1]];
  for(let i=0;i<position.count;i++){
   const x=position.getX(i)*1000,y=position.getY(i)*1000,z=position.getZ(i)*1000;
   // Supply color even on the transparent edge so interpolation never mixes in black.
   if(y>1400)liningTint.setXYZ(i,.525,.346,.302);
   if(y<1530||Math.abs(x)>110)continue;
   const angle=Math.atan2(x,-40-z),a=Math.abs(angle),r=Math.hypot(x,z+40);
   if(a>=2.15)continue;
   const j=Math.floor(a*4),row=profile[j],next=profile[j+1];
   const val=k=>lerp(row[k],next[k],a*4-j);
   const dy=y-val(0),radius=val(1)+val(2)*dy;
   const w=(1-smoothstep(Math.abs(dy),12,26))*(1-smoothstep(a,1.68,2.15));
   if(!w||Math.abs(r-radius)>28)continue;
   const sx=Math.sin(angle),cz=Math.cos(angle);
   const shift=T.MathUtils.clamp(radius-r,-15,9)/1000;
   const offset=vec(hemOffset,i).lerp(new T.Vector3(sx*shift,0,-cz*shift),w);
   offset.toArray(hemOffset.array,3*i);
   const slope=Math.sign(angle)*4*(next[1]-row[1]-val(2)*(next[0]-row[0]))/r;
   const n=new T.Vector3(sx-cz*slope,-val(2),-cz-sx*slope).normalize();
   vec(hemNormal,i).lerp(n.sub(vec(normal,i)),w).toArray(hemNormal.array,3*i);
   liningTint.setXYZW(i,.525,.346,.302,Math.max(w,liningTint.getW(i)));
  }
 }
 cleanNape();
 edges(body.geometry);
 body.geometry.setAttribute("suitRest",position.clone());
 body.material.onBeforeCompile=shader=>{
  contour(shader);
  shadeKnit(shader);
  // Bind-space coordinates keep the textile fixed through every pose.
  shader.uniforms.ivoryWorn=ivoryWorn;
  shader.uniforms.ginghamWorn=ivoryWorn.gingham;
  shader.uniforms.ivoryKnit=ivoryWorn.texture;
  shader.uniforms.barePits=ivoryWorn.pits;
  shader.vertexShader='attribute vec3 suitRest; varying vec3 suitPoint; attribute float suitEdge; attribute vec3 seat; varying float evenEdge;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nevenEdge=suitEdge;suitPoint=suitRest+(suitRest.y>1.4?hemOffset:vec3(0.));if(ivoryWorn||ginghamWorn){transformed+=seat;suitPoint+=seat;}');
  shader.fragmentShader='uniform bool barePits; uniform bool ginghamWorn; uniform bool ivoryWorn; uniform sampler2D ivoryKnit; varying vec3 suitPoint; varying float evenEdge;\n'+shader.fragmentShader;
  shader.vertexShader='attribute vec4 liningTint; varying vec4 baseTint;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nbaseTint=liningTint;');
  shader.fragmentShader='varying vec4 baseTint;\n'+shader.fragmentShader
   .replace('#include <map_fragment>',`#include <map_fragment>
    float replaceHem=suitPoint.y>1.4?smoothstep(.05,.68,baseTint.a):baseTint.a;
    diffuseColor.rgb=mix(diffuseColor.rgb,baseTint.rgb,replaceHem);`)
   .replace('#include <color_fragment>',`#include <color_fragment>
    float suit=0.;
    // A scrap of the old swimsuit is painted in her armpit.
    float pit=barePits?1.-smoothstep(15.,23.,distance(vec3(abs(suitPoint.x),suitPoint.yz)*1000.,vec3(149.,1434.,-54.))):0.;
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.525,.346,.302),pit);
    // Cherry uses the same pose-smoothed inner leg line, with a narrower
    // panel rising towards the bows. Anchor the checks in the rest pose.
    if(ginghamWorn && abs(suitPoint.x)<.21 && suitPoint.y>.83 && suitPoint.y<1.11){
     vec3 mm=suitPoint*1000.;
     float x=abs(mm.x),front=smoothstep(-75.,8.,mm.z);
     float rise=pow(min(1.,x/170.),2.5);
     float waist=1047.-41.*front+(41.+37.*front)*rise;
     // Raise the cut over the thigh crease, tapering into the side ties.
     // Keep the central seam continuous as the legs spread.
     float inset=smoothstep(7.,35.,x);
     float inner=evenEdge*1.4-inset*mix(22.,26.,front);
     float leg=875.+mix(1.21,1.72,front)*x+inset*10.*(1.-smoothstep(48.,93.,x));
     float band=waist-11.;
     float blend=max(0.,30.-abs(band-leg));
     float rim=min(band,leg)-blend*blend/120.;
     float opening=mix(inner,mm.y-rim,smoothstep(902.,960.,mm.y));
     float edge=min(waist-mm.y,opening);
     float aa=max(.45,fwidth(edge)*.55);
     suit=smoothstep(-aa,aa,edge);
     vec2 checkUV=vec2(mm.x,mm.y-23.*rise)/14.;
     vec3 checks=texture2D(ivoryKnit,checkUV).rgb;
     checks*=1.-.14*exp(-pow(abs(edge-2.)/1.25,2.));
     diffuseColor.rgb=mix(diffuseColor.rgb,checks,suit);
    }
    if(ivoryWorn && abs(suitPoint.x)<.21 && suitPoint.y>.83 && suitPoint.y<1.61){
     vec3 mm=suitPoint*1000.;
     float x=abs(mm.x);
     float rear=1.-smoothstep(-50.,-8.,mm.z);
     // Front and rear V3 leg curves meet at the side seam.
     float front=875.+1.38*x-.00265*x*x;
     float back=875.+.595*x+.00165*x*x;
     float edge=mm.y-mix(front,back,rear);
     edge=mix(evenEdge*1.4,edge,smoothstep(912.,945.,mm.y));
     // Use the same rest surface across the ribs, armholes and shoulder.
     if(mm.y>1140.){
      float height=mm.y;
      float side=mix(12.,-55.,smoothstep(1230.,1525.,height));
      float az=abs(mm.z-side);
      float cut=length(vec2(az/57.,(height-1243.)/62.));
      edge=min(edge,(cut-1.)*57.);
      float tied=step(0.,mm.x);
      float width=mix(133.,124.,tied);
      // Ease from the underarm curve into the outside edge of each strap.
      float arm=mix(157.,width,smoothstep(1390.,1552.,height));
      float scoop=1404.+.009*az*az-height;
      float opening=mix(scoop,arm-x,smoothstep(1400.,1510.,height));
      float cutout=min(arm-x,opening);
      cutout=mix(cutout,evenEdge,smoothstep(1310.,1340.,height)*(1.-smoothstep(1500.,1550.,height)));
      edge=min(edge,cutout);
      float neck=mix(1541.-.068*mm.x,1524.,1.-smoothstep(-85.,-38.,mm.z));
      float inside=mix(103.,115.,tied);
      float rim=neck-height+16.*pow(clamp(x/inside,0.,1.),3.);
      float strap=x-inside;
      float h=max(16.-abs(rim-strap),0.);
      edge=min(edge,max(rim,strap)+h*h/64.);
      rear=1.-smoothstep(-75.,-35.,mm.z);
     }
     float aa=max(.45,fwidth(edge)*.55);
     suit=smoothstep(-aa,aa,edge);
     vec2 atlas=vec2(.25+.5*step(.5,rear)+mm.x/800.,max(.012,(mm.y-881.)/720.));
     vec3 yarn=texture2D(ivoryKnit,atlas).rgb;
     float piping=1.-smoothstep(1.6,3.1,edge);
     yarn=mix(yarn,vec3(.96,.91,.83),piping);
     yarn*=1.-.115*exp(-pow(abs(edge-3.)/1.15,2.));
     diffuseColor.rgb=mix(diffuseColor.rgb,yarn,suit);
    }`)
   .replace('#include <roughnessmap_fragment>',`#include <roughnessmap_fragment>
    roughnessFactor=mix(mix(roughnessFactor,.82,max(replaceHem,pit)),.91,suit);`)
   .replace('#include <metalnessmap_fragment>',`#include <metalnessmap_fragment>
    metalnessFactor*=1.-max(max(replaceHem,pit),suit);`)
   .replace('#include <normal_fragment_maps>',`vec3 clothNormal=normal;
    #include <normal_fragment_maps>
    normal=normalize(mix(normal,clothNormal,max(max(replaceHem,pit),suit)));`);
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
