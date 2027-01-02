import {secondary} from './secondary.js';
import {giveWay} from './hair-touch.js';
import {handDetail} from './hand-detail.js';
import {relax} from './relax.js';
import { wardrobe, packUrl, garmentFiles } from './wardrobe.js';
import { load, save, quick } from './store.js';
import { put, refill, remember, shrink, slim, texturesOf } from './lean.js';
import { motion } from './motion.js';
import * as T from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { gunzipSync } from 'three/examples/jsm/libs/fflate.module.js';
import { unpack, sparseLoader, sparseUpdates } from './packed.js';
import { elbows } from './elbows.js';
import { gaze as watching } from './gaze.js';
import { hips } from './hips.js';
import { wrists } from './wrists.js';
import { loadHands, handsUrl, wearHands } from './hands.js';
import { loadFeet, feetUrl, wearFeet } from './feet.js';
import { createRooms } from './rooms.js';
import { createVisitor } from './vr.js';

const clamp=x=>Math.max(0,Math.min(1,x));
const LID=.2; // how far her upper lids close as she looks down
const ease=x=>T.MathUtils.smootherstep(x,0,1);
// Mira's eyes are 1.78 m up; the camera sits a little above them.
const CAMERA_HEIGHT=1.9,LENS=30;
const rigUrl=new URL('./rig.bin?v=1',import.meta.url).href;
async function model(progress,pack){
 const response=await (pack?load(pack):quick(rigUrl));
 const size=Number(response.headers.get('content-length'))||15000000;
 let received=0;
 // Unpacked as it arrives, so the packed file is never in memory as a whole.
 const count=new TransformStream({transform(part,to){received+=part.byteLength;progress(.84*clamp(received/size));to.enqueue(part)}});
 const arriving=response.body.pipeThrough(count),whole=stream=>new Response(stream).arrayBuffer().then(b=>new Uint8Array(b));
 const packed=window.DecompressionStream?await whole(arriving.pipeThrough(new DecompressionStream('gzip'))):gunzipSync(await whole(arriving));
 const {raw,spec,n,jpg}=unpack(packed);
 progress(.9);
 const file=await sparseLoader(new GLTFLoader(),jpg).parseAsync(raw.buffer,'');
 const update=sparseUpdates(file,spec,raw,n);
 await remember(file);
 file.parser=null; // it holds a second copy of the whole model
 return {file,update};
}

