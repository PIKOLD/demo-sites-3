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
 root.position.y=.19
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
 renderer.setSize(w,h,false);cam.aspect=w/h;cam.position.set(0,0,range*Math.max(1,1.46/cam.aspect));cam.updateProjectionMatrix()}
 new ResizeObserver(resize).observe(el);resize()
 let drag,theta=yaw,active=false,time=0,last=0
 el.onpointerdown=e=>{if(!paused){paused=true;showControl()}drag=e.clientX;el.setPointerCapture(e.pointerId)}
 el.onpointermove=e=>{if(drag!=null){theta+=(e.clientX-drag)*.013;drag=e.clientX}}
 el.onlostpointercapture=()=>drag=null
 el.onkeydown=e=>{if(['ArrowRight','ArrowLeft'].includes(e.key)){e.preventDefault();if(!paused){paused=true;showControl()}theta+=e.key==='ArrowRight'?.4:-.4}}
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
 matchMedia('(prefers-reduced-motion: reduce)').onchange=e=>{
  if(e.matches){paused=true;showControl();dirty=true}
 }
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

function build({T,mat,cyl,box,ball,root,world}){
 const black=mat(0x272928,.35,.4),steel=mat(0x505356,.45,.4),glass=mat(0x507083,.55,.21),wood=mat(0xd69156),warm=mat(0xffc977)
 const pine=[0xcd8953,0xdba269,0xf2b875,0xd69764].map(c=>mat(c))
 const slab=mat(0xcac4af)
 box(7,.22,3.5,black,0,-1.3,0)
 box(7,.13,3.5,steel,0,1.25,0)
 box(7.13,.16,3.64,black,0,1.39,0)
 box(6.91,2.42,1.8,wood,0,0,-.8)
 box(2.94,2.42,1.65,black,1.99,0,.9)
 for(let i=0;i<16;i++){
 const y=-1.15+i*.152
 box(7,.144,.07,steel,0,y,-1.73)
 box(.07,.144,1.84,steel,-3.47,y,-.8)
 box(.07,.144,3.48,steel,3.47,y,0)
 box(2.95,.144,.07,steel,2.01,y,1.72)
 box(4.02,.14,.07,pine[i%4],-1.48,y,.135)
 box(.07,.14,1.64,pine[(i*3)%4],.5,y,.92)
 }
 for(let i=0;i<6;i++)box(.085,2.44,.085,black,[-3.48,3.48,3.48,-3.48,.51,-3.48][i],0,[-1.72,-1.72,1.72,1.72,1.72,.14][i])
 for(let i=0;i<12;i++)box(4,.06,.142,pine[i%4],-1.49,-1.165,.19+i*.15)
 for(let i=0;i<3;i++)box(4.02,.16,.28,pine[i],-1.49,-1.3-i*.15,1.89+i*.28)
 for(let j=0;j<7;j++) box(3.04,.145,.13,pine[j%4],2.04,-1.6,1.79+j*.137)
 box(.91,2.13,.11,black,-.62,-.06,.21)
 box(.77,1.91,.055,glass,-.62,-.06,.29)
 box(.04,.47,.09,warm,-.94,-.07,.33)
 box(.09,2.11,1.31,black,3.55,-.05,.42)
 box(.045,1.96,1.16,glass,3.61,-.05,.42)
 for(let j=0;j<4;j++){
  const x=-3.06+j*.97,l=new T.PointLight(0xffaa52,.72,2.4)
  l.position.set(x,.98,.69);root.add(l)
  cyl(.083,.083,.04,new T.MeshBasicMaterial({color:0xffefbe}),x,1.16,.69)
 }
 for(let x of [-3.3,0,3.3])for(let z of [-1.51,1.51])box(.26,.35,.25,slab,x,-1.58,z)
 return {pitch:.24,yaw:-.51,range:14.65,motion:t=>root.rotation.y-=.19*Math.sin(t*.48)}
}
