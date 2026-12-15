import * as T from '../lib/three.module.js'
const el=document.querySelector('.model'),pi=Math.PI,reduce=matchMedia('(prefers-reduced-motion: reduce)').matches
const watch=new IntersectionObserver(entries=>{if(entries[0].isIntersecting){watch.disconnect();mount()}},{rootMargin:'280px'})
watch.observe(el)
function mount(){
 const cvs=document.createElement('canvas'),gl=cvs.getContext('webgl2',{alpha:true,antialias:true})
 if(!gl){el.removeAttribute('tabindex');el.removeAttribute('aria-label');el.classList.add('flat');return}
 const renderer=new T.WebGLRenderer({canvas:cvs,context:gl,antialias:true,alpha:true})
 renderer.setPixelRatio(Math.min(devicePixelRatio,1.7));el.append(cvs)
 const world=new T.Scene(),cam=new T.PerspectiveCamera(32,1,.1,90),root=new T.Group()
 world.add(root)
 const env=document.createElement('canvas');env.width=1024;env.height=512
 const g=env.getContext('2d'),grad=g.createLinearGradient(0,0,0,512)
 ;['#ffffff','#8595ab','#f5f2ed','#191a21','#c9a592'].forEach((s,i)=>grad.addColorStop(i*.25,s))
 g.fillStyle=grad;g.fillRect(0,0,1024,512)
 for(let n=0;n<8;n++){g.fillStyle=n%2?'#ffffff':'#17181c';g.fillRect(n*140,100,35+n*4,220)}
 const tex=new T.CanvasTexture(env);tex.mapping=T.EquirectangularReflectionMapping;tex.colorSpace=T.SRGBColorSpace;world.environment=tex
 world.add(new T.HemisphereLight(0xfffaff,0xafa8a2,1.08))
 function light(x,y,z,c,p){const l=new T.DirectionalLight(c,p);l.position.set(x,y,z);world.add(l)}
 light(3,6,4,0xfff2da,2.15);light(-5,3,-2,0xc4deff,2.8)
 const mat=(color,metalness=.07,roughness=.55)=>new T.MeshStandardMaterial({color,metalness,roughness,side:T.DoubleSide})
 function mesh(geo,m,x=0,y=0,z=0,parent=root){const o=new T.Mesh(geo,m.isMaterial?m:mat(m));o.position.set(x,y,z);parent.add(o);return o}
 const box=(w,h,d,...args)=>mesh(new T.BoxGeometry(w,h,d),...args),
 cyl=(t,b,h,...args)=>mesh(new T.CylinderGeometry(t,b,h,64),...args),
 ball=(r,...args)=>mesh(new T.SphereGeometry(r,48,28),...args),
 hoop=(r,t,...args)=>mesh(new T.TorusGeometry(r,t,12,96),...args),
 pipe=(path,r,m,parent=root)=>mesh(new T.TubeGeometry(new T.CatmullRomCurve3(path.map(p=>new T.Vector3(...p))),42,r,8,false),m,0,0,0,parent)
 let pitch=.22,yaw=-.38,range=9,motion=()=>{}
 // shape
 const parts=build({T,root,mesh,mat,box,cyl,ball,hoop,pipe,world,el})
 ;({pitch,yaw,range,motion}=Object.assign({pitch,yaw,range,motion},parts))
 const resize=()=>{const w=el.clientWidth,h=el.clientHeight
 if(!w||!h)return
 renderer.setSize(w,h,false);cam.aspect=w/h;cam.position.set(0,0,range*Math.max(1,1.14/cam.aspect));cam.updateProjectionMatrix()}
 new ResizeObserver(resize).observe(el);resize()
 let drag,theta=yaw,active=false,time=0,last=0
 el.onpointerdown=e=>{drag=e.clientX;el.setPointerCapture(e.pointerId)}
 el.onpointermove=e=>{if(drag!=null){theta+=(e.clientX-drag)*.013;drag=e.clientX}}
 el.onlostpointercapture=()=>drag=null
 el.onkeydown=e=>{if(['ArrowRight','ArrowLeft'].includes(e.key)){e.preventDefault();theta+=e.key==='ArrowRight'?.4:-.4}}
 let paused=reduce,dirty=true
 const motionControl=document.createElement('button')
 motionControl.className='playback'
 function showControl(){
   motionControl.innerHTML='<svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20" aria-hidden="true"><path d="'+(paused?'M7 4L20 12L7 20Z':'M6 4h4v16H6zM15 4h4v16h-4z')+'"/></svg>'
   motionControl.setAttribute('aria-label',paused?'Включить анимацию':'Приостановить анимацию')
 }
 motionControl.onpointerdown=e=>e.stopPropagation()
 motionControl.onclick=()=>{paused=!paused;showControl()}
 el.append(motionControl);showControl()
 document.addEventListener('input',()=>dirty=true)
 new ResizeObserver(()=>dirty=true).observe(el)
 function draw(now){
  if(!active)return
  requestAnimationFrame(draw)
  if(now-last<31)return
  if(paused&&!dirty&&Math.abs(theta-yaw)<.001)return
  dirty=false
  if(!paused)time+=Math.min(50,now-last)*.001
  last=now
  yaw+=(theta-yaw)*(reduce?1:.16)
  root.rotation.set(pitch,yaw+.12*Math.sin(time*.7),0,'XYZ')
  motion(time)
  renderer.render(world,cam)
  el.classList.add('ready')
 }
 new IntersectionObserver(([e])=>{if(e.isIntersecting&&!active){active=true;requestAnimationFrame(draw)}else if(!e.isIntersecting)active=false}).observe(el)
}

