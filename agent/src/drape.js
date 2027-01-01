import * as T from 'three';

// Loose cloth. A coarse net of points over a garment is simulated every frame: it has weight, it lags behind her and
// swings on, it keeps its size, and it lies on her skin and on the floor. The detailed cloth hangs on the net; the graphics
// card moves it, by the distance of each net point from where her bones alone would have carried it.
const GRAVITY=9.81,STEP=1/90,DRAG=3.2,HOLD=3.4,BEND=.22;
export function drape(mesh,body,bind,{nodes,tri,edges,across,skin:spots,touch,gap,reach,near,w,links,follow}){
 const n=nodes.length,g=mesh.geometry,place=g.attributes.position.array,J=g.attributes.skinIndex.array,W=g.attributes.skinWeight.array,skin=body.geometry.attributes.position;
 const rest=new Float32Array(n*3),x=new Float32Array(n*3),old=new Float32Array(n*3),goal=new Float32Array(n*3),was=new Float32Array(n*3),bare=new Float32Array(n*3);
 const out=new Float32Array(n*3),even=new Float32Array(n*3),times=new Uint8Array(n),now=new Float32Array(n*3);
 for(let i=0;i<n;i++)for(let c=0;c<3;c++)rest[3*i+c]=place[3*nodes[i]+c];
 const lengths=pairs=>Float32Array.from({length:pairs.length/2},(_,k)=>{const a=3*pairs[2*k],b=3*pairs[2*k+1];return Math.hypot(rest[a]-rest[b],rest[a+1]-rest[b+1],rest[a+2]-rest[b+2])});
 const size=lengths(edges),span=lengths(across),free=Float32Array.from(reach,v=>v/2000),room=Float32Array.from(gap,v=>v/4000);
 const give=Float32Array.from(free,v=>v>.0015?1:0);

 // Her skin, as points with a direction; each net point rests on the three nearest of its twelve.
 const q=spots.length,sj=body.geometry.attributes.skinIndex.array,sw=body.geometry.attributes.skinWeight.array,sn=body.geometry.attributes.normal;
 const at=new Float32Array(q*3),had=new Float32Array(q*3),face=new Float32Array(q*3),pick=new Uint16Array(n*3),part=new Float32Array(n*3),TOUCH=12;
 const sx=Float32Array.from({length:q*3},(_,i)=>sn.getComponent(spots[i/3|0],i%3));

 // For the graphics card: a row of shifts and a row of turned normals.
 const data=new Float32Array(n*8),net=new T.DataTexture(data,n,2,T.RGBAFormat,T.FloatType);net.needsUpdate=true;mesh.userData.net=net;
 g.setAttribute('netPoint',new T.BufferAttribute(near,4));g.setAttribute('netShare',new T.BufferAttribute(w,4,true));
 const hang=(shader,normals)=>{
  shader.uniforms.net={value:net};
  shader.vertexShader=`uniform highp sampler2D net;attribute vec4 netPoint;attribute vec4 netShare;
  vec3 onNet(int row){return (texelFetch(net,ivec2(netPoint.x,row),0)*netShare.x+texelFetch(net,ivec2(netPoint.y,row),0)*netShare.y+texelFetch(net,ivec2(netPoint.z,row),0)*netShare.z+texelFetch(net,ivec2(netPoint.w,row),0)*netShare.w).xyz/dot(netShare,vec4(1.));}
  `+shader.vertexShader.replace('#include <skinning_vertex>','#include <skinning_vertex>\n transformed+=onNet(0);');
  if(normals)shader.vertexShader=shader.vertexShader.replace('#include <skinnormal_vertex>','#include <skinnormal_vertex>\n objectNormal=normalize(objectNormal+onNet(1));');
 };
 const prior=mesh.material.onBeforeCompile;
 mesh.material.onBeforeCompile=(shader,renderer)=>{prior.call(mesh.material,shader,renderer);hang(shader,true)};
 mesh.customDepthMaterial=new T.MeshDepthMaterial({depthPacking:T.RGBADepthPacking,side:T.DoubleSide});
 mesh.customDepthMaterial.onBeforeCompile=shader=>hang(shader,false);

 // Where her bones carry the net: bare as modelled, goal with the soft movement of the skin under it.
 const used=[...new Set(nodes.length?Array.from(nodes).flatMap(v=>[0,1,2,3].filter(k=>W[4*v+k]>0).map(k=>J[4*v+k])):[])];
 for(const v of spots)for(let k=4*v;k<4*v+4;k++)if(sw[k]>0&&!used.includes(sj[k]))used.push(sj[k]);
 const mats=[],m=new T.Matrix4(),back=new T.Matrix3();
 function carry(){
  const {bones,boneInverses}=mesh.skeleton,s=skin.array;
  for(const j of used)(mats[j]??=new T.Matrix4()).multiplyMatrices(bones[j].matrixWorld,boneInverses[j]).multiply(mesh.bindMatrix);
  for(let i=0;i<n;i++){
   const v=nodes[i],a=3*i;let dx=0,dy=0,dz=0,bx=0,by=0,bz=0,gx=0,gy=0,gz=0;
   for(let k=4*v;k<4*v+4;k++){const f=follow[k],j=3*links[k];if(!f)continue;dx+=f*(s[j]-bind[j]);dy+=f*(s[j+1]-bind[j+1]);dz+=f*(s[j+2]-bind[j+2])}
   const X=rest[a],Y=rest[a+1],Z=rest[a+2];
   for(let k=4*v;k<4*v+4;k++){
    const f=W[k];if(!f)continue;const e=mats[J[k]].elements;
    const px=e[0]*X+e[4]*Y+e[8]*Z+e[12],py=e[1]*X+e[5]*Y+e[9]*Z+e[13],pz=e[2]*X+e[6]*Y+e[10]*Z+e[14];
    bx+=f*px;by+=f*py;bz+=f*pz;
    gx+=f*(px+e[0]*dx+e[4]*dy+e[8]*dz);gy+=f*(py+e[1]*dx+e[5]*dy+e[9]*dz);gz+=f*(pz+e[2]*dx+e[6]*dy+e[10]*dz);
   }
   bare[a]=bx;bare[a+1]=by;bare[a+2]=bz;goal[a]=gx;goal[a+1]=gy;goal[a+2]=gz;
  }
 }
 function touchable(){
  const s=skin.array;had.set(at);
  for(let i=0;i<q;i++){
   const v=spots[i],a=3*i,X=s[3*v],Y=s[3*v+1],Z=s[3*v+2],U=sx[a],V=sx[a+1],N=sx[a+2];let px=0,py=0,pz=0,nx=0,ny=0,nz=0;
   for(let k=4*v;k<4*v+4;k++){
    const f=sw[k];if(!f)continue;const e=mats[sj[k]].elements;
    px+=f*(e[0]*X+e[4]*Y+e[8]*Z+e[12]);py+=f*(e[1]*X+e[5]*Y+e[9]*Z+e[13]);pz+=f*(e[2]*X+e[6]*Y+e[10]*Z+e[14]);
    nx+=f*(e[0]*U+e[4]*V+e[8]*N);ny+=f*(e[1]*U+e[5]*V+e[9]*N);nz+=f*(e[2]*U+e[6]*V+e[10]*N);
   }
   const l=1/(Math.hypot(nx,ny,nz)||1);at[a]=px;at[a+1]=py;at[a+2]=pz;face[a]=nx*l;face[a+1]=ny*l;face[a+2]=nz*l;
  }
 }
 function nearest(){
  for(let i=0;i<n;i++){
   if(!give[i])continue;
   const a=3*i,X=x[a]+goal[a]-was[a],Y=x[a+1]+goal[a+1]-was[a+1],Z=x[a+2]+goal[a+2]-was[a+2];
   let d0=9,d1=9,d2=9,j0=0,j1=0,j2=0;
   for(let k=TOUCH*i;k<TOUCH*i+TOUCH;k++){
    const j=touch[k],b=3*j,d=(at[b]-X)**2+(at[b+1]-Y)**2+(at[b+2]-Z)**2;
    if(d<d0){d2=d1;j2=j1;d1=d0;j1=j0;d0=d;j0=j}else if(d<d1){d2=d1;j2=j1;d1=d;j1=j}else if(d<d2){d2=d;j2=j}
   }
   const u=1/(d0+1e-5),v=1/(d1+1e-5),w=1/(d2+1e-5),sum=u+v+w;
   pick[a]=j0;pick[a+1]=j1;pick[a+2]=j2;part[a]=u/sum;part[a+1]=v/sum;part[a+2]=w/sum;
  }
 }
 function normals(p,to){
  to.fill(0);
  for(let k=0;k<tri.length;k+=3){
   const a=3*tri[k],b=3*tri[k+1],c=3*tri[k+2];
   const ux=p[b]-p[a],uy=p[b+1]-p[a+1],uz=p[b+2]-p[a+2],vx=p[c]-p[a],vy=p[c+1]-p[a+1],vz=p[c+2]-p[a+2];
   const nx=uy*vz-uz*vy,ny=uz*vx-ux*vz,nz=ux*vy-uy*vx;
   to[a]+=nx;to[a+1]+=ny;to[a+2]+=nz;to[b]+=nx;to[b+1]+=ny;to[b+2]+=nz;to[c]+=nx;to[c+1]+=ny;to[c+2]+=nz;
  }
  for(let a=0;a<3*n;a+=3){const l=1/(Math.hypot(to[a],to[a+1],to[a+2])||1);to[a]*=l;to[a+1]*=l;to[a+2]*=l}
 }
 function keep(pairs,size,stiff,slack){
  for(let k=0;k<size.length;k++){
   const i=pairs[2*k],j=pairs[2*k+1],s=give[i]+give[j];if(!s)continue;
   const a=3*i,b=3*j,dx=x[b]-x[a],dy=x[b+1]-x[a+1],dz=x[b+2]-x[a+2],l=Math.sqrt(dx*dx+dy*dy+dz*dz)||1e-6;
   // Cloth gives way when pushed together, but hardly when pulled.
   const f=(l-size[k])/l/s*(l<size[k]?slack:stiff),p=f*give[i],q=f*give[j];
   x[a]+=p*dx;x[a+1]+=p*dy;x[a+2]+=p*dz;x[b]-=q*dx;x[b+1]-=q*dy;x[b+2]-=q*dz;
  }
 }
 // t runs from the last frame's pose to this one.
 function step(dt,t,t0,ground){
  const drag=Math.exp(-DRAG*dt),hold=1-Math.exp(-HOLD*dt),fall=GRAVITY*dt*dt,pass=t-t0;
  for(let i=0;i<n;i++){
   const a=3*i;
   for(let c=a;c<a+3;c++){
    const to=was[c]+(goal[c]-was[c])*t,now=x[c];
    if(!give[i]){x[c]=to;continue}
    const with_=(goal[c]-was[c])*pass; // drag is towards the air that she carries along
    x[c]+=with_+(now-old[c]-with_)*drag;old[c]=now;
    if(c===a+1)x[c]-=fall;
    x[c]+=(to-x[c])*hold;
   }
  }
  keep(edges,size,.95,.45);keep(across,span,BEND,BEND);keep(edges,size,.95,.45);
  for(let i=0;i<n;i++){
   if(!give[i])continue;
   const a=3*i,gx=was[a]+(goal[a]-was[a])*t,gy=was[a+1]+(goal[a+1]-was[a+1])*t,gz=was[a+2]+(goal[a+2]-was[a+2])*t;
   let dx=x[a]-gx,dy=x[a+1]-gy,dz=x[a+2]-gz;
   const l=Math.sqrt(dx*dx+dy*dy+dz*dz),most=free[i];
   if(l>.6*most){const s=most*(1-.4*Math.exp(-(l/most-.6)/.4))/l;dx*=s;dy*=s;dz*=s} // softly, up to its reach
   let X=gx+dx,Y=gy+dy,Z=gz+dz,away=0,nx=0,ny=0,nz=0;
   for(let k=a;k<a+3;k++){
    const b=3*pick[k],f=part[k],u=face[b],v=face[b+1],w=face[b+2];
    away+=f*((X-had[b]-(at[b]-had[b])*t)*u+(Y-had[b+1]-(at[b+1]-had[b+1])*t)*v+(Z-had[b+2]-(at[b+2]-had[b+2])*t)*w);nx+=f*u;ny+=f*v;nz+=f*w;
   }
   if(away<room[i]){
    const f=Math.min(.02,room[i]-away)/(nx*nx+ny*ny+nz*nz||1);X+=f*nx;Y+=f*ny;Z+=f*nz;
    // Cotton doesn't slide freely on skin: most of its movement along with her stays.
    for(let c=a;c<a+3;c++)old[c]+=.3*((c===a?X:c===a+1?Y:Z)-old[c]-(goal[c]-was[c])*(t-t0));
   }
   x[a]=X;x[a+1]=Math.max(Y,Math.min(gy,ground+.004));x[a+2]=Z;
  }
 }
 let fresh=true;
 return (dt,ground)=>{
  was.set(goal);carry();touchable();
  const jump=Math.hypot(goal[0]-was[0],goal[1]-was[1],goal[2]-was[2]);
  if(fresh||jump>.35){was.set(goal);had.set(at);x.set(goal);old.set(goal);fresh=false;for(let k=0;k<90;k++){if(!(k%15))nearest();step(STEP,1,1,ground)}old.set(x)}
  else if(dt>0){
   const steps=Math.max(1,Math.min(4,Math.round(dt/STEP))),h=Math.min(dt/steps,1/60);nearest();
   for(let k=1;k<=steps;k++)step(h,k/steps,(k-1)/steps,ground);
  }
  normals(x,now);normals(bare,out);
  back.setFromMatrix4(m.copy(mesh.matrixWorld).invert());const e=back.elements;
  const turn=(at,X,Y,Z)=>{data[at]=e[0]*X+e[3]*Y+e[6]*Z;data[at+1]=e[1]*X+e[4]*Y+e[7]*Z;data[at+2]=e[2]*X+e[5]*Y+e[8]*Z};
  for(let i=0;i<n;i++){const a=3*i;turn(4*i,x[a]-bare[a],x[a+1]-bare[a+1],x[a+2]-bare[a+2]);turn(4*(n+i),now[a]-out[a],now[a+1]-out[a+1],now[a+2]-out[a+2])}
  // Even out the shifts of neighbours, so that deep folds stay round.
  for(let pass=0;pass<2;pass++){
  even.fill(0);times.fill(0);
  for(let k=0;k<edges.length;k+=2){const i=edges[k],j=edges[k+1];for(let c=0;c<3;c++){even[3*i+c]+=data[4*j+c];even[3*j+c]+=data[4*i+c]}times[i]++;times[j]++}
  for(let i=0;i<n;i++)if(give[i]&&times[i])for(let c=0;c<3;c++)data[4*i+c]+=.5*(even[3*i+c]/times[i]-data[4*i+c]);
  }
  net.needsUpdate=true;
 };
}
