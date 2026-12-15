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

function build({T,root,mesh,mat,cyl,box,ball,hoop,pipe}){
 const gold=mat(0xbc894b,.72,.3),oak=mat(0x783c25),linen=mat(0xffeee0),clay=mat(0xffffff),wine=mat(0x7b2436)
 cyl(1.52,1.62,1.14,linen,0,-.59,0)
 cyl(1.55,1.55,.05,clay)
 for(let i=0;i<85;i++){
 let a=pi*2*i/85
 cyl(.056,.082,1.15,linen,1.554*Math.cos(a),-.58,1.554*Math.sin(a)).rotation.z=0
 }
 cyl(.17,.23,.34,gold,0,.2)
 for(let j=0;j<38;j++){
 const a=2.4*j,b=j/38,r=Math.sqrt(b)*.48
 ball(.103,j%7==1?wine:j%3?0xe8bba5:0xfff8de,Math.cos(a)*r,.74-.4*b,Math.sin(a)*r)
 }
 const chairs=[]
 function layout(){
 chairs.splice(0).forEach(c=>root.remove(c))
 const count=+document.querySelector('#seats :checked').value
 for(let j=0;j<count;j++){
 const c=new T.Group();chairs.push(c);c.rotation.y=2*pi*j/count;root.add(c)
 cyl(.24,.21,.044,clay,0,.04,1.13,c)
 hoop(.221,.009,gold,0,.065,1.13,c).rotation.x=pi/2
 box(.14,.026,.29,wine,0,.08,1.13,c)
 cyl(.06,.045,.17,gold,.21,.1,.85,c)
 cyl(.31,.29,.07,oak,0,-.44,1.89,c)
 cyl(.3,.3,.06,linen,0,-.39,1.89,c)
 for(let s of [-1,1])for(let t of [-1,1])cyl(.024,.02,.74,oak,.2*s,-.82,1.89+.17*t,c)
 pipe([[-.24,-.44,2.09],[-.24,.13,2.12],[0,.18,2.19],[.24,.13,2.12],[.24,-.44,2.09]],.034,oak,c)
 for(let t=-2;t<=2;t++)cyl(.011,.011,.57,oak,.064*t,-.135,2.14,c)
 }}
 document.querySelector('#seats').addEventListener('input',layout);layout()
 return {pitch:.75,range:9.82,motion:t=>root.rotation.y+=t*.034}
}