function build({T,root,mesh,mat,box,cyl,hoop,ball,pipe}){
 const staves=[0xc77d36,0x9f5224,0xd3944c,0xb96224].map(c=>mat(c)),band=mat(0xe3bd75,.83,.22),bronze=mat(0xc5945a,.7,.23),oak=mat(0xd89347)
 const tub=new T.Group();root.add(tub);tub.position.set(-.35,-.26,0)
 for(let j=0;j<26;j++){
 const a=pi*j/13,stave=box(.311,2.3,.093,staves[j%4],1.32*Math.sin(a),0,1.32*Math.cos(a),tub)
 stave.rotation.set(0,a,0);stave.rotateX(-.021)
 }
 cyl(1.3,1.3,.09,0x643622,0,-1.11,0,tub)
 cyl(1.26,1.26,.07,mat(0x646949,.48,.07),0,.76,0,tub)
 for(let y of [-.81,.82]){
 const r=1.383-.021*y
 mesh(new T.CylinderGeometry(r,r,.188,64,1,true),band,0,y,0,tub)
 for(let j=0;j<12;j++)ball(.031,bronze,r*Math.sin(j*pi/6),y,r*Math.cos(j*pi/6),tub)
 }
 pipe([[-1.39,.84,0],[-1.58,.48,.85],[-1.26,-.31,1.32],[0,-.48,1.65],[1.26,-.31,1.32],[1.58,.48,.85],[1.39,.84,0]],.04,band,tub)
 cyl(.115,.115,.86,staves[1],0,-.48,1.65,tub).rotation.z=pi/2
 const ladle=new T.Group();tub.add(ladle);ladle.position.set(.25,1.03,.24);ladle.rotation.z=-.96
 cyl(.102,.072,2.52,oak,0,1.05,0,ladle)
 cyl(.12,.12,.09,band,0,2.16,0,ladle)
 mesh(new T.SphereGeometry(.42,36,24,0,pi*2,pi/2,pi/2),staves[2],0,-.2,.21,ladle)
 hoop(.42,.032,oak,0,-.2,.21,ladle).rotation.x=pi/2
 const spirals=[]
 for(let j=0;j<3;j++){
 const fog=mat(0xfff8e2);fog.transparent=true;fog.opacity=.69
 const o=pipe([[0,0,0],[.1,.26,0],[-.1,.53,0],[.06,.91,0]],.038,fog)
 o.position.set(-1.17+j*.42,1,j%2*.15);spirals.push(o)
 }
 return {pitch:.33,yaw:.22,range:9.25,motion:t=>{spirals.forEach((s,j)=>{s.position.y=1+.16*Math.sin(t*2+j);s.material.opacity=.62+.29*Math.cos(t*2+j)});ladle.rotation.z=-.96+.05*Math.sin(t)}}
}
