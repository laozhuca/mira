import * as T from 'three';
const ease=T.MathUtils.smootherstep, V=T.Vector3;

// Use the replacement hand's own bind frames. The mirrored fingers have
// different local axes, so an identical Euler correction would twist them.
export function handDetail(mesh,nodes,meta){
 const {geometry:g}=mesh, {position:p,normal:n}=g.attributes;
 const drivers=[];
 for(const {side,start,count,bones} of meta.sides){
  const prefix='mixamorig'+side+'Hand';
  const bind=k=>new T.Matrix4().fromArray(bones[side+'Hand'+k].inverse).invert();
  const at=k=>new V().setFromMatrixPosition(bind(k));
  const middle=at('Middle1'),along=at('Middle2').sub(middle).normalize();
  const across=at('Index1').sub(at('Pinky1')).normalize();
  const back=across.clone().cross(along).normalize().multiplyScalar(side==='Left'?1:-1);
  soften(p,n,start,count,middle,along,across,back);
  const digits=['Index','Middle','Ring','Pinky','Thumb'].map((name,i)=>{
   const joints=[2,3].map(j=>{
    const rest=new T.Quaternion().setFromRotationMatrix(bind(name+(j-1)).invert().multiply(bind(name+j)));
    return {bone:nodes[prefix+name+j],rest};
   });
   return {joints,i};
  });
  drivers.push(([bend,tilt,turn],amount)=>{
   // Palm presentation opens the fingers. Wrist extension recruits the
   // flexors. Stagger the onset across the hand, then the distal joints.
   const release=.31+.78*turn-.88*bend;
   for(const {joints,i} of digits){
    const u=release+tilt*(.65-.41*i);
    const gain=[.54,.49,.43,.36,.12][i];
    for(let j=0;j<2;j++){
     const {bone,rest}=joints[j],offset=.065*i+.09*j;
     const w=.035+gain*ease(u,-.18+offset,1.02+offset);
     bone.quaternion.slerp(rest,w*amount);
    }
   }
  });
 }
 return (moves,amount)=>{for(let i=0;i<drivers.length;i++)drivers[i](moves[i],amount)};
}

// Soften only dorsal relief, between wrist and knuckles. Average across
// nearby surface samples, including duplicate vertices at UV seams.
function soften(p,n,start,count,origin,along,across,back){
 const pts=[];
 for(let i=start;i<start+count;i++){
  const pos=new V().fromBufferAttribute(p,i),normal=new V().fromBufferAttribute(n,i).normalize();
  const v=pos.clone().sub(origin),s=-v.dot(along),x=v.dot(across),f=normal.dot(back);
  if(f<.08||s<-.015||s>.099)continue;
  const mask=ease(s,-.004,.019)*(1-ease(s,.057,.084))*ease(f,.13,.75)*(1-ease(Math.abs(x),.027,.041));
  pts.push({i,pos,normal,mask});
 }
 for(const {i,pos,normal,mask} of pts){
  if(!mask)continue;
  const avg=new V(),dir=new V();let total=0;
  for(const q of pts){
   const d=pos.distanceToSquared(q.pos);
   if(d>.015**2)continue;
   const w=Math.exp(-d/.000065);
   avg.addScaledVector(q.pos,w);dir.addScaledVector(q.normal,w);total+=w;
  }
  const h=avg.divideScalar(total).sub(pos).dot(back);
  const v=pos.clone().addScaledVector(back,mask*T.MathUtils.clamp(h*.85,-.00075,.0011));
  const a=normal.clone().lerp(dir.normalize(),.73*mask).normalize();
  p.setXYZ(i,v.x,v.y,v.z);n.setXYZ(i,a.x,a.y,a.z);
 }
}
