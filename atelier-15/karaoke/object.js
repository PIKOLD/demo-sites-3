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

function build({T,root,mesh,mat,cyl,box,ball,pipe,hoop,world}){
 const chrome=mat(0xded8cd,.94,.16),dark=mat(0x130e18,.4,.3),red=mat(0xff3134,.42,.22)
 const mic=new T.Group();root.add(mic);mic.position.y=.54;mic.rotation.x=.22
 mesh(new T.CapsuleGeometry(.735,1.19,16,48),dark,0,0,0,mic).scale.z=.85
 for(let j=-10;j<=10;j++){
 const r=.745*Math.sqrt(1-Math.pow(Math.max(0,.12*Math.abs(j)-.56)/.77,2))
 const ring=hoop(r,.037,chrome,0,.12*j,0,mic);ring.rotation.x=pi/2;ring.scale.y=.86
 }
 for(let s of [-1,1]){
 pipe([[0,-1.28,.2*s],[0,-1,.56*s],[0,.78,.64*s],[0,1.18,.41*s],[0,1.26,.15*s]],.074,chrome,mic)
 cyl(.17,.17,.31,chrome,.85*s,0,0).rotation.z=pi/2
 cyl(.11,.11,.06,red,1.03*s,0,0).rotation.z=pi/2
 }
 pipe([[-.94,.65,0],[-.94,-.7,0],[-.85,-.97,0],[0,-1.12,0],[.85,-.97,0],[.94,-.7,0],[.94,.65,0]],.079,chrome)
 cyl(.385,.385,.13,chrome,0,1.23,0,mic)
 box(.41,.32,.06,red,0,.09,.66,mic)
 for(let j=0;j<5;j++)box(.022,[.07,.16,.22,.13,.08][j],.015,0xffefe2,(j-2)*.058,.09,.7,mic)
 cyl(.16,.13,.43,chrome,0,-1.27);cyl(.09,.09,.6,dark,0,-1.74)
 cyl(.56,.66,.13,chrome,0,-2.03);cyl(.59,.62,.05,red,0,-2.13)
 const neon=new T.PointLight(0xff1747,34);neon.position.set(-2,0,1.5);world.add(neon)
 return {pitch:.08,range:9.3,motion:t=>{root.rotation.z=.18;mic.rotation.x=.12+.18*Math.cos(t)}}
}
