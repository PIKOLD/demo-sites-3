import * as T from '../lib/three.module.js'
const host=document.querySelector('.model'),renderer=new T.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true,powerPreference:'low-power'}),scene=new T.Scene(),cam=new T.PerspectiveCamera(28,1,.05,90),root=new T.Group(),canvas=renderer.domElement
renderer.setPixelRatio(Math.min(devicePixelRatio,1.75))
renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap
renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.07
host.append(canvas);scene.add(root)
canvas.setAttribute('aria-label',host.getAttribute('aria-label'))
const key=new T.DirectionalLight(0xffebd8,2.5)
key.position.set(-4,7,4);key.castShadow=true;key.shadow.mapSize.set(1024,1024);Object.assign(key.shadow.camera,{left:-3,right:3,top:3,bottom:-3,near:.2,far:18});key.shadow.normalBias=.008;key.shadow.bias=-.0004
const hemi=new T.HemisphereLight(0xf7faff,0xf4ded3,1.65)
scene.add(key,hemi)
function texture(w,h,paint){let c=document.createElement('canvas');c.width=w;c.height=h;paint(c.getContext('2d'),w,h);let tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;return tex}
const env=texture(1024,512,(c,w,h)=>{c.fillStyle='#544a48';c.fillRect(0,0,w,h);c.fillStyle='#aaa69b';c.fillRect(0,0,w,h/2);for(let x of [100,255,270,285,500,740]){c.fillStyle='#fff';c.fillRect(x,85,x==500?150:x<300&&x>200?10:65,240)}c.fillStyle='#24292c';c.fillRect(330,0,90,480)})
env.mapping=T.EquirectangularReflectionMapping;scene.environment=env;scene.environmentIntensity=.75
const grain=texture(384,768,(c,w,h)=>{c.fillStyle='#edddc4';c.fillRect(0,0,w,h);for(let i=0;i<2300;i++){let x=Math.random()*w,y=Math.random()*h;c.strokeStyle='rgba(90,46,11,'+Math.random()*.16+')';c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+Math.random()*12-6,y+120,x,y+Math.random()*640);c.stroke()}})
const shadow=texture(256,256,c=>{let g=c.createRadialGradient(128,128,0,128,128,128);g.addColorStop(0,'#120702bf');g.addColorStop(.54,'#160d0555');g.addColorStop(1,'#0000');c.fillStyle=g;c.fillRect(0,0,256,256)})
function mat(color,metalness=.04,roughness=.47,opts={}){return new T.MeshStandardMaterial({color,metalness,roughness,...opts})}
function add(geo,m,x,y,z,g=root){let o=new T.Mesh(geo,m.isMaterial?m:mat(m));o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;g.add(o);return o}
function group(x=0,y=0,z=0,g=root){let a=new T.Group();a.position.set(x,y,z);g.add(a);return a}
function box(w,h,d,x,y,z,m,g){return add(new T.BoxGeometry(w,h,d),m,x,y,z,g)}
function cyl(r,h,x,y,z,m,g){return add(new T.CylinderGeometry(r,r,h,56),m,x,y,z,g)}
function lathe(p,m,x=0,y=0,z=0,g=root){return add(new T.LatheGeometry(p.map(q=>new T.Vector2(...q)),100),m,x,y,z,g)}
function ground(w,d){let o=add(new T.PlaneGeometry(w,d),new T.MeshBasicMaterial({map:shadow,transparent:true,depthWrite:false}),0,.001,0);o.rotation.x=-Math.PI/2;o.castShadow=false
 let f=add(new T.PlaneGeometry(16,16),new T.ShadowMaterial({opacity:.13}),0,0,0);f.rotation.x=-Math.PI/2;f.castShadow=false}
