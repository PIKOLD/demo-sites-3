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

function build({T,mesh,mat,box,cyl,ball,pipe,hoop,root}){
 const ceramic=mat(0xfdfbf0),metal=mat(0xb9c4c4,.84,.2),glass=mat(0x082f42,.44,.16),red=mat(0xbe1739),rope=mat(0xede9dc)
 for(let s of [-1,1]){
  const z=s*.83
  const hull=new T.Shape()
  hull.moveTo(-1.95,-1.15);hull.bezierCurveTo(-1.8,-1.6,.9,-1.68,1.83,-1.4);hull.lineTo(2.2,-1);hull.lineTo(-1.95,-1.06)
  mesh(new T.ExtrudeGeometry(hull,{depth:.33,bevelSegments:5,bevelSize:.07,bevelThickness:.06}),ceramic,0,0,z-.16)
  for(let j=0;j<5;j++)ball(.064,glass,-1.36+j*.57,-1.24,s*1.05)
  pipe([[-1.82,-.95,z],[-.19,2.1,0],[2.04,-.98,z]],.009,rope)
  pipe([[-1.85,-.82,z],[-.55,-.8,z],[2,-.76,z]],.014,metal)
  for(let j=0;j<6;j++)cyl(.012,.012,.2,metal,-1.84+j*.75,-.91,z)
 }
 box(3.21,.16,1.65,ceramic,-.27,-1.12)
 box(1.48,.28,1.35,glass,-.34,-.9)
 box(1.6,.09,1.49,ceramic,-.34,-.72)
 box(1,.025,1.15,0xbd8051,-1.34,-1.025)
 cyl(.025,.034,3.25,metal,-.19,.59)
 for(let s of [-1,1]){
 const geom=new T.PlaneGeometry(1,1,36,36),pos=geom.attributes.position
 for(let k=0;k<pos.count;k++){
 const u=pos.getX(k)+.5,v=pos.getY(k)+.5
 pos.setXYZ(k,-.19+s*(.07+u*(1.68-1.67*v)),2.1*v+(1-v)*(s>0?-.8:-.6),Math.sin(pi*u)*.47*(1-v)-u*.25*(1-v))
 }
 geom.computeVertexNormals();mesh(geom,s>0?ceramic:red)
 }
 for(let j=0;j<4;j++){let o=hoop(1.48+j*.31,.009,mat(0x7abec6));o.rotation.x=pi/2;o.position.y=-1.59;o.scale.y=.72}
 return {range:10.4,pitch:.24,motion:t=>{root.rotation.z=.04*Math.sin(t*1.5);root.position.y=.055*Math.sin(t)}}
}
