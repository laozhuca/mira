// Build with three@0.174.0 and esbuild@0.25.1 using esbuild player.js --bundle --minify --outfile=studio.js
import * as T from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {OrbitControls} from 'three/addons/controls/OrbitControls.js'
const $=id=>document.getElementById(id)
const track=$('track'),play=$('play'),sound=$('audio'),bar=$('seek'),state=$('state')
const dur=193/24,clamp=t=>Math.min(dur,Math.max(t,0))

const takes={
 1:{name:'Talk',base:'Mira-Talk'},
 2:{name:'Gesture',base:'Mira-Gesture'}
}
const links=Array.from(document.querySelectorAll('[data-take]'))
const selected=()=>new URLSearchParams(location.search).get('movement')==='2'?'2':'1'
function describe(key){
 for(const link of links){
  if(link.dataset.take===key)link.setAttribute('aria-current','page')
  else link.removeAttribute('aria-current')
 }
 document.title='Mira · Talk Studio — 0'+key+' '+takes[key].name
}
describe(selected())
$('save').onclick=()=>{
 const a=document.createElement('a')
 a.download=takes[selected()].base+'.glb'
 a.href='./'+a.download
 a.click()
}
function failure(error){
 console.error(error)
 state.textContent=/webgl/i.test(error.message||'') ? 'WebGL 2 is required. You can still download the GLB.' : 'This movement could not load.'
 const retry=document.createElement('button')
 retry.textContent='Try again'
 retry.onclick=()=>location.reload()
 state.append(retry)
}
function pressed(el,on){el.setAttribute('aria-pressed',String(on))}
function icon(b,id,label){b.querySelector('use').setAttribute('href','#'+id);b.title=label;b.setAttribute('aria-label',label)}
async function start(){
 const canvas=$('stage'),renderer=new T.WebGLRenderer({canvas,alpha:true,antialias:true})
 renderer.setPixelRatio(Math.min(2.15,devicePixelRatio))
 const scene=new T.Scene(),camera=new T.PerspectiveCamera(22,1,.012,36)
 const ctl=new OrbitControls(camera,canvas)
 ctl.minDistance=.37;ctl.maxDistance=11;ctl.enableDamping=true;ctl.dampingFactor=.15

 let active,mixer,action,bones,wrist,knuckle
 let request=0,showBones=false
 const cache=new Map()
 const getRig=key=>{
  if(cache.has(key))return cache.get(key)
  const loading=new GLTFLoader().loadAsync('./'+takes[key].base+'.glb',e=>{
   if(selected()!==key || !e.loaded)return
   const amount=e.lengthComputable ? Math.round(100*e.loaded/e.total)+'%' : (e.loaded/1048576).toFixed(1)+' MB'
   state.textContent=e.loaded===e.total?'Preparing the rig…':'Loading '+takes[key].name+' · '+amount
  }).then(gltf=>{
   const model=gltf.scene
   let skin
   model.traverse(o=>{if(o.isSkinnedMesh){skin=o;o.frustumCulled=false;o.material.roughness=.91}})
   const mixer=new T.AnimationMixer(model)
   const action=mixer.clipAction(gltf.animations[0])
   action.setLoop(T.LoopOnce,1);action.clampWhenFinished=true;action.play()
   const bones=new T.SkeletonHelper(skin.skeleton.bones[0])
   bones.material.depthTest=false;bones.material.transparent=true;bones.material.opacity=.83;bones.renderOrder=2
   const color=bones.geometry.attributes.color
   for(let i=0;i<color.count;i++)color.setXYZ(i,...(i%2?[.10,.03,.09]:[.72,.18,.22]))
   return {model,mixer,action,bones,wrist:skin.skeleton.getBoneByName('HandL'),knuckle:skin.skeleton.getBoneByName('Middle1L')}
  }).catch(error=>{cache.delete(key);throw error})
  cache.set(key,loading)
  return loading
 }
 $('bones').onclick=()=>{
  showBones=!showBones
  if(active)bones.visible=showBones
  pressed($('bones'),showBones);dirty=true
 }
 scene.add(new T.HemisphereLight(0xfff9f7,0xf3dddf,1.79))
 function light(pos,c,i){const l=new T.DirectionalLight(c,i);l.position.set(...pos);scene.add(l)}
 light([-2.4,3,4],0xfff6ed,1.36);light([3,1,1.4],0xe2edff,.53);light([.3,2,-4],0xffe8d9,1.62)
 function shadow(x,z,w,h,opacity){
  const c=document.createElement('canvas');c.width=c.height=128
  const ctx=c.getContext('2d'),g=ctx.createRadialGradient(64,64,0,64,64,64)
  g.addColorStop(0,'#592f3c');g.addColorStop(.45,'rgba(89,47,60,.43)');g.addColorStop(1,'rgba(89,47,60,0)')
  ctx.fillStyle=g;ctx.fillRect(0,0,128,128)
  const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace
  const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:t,transparent:true,opacity,depthWrite:false,side:T.DoubleSide}))
  m.rotation.x=-Math.PI*.5;m.position.set(x,-.001,z);scene.add(m)
 }
 shadow(.07,-.11,1.25,.99,.19);shadow(-.081,.046,.29,.46,.48);shadow(.26,.056,.29,.46,.48)
 const nav=$('views'),buttons=Array.from(nav.children)
 let shot='body',dirty=true,last=-1
 const anchor=new T.Vector3(),delta=new T.Vector3(),scratch=new T.Vector3()
 function palmCenter(out){
  wrist.getWorldPosition(out)
  return out.lerp(knuckle.getWorldPosition(scratch),.85)
 }
 const poses={body:[.024,.878,1.915,1.055,0,.061],hands:[.064,1.25,1.15,1.01,0,.03],detail:[0,0,.34,.36,.13,.10],face:[-.014,1.56,.445,.395,0,0],side:[0,.878,1.915,.91,1.48,.045]}
 function preset(s){
  shot=s
  for(const b of buttons)pressed(b,b.dataset.shot===shot)
  const [x,y,h,w,theta,pitch]=poses[shot]
  const d=Math.max(h,w/camera.aspect)/2/Math.tan(T.MathUtils.degToRad(camera.fov/2))
  if(shot==='detail'&&active)ctl.target.copy(palmCenter(anchor))
  else ctl.target.set(x,y,0)
  camera.position.copy(ctl.target).add(new T.Vector3(Math.sin(theta)*d,pitch*d,Math.cos(theta)*d))
  camera.lookAt(ctl.target);ctl.update();dirty=true
 }
 for(const btn of buttons)btn.onclick=()=>preset(btn.dataset.shot)
 $('reset').onclick=()=>preset('body')
 const mobile=matchMedia('(max-width:730px),(max-height:590px)')
 function layout(){
  if(mobile.matches)document.querySelector('footer').prepend(nav)
  else document.querySelector('main').append(nav)
  const w=Math.max(1,canvas.clientWidth),h=Math.max(1,canvas.clientHeight)
  renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();preset(shot)
 }
 window.addEventListener('resize',layout);layout()
 ctl.addEventListener('change',()=>{dirty=true})
 function seek(t){
  if(!active)return
  t=clamp(t)
  if(Math.abs(t-last)<.00001)return
  action.paused=false;action.enabled=true;mixer.setTime(Math.min(t,dur-.00001))
  if(shot==='detail'&&last>=0){
   palmCenter(delta).sub(anchor)
   anchor.add(delta)
   ctl.target.add(delta)
   camera.position.add(delta)
  }
  $('frame').textContent=String(Math.min(193,1+Math.floor(t*24+.0001))).padStart(3,'0')
  last=t;bar.value=String(t);$('time').querySelector('b').textContent=t.toFixed(2)
  dirty=true
 }
 const setPlay=()=>icon(play,track.paused?'iconplay':'iconpause',track.paused?'Play':'Pause')
 track.onplay=setPlay;track.onpause=setPlay
 track.onended=()=>{seek(dur);setPlay()}
 async function toggle(){
  if(!track.paused){track.pause();return}
  if(track.ended||track.currentTime>=dur-.005)track.currentTime=0
  const ticket=request
  try {await track.play();if(ticket===request)state.textContent=''}catch{if(ticket===request&&!track.error)state.textContent='Audio playback was blocked. Press Play to retry.'}
 }
 play.onclick=toggle
 sound.onclick=()=>{track.muted=!track.muted;icon(sound,track.muted?'off':'on',track.muted?'Unmute':'Mute')}
 $('loop').onclick=()=>{track.loop=!track.loop;pressed($('loop'),track.loop)}
 $('speed').onchange=()=>{track.playbackRate=Number($('speed').value)}
 bar.oninput=()=>{track.currentTime=Number(bar.value);seek(track.currentTime)}
 window.addEventListener('keydown',e=>{
  if(!active)return
  if(['INPUT','SELECT'].includes(e.target.tagName)||(e.code==='Space'&&e.target.tagName==='BUTTON'))return
  if(e.code==='Space'){e.preventDefault();toggle()}
  if(['ArrowLeft','ArrowRight'].includes(e.code)){
   e.preventDefault();track.pause()
   track.currentTime=clamp((Math.round(track.currentTime*24)+(e.code==='ArrowRight'?1:-1))/24)
   seek(track.currentTime)
  }
 })
 function tick(){
  if(active&&!track.paused)seek(track.currentTime)
  ctl.update()
  if(dirty){renderer.render(scene,camera);dirty=false}
  requestAnimationFrame(tick)
 }

 async function choose(){
  const key=selected(),ticket=++request
  describe(key)
  track.pause()
  if(active)scene.remove(active.model,bones)
  active=null;dirty=true
  play.disabled=bar.disabled=true
  last=-1;bar.value='0';$('time').querySelector('b').textContent='0.00';$('frame').textContent='001'
  state.textContent='Loading '+takes[key].name+'…'
  track.defaultPlaybackRate=Number($('speed').value)
  track.src='./'+takes[key].base+'.mp3'
  track.playbackRate=track.defaultPlaybackRate
  setPlay()
  try{
   const rig=await getRig(key)
   if(ticket!==request)return
   active=rig
   ;({mixer,action,bones,wrist,knuckle}=rig)
   scene.add(active.model,bones)
   bones.visible=showBones
   seek(0)
   if(shot==='detail')preset(shot)
   state.textContent=''
   play.disabled=bar.disabled=false
   if(track.error)audioError()
  }catch(error){if(ticket===request)failure(error)}
 }
 function audioError(){
  if(!active)return
  state.textContent='Audio unavailable. Drag the timeline to view this movement.'
 }
 track.onerror=audioError
 for(const link of links)link.onclick=e=>{
  if(e.button!==0||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return
  e.preventDefault()
  if(selected()===link.dataset.take)return
  history.pushState(null,'',link.href)
  choose()
 }
 window.addEventListener('popstate',choose)
 choose()
 tick()
}
start().catch(failure)
