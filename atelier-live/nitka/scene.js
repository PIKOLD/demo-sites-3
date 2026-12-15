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

const wood=paint(0xd99858,.18,.38),silk=paint(0xd82d22,.16,.39),rim=paint(0xf3c685,.21,.33);
function cylinder(r,h,y,m){
 let obj=mesh(new T.CylinderGeometry(r,r,h,72),m);obj.position.y=y;return obj
}
cylinder(1.71,4.3,0,silk);
for(let i=0;i<62;i++){
 const ring=mesh(new T.TorusGeometry(1.714+.021*Math.sin(i),.048,7,80),i%3?silk:paint(0xfc4229,.13,.33));
 ring.position.y=-2.08+i*.068;ring.rotation.x=Math.PI/2+.008*Math.sin(i*.2);
}
const path=[];
for(let i=0;i<=400;i++){let a=i*.19;path.push(new T.Vector3(Math.sin(a)*1.77,Math.cos(i*.038)*2,Math.cos(a)*1.77))}
mesh(new T.TubeGeometry(new T.CatmullRomCurve3(path),490,.033,5),silk);
for(let s of [-1,1]){
 cylinder(1.43,.51,s*2.28,wood);cylinder(2.04,.35,s*2.5,wood);
 cylinder(1.95,.085,s*2.7,rim);cylinder(.52,.085,s*2.745,paint(0x573527,.1,.6));
 for(let v of [2.32,2.58]){let edge=mesh(new T.TorusGeometry(2,.08,10,80),rim);edge.position.y=s*v;edge.rotation.x=Math.PI/2}
}
animate((t,x,y,a)=>{group.scale.setScalar(Math.min(1.21,a*1.27));group.rotation.set(.43+y*.14+.05*Math.sin(t),.4+t*.08,-.51+x*.16+Math.sin(t*.7)*.07)})

}
