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
size=6.5
const rim=group(root)
tor(rim,black,1.14,.31,0,0,0,.14)
for(let k=-3;k<=3;k++)tor(rim,0x22252a,1.42-k*k*.009,.038,0,0,k*.057,.15)
for(let k of [-1,1]){tor(rim,0x323540,1.08,.065,0,0,.257*k);tor(rim,silver,.99,.047,0,0,.29*k,.95)}
disc(rim,0x424754,.96,.27,0,0,-.13)
disc(rim,silver,.77,.08,0,0,.06,.9)
radial(40,t=>disc(rim,black,.022,.012,.7*Math.cos(t),.7*Math.sin(t),.102))
box(root,0x1254d6,.25,.55,.13,.68,0,.136)
radial(5,t=>{const arm=group(rim);arm.rotation.z=t
 for(let k of [-1,1]){let b=box(arm,silver,.104,.94,.15,k*.13,.55,.257,.94);b.rotation.z=-k*.26}
 disc(arm,black,.036,.12,0,.164,.295)
})
disc(rim,0x6c7285,.217,.17,0,0,.25,.92);disc(rim,0x122a65,.11,.05,0,0,.34)
update=t=>rim.rotation.z=t*.7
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
