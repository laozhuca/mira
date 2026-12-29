import * as T from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { gunzipSync } from 'three/examples/jsm/libs/fflate.module.js';
import { unpack, sparseLoader, sparseUpdates } from './packed.js';

const clamp=x=>Math.max(0,Math.min(1,x));
const ease=x=>T.MathUtils.smootherstep(x,0,1);
async function model(progress){
 const response=await fetch(new URL('./rig.bin',import.meta.url));
 if(!response.ok)throw Error('Model '+response.status);
 const size=Number(response.headers.get('content-length'))||15000000;
 let received=0;const chunks=[];
 const reader=response.body.getReader();
 while(true){
  const {done,value}=await reader.read();if(done)break;
  chunks.push(value);received+=value.byteLength;progress(.84*clamp(received/size));
 }
 const blob=new Blob(chunks);
 const packed=window.DecompressionStream?new Uint8Array(await new Response(blob.stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()):gunzipSync(new Uint8Array(await blob.arrayBuffer()));
 const {raw,spec,n,jpg}=unpack(packed);
 progress(.9);
 const file=await sparseLoader(new GLTFLoader(),jpg).parseAsync(raw.buffer,'');
 return {file,update:sparseUpdates(file,spec,raw,n)};
}

export async function loadRig(canvas,progress){
 const renderer=new T.WebGLRenderer({canvas,alpha:true,antialias:true,powerPreference:'high-performance'});
 renderer.setPixelRatio(Math.min(devicePixelRatio,1.6));
 const scene=new T.Scene(),camera=new T.PerspectiveCamera(22,1,.035,40);
 const {file,update}=await model(progress);
 const root=file.scene;scene.add(root);
 const view={yaw:0,tilt:0,target:.93,height:2.08,light:0};
 const fill=new T.HemisphereLight(0xfff5f1,0xebddff,1.75);
 const key=new T.DirectionalLight(0xffeee2,1.95),rim=new T.DirectionalLight(0xfff2da,2.25);
 key.position.set(-3,5,4);rim.position.set(2,3,-3);scene.add(key,fill,rim);
 const face=[],names=new Set(),nodes={};
 root.traverse(o=>{
  nodes[o.name]=o;
  if(!o.isMesh)return;
  o.frustumCulled=false;
  if(o.name.startsWith('Wear_Sage_Tier')){o.renderOrder=5-Number(o.name.slice(-1));o.material.opacity=Math.max(.78,o.material.opacity)}
  if(o.material.metalness>.4)o.material.metalness=.28;
  if(o.name==='Midnight'){o.material.side=T.FrontSide;o.material.normalScale.multiplyScalar(.8)}
  if(!o.morphTargetDictionary||o.name==='Midnight'||o.name.startsWith('Wear_'))return;
  const pairs=Object.entries(o.morphTargetDictionary);
  for(const [k] of pairs)names.add(k);
  face.push([o,pairs]);
 });
 const clip=file.animations[0],period=clip.duration;
 // Blend opposing phases of the actual Sage walk to settle into a balanced stance.
 const tracks=[];
 for(const track of clip.tracks){
  const [name,prop]=track.name.split('.'),obj=nodes[name];
  if(!obj||name==='Mandible'||(prop==='morphTargetInfluences'&&name!=='Midnight'&&!name.startsWith('Wear_')))continue;
  const sample=track.createInterpolant(),rest=sample.evaluate(0).slice(),opposite=sample.evaluate(period*.5);
  if(prop==='quaternion')T.Quaternion.slerpFlat(rest,0,rest,0,opposite,0,.5);
  else for(let j=0;j<rest.length;j++)rest[j]=(rest[j]+opposite[j])*.5;
  tracks.push((time,amount)=>{
   const val=sample.evaluate(time%period);
   if(prop==='quaternion')obj.quaternion.fromArray(rest).slerp(q.fromArray(val),amount);
   else if(prop==='morphTargetInfluences'){
    for(let j=0;j<rest.length;j++)obj[prop][j]=rest[j]+(val[j]-rest[j])*amount;
   }else obj[prop].fromArray(rest).lerp(vec.fromArray(val),amount);
  });
 }
 const q=new T.Quaternion(),vec=new T.Vector3(),euler=new T.Euler();
 const head=nodes.mixamorigHead,spine=nodes.mixamorigSpine2,jaw=nodes.Mandible;
 const axis=new T.Vector3(...jaw.userData.hingeAxis).normalize();
 const base=new Map();
 for(const bone of [head,spine,nodes.mixamorigLeftArm,nodes.mixamorigRightArm,nodes.mixamorigLeftForeArm,nodes.mixamorigRightForeArm])base.set(bone,bone.quaternion.clone());
 const sample=(clip,t)=>({entry:clip==='Elegant'?t:5,talk:clip==='Talk'?1:clip==='Gesture'?-1:0,t});
 const mix=(a,b,f)=>({...b,talk:a.talk+(b.talk-a.talk)*f,entry:Math.min(5,a.entry+(b.entry-a.entry)*f)});
 let lastLight=-1,session=null;
 function render(pose,body){
  const t=body.entry,walk=1-ease((t-3.15)/1.15),clock=performance.now()/1000;
  for(const [bone,rot] of base)bone.quaternion.copy(rot);
  for(const apply of tracks)apply(Math.min(t,4.3),walk);
  const away=1-ease(t/4.1);
  root.position.set(-1.14*away,0,-1.95*away);
  root.rotation.y=(.53*(1-ease((t-2.5)/1.6)))+view.yaw;
  head.quaternion.multiply(q.setFromEuler(euler.set(pose.nod,pose.turn-.19*away,pose.roll)));
  spine.rotation.x+=pose.breath*.012;
  spine.rotation.y+=.035*Math.sin(clock*1.6)*Math.abs(body.talk);
  for(const side of ['Left','Right']){
   const sign=side==='Left'?1:-1;
   const beat=.5+.5*Math.sin(clock*3.1+sign*.7);
   const gesture=Math.max(0,sign*body.talk)*(.24+.36*beat);
   nodes['mixamorig'+side+'Arm'].rotation.x+=.09*gesture;
   nodes['mixamorig'+side+'ForeArm'].rotation.x+=gesture;
  }
  jaw.quaternion.setFromAxisAngle(axis,(pose['Jaw Open']||0)*Math.PI/15);
  for(const [mesh,pairs] of face)for(const [name,index] of pairs){
   let value=pose[name]||0;
   if(/^Pose (Smile|Grin|Laugh|Surprise|Pout)$/.test(name))value*=1-.7*pose.speechMix;
   mesh.morphTargetInfluences[index]=value;
  }
  update();
  if(view.light!==lastLight){
   lastLight=view.light;fill.intensity=[1.72,1.6,1.1][view.light];
   key.color.setHex([0xfff2ec,0xffc59a,0xc4d2ff][view.light]);
   rim.color.setHex([0xfff1de,0xffcf92,0xaaa4ff][view.light]);
  }
  if(!session){
   const w=canvas.clientWidth,h=canvas.clientHeight;if(!w||!h)return;
   if(canvas.width!==Math.floor(w*renderer.getPixelRatio())||canvas.height!==Math.floor(h*renderer.getPixelRatio()))renderer.setSize(w,h,false);
   camera.aspect=w/h;camera.updateProjectionMatrix();
   const height=Math.max(view.height,.61/camera.aspect);
   const target=view.target;
   const dist=height/(2*Math.tan(camera.fov*Math.PI/360));
   camera.position.set(0,target+dist*Math.sin(view.tilt),dist*Math.cos(view.tilt));
   camera.lookAt(0,target,0);
  }
  renderer.render(scene,camera);
 }
 const rig={view,names:[...names],render,sample,mix,clips:{Elegant:{duration:4.65},Talk:{duration:5},Gesture:{duration:5}},inXR:()=>!!session};
 if(navigator.xr){
  rig.enterXR=async(tick,end)=>{
   const xr=await navigator.xr.requestSession('immersive-vr',{optionalFeatures:['local-floor']});
   renderer.xr.enabled=true;renderer.xr.setReferenceSpaceType(xr.enabledFeatures?.includes('local-floor')?'local-floor':'local');
   await renderer.xr.setSession(xr);session=xr;
   const origin=new T.Group();scene.add(origin);origin.add(camera);origin.position.set(0,xr.enabledFeatures?.includes('local-floor')?0:1.58,2.1);
   renderer.setAnimationLoop(tick);
   xr.addEventListener('end',()=>{renderer.setAnimationLoop(null);renderer.xr.enabled=false;origin.remove(camera);scene.remove(origin);session=null;end()},{once:true});
   return xr;
  };
  rig.exitXR=()=>session?.end();
 }
 return rig;
}
