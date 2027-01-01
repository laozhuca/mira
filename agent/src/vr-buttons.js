import * as T from 'three';

// Buttons that float above each hand in VR, the same set for both. They stay put while the hand tilts up,
// so a hand can press its own (one controller is enough); it can press the other hand's too, and with
// bare hands a fingertip can touch them. They are hidden until A or B (X or Y) on that controller is
// pushed, and again hides them; a bare hand has no such button, and shows them while it tilts up. menu: [{label, icon or image, pick or items, on}, ...]
const RAD=Math.PI/180,RISE=42*RAD,FAR=.36, // the middle of the set, seen from the hand
 SIZE=.078,GAP=.092,RAISED=20*RAD,REACH=.16; // GAP: from one button to the next, in a flat grid that faces the viewer
const clamp=x=>Math.max(0,Math.min(1,x));

function picture({label,icon,image}){
 const c=document.createElement('canvas');c.width=c.height=256;
 const g=c.getContext('2d'),t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;
 const draw=img=>{
  g.clearRect(0,0,256,256);g.save();g.beginPath();g.roundRect(4,4,248,248,48);g.clip();
  g.fillStyle='#1b1729';g.fillRect(0,0,256,256);
  if(img){const k=Math.max(256/img.width,180/img.height);g.drawImage(img,128-img.width*k/2,0,img.width*k,img.height*k)}
  g.fillStyle='#1b1729';g.fillRect(0,176,256,80);
  g.fillStyle='#fff';g.textAlign='center';g.textBaseline='middle';
  if(icon){g.font='104px system-ui,sans-serif';g.fillText(icon,128,100)}
  let size=46;do g.font='600 '+size--+'px system-ui,sans-serif';while(g.measureText(label).width>232&&size>20);
  g.fillText(label,128,212);g.restore();t.needsUpdate=true;
 };
 draw();
 if(image){const img=new Image();img.onload=()=>draw(img);img.src=image}
 return t;
}

// A solid beam, 1 m along -z: lines are only a pixel wide, too thin to see in a headset.
export const rod=()=>new T.CylinderGeometry(1,1,1,10,1,true).rotateX(Math.PI/2).translate(0,0,-.5);

