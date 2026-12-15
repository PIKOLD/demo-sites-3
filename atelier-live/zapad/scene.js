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

const surface=tex(1536,620,()=>{}),ctx=surface.image.getContext('2d');
const body=paint(0xe9b869,.74,.21);
const shape=new T.Shape();
shape.moveTo(-4.8,-2.35);shape.lineTo(4.8,-2.35);shape.quadraticCurveTo(5.8,-2.35,5.8,-1.35);shape.lineTo(5.8,1.35);shape.quadraticCurveTo(5.8,2.35,4.8,2.35);shape.lineTo(-4.8,2.35);shape.quadraticCurveTo(-5.8,2.35,-5.8,1.35);shape.lineTo(-5.8,-1.35);shape.quadraticCurveTo(-5.8,-2.35,-4.8,-2.35);
mesh(new T.ExtrudeGeometry(shape,{depth:.32,bevelSize:.14,bevelThickness:.09,bevelSegments:7}),body);
const g=new T.ShapeGeometry(shape,24),p=g.attributes.position;
for(let i=0;i<p.count;i++)g.attributes.uv.setXY(i,p.getX(i)/11.6+.5,p.getY(i)/4.7+.5);
const face=mesh(g,paint(0xffffff,.54,.34,{map:surface}));face.position.z=.417;
let cached='';
function imprint(){
 const data=box.dataset,key=JSON.stringify(data);
 if(key===cached)return;cached=key;
 ctx.fillStyle=data.tone;ctx.fillRect(0,0,1536,620);body.color.set(data.tone);
 for(let i=0;i<1500;i++){ctx.fillStyle='rgba(45,20,0,'+(.025+.024*Math.sin(i))+')';ctx.fillRect((i*349)%1536,(i*89)%620,440,.6)}
 ctx.strokeStyle='#34200c9e';ctx.lineWidth=4;ctx.beginPath();ctx.roundRect(37,37,1462,546,112);ctx.stroke();
 const lines=data.sign.split('\n'),font=(data.face==='2'?'italic ':'')+'500 210px '+(data.face==='1'?'Body':'Title');
 ctx.font=font;ctx.textBaseline='middle';ctx.textAlign='center';
 let size=Math.min(lines.length>1?.76:1,1260/Math.max(1,...lines.map(s=>ctx.measureText(s).width)));
 ctx.save();ctx.translate(768,313);ctx.scale(size,size);
 lines.forEach((s,i)=>{let y=(i-(lines.length-1)*.5)*258;
  ctx.fillStyle='#fff7d6';ctx.fillText(s,3,y+5);ctx.fillStyle='#3c2e28';ctx.fillText(s,0,y)
 });ctx.restore();surface.needsUpdate=true
}
animate((t,x,y,a)=>{imprint();group.scale.setScalar(Math.min(a*.66,1.4));group.rotation.set(.13-y*.28,.14*Math.cos(t*.72)+x*.28,.08+.07*x)})

}
