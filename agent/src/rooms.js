import * as T from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { load } from './store.js';

// Mira's rooms: small models with the light already baked into them (COLOR_0 = sqrt(light/4):
// red daylight, green lamplight, blue the glow of the lamps), so one model serves every hour.
const VIEW={room:'city',kitchen:'city',bedroom:'city',backyard:'patio',gym:'forest'};
// She stands on a rug in these rooms (its thickness, as in rooms.py), on the bare floor in the others.
const RUG={room:.012,bedroom:.012};
// Where the camera may go: clear of walls and tall furniture (x, z around Mira).
const FREE={
 room:[[-2.4,4.7],[3,4.7],[3,-1.6],[2.2,-1.75],[-1.2,-1.85],[-2.4,-.9]],
 kitchen:[[-2.4,4.7],[3,4.7],[3,1.2],[.4,-2.2],[-2.4,-2.2]],
 bedroom:[[-2.4,4.7],[3,4.7],[3,-.4],[.6,-1.9],[0,-2.5],[-1.4,-2.4],[-2.4,-.9]],
 gym:[[-2.4,4.7],[3,4.7],[3,-2.1],[-2.4,-2.1]],
 backyard:[[-5.8,6.6],[6.2,6.6],[6.2,-1.6],[2,-2.2],[-1.4,-2.2],[-5.8,.2]],
};
const HORIZON={city:.42,patio:.42,forest:.64};
// This view goes all the way round: flat LA to the left, downtown behind her, Mount San Antonio to the right.
const ROUND='patio';
const TIMES={ // light through the windows, light from the lamps, light on Mira, sky above the view
 morning:{day:[2.15,1.75,1.42],lamp:[.45,.3,.17],mira:[1,.97,.93],power:.97,sky:0xb9c3dc},
 day:{day:[1.95,1.98,2.02],lamp:[.12,.09,.06],mira:[1,1,1],power:1,sky:0x6db3e6},
 twilight:{day:[.62,.45,.6],lamp:[1.75,1.15,.68],mira:[1,.93,.93],power:.88,sky:0x4d4f86},
 night:{day:[.1,.14,.27],lamp:[1.9,1.26,.76],mira:[1,.94,.9],power:.78,sky:0x062a55},
};
const MOODS=[[1,1,1],[1.1,1,.86],[.62,.64,.78]]; // the page's studio, warm and night lighting
const vertex=`
attribute vec4 color;varying vec2 vUv;varying vec3 vLight;
void main(){vUv=uv;vLight=vec3(color.rg*color.rg*4.,color.b);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`;
const fragment=`
uniform sampler2D map;uniform vec3 tint,day,lamp,mood;varying vec2 vUv;varying vec3 vLight;
void main(){
 vec3 c=texture2D(map,vUv).rgb*tint*(vLight.r*day+vLight.g*lamp+vLight.b*(.25+lamp*1.3))*mood;
 c=mix(c,1.-.45*exp(-(c-.55)/.45),step(.55,c)); // soft highlights
 gl_FragColor=vec4(c,1.);
 #include <colorspace_fragment>
}`;

// The view melts into the sky at its top, and its treetops repeat below its lowest edge, so it has no end.
const DOWN=2;
const viewFragment=`
uniform sampler2D map;uniform vec3 sky,mood;uniform vec2 turn;uniform float top;varying vec2 vUv;
void main(){
 float y=vUv.y*float(${DOWN+1})-float(${DOWN});
 float at=y<0.?.24-abs(mod(-y,.48)-.24):y;
 vec3 c=texture2D(map,vec2(vUv.x*turn.x+turn.y,clamp(at,.004,.996))).rgb*mood*mix(1.,.5,smoothstep(0.,-.4,y));
 gl_FragColor=vec4(mix(c,sky,smoothstep(top,.995,y)),1.);
 #include <colorspace_fragment>
}`;

// Only the room she is in stays in memory: a headset can't hold them all.
function release(loaded){
 loaded.then(o=>{
  const free=t=>{t?.dispose();t?.source.data?.close?.()};
  if(o.isTexture)free(o);
  else o.traverse(m=>{if(m.isMesh){m.geometry.dispose();free(m.material.uniforms.map.value)}});
 }).catch(()=>{});
}
function keepOnly(cache,name){for(const [key,p] of cache)if(key!==name){cache.delete(key);release(p)}}