let built=false,aim=0,width=3,height=3,pitch=.18,angle=-.52,target=-.27,anim,raf,active=false,dirty=true
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches
function frame(ms){
 raf=0;if(!active)return
 let diff=target-angle
 angle+=diff*(reduce?1:.13)
 root.rotation.y=angle
 const topBar=host.parentElement.querySelector('.shutter'),tight=host.clientHeight<460
 let z=Math.max(width/cam.aspect,height*(tight?(topBar?1.23:1.13):1))*2.08
 let center=aim+(tight&&topBar ? .18:0)
 cam.position.set(0,center+z*Math.sin(pitch),z*Math.cos(pitch));cam.lookAt(0,center,0)
 if(anim)anim(ms/1000)
 renderer.render(scene,cam)
 host.classList.add('ready')
 if(Math.abs(diff)>.0005||(anim&&!reduce))tick()
}
function tick(){if(!raf)raf=requestAnimationFrame(frame)}
new ResizeObserver(()=>{let w=host.clientWidth,h=host.clientHeight;renderer.setSize(w,h);cam.aspect=w/h;cam.updateProjectionMatrix();tick()}).observe(host)
const poster=new Image()
poster.alt='';poster.className='rest'
host.append(poster)
new IntersectionObserver(([e])=>{
 active=e.isIntersecting
 if(active){host.classList.remove('idle');tick()}
 else if(host.classList.contains('ready')){
  poster.src=canvas.toDataURL('image/webp',.91)
  host.classList.add('idle')
 }
},{rootMargin:'80px'}).observe(host)
canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();host.classList.remove('ready','idle');host.classList.add('static')})
canvas.addEventListener('webglcontextrestored',()=>{host.classList.remove('static');tick()})
let drag
canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId);drag=[e.clientX,target]}
canvas.onlostpointercapture=()=>drag=null
canvas.onpointermove=e=>{if(drag){target=drag[1]+(e.clientX-drag[0])*.013;tick()}}
host.querySelectorAll('[data-spin]').forEach(b=>b.onclick=()=>{target+=Number(b.dataset.spin)*.55;tick()})
export function redraw(s){
 root.traverse(o=>{o.geometry?.dispose();o.material?.dispose()});const previous=target;root.clear();anim=null;build(s);if(!built){angle=target-(reduce?0:.38);built=true}else target=previous;tick()
}

function build({bowl=0,metal=0}){
 const brass=mat([0xeab676,0xcdd0d3,0x393532][metal],.94,.21)
 height=bowl?3.65:2.65;width=bowl?2.75:3.6;pitch=.32;aim=bowl?1.22:.75;target=-.48
 if(!bowl){
 ground(4,2);box(2.85,.43,1.55,0,.235,0,mat(0xae8058,.04,.5,{map:grain}));box(3,.14,1.64,0,.51,0,0xf9eedf)
 lathe([[0,.55],[.73,.56],[.755,.78],[.739,.79],[.695,.78],[.675,.61],[.24,.6],[0,.6]],mat(0x253030,.46,.29),-.26,0,.02)
 cyl(.679,.023,-.26,.611,.02,0xeee8dc);cyl(.077,.02,-.26,.63,.02,brass)
 }else{
 ground(2.6,1.8)
 const glass=mat(0x9a3f20,.38,.16,{transparent:true,opacity:.88,side:T.DoubleSide})
 cyl(.44,1.72,0,.86,0,glass)
 lathe([[0,1.64],[.72,1.65],[.765,1.7],[.78,2.08],[.757,2.09],[.74,2.08],[.69,1.77],[0,1.72]],glass)
 cyl(.082,.04,0,1.75,0,brass)
 }
 const x=bowl?.86:.72,y=bowl?2.48:1.32,z=-.28,base=bowl?0:.58
 cyl(.064,y-base,x,(y+base)/2,z,brass);cyl(.1,.04,x,base+.02,z,brass)
 let tap=group(x,y-.025,z);tap.rotation.y=.4
 cyl(.045,.64,-.31,0,0,brass,tap).rotation.z=Math.PI/2
 cyl(.045,.138,-.604,-.035,0,brass,tap)
 cyl(.022,.28,.013,.082,0,brass,tap).rotation.z=-.69
}
