import * as T from 'three';
import floors from './floors.json';
import { createButtons, rod } from './vr-buttons.js';

// The visitor in VR. The rooms and Mira are built large (her eyes are 1.78 m up); in the headset
// everything is scaled so that hers are at 1.55 m, and a visitor who sits is raised to standing height.
const SCALE=1.78/1.55,EYES=1.6,LOW=1,HIGH=2.1;
const SPEED=1.5,TURN=Math.PI/6,NEAR=.45,START=[0,2.1]; // m/s, one turn of the stick, how close to Mira, where they arrive
const {step,x:X0,z:Z0,rows}=floors;

const isHand=source=>!!source.hand||source.profiles.some(p=>/hand/.test(p));
// With bare hands the right pinch talks and the left one points at where to go.
const pointsToWalk=source=>isHand(source)&&source.handedness==='left';

export function createVisitor(renderer,scene,camera,rooms,mira,menu){
 const origin=new T.Group(),up=new T.Vector3(0,1,0),ahead=new T.Vector3(0,0,-1),head=new T.Vector3(),look=new T.Vector3(),q=new T.Quaternion(),v=new T.Vector3(),dir=new T.Vector3();
 origin.scale.setScalar(SCALE);scene.add(origin);origin.add(camera);
 const ring=new T.Mesh(new T.RingGeometry(.17,.23,40),new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.85,depthWrite:false,toneMapped:false}));
 ring.rotation.x=-Math.PI/2;ring.visible=false;
 const line=new T.Mesh(rod(),new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.6,depthWrite:false,toneMapped:false}));
 line.frustumCulled=false;line.visible=false;scene.add(ring,line);
 const session=renderer.xr.getSession(),space=renderer.xr.getReferenceSpace();
 let room=rooms.name,placed=false,guessed=false,lift=0,last=0,turned=false,aim=null,goal=null;

 const rise=by=>{lift=Math.max(LOW-head.y,Math.min(HIGH-head.y,lift+by))};
 const buttons=createButtons(origin,session,space,[...menu,
  {label:'Taller',icon:'⬆',pick:()=>rise(.05)},{label:'Shorter',icon:'⬇',pick:()=>rise(-.05)},
  {label:'Exit VR',icon:'✕',pick:()=>session.end()}]);

 // A warning (that Mira's AI can't be reached), low in the visitor's view until it is over.
 let warned='',sign=null;
 function warn(text){
  warned=text;
  if(sign){camera.remove(sign);sign.material.map.dispose();sign.material.dispose();sign.geometry.dispose();sign=null}
  if(!text)return;
  const c=document.createElement('canvas');c.width=1024;c.height=224;
  const g=c.getContext('2d');g.fillStyle='#4a1f25';g.beginPath();g.roundRect(0,0,1024,224,44);g.fill();
  g.fillStyle='#ffd5d9';g.font='600 46px system-ui,sans-serif';g.textAlign='center';g.textBaseline='middle';
  const lines=[''];
  for(const word of text.split(' ')){const next=(lines.at(-1)+' '+word).trim();if(g.measureText(next).width>940)lines.push(word);else lines[lines.length-1]=next}
  lines.forEach((l,i)=>g.fillText(l,512,112+(i-(lines.length-1)/2)*60));
  const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;
  sign=new T.Mesh(new T.PlaneGeometry(.56,.1225),new T.MeshBasicMaterial({map,transparent:true,depthTest:false,depthWrite:false,toneMapped:false}));
  sign.position.set(0,-.2,-1);sign.rotation.x=-.2;sign.renderOrder=40;sign.frustumCulled=false;camera.add(sign);
 }

 // A turning circle while something loads or Mira thinks, in the same place.
 let awaited='',turning=null;
 function wait(text){
  awaited=text;
  if(turning){camera.remove(turning);for(const o of turning.children){o.material.map?.dispose();o.material.dispose();o.geometry.dispose()}turning=null}
  if(!text)return;
  const c=document.createElement('canvas');c.width=640;c.height=80;
  const g=c.getContext('2d');g.font='600 40px system-ui,sans-serif';g.textAlign='center';g.textBaseline='middle';
  const wide=Math.min(640,g.measureText(text).width+56);
  g.fillStyle='rgba(16,13,26,.8)';g.beginPath();g.roundRect(320-wide/2,0,wide,80,40);g.fill();g.fillStyle='#fff';g.fillText(text,320,42,600);
  const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;
  const look={transparent:true,depthTest:false,depthWrite:false,toneMapped:false};
  const ring=new T.Mesh(new T.RingGeometry(.026,.034,40,1,0,Math.PI*1.5),new T.MeshBasicMaterial({color:0xc9b6ff,...look}));
  const label=new T.Mesh(new T.PlaneGeometry(.32,.04),new T.MeshBasicMaterial({map,...look}));
  label.position.y=-.065;turning=new T.Group();turning.add(ring,label);turning.position.set(0,-.17,-1);turning.scale.setScalar(1.6);
  for(const o of turning.children){o.renderOrder=39;o.frustumCulled=false}
  camera.add(turning);
 }

 const open=(x,z)=>{
  const i=Math.floor((x-X0)/step),row=rows[rooms.name]?.[Math.floor((z-Z0)/step)];
  return i>=0&&!!row&&!!(parseInt(row[i>>2]||'0',16)&(8>>(i&3)));
 };
 const free=(x,z)=>open(x,z)&&Math.hypot(x-mira.x,z-mira.z)>NEAR;
 // the nearest place to stand, and how far it is
 const nearest=(x,z)=>{
  let best=null,far=Infinity;
  (rows[rooms.name]||[]).forEach((row,j)=>{
   const cz=Z0+(j+.5)*step;if(Math.abs(cz-z)>=far)return;
   for(let i=0;i<row.length*4;i++){
    const cx=X0+(i+.5)*step,d=Math.hypot(cx-x,cz-z);
    if(d<far&&free(cx,cz)){far=d;best=[cx,cz]}
   }
  });
  return [best,far];
 };
 // where the visitor's head is in the room
 const here=()=>v.copy(head).multiplyScalar(SCALE).applyAxisAngle(up,origin.rotation.y).add(origin.position);
 const stand=(x,z)=>{here();origin.position.x+=x-v.x;origin.position.z+=z-v.z};
 function place(){
  // arrive in front of Mira, facing her, whichever way the visitor sits
  look.set(0,0,-1).applyQuaternion(q);
  origin.rotation.y=-Math.atan2(-look.x,-look.z);
  lift=Math.max(0,EYES-head.y);stand(...START);placed=true;
 }
 const reset=()=>{placed=false};
 space.addEventListener('reset',reset);
 const begin=e=>{
  if(e.type==='selectstart'&&buttons.start(e.inputSource))return;
  if(e.type==='squeezestart'||pointsToWalk(e.inputSource))aim=e.inputSource;
 };
 const finish=e=>{if(e.type==='selectend')buttons.end(e.inputSource);if(aim!==e.inputSource)return;if(goal)stand(...goal);aim=goal=null};
 const events=[['squeezestart',begin],['selectstart',begin],['squeezeend',finish],['selectend',finish]];
 for(const [n,f] of events)session.addEventListener(n,f);

 function walk(dx,dz){
  here();const {x,z}=v,inside=free(x,z),before=inside?0:nearest(x,z)[1];
  // slide along walls and furniture; someone who leaned into one can always step back out
  for(const [a,b] of [[dx,dz],[dx,0],[0,dz]]){
   if((a||b)&&(free(x+a,z+b)||(!inside&&nearest(x+a,z+b)[1]<before))){origin.position.x+=a;origin.position.z+=b;return}
  }
 }
 function point(frame){
  goal=null;
  const pose=aim&&frame.getPose(aim.targetRaySpace,space);
  if(pose){
   const {position:p,orientation:o}=pose.transform;
   v.set(p.x,p.y,p.z).multiplyScalar(SCALE).applyAxisAngle(up,origin.rotation.y).add(origin.position);
   dir.set(0,0,-1).applyQuaternion(new T.Quaternion(o.x,o.y,o.z,o.w)).applyAxisAngle(up,origin.rotation.y);
   const far=dir.y<-.05?(rooms.ground-v.y)/dir.y:Infinity;
   if(far<12){
    const [spot,off]=nearest(v.x+dir.x*far,v.z+dir.z*far);
    if(spot&&off<.8){
     goal=spot;ring.position.set(spot[0],rooms.ground+.01,spot[1]);
     line.position.copy(v);line.scale.set(.004,.004,v.distanceTo(ring.position));
     line.quaternion.setFromUnitVectors(ahead,dir.copy(ring.position).sub(v).normalize());
    }
   }
  }
  ring.visible=line.visible=!!goal;
 }
 return {
  // this trigger or pinch pressed a button or points at the floor, so it isn't for talking
  took:source=>buttons.took(source)||pointsToWalk(source),
  update(warning,busy){
   if(warning!==warned)warn(warning);
   if(warning)busy=''; // one sign at a time
   if(busy!==awaited)wait(busy);
   if(turning)turning.children[0].rotation.z=-performance.now()/130;
   const frame=renderer.xr.getFrame(),pose=frame?.getViewerPose(space);if(!pose)return;
   const {position:p,orientation:o}=pose.transform;head.set(p.x,p.y,p.z);q.set(o.x,o.y,o.z,o.w);
   // the first poses can be guesses, until the headset has found the floor
   if(!placed||(guessed&&!pose.emulatedPosition))place();
   guessed=pose.emulatedPosition;
   const now=performance.now(),dt=Math.min(.05,(now-last)/1000);last=now;
   if(rooms.name!==room){ // another room: somewhere to stand in it
    room=rooms.name;here();const {x,z}=v;if(!free(x,z)){const [spot]=nearest(x,z);if(spot)stand(...spot)}
   }
   let turn=0;
   for(const source of session.inputSources){
    const axes=source.gamepad?.axes;if(!axes||axes.length<4||isHand(source))continue;
    // Either stick walks; the right one turns when pushed sideways, so it is enough on its own.
    const right=source.handedness==='right',y=axes[3],x=right?0:axes[2],side=right?axes[2]:0,push=Math.hypot(x,y);
    if(Math.abs(side)>Math.abs(y)){if(Math.abs(side)>.6)turn=-Math.sign(side)}
    else if(push>.15){
     look.set(0,0,-1).applyQuaternion(q).applyAxisAngle(up,origin.rotation.y);
     const a=Math.atan2(-look.x,-look.z),far=SPEED*SCALE*dt*Math.min(1,(push-.15)/.8)/push;
     walk((x*Math.cos(a)+y*Math.sin(a))*far,(y*Math.cos(a)-x*Math.sin(a))*far);
    }
   }
   if(turn&&!turned){here();const {x,z}=v;origin.rotation.y+=turn*TURN;stand(x,z)}
   turned=!!turn;
   origin.position.y=lift*SCALE;
   point(frame);buttons.update(frame,head,dt,!!aim);
   here();v.y=EYES*SCALE;rooms.far(v);
  },
  end(){
   space.removeEventListener('reset',reset);for(const [n,f] of events)session.removeEventListener(n,f);
   warn('');wait('');buttons.dispose();rooms.far(null);origin.remove(camera);camera.scale.setScalar(1);scene.remove(origin,ring,line);
  },
 };
}
