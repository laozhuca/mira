import {loadRig} from './rig.js'
const $=id=>document.getElementById(id);
const icons={
 light:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.6 1.6M17.4 17.4 19 19M5 19l1.6-1.6M17.4 6.6 19 5"/>',
 orbit:'M6 8c-5 1.5-5 7.5 3 9m3 0c12 0 13-9 0-10H8m4-3L8 7l4 3M9 14l3 3-3 3',
 stop:'<rect x="5" y="5" width="14" height="14" rx="2" fill="currentColor"/>',
 help:'<circle cx="12" cy="12" r="9.5"/><path d="M9.3 9a2.74 2.74 0 1 1 4.3 2.23c-1.1.7-1.6 1.07-1.6 2.27M12 17v.01"/>',
 download:'M12 3v12m-5-5 5 5 5-5M4 15v4a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-4',
 upload:'M12 15V3M7 8l5-5 5 5M4 15v4a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-4',
 plus:'M12 5v14M5 12h14',minus:'M5 12h14',close:'M5 5l14 14M19 5 5 19',
 reset:'M3 4v6h6M3.4 10a8.65 8.65 0 1 1 1.1 7',
 wire:'M12 2 3 7v10l9 5 9-5V7zM3 7l9 5 9-5M12 12v10M3 17l9-15 9 15',
 expand:'M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6',
 shrink:'M9 3v6H3m12-6v6h6m0 6h-6v6m-6 0v-6H3',
 smile:'<circle cx="12" cy="12" r="9.5"/><path d="M8 14q4 5 8 0M9 9v1m6-1v1"/>',
 sliders:'<path d="M3 7h3m6 0h9M3 17h9m6 0h3"/><circle cx="9" cy="7" r="2.7"/><circle cx="15" cy="17" r="2.7"/>',
 check:'M5 12l5 5 9-10',chevron:'M7 10l5 5 5-5',
 voice:'M2 10v4m4-8v12m4-15v18m4-14v10m4-12v14m4-9v4',
 play:'<path fill="currentColor" stroke-width="2.5" d="M7 4.8 19.5 12 7 19.2Z"/>',
 pause:'<path stroke-width="4" d="M8 5v14m8-14v14"/>'
}
const svg=n=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+(icons[n][0]==='<'?icons[n]:'<path d="'+icons[n]+'"/>')+'</svg>'
const label=(el,text)=>{el.title=text;el.setAttribute('aria-label',text)}
document.querySelectorAll('[data-icon]').forEach(el=>el.innerHTML=svg(el.dataset.icon))
document.querySelectorAll('[data-title]').forEach(el=>label(el,el.dataset.title))
$('help').onclick=()=>$('guide').showModal();$('close').onclick=()=>$('guide').close()
const sound=$('sound'),wave=$('wave'),line=$('line'),canvas=$('model'),stage=$('stage')
const error=msg=>{$('error').hidden=!msg;$('error').textContent=msg}
const rigPromise=loadRig(canvas)
const [poses,clips]=await Promise.all(['poses','voice'].map(name=>fetch(name+'.json').then(r=>r.json())))
let reelStart=null,reelVoice=null,take=null
let chosen='Neutral',manual={},custom=false,dirty=true,last=0,current={},drag=null
const pressed=(el,v)=>el.setAttribute('aria-pressed',v)
const range=r=>r.style.setProperty('--value',100*(r.value-r.min)/(r.max-r.min)+'%')
let visemes=false
function tiles(){
 $('tiles').replaceChildren()
 for(const [i,name] of (visemes?['Ah','Oh','Ee','F V','M B P','L T']:['Smile','Grin','Wink','Laugh','Surprise','Pout']).entries()){
 const b=document.createElement('button');b.className='tile';b.dataset.pose=name
 b.innerHTML='<div><img alt="" src="p'+(visemes?i+7:i)+'.webp"><i>'+svg('check')+'</i></div>'+name.replaceAll(' ',' / ')
 b.onclick=()=>select(name);$('tiles').append(b)
}
}
tiles()
function select(name){
 endReel()
 if(sound.paused&&sound.currentTime)stopVoice()
 chosen=name;pressed($('neutral'),name==='Neutral')
 for(let b of $('tiles').children)pressed(b,b.dataset.pose===chosen)
 dirty=true
}
select('Neutral')
$('neutral').onclick=()=>{stopVoice();select('Neutral')}
const poseKeys=Object.keys(poses).map(n=>'Pose '+n).filter(n=>poses[n.slice(5)][n])
const speechKeys=['Pose Ah','Pose Ee','Pose Oh','Pose F V']
const expressionKeys=poseKeys.filter(k=>!speechKeys.includes(k))
const eyeControl=$('eyeMotion')
function updateEyeMotion(){
 $('eyeLevel').textContent=eyeControl.value+'%'
 range(eyeControl)
 dirty=true
}
eyeControl.oninput=updateEyeMotion
updateEyeMotion()

