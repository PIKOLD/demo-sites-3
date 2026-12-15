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

function build({open,edge}){
 height=3.7;width=3.68;pitch=.12;aim=1.12;target=-.44
 const alloy=mat([0xc6c8c8,0x151618,0xfebd5a][edge],.82,.31)
 ground(4,2);box(3.35,.06,2,0,.03,0,mat(0xd0a378,.02,.65,{map:grain}))
 for(let side of [-1,1]){box(1,2.61,.2,side*1.058,1.365,-.1,0xd6c9b7);box(.038,2.25,.18,side*.55,1.185,-.074,alloy)}
 box(1.12,.36,.2,0,2.49,-.1,0xd6c9b7);box(1.12,.034,.18,0,2.315,-.074,alloy)
 const door=group(-.525,.075,.006)
 box(1.055,2.215,.072,.528,1.108,-.035,alloy,door);box(1.015,2.18,.074,.527,1.108,-.035,0xe1d6c5,door)
 box(.057,.165,.015,.918,1.04,.01,alloy,door);box(.042,.042,.11,.92,1.07,.06,alloy,door);box(.18,.036,.036,.85,1.07,.103,alloy,door)
 door.rotation.y=open?-.94:0
}