export async function loadRig(canvas,progress){
 const renderer=new T.WebGLRenderer({canvas,alpha:true,antialias:true,powerPreference:'high-performance'});
 renderer.setPixelRatio(Math.min(devicePixelRatio,1.6));
 const scene=new T.Scene(),camera=new T.PerspectiveCamera(LENS,1,.05,60);
 const own=e=>{console.error(e)}; // then she keeps the ones in rig.bin
 const [{file,update},hands,toes]=await Promise.all([model(progress),loadHands().catch(own),loadFeet().catch(own)]);
 const root=file.scene;scene.add(root);
 const view={yaw:0,tilt:0,target:.93,height:2.08,width:.61,light:0};
 const fill=new T.HemisphereLight(0xfff5f1,0xebddff,1.75);
 const key=new T.DirectionalLight(0xffeee2,1.95),rim=new T.DirectionalLight(0xfff2da,2.25);
 key.position.set(-3,5,4);rim.position.set(2,3,-3);scene.add(key,fill,rim);
 const rooms=createRooms(scene,1);
 // Mira's shadow on the floor of the room, following her as she walks in.
 renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap;
 const above=new T.DirectionalLight(0xffffff,.0001); // only for the shadow: high and a little behind her, like the windows
 above.castShadow=true;above.shadow.mapSize.set(1024,1024);above.shadow.radius=9;above.shadow.bias=-.0005;
 Object.assign(above.shadow.camera,{left:-1.6,right:1.6,top:1.8,bottom:-1.8,near:1,far:12});
 scene.add(above,above.target);
 const floor=new T.Mesh(new T.PlaneGeometry(5,5),new T.ShadowMaterial({opacity:.3,depthWrite:false}));
 floor.rotation.x=-Math.PI/2;floor.receiveShadow=true;scene.add(floor);
 // and the soft dark patch right under her feet
 const dot=document.createElement('canvas');dot.width=dot.height=64;
 const paint=dot.getContext('2d'),fade=paint.createRadialGradient(32,32,0,32,32,32);
 fade.addColorStop(0,'rgba(0,0,0,.6)');fade.addColorStop(.45,'rgba(0,0,0,.28)');fade.addColorStop(1,'rgba(0,0,0,0)');
 paint.fillStyle=fade;paint.fillRect(0,0,64,64);
 const contact=[0,1].map(()=>{
  const m=new T.Mesh(new T.PlaneGeometry(.3,.36),new T.MeshBasicMaterial({map:new T.CanvasTexture(dot),transparent:true,depthWrite:false}));
  m.rotation.x=-Math.PI/2;scene.add(m);return m;
 });
 const face=[],names=new Set(),nodes={};
 // How much each expression gives way to the lips while she talks.
 const GIVE={'Pose Smile':.1,'Pose Grin':.5,'Pose Laugh':.5,'Pose Surprise':.45,'Pose Pout':.35};
 root.traverse(o=>{
  nodes[o.name]=o;
  if(!o.isMesh)return;
  o.frustumCulled=false;o.castShadow=true;
  if(o.name.startsWith('Wear_Sage_Tier')){o.renderOrder=5-Number(o.name.slice(-1));o.material.opacity=Math.max(.78,o.material.opacity)}
  if(o.material.metalness>.4)o.material.metalness=.28;
  if(o.name==='Midnight'){o.material.side=T.FrontSide;o.material.normalScale.multiplyScalar(.8)}
  if(!o.morphTargetDictionary||o.name==='Midnight'||o.name.startsWith('Wear_'))return;
  const pairs=Object.entries(o.morphTargetDictionary);
  for(const [k] of pairs)names.add(k);
  face.push([o,pairs]);
 });
 await Promise.all([nodes.Upper_teeth?.material.map,nodes.Midnight.material.roughnessMap].map(t=>shrink(t,768)));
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
 // The skin of her feet, to keep her lowest toe on the floor in every pose.
 const feet=toes&&wearFeet(toes,nodes.Midnight,nodes);
 const PRESS=.003,soles=[]; // soles flatten a little under her weight
 root.traverse(o=>{
  if(!o.isSkinnedMesh||o.name.startsWith('Wear_')||(feet&&o!==feet.mesh))return;
  const toes=new Set();o.skeleton.bones.forEach((b,i)=>{if(/(Foot|Toe)/.test(b.name))toes.add(i)});
  const {skinIndex,skinWeight}=o.geometry.attributes,ids=[];
  for(let i=0;i<skinIndex.count;i++){
   let w=0;for(let k=0;k<4;k++)if(toes.has(skinIndex.getComponent(i,k)))w+=skinWeight.getComponent(i,k);
   if(w>.5&&i%3===0)ids.push(i); // every third point is plenty
  }
  if(ids.length)soles.push([o,ids]);
 });
 const lowest=()=>{
  let y=Infinity;
  for(const [mesh,ids] of soles)for(const i of ids){mesh.getVertexPosition(i,vec).applyMatrix4(mesh.matrixWorld);if(vec.y<y)y=vec.y}
  return y;
 };
 const q=new T.Quaternion(),vec=new T.Vector3(),euler=new T.Euler();
 const head=nodes.mixamorigHead,spine=nodes.mixamorigSpine2,jaw=nodes.Mandible;
 const axis=new T.Vector3(...jaw.userData.hingeAxis).normalize();
 const base=new Map();
 for(const bone of [head,spine,nodes.mixamorigLeftArm,nodes.mixamorigRightArm,nodes.mixamorigLeftForeArm,nodes.mixamorigRightForeArm])base.set(bone,bone.quaternion.clone());
 const moveWrists=wrists(nodes.Midnight,nodes),joints=elbows(nodes.Midnight,nodes),pelvis=hips(nodes.Midnight,nodes);
 for(const o of root.children)if(o.name.startsWith('Wear_'))pelvis.fit(o);
 let fingers;
 if(hands){
  const mesh=wearHands(hands,nodes.Midnight,nodes);
  joints.fit(mesh);
  fingers=handDetail(mesh,nodes,hands.meta);
 }
 const clothes=wardrobe(root,nodes,key=>model(()=>{},packUrl(key)),(mesh,tight)=>{pelvis.fit(mesh,tight);joints.fit(mesh)},joints.drop);
 const performanceRig=motion(nodes,period);
 const follow=secondary(nodes,performanceRig.rest),yieldHair=giveWay([nodes.Hair,nodes.Hair_Crown],nodes);
 const {sample,mix,clips}=performanceRig;
 const loosen=hands&&relax(nodes,hands.meta,performanceRig.rest);
 let paused=false,tidied=0;
 let frames=0,stand=0,lastLight=-1,lastRoom=null,session=null,visitor=null;
 const watch=watching(nodes),spot=new T.Vector3(); // where she stands
 function render(pose,body){
  const t=body.entry,walk=1-ease((t-period-.54)/1.7);
  for(const [bone,rot] of base)bone.quaternion.copy(rot);
  for(const apply of tracks)apply(t,walk);
  const away=performanceRig.apply(body,root);
  if(pose.wrists){moveWrists(pose.wrists);if(walk<1)fingers?.(pose.wrists,(1-walk)*(pose.restAmount??1))}
  loosen?.(pose.frameDelta??0,1-walk,pose.fingerLife);
  const center=nodes.mixamorigHips.position.clone().applyQuaternion(root.quaternion);spot.copy(center);
  above.position.set(center.x-.9,6,center.z-1.5);above.target.position.set(center.x,.4,center.z);
  floor.position.set(center.x,rooms.ground+.002,center.z);for(const c of contact)c.position.y=rooms.ground+.003;
  head.quaternion.multiply(q.setFromEuler(euler.set(pose.nod,pose.turn-.19*away,pose.roll)));
  spine.rotation.x+=pose.breath*.012;
  const look=watch(camera,pose.frameDelta??0,pose.watch??0,pose.watchHead??0);
  jaw.quaternion.setFromAxisAngle(axis,(pose['Jaw Open']||0)*Math.PI/15);
  // A smile stretches the lips, and so do "ee" and "f": share that, or the lips tear there.
  const ee=pose['Pose Ee']||0,fv=pose['Pose F V']||0,wide=Math.min(1,.65*(pose['Pose Smile']||0)+.9*(pose['Pose Grin']||0));
  // Opposite gaze shapes encode the same arc. Quadratic weights retain
  // its depth when looking past a single authored key, including glints.
  const x=(pose["Gaze Right"]||0)-(pose["Gaze Left"]||0)+look.x;
  const y=(pose["Gaze Up"]||0)-(pose["Gaze Down"]||0)+look.y;
  const limit=Math.max(1,Math.hypot(x/1.55,y/1.45));
  const gaze={};
  for(const [a,b,v] of [["Right","Left",x/limit],["Up","Down",y/limit]]){
   gaze["Gaze "+a]=v*(v+1)/2;
   gaze["Gaze "+b]=v*(v-1)/2;
  }
  // Her upper lids come down with her eyes; left up, they bare the white above them and she looks startled.
  const lower=LID*ease((.3-y/limit)/.9);
  for(const [mesh,pairs] of face)for(const [name,index] of pairs){
   let value=gaze[name]??pose[name]??0;
   if(name==='Blink L'||name==='Blink R')value+=(1-value)*lower;
   if(GIVE[name])value*=1-pose.speechMix*Math.min(.8,GIVE[name]+.45*(pose['Pose Oh']||0)+.3*ee+.6*fv);
   if(name==='Pose Ee')value*=1-wide*pose.speechMix;
   if(name==='Pose F V')value*=1-.5*wide*pose.speechMix;
   mesh.morphTargetInfluences[index]=value;
  }
  feet?.update();
  const amount=(1-walk)*(pose.followAmount??0);
  if(!amount){update();clothes.update()}
  root.updateMatrixWorld(true);
  // A learnt sequence knows its own height above the floor: she may sit on it, or lean on her hands.
  const sole=(body.floor??0)<1?lowest():Infinity;
  if(Number.isFinite(sole))stand=body.floor?T.MathUtils.lerp(-PRESS-sole,stand,body.floor):-PRESS-sole;
  root.position.y=rooms.ground+stand;root.updateMatrixWorld(true);
  follow(pose.frameDelta??0,amount,body.floor??0,body.lively??0);yieldHair(pose.frameDelta??0,body.hair,amount);
  if(amount){update();clothes.update()}
  joints.update();pelvis.update();clothes.settle(pose.frameDelta??0,rooms.ground);
  ['Left','Right'].forEach((side,i)=>{
   nodes['mixamorig'+side+'ToeBase'].getWorldPosition(vec);
   contact[i].position.x=vec.x;contact[i].position.z=vec.z;
   contact[i].material.opacity=clamp(1.15-vec.y/.16);
  });
  const {mira,power}=rooms.state;
  if(view.light!==lastLight||mira!==lastRoom){
   lastLight=view.light;lastRoom=mira;rooms.mood(view.light);
   fill.intensity=[1.72,1.6,1.1][view.light]*power;key.intensity=1.95*power;fill.color.setHex(0xfff5f1);
   key.color.setHex([0xfff2ec,0xffc59a,0xc4d2ff][view.light]);
   rim.color.setHex([0xfff1de,0xffcf92,0xaaa4ff][view.light]);
   for(const l of [key,fill]){l.color.r*=mira[0];l.color.g*=mira[1];l.color.b*=mira[2]}
  }
  if(!session){
   const w=canvas.clientWidth,h=canvas.clientHeight;if(!w||!h)return;
   if(canvas.width!==Math.floor(w*renderer.getPixelRatio())||canvas.height!==Math.floor(h*renderer.getPixelRatio()))renderer.setSize(w,h,false);
   // The room fills the window; Mira stands in the middle of the stage beside the chat panel.
   const page=canvas.getBoundingClientRect(),stage=canvas.parentElement.getBoundingClientRect();
   camera.aspect=stage.width/stage.height;
   const height=Math.max(view.height,view.width/camera.aspect);
   const target=view.target;
   // Dragging moves the camera all the way around her, from just above her eye level. Near a wall it
   // comes closer and the lens widens, so she keeps her size.
   const sin=Math.sin(view.yaw),cos=Math.cos(view.yaw);
   const dist=Math.min(height/(2*Math.tan(LENS*Math.PI/360)),rooms.reach(-sin,cos));
   camera.fov=Math.min(62,2*Math.atan(height/(2*dist))*180/Math.PI);
   const up=Math.max(-.06,Math.asin(Math.min(.9,(CAMERA_HEIGHT-target)/dist))+view.tilt);
   camera.position.set(-dist*Math.cos(up)*sin,Math.min(2.6,target+dist*Math.sin(up)),dist*Math.cos(up)*cos);
   // Look nearly level and shift the picture down instead, so walls stay upright and the view stays in frame.
   const down=(camera.position.y-target)/dist,pitch=Math.asin(Math.max(-1,Math.min(1,down))),level=pitch*.65;
   camera.lookAt(0,camera.position.y-Math.tan(pitch-level)*dist*Math.cos(pitch),0);
   const shift=Math.tan(level)/(2*Math.tan(camera.fov*Math.PI/360))*stage.height;
   camera.setViewOffset(stage.width,stage.height,page.left-stage.left,page.top-stage.top+shift,page.width,page.height);
  }
  else visitor?.update(view.notice&&performance.now()<view.notice.until?view.notice.text:'',view.busy||'');
  // A headset draws twice: there the soft shadow follows every third frame.
  renderer.shadowMap.autoUpdate=!session||!(++frames%3);
  if(paused)return;
  renderer.render(scene,camera);
  const now=performance.now();if(now-tidied>1500){tidied=now;slim(scene,renderer)}
 }
 // The graphics card can lose everything (a phone or headset short of memory), and a page in the background
 // gives its share back after a minute. Then her pictures are unpacked again from their files.
 async function wake(){
  try{await refill(texturesOf(scene))}catch(e){console.error(e)}
  if(!renderer.getContext().isContextLost()&&(!document.hidden||session))paused=false;
 }
 canvas.addEventListener('webglcontextlost',()=>{paused=true});
 canvas.addEventListener('webglcontextrestored',wake);
 let away;
 document.addEventListener('visibilitychange',()=>{
  clearTimeout(away);
  if(!document.hidden){if(paused)wake();return}
  away=setTimeout(()=>{
   if(session||!document.hidden)return;
   paused=true;
   for(const t of texturesOf(scene))put(t);
   scene.traverse(o=>o.geometry?.dispose());
  },60000);
 });
 // Her yoga and her dances (yoga.bin, dance.bin, sway.bin, groove.bin, cheer.bin): on disk after the first time, and in
 // memory only while she does it.
 const lessons={};
 const lesson=(key,file,fps)=>lessons[key]??=load(new URL(file,import.meta.url).href).then(r=>r.arrayBuffer())
  .then(b=>performanceRig.learn(key,new Int16Array(gunzipSync(new Uint8Array(b)).buffer),fps))
  .catch(e=>{lessons[key]=null;throw e});
 const MOVES={Yoga:['./yoga.bin?v=1',24],Dance:['./dance.bin?v=1',30],Sway:['./sway.bin?v=3',30],Groove:['./groove.bin?v=3',30],Cheer:['./cheer.bin?v=3',30]};
 const learn=Object.fromEntries(Object.entries(MOVES).map(([key,[file,fps]])=>[key,()=>lesson(key,file,fps)]));
 const forget=key=>{lessons[key]=null;performanceRig.forget(key)};
 // Put her, her dances, and every room and outfit on disk, one at a time, so that a change needs no download.
 const keep=async when=>{for(const url of [rigUrl,handsUrl,feetUrl,...Object.values(MOVES).map(([file])=>new URL(file,import.meta.url).href),...rooms.files(when),...garmentFiles()])await save(url).catch(()=>{})};
 const rig={view,keep,learn,forget,wear:clothes.wear,room:rooms.show,names:[...names],render,sample,mix,clips,inXR:()=>!!session};
 if(navigator.xr){
  rig.enterXR=async(tick,end,menu=[])=>{
   const xr=await navigator.xr.requestSession('immersive-vr',{optionalFeatures:['local-floor','hand-tracking']});
   renderer.xr.enabled=true;renderer.xr.setReferenceSpaceType(xr.enabledFeatures?.includes('local-floor')?'local-floor':'local');
   await renderer.xr.setSession(xr);session=xr;
   visitor=createVisitor(renderer,scene,camera,rooms,spot,menu);
   renderer.setAnimationLoop(tick);
   xr.addEventListener('end',()=>{renderer.setAnimationLoop(null);renderer.xr.enabled=false;visitor.end();visitor=session=null;end()},{once:true});
   return xr;
  };
  rig.tookXR=source=>!!visitor?.took(source);
  rig.exitXR=()=>session?.end();
 }
 return rig;
}
