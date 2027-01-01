import * as T from 'three';

const {sin}=Math;
function cloth(){
 const canvas=document.createElement('canvas');canvas.width=canvas.height=256;
 const c=canvas.getContext('2d');
 c.fillStyle='#fff6ea';c.fillRect(0,0,256,256);
 c.fillStyle='#bd0629ad';c.fillRect(0,0,128,256);c.fillRect(0,0,256,128);
 c.fillStyle='#970e23';c.fillRect(0,0,128,128);
 for(let i=0;i<256;i+=4){
  c.fillStyle='#fff2';c.fillRect(0,i,256,1);
  c.fillStyle='#230e091c';c.fillRect(i,0,1,256);
 }
 const map=new T.CanvasTexture(canvas);
 map.colorSpace=T.SRGBColorSpace;map.wrapS=map.wrapT=T.RepeatWrapping;map.anisotropy=4;
 return map;
}
function print(mesh,top){
 const g=mesh.geometry,p=g.attributes.position,uv=[],colors=[];
 for(let i=0;i<p.count;i++){
  const x=Math.abs(p.getX(i)),y=p.getY(i),z=p.getZ(i);
  const arc=Math.atan2(x,z+(top ? .008 : .025))*(top ? .14 : .147);
  const across=top ? .58*arc+.42*x : .145*Math.atan2(x*.78,z+.025);
  // Keep square checks on both panels as they turn under the hips.
  const center=top ? 0 : 1-T.MathUtils.smoothstep(x,.045,.132);
  const rear=z<-.025;
  const u=T.MathUtils.lerp(rear&&!top ? .455-across : across,x,top||rear ? center : 1-T.MathUtils.smoothstep(x,.098,.17));
  const v=y+(top ? .09*z : -.023*(x/.17)**2);
  uv.push((!top&&p.getX(i)<0?-u:u)/.014,v/.014);
  const d=x-(.012+.765*(y-1.419));
  const trim=top&&z>.023&&y>1.408&&y<1.522&&d<.014&&d>.004;

  // Dip the front band and taper into the hip ties. Keep the back higher.
  const front=T.MathUtils.smoothstep(z,-.075,.008);
  const waist=1.047-.049*front+(.041+.045*front)*Math.min(1,(x/.17)**2.5);
  const leg=.855+(1.00+.45*front)*x;
  colors.push(top ? (trim?1:0) : Math.max((z<-.04 ? .883 : (z>.019 ? 1.16 : .912))-y,y-waist,Math.min(waist-.012,leg)-y)*100);
 }
 g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
 g.setAttribute('lace',new T.Float32BufferAttribute(colors,1));
 mesh.material.map?.dispose();
 const mat=mesh.material=new T.MeshStandardMaterial({map:cloth(),side:T.DoubleSide,vertexColors:true,roughness:.93});
 mat.customProgramCacheKey=()=>top?'ginghamTop':'ginghamBottom';
 mat.onBeforeCompile=shader=>{
  shader.vertexShader='attribute float lace; varying float edging;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n edging=lace;');
  shader.fragmentShader='varying float edging;\n'+shader.fragmentShader.replace('#include <map_fragment>',`#include <map_fragment>
   ${top?'':'if(edging>0.)discard;'}
   diffuseColor.rgb=mix(diffuseColor.rgb,vec3(1.,.92,.81)*(.95+.05*sin(25.*vMapUv.y)),smoothstep(.24,.65,edging));`);
 };
}
// A single curved gusset spans both leg openings. It turns underneath the
// pelvis instead of following each inner thigh into the center crease.
function gusset(accessory){
 const g=new T.BufferGeometry(),pos=[],uv=[],tri=[];
 const path=new T.CatmullRomCurve3([
  [.977,.083,.084],[.961,.076,.073],[.94,.066,.0586],
  [.92,.056,.0448],[.905,.046,.0345],[.894,.032,.026],
  [.888,.015,.017],[.884,-.009,.014],[.882,-.046,.015],
  [.884,-.078,.019],[.895,-.096,.028],[.909,-.104,.033],[.924,-.108,.04]
 ].map(a=>new T.Vector3(...a)));
 // Continue the same grid from the leg openings to the knots.
 const band=36,rows=band+90,cols=100;
 const hip=new T.CatmullRomCurve3([[.084,.085],[.101,.084],[.123,.08],[.143,.074],[.157,.064],[.166,.05],[.173,.026]].map(([x,z])=>new T.Vector3(x,z,0)));
 for(let j=0;j<=rows;j++){
  const {x:y,y:z,z:width}=path.getPoint(Math.max(0,j-band)/(rows-band));
  const rear=T.MathUtils.smoothstep(-z,.058,.115);
  for(let i=0;i<=cols;i++){
   const t=Math.max(0,1-j/band),u=2*i/cols-1;
   const rim=hip.getPoint(t);
   const x=u*(t?rim.x:width),a=Math.abs(x);
   const front=T.MathUtils.smoothstep(z,.018,.046);
   let h=y+.005*u*u*(1-front);
   let depth=z+T.MathUtils.lerp(u*u*(.004-.017*rear),-.94*x*x+.0025*T.MathUtils.smoothstep(a,.060,.09),front);
   if(t){
    const rise=.086*(a/.173)**2.5;
    h+=t*(.021+rise)+.016*sin(Math.PI*t)*u*u;
    const f=T.MathUtils.smoothstep(a,.055,.084);
    let k=0;
    while(k<hip.points.length-2&&hip.points[k+1].x<a)k++;
    const l=hip.points[k],r=hip.points[k+1];
    const side=T.MathUtils.lerp(l.y,r.y,Math.max(0,(a-l.x)/(r.x-l.x)));
    depth=T.MathUtils.lerp(depth+.006*t,side-.006*(1-t),f);
   }
   pos.push(x,h,depth);
   uv.push(x/.014,(h-.023*(x/.17)**2)/.014);
   const k=j*(cols+1)+i,l=k+cols+1;
   if(j<rows&&i<cols)tri.push(k,l,k+1,l,l+1,k+1);
  }
 }
 g.setAttribute('position',new T.Float32BufferAttribute(pos,3));
 g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
 g.setIndex(tri);g.computeVertexNormals();
 return accessory(g,new T.MeshStandardMaterial({map:cloth(),roughness:.93,side:T.DoubleSide}),'Hips');
}

