import { load as stored } from './store.js';
export const weaveUrl=new URL('./wardrobe/ivory-knit.webp?v=1',import.meta.url).href;
import * as T from 'three';
import rings from './ivory.json';
const {abs,cos,sin,PI,exp}=Math,{lerp,smoothstep}=T.MathUtils;
function curve(x,...p){
 for(let i=2;i<p.length;i+=2)if(x<=p[i])return lerp(p[i-1],p[i+1],(x-p[i-2])/(p[i]-p[i-2]));
 return p.at(-1);
}
function surface(y,a){
 const t=Math.min(135.999,Math.max(0,(y-900)/5)),i=Math.floor(t);
 const sample=j=>lerp(rings[i][j],rings[i+1][j],t-i)/10;
 const v=Math.min(63.999,abs(a)*64/PI),k=Math.floor(v);
 let r=lerp(sample(k+1),sample(k+2),v-k);
 r+=.28*sin(y*.29+2*sin(a*2)+.8*cos(y*.15))*exp(-(((y-1160)/50)**2))+.36*cos(y*.29+4*a)*exp(-(((y-1360)/34)**2));
 return [r*sin(a),y,sample(0)+r*cos(a)];
}
// A repeating knitted herringbone with a finer yarn running across each rib.
function knit(){
 const data=new Uint8Array(256*256*4);
 for(let i=0;i<65536;i++){
  const x=i%256,y=i>>8,v=y+abs(x-128)*.68;
  const h=125+52*cos(PI*v/32)+24*sin(PI*v/8)+21*sin(PI*x/4)+18*cos(PI*x/64);
  data.set([h,h,h,255],4*i);
 }
 const tex=new T.DataTexture(data,256,256);
 tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.generateMipmaps=true;
 tex.magFilter=T.LinearFilter;tex.minFilter=T.LinearMipmapLinearFilter;tex.needsUpdate=true;
 return tex;
}
export async function ivory(body,bind,map){
 const url=URL.createObjectURL(await (await stored(weaveUrl)).blob());
 let weave;
 try{weave=await new T.TextureLoader().loadAsync(url)}finally{URL.revokeObjectURL(url)}
 weave.colorSpace=T.SRGBColorSpace;weave.channel=1;weave.anisotropy=4;
 const parts=[],updates=[],cells=new Map(),attr=body.geometry.attributes;
 const spine=body.skeleton.bones.findIndex(b=>b.name==="mixamorigSpine2");
 const arms=new Set(body.skeleton.bones.flatMap((b,i)=>/^mixamorig(Left|Right)Arm$/.test(b.name)?[i]:[]));
 const code=(x,y,z)=>Math.floor(x/25)*10000+Math.floor(y/25)*100+Math.floor(z/25);
 for(let i=0;i<bind.length;i+=3){
  const x=bind[i]*1000,y=bind[i+1]*1000,z=bind[i+2]*1000;
  if(y<810||y>1660||abs(x)>230)continue;
  const id=code(x,y,z);
  if(!cells.has(id))cells.set(id,[]);
  cells.get(id).push([x,y,z,i/3]);
 }
 // Average nearby bone weights and follow the same sparse body shape changes.
 function attach(g,m,stride=0){
  const p=g.attributes.position,N=p.count,J=new Uint16Array(N*4),W=new Float32Array(N*4);
  const links=new Uint16Array(N*6),factors=new Float32Array(N*6);
  for(let i=0;i<N;i++){
   const x=p.getX(i),y=p.getY(i),z=p.getZ(i),id=code(x,y,z);
   const near=[];
   for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++)for(let c=-1;c<=1;c++){
    const bucket=cells.get(id+a*10000+b*100+c);if(!bucket)continue;
    for(const [X,Y,Z,j] of bucket){
     const d=(X-x)**2+(Y-y)**2+(Z-z)**2;
     if(near.length===6&&d>=near[5][0])continue;
     let k=0;while(k<near.length&&near[k][0]<d)k++;
     near.splice(k,0,[d,j]);if(near.length>6)near.pop();
    }
   }
   if(!near.length)throw Error('Ivory fit '+[x,y,z]);
   const weights=new Map();let sum=0;
   for(const [k,[d,j]] of near.entries()){
    const w=1/(36+d);sum+=w;links[6*i+k]=j;factors[6*i+k]=w;
    for(let l=0;l<4;l++){
     const bone=attr.skinIndex.getComponent(j,l);
     weights.set(bone,(weights.get(bone)||0)+w*attr.skinWeight.getComponent(j,l));
    }
   }
   for(let k=0;k<6;k++)factors[6*i+k]/=sum;
   // Keep the sleeveless opening on the ribs when the upper arm lifts.
   if(y>1350&&y<1550&&spine>=0)for(const bone of arms){
    const w=weights.get(bone)||0;if(!w)continue;
    const transfer=w*.91*(1-smoothstep(y,1460,1550));
    weights.set(bone,w-transfer);weights.set(spine,(weights.get(spine)||0)+transfer);
   }
   const bones=[...weights].sort((a,b)=>b[1]-a[1]).slice(0,4),total=bones.reduce((s,v)=>s+v[1],0);
   bones.forEach(([j,w],k)=>{J[i*4+k]=j;W[i*4+k]=w/total});
  }
  g.scale(.001,.001,.001);
  g.setAttribute('skinIndex',new T.Uint16BufferAttribute(J,4));g.setAttribute('skinWeight',new T.Float32BufferAttribute(W,4));
  const mesh=new T.SkinnedMesh(g,m);mesh.bind(body.skeleton,body.bindMatrix);
  mesh.visible=false;mesh.castShadow=true;mesh.frustumCulled=false;parts.push(mesh);
  const base=p.array.slice(),dst=stride?new Float32Array(base.length):p.array;
  // Share the stretch across adjacent stitches. Keep the boundary fixed
  // to its skin anchors so the piping and front/back seams stay aligned.
  const targets=stride?g.attributes.normal.array.slice():null;
  updates.push(()=>{
   const now=attr.position.array;
   for(let i=0;i<N;i++)for(let c=0;c<3;c++){
    let v=base[3*i+c];
    for(let k=6*i;k<6*i+6;k++){const j=links[k]*3+c;v+=factors[k]*(now[j]-bind[j])}
    dst[3*i+c]=v;
   }
   if(stride){
    p.array.set(dst);
    const step=stride*3;
    const lap=(a,i)=>a[i-3]+a[i+3]+a[i-step]+a[i+step]-4*a[i];
    for(let i=step;i<dst.length-step;i++){
     if(i%step<3||i%step>=step-3)continue;
     p.array[i]+=.19*(lap(dst,i)-lap(base,i));
    }
    g.computeVertexNormals();
    const n=g.attributes.normal.array;
    for(let i=0;i<n.length;i++)n[i]=lerp(targets[i],n[i],.38);
   }
   p.needsUpdate=true;
  });
 }
 const fabric=new T.MeshStandardMaterial({color:0xffffff,roughness:.91,side:T.DoubleSide,bumpMap:knit(),bumpScale:.19});
 const panel=fabric.clone();panel.map=weave;
 const trim=new T.MeshStandardMaterial({color:0xfff6e5,roughness:.77});
 function cord(points,r,mat=trim){
  const path=new T.CatmullRomCurve3(points.map(p=>new T.Vector3(...p)));
  attach(new T.TubeGeometry(path,Math.min(112,points.length*6),r,7),mat);
 }
 const edges=[],collars=[];
 // Roll the lower panels underneath in a single U, sharing both end rows.
 const bottom=new T.PlaneGeometry(1,1,84,36),bp=bottom.attributes.position;
 for(let j=0;j<=36;j++)for(let i=0;i<=84;i++){
  const u=i/42-1,t=j/36,b=sin(PI*t),k=j*85+i;
  bp.setXYZ(k,u*(21+14*t-15*b),900-11*b,29-135*t-(1-t)*u*u-14*abs(u)*t);
  bottom.attributes.uv.setXY(k,u,t*5);
 }
 bottom.computeVertexNormals();attach(bottom,fabric);
 for(const back of [false,true]){
  const pos=[],uv=[],atlas=[],idx=[],left=[],right=[],neck=[];
  const rows=130,cols=84;
  for(let j=0;j<=rows;j++)for(let i=0;i<=cols;i++){
   const u=i*2/cols-1,t=j/rows;
   // Character-v3 front and back silhouettes in Mira bind-space millimetres.
   const high=back?1526+37*u**4:1542-9*u+20*u**4;
   const y=900+t*660+(high-1560)*smoothstep(t,.83,1);
   const leg=back
    ? curve(y,900,.34,920,.52,940,.655,960,.75,980,.89,1000,1.04,1020,1.26,1037,PI/2)
    : curve(y,900,.26,920,.354,940,.53,960,.65,980,.765,1000,.903,1020,1.117,1037,PI/2);
   const waist=Math.sqrt(Math.max(0,1-((y-1243)/62)**2));
   const arm=curve(y,900,PI/2,1410,PI/2,1440,1.225,1495,1.118,1568,1.11);
   const a=u*Math.min(leg,arm,PI/2-waist*(back?.585:.495));
   const pt=surface(y,back?Math.sign(a||1)*(PI-abs(a)):a);
   if(y<993){
    const f=smoothstep(y,930,982);
    pt[0]=lerp((back?35+1.34*(y-900):21+.735*(y-900))*u,pt[0],f);
    pt[2]=lerp(back
     ? curve(y,900,-106,920,-122,945,-132,975,-136,995,-137)-(14+2*smoothstep(y,900,920))*abs(u)
     : curve(y,900,29,915,46,930,57,950,69,970,76,995,83)-u*u*(1+.19*(y-900)),pt[2],f);
   }
   // Pull the inner leg binding into the shallow crease at the thigh.
   if(!back&&y<995){
    const edgeDepth=curve(y,900,28,915,44,925,47,940,51,955,56,970,61,985,65,995,68);
    pt[2]=lerp(pt[2],edgeDepth,smoothstep(abs(u),.66,1)*(1-smoothstep(y,970,995)));
   }
   atlas.push((back?.75:.25)+pt[0]/800,(y-881)/720);
   pos.push(...pt);uv.push((pt[0]*.78+32*a)/33,y/34);
   if(!i)left.push(pt);if(i===cols)right.push(pt);if(j===rows)neck.push(pt);
   const k=j*(cols+1)+i,l=k+cols+1;
   if(i<cols&&j<rows)idx.push(k,k+1,l,l,k+1,l+1);
  }
  const g=new T.BufferGeometry();
  g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setAttribute('uv1',new T.Float32BufferAttribute(atlas,2));g.setIndex(idx);g.computeVertexNormals();attach(g,panel,cols+1);
  for(const side of [left,right]){
   cord(side.slice(0,28),1.0);cord(side.slice(55,81),1.7);cord(side.slice(101),1.7);
  }
  collars.push(neck);cord(neck,1.8);edges.push([left.at(-1),right.at(-1)]);
 }
 for(const i of [0,1]){
  const s=i?1:-1;
  const path=[edges[0][i],[s*124,1574,-13],[s*127,1586,-55],[s*126,1581,-90],edges[1][i]];
  if(i)cord(path,4);
  else {

   const strap=new T.PlaneGeometry(1,1,8,48);
   for(let k=0;k<=8;k++){
    const f=k/8;
    const line=new T.CatmullRomCurve3([collars[0][k],[-131+24*f,1579+6*f,-14],[-132+27*f,1587+4*f,-55],[-130+25*f,1581+4*f,-93],collars[1][k]].map(p=>new T.Vector3(...p)));
    for(let j=0;j<=48;j++){
    const v=line.getPoint(j/48),u=k/8;
    strap.attributes.position.setXYZ(j*9+k,v.x,v.y,v.z);
    strap.attributes.uv.setXY(j*9+k,u,j/8);
   }
   }
   strap.computeVertexNormals();attach(strap,fabric);
  }
 }
 cord([[125,1579,-19],[95,1580,-5],[103,1550,15],[120,1577,-14],[147,1581,-24],[141,1591,-40],[125,1579,-19]],4.1);
 cord([[125,1579,-19],[136,1553,13],[146,1510,38],[151,1465,51]],3.7);
 cord([[125,1579,-19],[109,1554,23],[120,1522,43]],3.8);
 const gold=new T.MeshStandardMaterial({color:0xe2b774,metalness:.42,roughness:.3});
 const chain=[[0,1544,39],[36,1557,30],[65,1577,9],[73,1595,-20],[63,1604,-68]];
 cord([...chain.slice(1).reverse().map(([x,y,z])=>[-x,y,z]),...chain],.95,gold);
 attach(new T.TorusGeometry(4.7,1.25,8,24).translate(0,1539,44),gold);
 const bracelet=new T.TorusGeometry(.032,.00165,8,56);
 bracelet.rotateX(PI/2);bracelet.rotateZ(.62);bracelet.translate(.414,1.07,-.012);
 const wrist=body.skeleton.bones.findIndex(b=>b.name==='mixamorigLeftForeArm');
 const count=bracelet.attributes.position.count,ids=new Uint16Array(4*count),weights=new Float32Array(4*count);
 for(let i=0;i<count;i++){ids[4*i]=wrist;weights[4*i]=1}
 bracelet.setAttribute('skinIndex',new T.Uint16BufferAttribute(ids,4));bracelet.setAttribute('skinWeight',new T.Float32BufferAttribute(weights,4));
 const bangle=new T.SkinnedMesh(bracelet,gold);bangle.bind(body.skeleton,body.bindMatrix);bangle.visible=false;bangle.frustumCulled=false;parts.push(bangle);
 return {map,parts,update:()=>{for(const run of updates)run()}};
}
