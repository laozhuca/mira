import { load as stored } from './store.js';
export const weaveUrl=new URL('./wardrobe/ivory-knit.webp?v=1',import.meta.url).href;
import * as T from 'three';
import rings from './ivory.json';
import holes from './armholes.json';
import legs from './legline.json';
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
// Share a smooth normal field across the suit. This keeps the
// original swimsuit ridges out of the lighting without moving the skin.
// Her arms hang within reach of it at rest, but they are not part of the suit.
export function knitNormals(body){
 const g=body.geometry,{skinIndex,skinWeight}=g.attributes;
 const arm=body.skeleton.bones.map(b=>/(Arm|Hand|Turn|Half|Fore|Roll\d|Wrist\d)/.test(b.name));
 const ofArm=i=>{let w=0;for(let k=0;k<4;k++)if(arm[skinIndex.getComponent(i,k)])w+=skinWeight.getComponent(i,k);return w};
 const p=g.attributes.position,data=new Float32Array(4*p.count);
 const at=(y,a)=>new T.Vector3(...surface(y,a));
 for(let i=0;i<p.count;i++){
  const x=p.getX(i)*1000,y=p.getY(i)*1000,z=p.getZ(i)*1000;
  if(y<910||y>1550||abs(x)>210)continue;
  const center=y<1040?-26+.086*(y-900):curve(y,1040,-14,1200,16,1400,-6,1580,-58);
  const angle=Math.atan2(x,z-center);
  const edge=875+lerp(.595*abs(x)+.00165*x*x,1.38*abs(x)-.00265*x*x,smoothstep(z,-50,-8));
  const mix=smoothstep(y,edge,edge+14)*smoothstep(y,910,965)*(1-smoothstep(y,1480,1550))*(1-smoothstep(abs(x),130,154)*smoothstep(y,1350,1420))*(1-smoothstep(ofArm(i),.45,.8));
  if(!mix)continue;
  const n=new T.Vector3();
  for(const offset of [-.14,0,.14]){
   const a=angle+offset;
   const wrap=v=>Math.atan2(sin(v),cos(v));
   const across=at(y,wrap(a+.18)).sub(at(y,wrap(a-.18)));
   const span=55-31*smoothstep(y,1220,1370);
   const along=at(y+span,wrap(a)).sub(at(y-span,wrap(a)));
   n.add(across.cross(along).normalize());
  }
  n.normalize();
  const front=1-smoothstep(abs(angle),.5,1.42);
  n.y=lerp(n.y,(y-1110)*.00165,front*(1-smoothstep(y,1080,1155)));
  n.normalize().toArray(data,4*i);data[4*i+3]=mix;
 }
 g.setAttribute('knitNormal',new T.BufferAttribute(data,4));
}
// How far each point near the armholes and the leg openings lies inside the suit (mm). Skin there stretches
// unevenly, so a line drawn while she stands turns jagged once she raises an arm or a leg. armholes.py and
// legline.py even it out over several poses. The strip between her legs also gets a smoother shape (seat).
export function edges(g){
 const count=g.attributes.position.count,data=new Float32Array(count).fill(45),seat=new Float32Array(3*count),knit=g.attributes.knitNormal.array;
 const bytes=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0)).buffer;
 const each=(steps,run)=>new Uint16Array(bytes(steps)).reduce((i,step,k)=>{run(i+=step,k);return i},0);
 for(const set of [holes,legs]){
  if(count!==set.count)throw Error('The edges belong to another body');
  const inside=new Int8Array(bytes(set.inside));each(set.ids,(i,k)=>{data[i]=inside[k]/3});
 }
 for(let i=0;i<count;i++)if(data[i]===45&&g.attributes.position.getY(i)<.9)data[i]=-45;
 const move=new Int8Array(bytes(legs.move)),normal=new Int8Array(bytes(legs.normal)),mix=new Uint8Array(bytes(legs.mix));
 const a=new T.Vector3(),b=new T.Vector3();
 each(legs.seat,(i,k)=>{
  for(let c=0;c<3;c++)seat[3*i+c]=move[3*k+c]/7e3;
  const old=knit[4*i+3],w=mix[k]/255*(1-old);
  a.fromArray(knit,4*i).multiplyScalar(old).addScaledVector(b.fromArray(normal,3*k).divideScalar(127),w);
  if(a.lengthSq()>0)a.normalize().toArray(knit,4*i);
  knit[4*i+3]=old+w;
 });
 g.setAttribute('suitEdge',new T.BufferAttribute(data,1));
 g.setAttribute('seat',new T.BufferAttribute(seat,3));
}
export function shadeKnit(shader){
 const marker='objectNormal=normalize(objectNormal+hemNormal);';
 shader.vertexShader='attribute vec4 knitNormal;\nuniform bool ivoryWorn,ginghamWorn;\n'+
  shader.vertexShader.replace(marker,marker+'\nif(ivoryWorn || (ginghamWorn && position.y<1.1)) objectNormal=normalize(mix(objectNormal,knitNormal.xyz,knitNormal.w));');
}
export async function ivory(body,bind,map){
 const url=URL.createObjectURL(await (await stored(weaveUrl)).blob());
 let weave;
 try{weave=await new T.TextureLoader().loadAsync(url)}finally{URL.revokeObjectURL(url)}
 weave.colorSpace=T.SRGBColorSpace;weave.channel=1;weave.anisotropy=4;
 const parts=[],updates=[],cells=new Map(),attr=body.geometry.attributes;
 const code=(x,y,z)=>Math.floor(x/25)*10000+Math.floor(y/25)*100+Math.floor(z/25);
 for(let i=0;i<bind.length;i+=3){
  const x=bind[i]*1000,y=bind[i+1]*1000,z=bind[i+2]*1000;
  if(y<1400||y>1660||abs(x)>230)continue;
  const id=code(x,y,z);
  if(!cells.has(id))cells.set(id,[]);
  cells.get(id).push([x,y,z,i/3]);
 }
 // Average nearby bone weights and follow the same sparse body shape changes.
 function attach(g,m){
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
   const bones=[...weights].sort((a,b)=>b[1]-a[1]).slice(0,4),total=bones.reduce((s,v)=>s+v[1],0);
   bones.forEach(([j,w],k)=>{J[i*4+k]=j;W[i*4+k]=w/total});
  }
  g.scale(.001,.001,.001);
  g.setAttribute('skinIndex',new T.Uint16BufferAttribute(J,4));g.setAttribute('skinWeight',new T.Float32BufferAttribute(W,4));
  const mesh=new T.SkinnedMesh(g,m);mesh.bind(body.skeleton,body.bindMatrix);
  mesh.visible=false;mesh.castShadow=true;mesh.frustumCulled=false;parts.push(mesh);
  const base=p.array.slice(),dst=p.array;
  updates.push(()=>{
   const now=attr.position.array;
   for(let i=0;i<N;i++)for(let c=0;c<3;c++){
    let v=base[3*i+c];
    for(let k=6*i;k<6*i+6;k++){const j=links[k]*3+c;v+=factors[k]*(now[j]-bind[j])}
    dst[3*i+c]=v;
   }
   p.needsUpdate=true;
  });
 }
 const trim=new T.MeshStandardMaterial({color:0xfff6e5,roughness:.77});
 function cord(points,r,mat=trim){
  const path=new T.CatmullRomCurve3(points.map(p=>new T.Vector3(...p)));
  attach(new T.TubeGeometry(path,Math.min(112,points.length*6),r,7),mat);
 }
 cord([[119,1577,-18],[95,1580,-5],[103,1550,15],[120,1577,-14],[147,1581,-24],[141,1591,-40],[119,1577,-18]],4.1);
 cord([[119,1577,-18],[128,1553,9],[130,1510,33],[133,1465,60]],3.7);
 cord([[119,1577,-18],[108,1554,16],[115,1522,39]],3.8);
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
 return {map,parts,weave,update:()=>{for(const run of updates)run()}};
}