// A short, centered average eases changes between sounds without delaying
// articulation. It gives the same eye pose when playing or seeking.
function speechEyes(pose,curves,index){
 const mix=pose.speechMix||0
 const held=expressionKeys.reduce((sum,n)=>sum+(pose[n]||0),0)
 const gain=Number(eyeControl.value)/100
 const weights={}
 for(const name of speechKeys){
  const direct=pose[name]||0
  let target=direct
  if(mix){
   let sum=0,total=0
   for(let offset=-6;offset<=6;offset++){
    const sample=curves[index+offset]
    if(!sample)continue
    const w=7-Math.abs(offset)
    sum+=w*(sample[name]||0)
    total+=w
   }
   target=sum/Math.max(1,total)*Math.max(0,1-held)
  }
  weights[name]=gain*(direct+mix*(target-direct))
 }
 pose.speechEyes=weights
}
$('power').oninput=()=>{endReel();$('amount').textContent=$('power').value+'%';range($('power'));dirty=true}
const time=t=>Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0')
function stopVoice(){sound.pause();sound.currentTime=0;progress();dirty=true}
$('stop').onclick=stopVoice
function progress(){
 $('stop').hidden=sound.paused&&!sound.currentTime
 let t=sound.currentTime,f=t/clips[line.value].dur
 $('now').textContent=time(t);wave.setAttribute('aria-valuenow',Math.round(f*100))
 Array.from(wave.children).forEach((b,i)=>b.classList.toggle('played',i<f*wave.childElementCount))
}
function pick(){
 endReel()
 error('');sound.pause();const c=clips[line.value]
 sound.src=c.url||line.value+'.wav';sound.load();$('end').textContent=time(c.dur)
 wave.replaceChildren()
 for(let i=0;i<80;i+=2){
  let b=document.createElement('b');b.style.setProperty('--h',Math.max(8,Math.max(c.peaks[i],c.peaks[i+1])*0.88)+'%');wave.append(b)
 }
 progress()
}
clips.forEach((c,i)=>line.add(new Option(c.text,i)))
line.onchange=pick;pick()
function playing(v){
 $('stop').hidden=!v&&!sound.currentTime
 $('play').innerHTML=svg(v?'pause':'play');label($('play'),v?'Pause voice':'Play voice');dirty=true
}
sound.onplay=()=>playing(true);sound.onpause=()=>playing(false)
sound.onended=()=>{sound.currentTime=0;progress();dirty=true}
sound.ontimeupdate=progress;sound.onerror=()=>error('This audio could not be played. Try a WAV or MP3 file.')
$('play').onclick=async()=>{endReel();if(!sound.paused)return sound.pause();try{await sound.play()}catch{error('Playback failed. Try a different clip.')}}
function seek(e){
 endReel()
 const r=wave.getBoundingClientRect();sound.currentTime=Math.min(1,Math.max(0,(e.clientX-r.left)/r.width))*clips[line.value].dur;dirty=true;progress()
}
wave.onpointerdown=e=>{wave.setPointerCapture(e.pointerId);seek(e)}
wave.onpointermove=e=>{if(wave.hasPointerCapture(e.pointerId))seek(e)}
wave.onkeydown=e=>{if(['ArrowRight','ArrowLeft'].includes(e.key)){endReel();e.preventDefault();sound.currentTime=Math.max(0,sound.currentTime+(e.key==='ArrowRight'?.15:-.15));dirty=true;progress()}}
$('upload').onclick=()=>$('file').click()
$('file').onchange=async e=>{
 const file=e.target.files[0];if(!file)return
 endReel();e.target.value='';sound.pause()
 if(file.size>60*1024*1024)return error('Please choose audio smaller than 60 MB.')
 let ctx
 try{
  ctx=new AudioContext({sampleRate:16000})
  const buffer=await ctx.decodeAudioData(await file.arrayBuffer()),data=buffer.getChannelData(0)
  const energy=[],high=[];let max=0
  for(let f=0;f<buffer.duration*60;f++){
   const s=Math.floor(f*buffer.sampleRate/60),end=Math.min(data.length,s+buffer.sampleRate*.035)
   let pow=0,dif=0
   for(let i=s+1;i<end;i++){pow+=data[i]**2;dif+=(data[i]-data[i-1])**2}
   const rms=Math.sqrt(pow/(end-s));energy.push(rms);max=Math.max(max,rms);high.push(Math.sqrt(dif/(pow+.00001)))
  }
  if(!max)throw Error()
  const curves=energy.map((v,i)=>{
   const a=Math.min(1,Math.max(0,(v/max-.024)*1.5)**.68)
   const h=Math.min(1,high[i]*1.32)
   const round=Math.max(0,1-3*h),air=Math.min(1,h*1.5),level=Math.min(1,1.3*a)
   const weights=[a*(1-air)*(1-round),air*.68,round*(1-air),air*.32]
   const sum=weights.reduce((s,v)=>s+v,0)||1
   const frame={'Jaw Open':0}
   speechKeys.forEach((k,j)=>{
    frame[k]=level*weights[j]/sum
    frame['Jaw Open']+=frame[k]*poses[k.slice(5)]['Jaw Open']
   })
   return frame
  })
  const peaks=Array.from({length:80},(_,i)=>{
   let val=0;for(let j=Math.floor(i*energy.length/80);j<(i+1)*energy.length/80;j++)val=Math.max(val,energy[j]);return 100*Math.sqrt(val/max)
  })
  if(clips[3]){URL.revokeObjectURL(clips[3].url);line.remove(3)}
  clips[3]={curves,peaks,dur:buffer.duration,url:URL.createObjectURL(file)}
  line.add(new Option(file.name,3));line.value='3';pick()
 }catch{error('Choose a playable audio file with sound, such as an MP3 or WAV.')}finally{ctx?.close()}
}
const {render,names:allKeys,view,reel,duration,smile}=await rigPromise.catch(e=>{error('The rig could not load. Refresh in a current browser.');throw e})
const names=[...new Set(['Jaw Open','Lip Part',...poseKeys,...allKeys])]
$('play').disabled=false;$('reel').disabled=false
// The portrait take owns all facial movement, including the eye timing.
// Pausing holds the sampled 3D pose while orbit and zoom stay available.
const frame=$('frame'),toggle=$('toggleSmile')
frame.max=smile.frameCount-1
$('startSmile').disabled=false
function showSmileTime(){
 const i=Math.min(+frame.max,Math.round(take.t*smile.fps))
 frame.value=i
 frame.setAttribute('aria-valuetext','Frame '+i+' of '+frame.max)
 range(frame)
 $('elapsed').textContent=take.t.toFixed(2)+' s'
}
function buttonState(){
 const done=!take.running&&take.t>=Number(frame.max)/smile.fps
 toggle.innerHTML=svg(done?'reset':take.running?'pause':'play')
 label(toggle,done?'Replay smile':take.running?'Pause smile':'Resume smile')
}
function startSmile(pausedFrame=null){
 endReel()
 stopVoice()
 if(view.teeth)$('teeth').click()
 spin(false)
 pressed($('neutral'),false)
 for(const b of $('tiles').children)pressed(b,false)
 $('takes').hidden=true
 $('timeline').hidden=false
 $('hint').style.opacity=0
 take={t:Math.min(+frame.max,Math.max(0,pausedFrame||0))/smile.fps,running:pausedFrame===null,start:null}
 buttonState()
 showSmileTime()
 dirty=true
}
$('startSmile').onclick=()=>{startSmile();toggle.focus({preventScroll:true})}
toggle.onclick=()=>{
 if(!take.running&&take.t>=Number(frame.max)/smile.fps)take.t=0
 take.running=!take.running
 take.start=null
 buttonState()
 dirty=true
}
frame.oninput=()=>{
 take.running=false
 take.t=Number(frame.value)/smile.fps
 take.start=null
 buttonState()
 showSmileTime()
 dirty=true
}
$('exitSmile').onclick=()=>{endReel();$('startSmile').focus({preventScroll:true})}
function endReel(){
 if(take){
  take=null
  $('timeline').hidden=true
  pressed($('neutral'),chosen==='Neutral')
  for(const b of $('tiles').children)pressed(b,b.dataset.pose===chosen)
  $('takes').hidden=false
  dirty=true
 }
 if(reelStart===null)return
 reelStart=null;dirty=true
 reelVoice.pause();reelVoice.currentTime=0
 $('reel').innerHTML=svg('play')+'Play reel'
}
$('reel').onclick=()=>{
 if(reelStart!==null){endReel();return}
 stopVoice();spin(false)
 if(!reelVoice)reelVoice=new Audio('0.wav')
 reelStart=performance.now()
 reelVoice.play().catch(()=>error('Could not start the voice track.'))
 $('reel').innerHTML=svg('stop')+'Stop reel'
 $('hint').style.opacity=0
}