export function createButtons(origin,session,space,menu){
 const plane=new T.PlaneGeometry(SIZE,SIZE),edge=new T.PlaneGeometry(SIZE*1.09,SIZE*1.09),ball=new T.SphereGeometry(1,10,8),stick=rod();
 const material=options=>new T.MeshBasicMaterial({transparent:true,depthTest:false,depthWrite:false,toneMapped:false,...options});
 const frame=(()=>{ // the bright edge of a button that is pointed at or chosen
  const c=document.createElement('canvas');c.width=c.height=128;const g=c.getContext('2d');
  g.fillStyle='#fff';g.beginPath();g.roundRect(0,0,128,128,27);g.fill();return new T.CanvasTexture(c);
 })();
 const back={label:'Back',icon:'↩',back:true},pages=new Map([[null,menu]]);
 for(const item of menu)if(item.items)pages.set(item,[...item.items,back]);
 const textures=new Map();for(const items of pages.values())for(const item of items)if(!textures.has(item))textures.set(item,picture(item));
 const eye=new T.Vector3(),dir=new T.Vector3(),q=new T.Quaternion(),m=new T.Matrix4(),up=new T.Vector3(0,1,0),tip=new T.Vector3(),middle=new T.Vector3();
 const taken=new Set(),hands=new Map();
 function hand(side){
  if(hands.has(side))return hands.get(side);
  const h={group:new T.Group(),turn:new T.Quaternion(),pages:new Map(),page:null,yaw:null,raised:0,at:new T.Vector3(),ray:null,over:null,touched:false,shown:false,open:false,held:true};
  for(const [key,items] of pages)h.pages.set(key,items.map((item,i)=>{
   const face=new T.Mesh(plane,material({map:textures.get(item)})),rim=new T.Mesh(edge,material({map:frame}));
   face.renderOrder=31;rim.renderOrder=30;rim.position.z=-.001;
   const g=new T.Group();g.add(rim,face);h.group.add(g);
   const n=items.length,across=n>9?4:3,rows=Math.ceil(n/across),row=Math.floor(i/across),wide=Math.min(across,n-row*across);
   return {item,g,face,rim,x:(i%across-(wide-1)/2)*GAP,y:((rows-1)/2-row)*GAP,at:new T.Vector3()};
  }));
  // the hand itself: a controller as a small pointer, a bare hand as its joints
  h.dot=new T.Mesh(ball,material({color:0xd9cfff,opacity:.9}));h.dot.scale.set(.012,.012,.012);h.dot.renderOrder=32;
  h.beam=new T.Mesh(stick,material({color:0xc9b6ff,opacity:.85}));h.beam.frustumCulled=false;h.beam.renderOrder=33;
  h.end=new T.Mesh(ball,material({color:0xffffff}));h.end.renderOrder=34;
  h.joints=new T.InstancedMesh(ball,new T.MeshBasicMaterial({color:0xcfc4f2,toneMapped:false}),25);h.joints.frustumCulled=false;
  origin.add(h.group,h.dot,h.beam,h.end,h.joints);hands.set(side,h);return h;
 }
 const buttons=h=>h.pages.get(h.page);
 function press(h,b,source){
  const {item}=b;
  if(item.back)h.page=null;else if(item.items)h.page=item;else item.pick();
  source?.gamepad?.hapticActuators?.[0]?.pulse?.(.5,40)?.catch?.(()=>{});
 }
 function sees(h,frame,source,dt){
  const pose=frame.getPose(source.targetRaySpace,space);
  h.shown=!!pose;h.ray=null;
  const bare=!!source.hand,held=!bare&&[4,5].some(i=>source.gamepad?.buttons[i]?.pressed);
  if(held&&!h.held){h.open=!h.open;h.page=null;h.yaw=null}
  h.held=held;
  if(!pose)return;
  const {position:p,orientation:o}=pose.transform;
  h.at.set(p.x,p.y,p.z);dir.set(0,0,-1).applyQuaternion(q.set(o.x,o.y,o.z,o.w));h.ray=dir.clone();
  const pitch=Math.asin(Math.max(-1,Math.min(1,dir.y))),yaw=Math.atan2(-dir.x,-dir.z);
  // The set turns with the hand until the hand is raised to choose.
  if(h.yaw===null)h.yaw=yaw;
  const off=Math.atan2(Math.sin(yaw-h.yaw),Math.cos(yaw-h.yaw));
  if(Math.abs(pitch)<1.2&&(pitch<RAISED||Math.abs(off)>1))h.yaw+=off*(1-Math.exp(-dt*9));
  h.idle=pitch<RAISED?(h.idle||0)+dt:0;if(h.idle>6)h.page=null;
  if(bare)h.open=h.idle<(h.open?1.5:.01);
  h.raised+=((pitch>RAISED-.1?1:0)-h.raised)*(1-Math.exp(-dt*10));
  middle.set(-Math.sin(h.yaw)*Math.cos(RISE),Math.sin(RISE),-Math.cos(h.yaw)*Math.cos(RISE)).multiplyScalar(FAR).add(h.at);
  h.turn.setFromRotationMatrix(m.lookAt(eye,middle,up));
  for(const b of buttons(h))b.at.set(b.x,b.y,0).applyQuaternion(h.turn).add(middle);
  h.dot.position.copy(h.at);
  h.beam.position.copy(h.at);h.beam.quaternion.copy(q);
  let n=0;
  if(source.hand&&frame.getJointPose)for(const joint of source.hand.values()){
   const j=frame.getJointPose(joint,space);if(!j||n>24)continue;
   const {x,y,z}=j.transform.position,r=Math.min(.008,j.radius||.008);h.joints.setMatrixAt(n++,m.makeScale(r,r,r).setPosition(x,y,z));
  }
  h.joints.count=n;h.joints.instanceMatrix.needsUpdate=true;
  const joint=source.hand?.get?.('index-finger-tip'),end=joint&&frame.getJointPose?.(joint,space);
  h.tip=end?new T.Vector3().copy(end.transform.position):null;
 }
 // the button a ray points at, on either hand's set
 function pointed(source){
  const from=hands.get(source.handedness);if(!from?.shown||!from.ray)return null;
  let best=null,least=REACH;
  for(const h of hands.values())if(h.shown&&h.open)for(const b of buttons(h)){
   dir.copy(b.at).sub(from.at);const away=dir.length();if(away>.9)continue;
   const angle=dir.angleTo(from.ray),wide=h===from?angle:angle*Math.max(1,away/FAR);
   if(wide<least){least=wide;best=[h,b]}
  }
  return best;
 }
 return {
  // a trigger or pinch: true if it pressed a button
  start(source){const hit=pointed(source);if(!hit)return false;taken.add(source);press(...hit,source);return true},
  end(source){taken.delete(source)},
  took:source=>taken.has(source),
  update(frame,head,dt,hide){
   eye.copy(head);
   for(const h of hands.values())h.shown=false;
   const sources=[...session.inputSources].filter(s=>s.targetRayMode==='tracked-pointer'&&s.handedness!=='none');
   for(const s of sources)sees(hand(s.handedness),frame,s,dt);
   const over=new Set();for(const s of sources){
    const h=hands.get(s.handedness),hit=pointed(s);h.aims=!!hit;if(hit)over.add(hit[1]);
    if(!h.ray)continue;
    // the beam ends at the button it points at
    const long=hit?hit[1].at.distanceTo(h.at):.6,wide=hit?.003:.002;
    h.beam.scale.set(wide,wide,long);h.beam.material.color.set(hit?0xffffff:0xc9b6ff);
    h.end.position.copy(h.at).addScaledVector(h.ray,long);h.end.scale.setScalar(hit?.008:.005);
   }
   // a bare fingertip touches the other hand's buttons
   for(const s of sources){
    const h=hands.get(s.handedness),other=hands.get(s.handedness==='left'?'right':'left');
    if(!h.tip||!h.shown||!other?.shown||!other.open)continue;
    let near=null,far=.07;for(const b of buttons(other)){const d=tip.copy(h.tip).distanceTo(b.at);if(d<far){far=d;near=b}}
    if(near)over.add(near);
    if(!near)h.touched=false;else if(far<.035&&!h.touched){h.touched=true;press(other,near)}
   }
   for(const h of hands.values()){
    h.group.visible=h.shown&&h.open&&!hide;h.dot.visible=h.shown;h.beam.visible=h.end.visible=h.shown&&(h.open||h.aims);h.joints.visible=h.shown&&h.joints.count>0;
    if(h.joints.visible)h.dot.visible=false;
    const show=.55+.45*clamp(h.raised);
    for(const [key,list] of h.pages)for(const b of list){
     b.g.visible=key===h.page;if(!b.g.visible)continue;
     const hot=over.has(b),on=!!b.item.on?.();
     b.g.position.copy(b.at);b.g.quaternion.copy(h.turn);
     b.g.scale.setScalar(b.g.scale.x+((hot?1.18:1)-b.g.scale.x)*(1-Math.exp(-dt*16)));
     b.face.material.opacity=hot?1:show;b.rim.visible=hot||on;b.rim.material.color.set(hot?0xffffff:0xb79bff);
    }
   }
  },
  dispose(){
   for(const h of hands.values()){origin.remove(h.group,h.dot,h.beam,h.end,h.joints)}
   for(const t of textures.values())t.dispose();frame.dispose();plane.dispose();edge.dispose();ball.dispose();stick.dispose();
  },
 };
}
