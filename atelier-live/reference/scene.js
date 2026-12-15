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

const samples=[];
for(let j=-1;j<=1;j++){
 const shape=new T.Shape();
 shape.moveTo(-.87,-1.15);shape.bezierCurveTo(-.86,-2.42,.86,-2.42,.87,-1.15);
 shape.lineTo(.88,.74);
 if(j===0){shape.quadraticCurveTo(.9,2.03,0,2.08);shape.quadraticCurveTo(-.9,2.03,-.88,.74)}
 else if(j<0){shape.lineTo(.86,1.7);shape.quadraticCurveTo(.86,1.95,.6,1.95);shape.lineTo(-.6,1.95);shape.quadraticCurveTo(-.86,1.95,-.86,1.7)}
 else{shape.bezierCurveTo(.7,1.41,.25,2.14,0,2.16);shape.bezierCurveTo(-.25,2.14,-.7,1.41,-.88,.74)}
 shape.closePath();
 const rim=shape.getSpacedPoints(100),vertices=[],ids=[];
 for(let level=0;level<=24;level++){
  let r=level/24;
  for(let i=0;i<100;i++){
   let u=rim[i].x*r,v=rim[i].y*r;
   vertices.push(u,v,.12-.13*Math.pow(r,14));
   let n=level*100+i,b=level*100+(i+1)%100;
   if(level)ids.push(n-100,n,b,n-100,b,b-100)
  }
 }
 let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(vertices,3));g.setIndex(ids);
 const p=g.attributes.position;
 for(let i=0;i<p.count;i++){let x=p.getX(i),y=p.getY(i);p.setZ(i,p.getZ(i)-x*x*.51-y*y*.051)}
 g.computeVertexNormals();
 const o=mesh(g,new T.MeshPhysicalMaterial({color:0xe59694,roughness:.23,clearcoat:.75,clearcoatRoughness:.11,side:T.DoubleSide}));
 samples.push(o)
}
animate((t,x,y,a)=>{
 const c=document.querySelector('#swatches [aria-pressed=true]')?.style.getPropertyValue('--tone')||'#db939c';
 group.scale.setScalar(Math.min(1.95,a*1.18));samples.forEach((o,i)=>{o.position.set(2.6*(i-1),i===1?.25:-.22,0);o.rotation.set(.17+y*.22,.24*Math.sin(t+i)+x*.48,(1-i)*.16);o.material.color.set(c)})
})

}
