import * as T from '../lib/three.module.js';
const box=document.querySelector('.scene'),canvas=box.querySelector('canvas');
const gl=canvas.getContext('webgl2',{alpha:true,antialias:true});
if(!gl)box.classList.add('still');
else{
 const renderer=new T.WebGLRenderer({canvas,context:gl,antialias:true,alpha:true});
 renderer.setPixelRatio(Math.min(devicePixelRatio,1.6));
 const scene=new T.Scene(),camera=new T.OrthographicCamera(-5,5,5,-5,.01,100);
 camera.position.z=30;
 const group=new T.Group();scene.add(group);
 const mesh=(g,m,parent=group)=>{let o=new T.Mesh(g,m);parent.add(o);return o};
 const paint=(color,metalness=.44,roughness=.22,opts={})=>new T.MeshStandardMaterial({color,metalness,roughness,...opts});
 function tex(w,h,draw){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);let t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return t}
 const env=tex(512,256,(c,w,h)=>{let g=c.createLinearGradient(0,0,0,h);
 ['#faf9ff','#646577','#272336','#fff3e9','#14141c','#86818a','#fff'].forEach((v,i)=>g.addColorStop(i/6,v));c.fillStyle=g;c.fillRect(0,0,w,h);
 for(let x of [6,79,127,184,260,420]){c.fillStyle='white';c.fillRect(x,33,x%3?12:55,121);c.fillStyle='#11111d';c.fillRect(x-5,38,4,107)}});
 env.mapping=T.EquirectangularReflectionMapping;scene.environment=env;
 const key=new T.DirectionalLight(0xfff4ef,2.2);key.position.set(-4,5,5);scene.add(key,new T.HemisphereLight(0xfff8f6,0xb3a29d,1.3));
 let px=0,py=0,tx=0,ty=0,active=false,t=0,last=0,frame=0,aspect=1;
 const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
 function animate(update){
  function draw(now){frame=0;if(!active||document.hidden)return;if(now-last>32||still){
    t+=still?0:Math.min(.06,(now-last)*.001);last=now;px+=(tx-px)*.09;py+=(ty-py)*.09;
    update(t,px,py,aspect);renderer.render(scene,camera)
   }
   if(!still)frame=requestAnimationFrame(draw)
  }
  function start(){if(!frame)frame=requestAnimationFrame(draw)}
  new ResizeObserver(()=>{let w=box.clientWidth,h=box.clientHeight;if(!w||!h)return;aspect=w/h;renderer.setSize(w,h,false);camera.left=-5*aspect;camera.right=5*aspect;camera.updateProjectionMatrix();start()}).observe(box);
  new IntersectionObserver(([e])=>{active=e.isIntersecting;if(active)start()}).observe(box);
  document.addEventListener('visibilitychange',start);document.addEventListener('input',start);document.addEventListener('click',start);
  if(!still)window.addEventListener('pointermove',e=>{tx=e.clientX/innerWidth*2-1;ty=1-e.clientY/innerHeight*2},{passive:true})
 }

const steel=paint(0xcacccc,.97,.14),black=paint(0x1c1e1c,.36,.23);
const map=tex(512,1024,(c,w,h)=>{
 c.fillStyle='#151716';c.fillRect(0,0,w,h);
 c.transform(1,-.5,0,1,0,0);
 for(let i=0;i<6;i++){c.fillStyle='#dfff40';c.fillRect(0,i*256,w,112);c.fillStyle='#f5f6e6';c.fillRect(0,i*256+128,w,24)}
});
const drum=mesh(new T.CylinderGeometry(1.07,1.07,5.65,96),new T.MeshPhysicalMaterial({map,roughness:.24,clearcoat:1,clearcoatRoughness:.12}));
for(const sign of [-1,1]){
 let dome=mesh(new T.SphereGeometry(1.13,72,40),steel);dome.scale.y=.96;dome.position.y=sign*3.04;
 for(const [y,r,h,m] of [[2.81,1.15,.13,steel],[2.97,1.24,.22,black],[3.14,1.27,.15,steel],[3.26,1.13,.09,black],[4.04,.34,.16,black]]){
  let ring=mesh(new T.CylinderGeometry(r,r,h,64),m);ring.position.y=sign*y;
  let rim=mesh(new T.TorusGeometry(r,.047,10,64),steel);rim.rotation.x=Math.PI/2;rim.position.y=(y-h*.5)*sign
 }
}
animate((t,x,y,a)=>{group.scale.setScalar(Math.min(1,a*1.9));group.rotation.set(-.18+y*.21,0,-.2+.07*x);drum.rotation.y=t*.6+x*.5})

}