export function createRooms(scene,horizonHeight){
 const day={value:new T.Vector3()},lamp={value:new T.Vector3()},mood={value:new T.Vector3(1,1,1)};
 const models=new Map(),views=new Map(),loader=new GLTFLoader(),pictures=new T.TextureLoader();
 const url=file=>new URL('./rooms/'+file+'?v=3',import.meta.url).href;
 const state={mira:TIMES.day.mira,power:1};
 let free=null,ground=0,place='',tall=1,middle=0;
 // In VR the view goes with the visitor and is bigger, so it stays far away as they walk.
 const far=eye=>{
  const k=eye?3:1,y=eye?eye.y:0;
  outside.scale.set(k,k*tall,k);outside.position.set(eye?eye.x:0,y+(middle-y)*k,eye?eye.z:0);
 };
 let shown=null,wanted=0;
 // The view is a ring around the room: one full turn, or a quarter mirrored so it has no seam.
 const R=14,arc=R*Math.PI/2;
 const outside=new T.Mesh(new T.CylinderGeometry(R,R,1,72,1,true),new T.ShaderMaterial({side:T.BackSide,depthTest:false,depthWrite:false,
  uniforms:{map:{value:null},sky:{value:new T.Color()},mood,turn:{value:new T.Vector2()},top:{value:.72}},
  vertexShader:'varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:viewFragment}));
 outside.renderOrder=-10;outside.frustumCulled=false;outside.visible=false;scene.add(outside);
 function model(name){
  if(!models.has(name)){
   const p=load(url(name+'.glb')).then(r=>r.arrayBuffer()).then(b=>loader.parseAsync(b,'')).then(({scene:g})=>{
    g.traverse(o=>{
     if(!o.isMesh)return;
     const m=o.material;m.map.anisotropy=4;
     o.material=new T.ShaderMaterial({uniforms:{map:{value:m.map},tint:{value:m.color},day,lamp,mood},vertexShader:vertex,fragmentShader:fragment,side:m.side});
    });
    return g;
   });
   p.catch(()=>models.delete(name));models.set(name,p);
  }
  return models.get(name);
 }
 function view(name){
  if(!views.has(name)){
   const p=load(url('view-'+name+'.jpg')).then(r=>r.blob()).then(async b=>{
    const link=URL.createObjectURL(b);try{return await pictures.loadAsync(link)}finally{URL.revokeObjectURL(link)}
   }).then(t=>{
    t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;
    if(name.startsWith(ROUND)){t.wrapS=T.RepeatWrapping;t.userData.turn=[-1,1]}
    else{t.wrapS=T.MirroredRepeatWrapping;t.userData.turn=[-4,2.5]}
    return t;
   });
   p.catch(()=>views.delete(name));views.set(name,p);
  }
  return views.get(name);
 }
 return {
  state,
  async show(name,when){
   const turn=++wanted,out=VIEW[name],[room,picture]=await Promise.all([model(name),view(out+'-'+when)]);
   if(turn!==wanted)return; // another room was chosen while this one loaded
   if(shown!==room){if(shown)scene.remove(shown);scene.add(room);shown=room}
   free=FREE[name];place=name;ground=RUG[name]||0;
   const t=TIMES[when],h=arc*(out===ROUND?4:1)*picture.image.height/picture.image.width;
   day.value.set(...t.day);lamp.value.set(...t.lamp);state.mira=t.mira;state.power=t.power;
   const u=outside.material.uniforms;u.map.value=picture;u.turn.value.set(...picture.userData.turn);u.sky.value.set(t.sky);u.top.value=out==='forest'?.95:.72;
   tall=h*(DOWN+1);middle=horizonHeight+h*(.5-HORIZON[out])-h*DOWN/2;outside.visible=true;far(null);
   scene.background=new T.Color(t.sky);
   keepOnly(models,name);keepOnly(views,out+'-'+when);
  },
  // every room, and the views at this time of day
  files:when=>[...Object.keys(VIEW).map(name=>url(name+'.glb')),...new Set(Object.values(VIEW).map(v=>url('view-'+v+'-'+when+'.jpg')))],
  // height of the surface under Mira's feet
  get ground(){return ground},
  get name(){return place},
  // how far the camera can go from Mira in this direction
  reach(dx,dz){
   let far=Infinity;
   if(free)for(let i=0;i<free.length;i++){
    const [ax,az]=free[i],[bx,bz]=free[(i+1)%free.length],nx=az-bz,nz=bx-ax,along=dx*nx+dz*nz,edge=ax*nx+az*nz;
    if(along*edge>0)far=Math.min(far,edge/along);
   }
   return far;
  },
  mood(n){mood.value.set(...MOODS[n])},
  far,
 };
}
