import * as T from 'three';

// Where the thigh meets the hip, the skin went from one bone to the other within a few millimetres, so a raised
// leg folded into a sharp notch. Each hip gets a helper bone that turns half as far as the leg, and the skin is
// shared out evenly among the three. Clothes get the same change as the skin under them, loose ones more softly.
const ROUNDS=60,CELL=.016;
const {min,max,abs,round}=Math;

export function hips(body,nodes){
 const {skeleton}=body,find=name=>skeleton.bones.indexOf(nodes['mixamorig'+name]),hip=find('Hips');
 const legs=['Left','Right'].map(side=>{
  const leg=find(side+'UpLeg'),bone=new T.Bone();
  bone.name=side+'Hip';bone.matrixAutoUpdate=false;
  skeleton.bones.push(bone);skeleton.boneInverses.push(new T.Matrix4());
  return {leg,bone,half:skeleton.bones.length-1,joint:new T.Vector3().setFromMatrixPosition(skeleton.boneInverses[leg].clone().invert())};
 });
 skeleton.boneTexture?.dispose();skeleton.boneTexture=null;skeleton.init();

 // How much of each point belongs to the left leg, the right leg, and to all three bones together.
 function shares({attributes:{position,skinIndex,skinWeight}}){
  const n=position.count,own=[new Float32Array(n),new Float32Array(n)],all=new Float32Array(n);
  for(let i=0;i<n;i++)for(let k=0;k<4;k++){
   const b=skinIndex.getComponent(i,k),w=skinWeight.getComponent(i,k),s=legs.findIndex(l=>l.leg===b);
   if(s>=0)own[s][i]+=w;
   if(s>=0||b===hip)all[i]+=w;
  }
  return {own,all};
 }
 function share(geometry,{all},next){
  const {skinIndex,skinWeight}=geometry.attributes,n=skinIndex.count;
  const index=new Uint16Array(n*4),weight=new Float32Array(n*4);
  for(let i=0;i<n;i++){
   const parts=[];
   for(let k=0;k<4;k++){
    const b=skinIndex.getComponent(i,k),w=skinWeight.getComponent(i,k);
    if(w>0&&(all[i]<.001||(b!==hip&&legs.every(l=>l.leg!==b))))parts.push([b,w]);
   }
   if(all[i]>=.001){
    const ask=next.map(s=>max(0,min(1,s[i]))),both=ask[0]+ask[1],fit=min(1,all[i]/max(1e-6,both));
    // Whatever the legs have to share with the hip goes to the bones halfway.
    const rest=max(0,all[i]-both*fit),pair=min(1,rest/max(1e-6,both*fit));
    legs.forEach(({leg,half},s)=>{const w=ask[s]*fit;parts.push([half,2*w*pair],[leg,w*(1-pair)])});
    parts.push([hip,max(0,rest-both*fit*pair)]);
   }
   parts.sort((a,b)=>b[1]-a[1]).length=min(4,parts.length);
   const sum=parts.reduce((s,p)=>s+p[1],0)||1;
   parts.forEach(([b,w],k)=>{index[4*i+k]=b;weight[4*i+k]=w/sum});
  }
  geometry.setAttribute('skinIndex',new T.BufferAttribute(index,4));
  geometry.setAttribute('skinWeight',new T.BufferAttribute(weight,4));
 }

 // Her skin: even the shares out along the surface.
 const change=[]; // x, y, z, change to the left, to the right, and what they come to
 {
  const {geometry}=body,{position}=geometry.attributes,tri=geometry.index.array,before=shares(geometry);
  const ids=new Map(),point=new Int32Array(position.count).fill(-1),first=[];
  for(let i=0;i<position.count;i++){
   const y=position.getY(i);if(y<.62||y>1.25||abs(position.getX(i))>.26||before.all[i]<.001)continue;
   const key=[0,1,2].map(c=>round(position.getComponent(i,c)*1e5)).join();
   if(!ids.has(key)){ids.set(key,first.length);first.push(i)}
   point[i]=ids.get(key);
  }
  const m=first.length,links=Array.from({length:m},()=>new Map()),a=new T.Vector3(),b=new T.Vector3();
  for(let t=0;t<tri.length;t+=3)for(let k=0;k<3;k++){
   const i=point[tri[t+k]],j=point[tri[t+(k+1)%3]];if(i<0||j<0||i===j)continue;
   const w=1/max(.002,a.fromBufferAttribute(position,first[i]).distanceTo(b.fromBufferAttribute(position,first[j])));
   links[i].set(j,w);links[j].set(i,w);
  }
  const from=new Int32Array(m+1),to=[],pull=[];
  links.forEach((l,i)=>{let sum=0;for(const w of l.values())sum+=w;for(const [j,w] of l){to.push(j);pull.push(w/sum)}from[i+1]=to.length});
  const next=before.own.map(own=>{
   let now=Float32Array.from(first,i=>own[i]),then=new Float32Array(m);
   for(let r=0;r<ROUNDS;r++){
    for(let i=0;i<m;i++){let s=0;for(let k=from[i];k<from[i+1];k++)s+=now[to[k]]*pull[k];then[i]=from[i]<from[i+1]?(now[i]+s)/2:now[i]}
    [now,then]=[then,now];
   }
   return own.map((w,i)=>point[i]<0?w:now[point[i]]);
  });
  const cells=new Map();
  for(const i of first){
   const p=[0,1,2].map(c=>position.getComponent(i,c)),key=p.map(x=>round(x/CELL)).join();
   if(!cells.has(key))cells.set(key,[0,0,0,0,0,0,0,0]);
   const c=cells.get(key);[...p,next[0][i]-before.own[0][i],next[1][i]-before.own[1][i],next[0][i],next[1][i],1].forEach((x,k)=>{c[k]+=x});
  }
  for(const c of cells.values())change.push(...c.slice(0,7).map(x=>x/c[7]));
  share(geometry,before,next);
 }
 // A tight piece that isn't tied to her legs yet takes the shares of the skin as they are.
 function fit({geometry},tight){
  const at=tight?5:3;
  const {position}=geometry.attributes,before=shares(geometry),next=before.own.map(w=>w.slice());
  const list=Float64Array.from(change),far=new Float64Array(list.length/7),known=new Map();
  for(let i=0;i<position.count;i++){
   const x=position.getX(i),y=position.getY(i),z=position.getZ(i);if(before.all[i]<.001||y>1.25)continue;
   // Points a few millimetres apart get the same change.
   const key=(round(x*250)+500)*4e6+(round(y*250)+500)*2e3+round(z*250)+500;let got=known.get(key);
   if(!got){
    let sum=0,l=0,r=0,near=1;
    for(let c=0,k=0;c<far.length;c++,k+=7){const a=list[k]-x,b=list[k+1]-y,e=list[k+2]-z,d=far[c]=a*a+b*b+e*e;if(d<near)near=d}
    const soft=1e-4+4*max(0,near-1e-4);
    for(let c=0,k=0;c<far.length;c++,k+=7){const d=far[c]+soft,w=1/(d*d*d);sum+=w;l+=w*list[k+at];r+=w*list[k+at+1]}
    known.set(key,got=[l/sum,r/sum]);
   }
   next[0][i]+=got[0];next[1][i]+=got[1];
  }
  share(geometry,before,next);
 }

 const m=new T.Matrix4(),q=new T.Quaternion(),none=new T.Quaternion(),one=new T.Vector3(1,1,1),p=new T.Vector3(),s=new T.Vector3(),v=new T.Vector3();
 const base=new T.Matrix4();
 function update(){
  base.multiplyMatrices(skeleton.bones[hip].matrixWorld,skeleton.boneInverses[hip]);
  for(const {leg,bone,joint} of legs){
   m.copy(base).invert().multiply(skeleton.bones[leg].matrixWorld).multiply(skeleton.boneInverses[leg]).decompose(p,q,s);
   q.slerp(none,.5);v.copy(joint).applyQuaternion(q);
   bone.matrixWorld.multiplyMatrices(base,m.compose(p.copy(joint).sub(v),q,one));
  }
 }
 return {fit,update};
}