function setZoom(n){
 view.zoom=Math.max(1,Math.min(2.5,n));$('level').textContent=Math.round(view.zoom*100)+'%'
 $('minus').disabled=view.zoom<=1;$('plus').disabled=view.zoom>=2.5
 canvas.style.cursor='grab';dirty=true
}
setZoom(1)
$('plus').onclick=()=>setZoom(view.zoom+.25);$('minus').onclick=()=>setZoom(view.zoom-.25)
function spin(v){view.spin=v;pressed($('spin'),v);dirty=true}
$('center').onclick=()=>{view.yaw=view.tilt=0;spin(false);setZoom(1)}
$('light').onclick=()=>{view.light=(view.light+1)%3;stage.dataset.light=view.light;dirty=true}
$('spin').onclick=()=>{spin(!view.spin);$('hint').style.opacity=0}
const tilt=v=>Math.max(-.74,Math.min(.74,v))
canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId);spin(false);drag=[e.clientX,e.clientY,view.yaw,view.tilt];canvas.style.cursor='grabbing';$('hint').style.opacity=0}
canvas.onpointermove=e=>{if(drag){view.yaw=drag[2]+(e.clientX-drag[0])*.008;view.tilt=tilt(drag[3]-(e.clientY-drag[1])*.006);dirty=true}}
canvas.onlostpointercapture=()=>{drag=null;setZoom(view.zoom)}
canvas.onkeydown=e=>{if(!e.key.startsWith('Arrow'))return;e.preventDefault();spin(false);view.yaw+=e.key==='ArrowLeft'?-.15:e.key==='ArrowRight'?.15:0;view.tilt=tilt(view.tilt+(e.key==='ArrowUp'?.09:e.key==='ArrowDown'?-.09:0));dirty=true}
setTimeout(()=>$('hint').style.opacity=0,5200)
let oldView
$('teeth').onclick=()=>{
 view.teeth=!view.teeth;pressed($('teeth'),view.teeth)
 if(view.teeth){
  oldView={yaw:view.yaw,tilt:view.tilt,zoom:view.zoom}
  spin(false);view.yaw=.91;view.tilt=0;setZoom(1)
 }else{
  Object.assign(view,oldView);setZoom(view.zoom)
 }
 $('wire').disabled=view.teeth
 $('hint').style.opacity=0;dirty=true
}
$('wire').onclick=()=>{view.wire=!view.wire;pressed($('wire'),view.wire);dirty=true}
$('full').onclick=()=>{
 let expanded=stage.classList.toggle('large')
 label($('full'),expanded?'Exit expanded view':'Expand view');$('full').innerHTML=svg(expanded?'shrink':'expand');dirty=true
}
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&stage.classList.contains('large'))$('full').click()})
new ResizeObserver(()=>dirty=true).observe(canvas)
function basePose(){return Object.fromEntries(names.map(n=>[n,custom?(manual[n]||0):(poses[chosen][n]||0)*$('power').value/100]))}
const inputs={}
function sync(){
 endReel()
 for(const [n,r] of Object.entries(inputs)){
  const f=manual[n]||0
  r.value=n==='Jaw Open'?+(12*f).toFixed(2):Math.round(100*(n==='Lip Part'?1-f:f))
  range(r);r.previousElementSibling.lastElementChild.textContent=r.value+(n==='Jaw Open'?'°':'%')
 }
 dirty=true
}
for(const [i,n] of names.entries()){
 const row=document.createElement('div')
 row.innerHTML='<label class="row" for="key'+i+'">'+(n==='F V'?'F / V':n==='Lip Part'?'Lips Meet':n)+'<output></output></label><input id="key'+i+'" type="range" min="'+0+'" max="100">'
 const r=inputs[n]=row.lastElementChild
 if(n==='Jaw Open'){r.max=12;r.step=.1}
 r.oninput=()=>{
  if(!sound.paused||sound.currentTime)stopVoice()
  manual[n]=n==='Jaw Open'?+r.value/12:n==='Lip Part'?1-r.value/100:+r.value/100
  if(poseKeys.includes(n)){
   // Keep pose interpolation convex so two full-strength smiles cannot stack.
   const others=poseKeys.filter(k=>k!==n),sum=others.reduce((s,k)=>s+(manual[k]||0),0)
   if(sum>1-manual[n])for(const k of others)manual[k]=(manual[k]||0)*(1-manual[n])/sum
   manual['Jaw Open']=poseKeys.reduce((s,k)=>s+(manual[k]||0)*(poses[k.slice(5)]['Jaw Open']||0),0)
  }
  // Prevent eyelids crossing, even with a wink or a squint.
  if(n==='Squint'||n==='Eyes Wide'){manual['Blink R']=manual['Blink L']=0;manual[n==='Squint'?'Eyes Wide':'Squint']=0}
  if(n.startsWith('Blink'))manual['Eyes Wide']=manual.Squint=0
  sync()
 }
 $('sliders').append(row)
}
function tab(v,speech=false){
 endReel()
 if(v===custom&&visemes===speech)return
 if(!v&&visemes!==speech){visemes=speech;tiles();select(speech?'Ah':'Neutral')}
 if(v)manual=basePose()
 custom=v;pressed($('tune'),v);pressed($('presets'),!v&&!visemes);pressed($('speech'),!v&&visemes);$('custom').hidden=!v;$('express').hidden=v;sync()
}
$('speech').onclick=()=>tab(false,true);$('tune').onclick=()=>tab(true,visemes);$('presets').onclick=()=>tab(false)
$('reset').onclick=()=>{manual={};eyeControl.value=eyeControl.defaultValue;updateEyeMotion();sync()};$('motion').onchange=()=>dirty=true
// Use a fixed camera and a still pose for direct comparison links.
const params=new URLSearchParams(globalThis.location?.search)
const profile=params.get('profile')
const eyes=params.get('eyes')
const requested=profile||eyes||params.get('voice')
const speechPose=['Ah','Oh','Ee','FV'].includes(requested)
const eyeStudy=eyes&&['Smile','Grin','Wink','Laugh','Surprise','Pout','Ah','Oh','Ee','FV'].includes(requested)
if(speechPose||eyeStudy||profile==='Grin'||profile==='Laugh'){
 if(speechPose)tab(false,true)
 select(requested==='FV'?'F V':requested)
 current=basePose()
 if(profile)view.yaw=-Math.PI/2
 setZoom(profile?1.5:eyeStudy?2.25:1.75)
 $('motion').checked=false
}
// A still expression view for checking the cheek and lip corners in profile.
if(['Smile','Grin','Laugh','Ee','Ah','F V'].includes(params.get('pose'))){
 const poseName=params.get('pose')
 if(['Ee','Ah','F V'].includes(poseName))tab(false,true)
 select(poseName)
 current=basePose()
 view.yaw=Math.min(90,Math.max(-90,Number(params.get('angle'))||0))*Math.PI/180
 setZoom(1.75)
 $('motion').checked=false
}else if(params.get('smile')==='1'){
 // A full bust view keeps the hair tips and collar visible while scrubbing.
 if(params.has('angle')){
  view.yaw=Math.min(180,Math.max(-180,Number(params.get('angle'))||0))*Math.PI/180
  setZoom(1)
 }else setZoom(stage.clientWidth<460?1.1:1.2)
 const index=params.get('frame')
 startSmile(index!==null&&Number.isFinite(+index)?Math.round(+index):null)
}
let speechMix=0
let start=performance.now(),nextBlink=3.8,lastMotion=-1
function animate(ms){
 requestAnimationFrame(animate)
 const idle=$('motion').checked,playing=!sound.paused
 if(take){
  if(!take.running&&!dirty&&!view.spin)return
  if(take.running){
   if(take.start===null)take.start=ms-1000*take.t
   take.t=Math.min(smile.duration,Math.max(0,(ms-take.start)/1000))
   if(take.t>=smile.duration){take.running=false;buttonState()}
  }
  if(view.spin)view.yaw+=.43*Math.min(.12,(ms-last)/1000)
  last=ms
  dirty=false
  showSmileTime()
  const pose=smile.sample(take.t)
  $('degrees').textContent=(pose['Jaw Open']*12).toFixed(1)+'°'
  render(pose)
  return
 }
 if(reelStart!==null){
  const t=Math.max(0,(ms-reelStart)/1000)
  if(t<=duration){
   if(view.spin)view.yaw+=.43*Math.min(.12,(ms-last)/1000)
   last=ms;const fr=reel(t);speechEyes(fr);$('degrees').textContent=(fr['Jaw Open']*12).toFixed(1)+'°';render(fr);return
  }
  endReel()
 }
 if(!dirty&&!idle&&!playing&&!view.spin)return
 const t=(ms-start)/1000
 if(!dirty && ms-last<(playing||Math.abs(t-nextBlink)<.2?14:32))return
 let dt=Math.min(.12,(ms-last)/1000);last=ms
 const goal=basePose(),pose={}
 dirty=false
 let moving=playing||(!sound.ended&&sound.currentTime>0)
 const clip=clips[line.value]
 const sampleIndex=Math.min(clip.curves.length-1,Math.floor(sound.currentTime*60))
 if(moving){
  const c=clip.curves[sampleIndex]||{}
  for(const n of [...speechKeys,'Jaw Open','Lip Part','Pucker','Teeth Show','Lip Press','Stretch','F V','Frown','Tongue Up','Smile L','Smile R'])goal[n]=goal[n]*(n.startsWith('Smile')?.42:0)+(c[n]||0)
  progress()
 }
 for(const n of names){
  const diff=goal[n]-(current[n]||0)
  current[n]=Math.abs(diff)<.001?goal[n]:goal[n]-diff*Math.exp(-dt*(moving?55:16))
  if(Math.abs(diff)>.001)dirty=true
  pose[n]=current[n]
 }
 const targetMix=moving?1:0
 speechMix=targetMix+(speechMix-targetMix)*Math.exp(-dt*(moving?55:16))
 if(Math.abs(speechMix-targetMix)>.001)dirty=true
 else speechMix=targetMix
 pose.speechMix=speechMix
 speechEyes(pose,clip.curves,sampleIndex)
 if(idle){
  pose.breath=.78*Math.sin(t*1.97)
  pose.turn=.042*Math.sin(t*1.5)+(moving?.068*Math.sin(3*sound.currentTime):0)
  pose.nod=.013*Math.cos(t*1.77)+(moving?.028*Math.cos(6*sound.currentTime):0)
  pose.roll=.022*Math.sin(t*1.18)
  pose['Hair Sway']+=.14*(1+Math.sin(t*1.5))
  pose['Gaze Left']+=.12*Math.max(0,Math.tanh(4*Math.sin(t*1.5)))
  pose['Gaze Right']+=.1*Math.max(0,-Math.tanh(4*Math.sin(t*1.5)))
  pose['Ear R']+=.29*Math.pow(Math.max(0,Math.cos(t*1.12+2)),55)
  if(t>nextBlink+.22)nextBlink=t+3.6+Math.random()*2.4
  const blink=Math.max(0,1-Math.abs(t-nextBlink)/(t<nextBlink?.097:.149))
  if(blink>0){
   pose.Squint*=1-blink;pose['Eyes Wide']*=1-blink
   for(const n of ['Blink L','Blink R'])pose[n]+=(1-pose[n])*blink
  }
 }
 if(view.spin)view.yaw+=.43*dt
 $('degrees').textContent=((pose['Jaw Open']||0)*12).toFixed(1)+'°'
 render(pose)
}
requestAnimationFrame(animate)
