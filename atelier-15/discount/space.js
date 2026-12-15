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
poster.src=host.querySelector('.fallback').src;host.append(poster)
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

function build({set:s,vanity}){
 const w=s?2.99:1.85,h=s?2.765:2.65,d=s?.575:.57,n=s?6:4,step=w/n,offset=vanity?-.51:0
 width=(w+(vanity?1.16:.45))*1.15;height=4.18;aim=1.09;pitch=.18;target=.29
 const finish=s?mat(0xc6ab94,.08,.51,{map:grain}):mat(0xd7cec2),handle=mat(s?0x2a2220:0xa5794b,.73,.34)
 ground(width*1.3,1.45);box(w-.02,h-.05,d-.03,offset,h/2,0,0x5e5045)
 box(w,h,.03,offset,h/2,-d/2,finish)
 for(let side of [-1,1])box(.023,h,d,offset+side*(w/2-.012),h/2,0,finish)
 for(let j=0;j<n;j++){
 let x=offset-w/2+step*(j+.5),side=j%2?-1:1
 box(step-.013,h-.5,.04,x,(h-.44)/2,.288,finish)
 box(step-.013,.462,.04,x,h-.234,.288,finish)
 box(.019,.67,.044,x+side*(step/2-.048),1.08,.33,handle)
 }
 if(vanity){
 let x=offset+w/2+.52
 box(.98,.19,.52,x,.75,.02,finish)
 for(let side of [-1,1])box(.48,.18,.024,x+side*.245,.75,.29,finish)
 box(.94,1.42,.044,x,1.56,-.247,mat(0xadc0c0,.88,.12))
 box(.97,1.44,.021,x,1.56,-.28,handle)
 cyl(.24,.42,x,.21,.52,mat(s?0x495044:0xc79687))
 }
}
