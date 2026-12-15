import * as T from '../lib/three.module.js';
const box=document.querySelector('#art'), btn=document.querySelector('#turn'),r=new T.WebGLRenderer({alpha:true,antialias:true}),s=new T.Scene(),cam=new T.PerspectiveCamera(31,1,.1,80)
r.setPixelRatio(Math.min(1.55,devicePixelRatio));box.replaceChildren(r.domElement)
const size=()=>{let {clientWidth:w,clientHeight:h}=box;r.setSize(w,h);cam.aspect=w/h;cam.position.z=11.8*Math.max(1,h/w);cam.updateProjectionMatrix()};size();new ResizeObserver(size).observe(box);
let sculpture=new T.Group();s.add(sculpture)
const geo=new T.TorusGeometry(1.7,.097,16,124),dark=new T.MeshStandardMaterial({color:0xe09c58,metalness:.65,roughness:.22}),ivory=new T.MeshStandardMaterial({color:0xf4d5b5,metalness:.12,roughness:.34})
for(let j=0;j<54;j++){
 const angle=j*Math.PI/54;
 const v=new T.Mesh(geo,j%14<2?dark:ivory);
 v.scale.set(1.28,.65,1.06);v.rotation.set(.33*Math.cos(angle*4),.9+Math.sin(angle*4)*.32,angle,'ZXY')
 v.position.set(.42*Math.cos(angle*6),.46*Math.sin(angle*6),.35*Math.cos(angle*4))
 sculpture.add(v)
}
s.add(new T.HemisphereLight(0xf8d9c6,0x8b4533,1.02));function spot(x,y,z,h,c){let l=new T.DirectionalLight(h,c);l.position.set(x,y,z);s.add(l)}spot(-4,5,3,0xffefd5,3.1);spot(5,1,-4,0xffc186,3.6);spot(2,-3,1,0xff8788,.5)
let visible=true,drag,spin=0,phi=.4,slow=!matchMedia('(prefers-reduced-motion:reduce)').matches;btn.hidden=false;btn.onclick=()=>spin+=1.57
box.onpointerdown=e=>{box.setPointerCapture(e.pointerId);drag=[e.clientX,spin]};box.onpointerup=box.onpointercancel=()=>drag=null;box.onpointermove=e=>{if(drag)spin=drag[1]+.009*(e.clientX-drag[0])}
new IntersectionObserver(([x])=>visible=x.isIntersecting).observe(box)
function tick(t){requestAnimationFrame(tick);if(!visible||document.hidden)return;if(!slow)t=0;phi+=(spin-phi)*(slow?.085:1);sculpture.rotation.set(.32+.19*Math.sin(.00032*t),phi+.35*Math.cos(.00021*t),t*.000094-.14);sculpture.position.y=.12+(slow?Math.min(1,scrollY*.001):0);r.render(s,cam)}tick(0)