export function gingham(parts,body,fit){
 const pick=k=>parts.find(o=>o.name==='Wear_Cocoa_'+k);
 const top=pick('Halter'),bottom=pick('Briefs'),gold=pick('Gold'),pearl=pick('Pearls');
 for(const o of [gold,pearl]){
  const g=o.geometry,idx=g.index.array;
  let n=0;while(n<idx.length&&g.attributes.position.getY(idx[n])>1.46)n++;
  g.setDrawRange(0,n-n%3);
 }
 print(top,true);print(bottom,false);
 parts.splice(0,parts.length,top,bottom,gold,pearl);
 fit(gusset(accessory),true); // it follows a raised thigh
 const knots=[];
 // Thin gold bangle in the right forearm bind frame.
 const bangle=new T.TorusGeometry(.031,.0024,10,64);
 bangle.rotateX(Math.PI/2);bangle.rotateZ(-.62);bangle.translate(-.414,1.07,-.012);
 accessory(bangle,new T.MeshStandardMaterial({color:0xf3c057,metalness:.34,roughness:.26}),'RightForeArm');
 function accessory(g,material,joint){
  const count=g.attributes.position.count,J=new Uint16Array(4*count),W=new Float32Array(4*count);
  const id=body.skeleton.bones.findIndex(b=>b.name==='mixamorig'+joint);
  if(id<0)throw Error('Missing '+joint);
  for(let i=0;i<count;i++){J[i*4]=id;W[i*4]=1}
  g.setAttribute('skinIndex',new T.Uint16BufferAttribute(J,4));g.setAttribute('skinWeight',new T.Float32BufferAttribute(W,4));
  const o=new T.SkinnedMesh(g,material);o.bind(body.skeleton,body.bindMatrix);
  o.visible=false;o.frustumCulled=false;o.castShadow=true;parts.push(o);return o;
 }
 const red=new T.MeshStandardMaterial({map:cloth(),roughness:.92});
 function tube(path,r,mat,joint){
  const curve=new T.CatmullRomCurve3(path.map(p=>new T.Vector3(...p)));
  const g=new T.TubeGeometry(curve,56,r,9);
  const uv=g.attributes.uv;
  for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)*curve.getLength()/.017,uv.getY(i)*2);
  return accessory(g,mat,joint);
 }
 for(const s of [-1,1]){
  const at=(x,y,z)=>[s*(.17+x),1.082+y,.024+z];
  accessory(new T.SphereGeometry(.011,16,12).translate(...at(0,0,0)),red,'Hips');
  for(const d of [-1,1]){
   tube([at(0,0,0),at(.015,.007,.021*d),at(.035,-.008,.039*d),at(.04,-.038,.038*d),at(.025,-.042,.024*d),at(0,0,0)],.0037,red,'Hips');
   const tail=tube([at(0,0,0),at(.014,-.026,d*.01),at(.022,-.092,.016+d*.014),at(.029,-.168+.02*d,.013+d*.021)],.0038,red,'Hips');
   knots.push([tail.geometry.attributes.position,tail.geometry.attributes.position.array.slice(),s,d]);
  }
 }
 return ()=>{
  const w=body.morphTargetInfluences,phase=performance.now()*.004;
  for(const [p,base,s,d] of knots){
   for(let i=0;i<p.count;i++){
    const f=Math.max(0,(1.085-base[3*i+1])/.17)**2;
    p.setXYZ(i,base[3*i]+.006*f*sin(phase+s+d),base[3*i+1],base[3*i+2]+f*(.012*sin(phase*1.3+s+d*.4)+.006*(w[3]-w[4])));
   }
   p.needsUpdate=true;
  }
 };
}
