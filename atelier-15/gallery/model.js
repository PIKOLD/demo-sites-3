import * as T from '../lib/three.module.js'
const el=document.querySelector('.model'),canvas=el.querySelector('canvas'),render=new T.WebGLRenderer({canvas,alpha:true,antialias:true}),s=new T.Scene(),cam=new T.PerspectiveCamera(33,1,.05,60)
render.setPixelRatio(Math.min(1.55,devicePixelRatio))
const env=document.createElement('canvas');env.width=512;env.height=256
const ctx=env.getContext('2d'),g=ctx.createLinearGradient(0,0,0,256)
;['#bbc6e3','#f8faff','#22283b','#ffffff','#ddeaff','#101422','#434e62','#a4adbf','#ffffff'].forEach((c,i)=>g.addColorStop(i/8,c))
ctx.fillStyle=g;ctx.fillRect(0,0,512,256)
for(let i=0;i<5;i++){ctx.fillStyle=i%2?'#0f1825':'#ffffff';ctx.fillRect(i*107,20,20,150)}
s.environment=new T.CanvasTexture(env);s.environment.mapping=T.EquirectangularReflectionMapping;s.environment.colorSpace=T.SRGBColorSpace
s.add(new T.HemisphereLight(0xf6f8ff,0xaab8cd,.85))
for(let [x,y,p] of [[-3,6,2.1],[4,2,1.3]]){let l=new T.DirectionalLight(0xffffff,p);l.position.set(x,y,4);s.add(l)}
const tau=Math.PI*2,black=0x171a22,silver=0xc8d0dc
function put(par,o,x=0,y=0,z=0){par.add(o);o.position.set(x,y,z);return o}
const group=(par,...p)=>put(par,new T.Group(),...p),root=group(s)
function obj(par,geo,c,x,y,z,m=.62){return put(par,new T.Mesh(geo,new T.MeshStandardMaterial({color:c,metalness:m,roughness:m>.8?.21:.4})),x,y,z)}
const box=(p,c,w,h,d,...a)=>obj(p,new T.BoxGeometry(w,h,d),c,...a),cyl=(p,c,r,h,...a)=>obj(p,new T.CylinderGeometry(r,r,h,48),c,...a),disc=(...a)=>{let o=cyl(...a);o.rotation.x=Math.PI/2;return o},tor=(p,c,r,t,...a)=>obj(p,new T.TorusGeometry(r,t,20,80),c,...a)
function radial(n,f){for(let i=0;i<n;i++)f(i*tau/n)}
let yaw=.42,pitch=.14,size=6,update=()=>{}
size=7.6;yaw=-.41;pitch=.25
let truck=group(root,0,-.16,0)
box(truck,black,3.82,.16,1,0,-.26,0)
box(truck,0xcf2814,2.67,1.26,1.18,-.53,.47,0)
for(let x=-1.82;x<.81;x+=.11)for(let k of [-1,1])box(truck,0xee4829,.053,1.16,.03,x,.47,k*.6)
box(truck,0xe8ebf4,.9,1.22,1.13,1.38,.43,0)
box(truck,0x152732,.7,.43,1.17,1.51,.62,0)
box(truck,0xeff2ff,.11,.205,1.02,1.82,.08,0)
const label=document.createElement('canvas')
label.width=768;label.height=180
const ink=label.getContext('2d')
ink.fillStyle='white'
ink.font='italic 850 130px Alumni, sans-serif'
ink.textBaseline='middle'
ink.textAlign='center'
ink.fillText('ГАЛЕРЕЯ АВТО',384,90,738)
const paint=new T.CanvasTexture(label)
paint.colorSpace=T.SRGBColorSpace
for(const side of [-1,1]){
 const lettering=new T.Mesh(new T.PlaneGeometry(2.43,.58),new T.MeshBasicMaterial({map:paint,transparent:true}))
 put(truck,lettering,-.53,.48,.625*side)
 if(side<0)lettering.rotation.y=Math.PI
}
const shade=document.createElement('canvas')
shade.width=shade.height=128
const shadow=shade.getContext('2d'),fade=shadow.createRadialGradient(64,64,0,64,64,64)
fade.addColorStop(0,'#16222f77');fade.addColorStop(1,'#16222f00')
shadow.fillStyle=fade;shadow.fillRect(0,0,128,128)
const ground=new T.Mesh(new T.PlaneGeometry(5.6,2.5),new T.MeshBasicMaterial({map:new T.CanvasTexture(shade),transparent:true,depthWrite:false}))
put(truck,ground,0,-.63,0);ground.rotation.x=-Math.PI/2
const wheels=[]
for(let x of [-1.49,-.87,.52,1.48])for(let h of [-1,1]){
 let w=group(truck,x,-.32,h*.53);wheels.push(w);disc(w,black,.297,.208,0,0,0);disc(w,silver,.17,.22,0,0,0,.93)
 radial(6,t=>disc(w,0x565c63,.024,.232,.112*Math.cos(t),.112*Math.sin(t),0))
}
update=t=>wheels.forEach(w=>w.rotation.z=-t*2)
let drag=false,x=0,start,progress=0
function draw(){root.rotation.set(pitch,yaw,0,'YXZ');update(progress);render.render(s,cam)}
function resize(){let w=el.clientWidth,h=el.clientHeight;cam.aspect=w/h;cam.position.z=size/Math.min(1,cam.aspect);cam.updateProjectionMatrix();render.setSize(w,h,false);draw()}
resize();el.classList.add('ready');new ResizeObserver(resize).observe(el)
el.onpointerdown=e=>{el.setPointerCapture(e.pointerId);drag=true;x=e.clientX}
el.onpointermove=e=>{if(drag){let dx=(e.clientX-x)*.012;x=e.clientX;yaw+=dx;progress+=dx;draw()}}
el.onlostpointercapture=()=>drag=false
el.onkeydown=e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();yaw+=e.key==='ArrowLeft'?-.25:.25;draw()}}
if(!matchMedia('(prefers-reduced-motion:reduce)').matches){
 let observer=new IntersectionObserver(entries=>{if(entries[0].isIntersecting){observer.disconnect();start=performance.now();tick(start)}})
 observer.observe(el)
 function tick(now){if(drag)return;let t=Math.min((now-start)/2450,1);yaw+=.009*(1-t);progress=2.7*t;draw();if(t<1)requestAnimationFrame(tick)}
}

