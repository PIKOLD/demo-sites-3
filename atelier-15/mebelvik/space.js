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

function build({parts=1,finish=0,w=2140,slot0=0,slot1=2,slot2=1,slot3=0,closed=false}){
 const n=parts+2,W=w/1000,x0=-W/2,h=2.4,step=(W-.03)/n
 const wood=mat(0xc0905d,.03,.58,{map:grain}),color=[mat(0xeee1c9),wood,mat(0x767980)][finish],dark=mat(0x1f2529,.55,.31),white=mat(0xe4dbcb)
 width=(W+.61)*1.12;height=3.24;pitch=.21;aim=1.05;target=-.36
 ground(W*1.52,1.42)
 box(W-.1,.095,.49,0,.047,0,dark)
 box(W,h-.1,.025,0,1.25,-.29,wood)
 box(W,.035,.61,0,2.39,0,color)
 box(W,.035,.61,0,.105,0,color)
 for(let j=0;j<=n;j++)box(.028,2.28,.6,x0+.015+j*step,1.25,0,color)
 for(let j=0;j<n;j++){
 let x=x0+.015+step*(j+.5),v=[slot0,slot1,slot2,slot3][j],span=step-.034
 if(closed){
 box(step-.008,2.304,.032,x,1.25,.315,color)
 box(.017,.79,.048,x+(j%2?-1:1)*(step/2-.058),1.19,.352,dark);continue
 }
 box(span,.027,.57,x,1.96,0,color)
 const storage=(y,tint=0xa88460)=>{box(span*.68,.214,.38,x,y+.12,-.012,mat(tint));box(span*.7,.034,.4,x,y+.218,-.012,mat(tint));box(.074,.018,.006,x,y+.14,.18,dark)}
 if(j!==1)storage(1.98,j%2?0x737469:0xb39271)
 if(v===0){
 cyl(.016,span,x,1.845,0,dark).rotation.z=Math.PI/2
 for(let k=0;k<4;k++){
 const coat=group(x+(k-1.5)*span*.192,1.74,0)
 coat.rotation.y=.32
 let shirt=new T.Shape(),len=.84+.06*k
 shirt.moveTo(-.035,0)
 for(let [z,y]of [[.04,0],[.073,-.06],[.167,-.102],[.226,-.13],[.251,-.55],[.195,-.58],[.165,-.41],[.16,-len],[-.165,-len],[-.17,-.41],[-.201,-.58],[-.25,-.56],[-.22,-.13],[-.164,-.1],[-.065,-.06]])shirt.lineTo(z,y)
 const m=mat([0x293743,0xb95727,0xd2b177,0xede2cb][k])
 let o=add(new T.ExtrudeGeometry(shirt,{depth:Math.min(.056,span*.115),bevelSize:.012,bevelThickness:.01,bevelSegments:3}),m,0,0,0,coat);o.rotation.y=Math.PI/2
 cyl(.006,.11,0,.05,0,dark,coat)
 }
 box(span,.028,.54,x,.44,0,color);storage(.46,0x42484b)
 }else{
 if(v===2)for(let k=0;k<3;k++){box(span-.01,.259,.535,x,.26+.27*k,0,wood);box(span-.008,.257,.026,x,.26+.27*k,.269,color);box(Math.min(.22,.5*span),.016,.045,x,.3+.27*k,.299,dark)}
 let shelves=v===2?[.936,1.28,1.62]:[.48,.85,1.22,1.59]
 shelves.forEach((y,i)=>{
 box(span,.028,.56,x,y,0,color)
 if(i===0&&v===1)storage(y+.02,0xa55938)
 if((i===1||i===3)||(v===2&&i===0)){
 for(let k=0;k<3;k++)box(span*(.57-k*.01),.046,.31,x,.046+y+k*.048,.053,[0x324351,0xefdfc1,0xad6235][(k+i)%3]).rotation.y=.05*k
 }
 })
 }
 }
}
