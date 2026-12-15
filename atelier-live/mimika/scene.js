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

const beads=[];
const pearl=new T.MeshPhysicalMaterial({color:0xffe2da,metalness:.34,roughness:.26,clearcoat:.95,clearcoatRoughness:.13,iridescence:.56,iridescenceIOR:1.27,sheen:1,sheenColor:0xffebec});
for(let i=0;i<6;i++)beads.push(mesh(new T.SphereGeometry(1,48,32),i===2||i===4?paint(0xe6a56d,.96,.16):pearl));
animate((t,x,y,a)=>{
 const coords=innerWidth<=730?[[.075,.42,.033],[.92,.39,.058],[.87,.44,.018],[.53,.72,.064],[.47,.765,.027],[.932,.11,.018]]:[[.239,.226,.034],[.773,.68,.046],[.748,.75,.016],[.69,.14,.017],[.257,.28,.013],[.266,.84,.023]];
 beads.forEach((o,i)=>{let [u,v,r]=coords[i];o.position.set((u-.5)*10*a+.055*x*(i%3+1),(.5-v)*10+.06*Math.sin(t*.75+i*4)+.08*y,i*.1);o.scale.setScalar(Math.min(1,a)*r*10)})
})

}
