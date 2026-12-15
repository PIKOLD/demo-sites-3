import * as T from '../lib/three.module.js';
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const smooth=x=>1-Math.pow(1-Math.min(1,Math.max(0,x)),4);
function studio(box,distance){
 const canvas=box.querySelector('canvas');
 const context=canvas.getContext('webgl2',{alpha:true,antialias:true});if(!context)return;
 const renderer=new T.WebGLRenderer({canvas,context,antialias:true,alpha:true});
 renderer.setPixelRatio(Math.min(1.75,devicePixelRatio));renderer.outputColorSpace=T.SRGBColorSpace;
 const scene=new T.Scene(),cam=new T.PerspectiveCamera(35,1,.1,100),group=new T.Group();
 scene.add(group,new T.HemisphereLight(0xfff9ed,0xcd9983,1.6));
 function lamp(x,y,z,color,power){
  let l=new T.DirectionalLight(color,power);l.position.set(x,y,z);scene.add(l);return l
 }
 const key=lamp(-4,5,5,0xfff4ed,2.05);lamp(4,2,-3,0xffc396,3.4);lamp(1,-4,3,0xc8d6ff,.75);
 const render=()=>renderer.render(scene,cam);
 function resize(){
  const w=box.clientWidth,h=box.clientHeight;if(!w||!h)return;
  renderer.setSize(w,h,false);cam.aspect=w/h;cam.position.z=distance*Math.max(1,.86/cam.aspect);cam.updateProjectionMatrix();render()
 }
 resize();new ResizeObserver(resize).observe(box);box.classList.add('ready');
 canvas.addEventListener('webglcontextlost',()=>box.classList.remove('ready'));
 return {group,scene,cam,render,key}
}
const material=(color,roughness=.48,metalness=.05)=>new T.MeshStandardMaterial({color,roughness,metalness});
function mesh(parent,geo,mat,x=0,y=0,z=0){
 const m=new T.Mesh(geo,mat);m.position.set(x,y,z);parent.add(m);return m
}
function plate(parent,w,h,d,mat,x=0,y=0,z=0){return mesh(parent,new T.BoxGeometry(w,h,d),mat,x,y,z)}
function drawMark(ctx,x,y,size){
 ctx.save();ctx.translate(x,y);ctx.scale(size/94,size/94);
 const path='M0 0H24A30 30 0 0 1 24 60H0V0M13 12V48H24A18 18 0 0 0 24 12ZM48 0H94V12H59Q55 5 48 0ZM63 24H88V36H63Q64 30 63 24ZM59 48H94V60H48Q55 55 59 48Z';
 ctx.fill(new Path2D(path),'evenodd');ctx.restore()
}
function texture(w,h,draw){
 const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);
 const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;return t
}
export function makeBook(box){
 const rig=studio(box,8.65);if(!rig)return;
 const {group,render,key}=rig;
 const board=material(0xc93b1b),paper=material(0xffefdb,.88),stripe=material(0xb6a58e,.8),edge=material(0x922809,.4);
 plate(group,2.72,3.65,.068,board,0,0,-.255);
 plate(group,2.62,3.54,.455,paper,-.028,0,0);
 for(let i=0;i<21;i++){
  plate(group,2.61,.003,.003,stripe,-.024,-1.771,-.215+.021*i);
  plate(group,.003,3.54,.004,stripe,1.283,0,-.215+.021*i)
 }
 plate(group,.12,3.645,.53,board,-1.305,0,0);
 const spine=mesh(group,new T.CylinderGeometry(.274,.274,3.65,36),board,-1.242,0,0);spine.scale.x=.53;
 const tabs=Array.from({length:7},(_,i)=>plate(group,.31,.425,.018,material(0xdcd1bd),1.24,1.44-i*.48,.205-i*.062));
 const lid=new T.Group();lid.position.set(-1.29,0,.261);group.add(lid);
 const top=plate(lid,2.65,3.65,.063,board,1.326,0,0);
 const print=mesh(lid,new T.PlaneGeometry(2.646,3.646),material(0xffffff,.57),1.327,0,.033);
 function cover(n){
  const map=texture(900,1240,(ctx,w,h)=>{
   const g=ctx.createLinearGradient(0,0,w,0);
   [[0,'#e24d29'],[.014,'#ad270f'],[.032,'#df4422'],[.05,'#aa2409'],[.06,'#fa5630'],[.12,'#ed4621'],[1,'#d63516']].forEach(([p,c])=>g.addColorStop(p,c));
   ctx.fillStyle=g;ctx.fillRect(0,0,w,h);
   ctx.fillStyle='#fff2d9';drawMark(ctx,105,90,150);
   ctx.font='500 24px Onest';ctx.fillText('ДЕНИС ЕВСТИГНЕЕВ',555,127);
   ctx.fillRect(107,250,715,2);ctx.fillRect(107,1085,715,2);
   ctx.font='500 154px Book';ctx.fillText('Франшиза',92,462,740);
   ctx.font='500 27px Onest';ctx.fillText('ЭТАП',108,824);ctx.font='500 252px Book';ctx.fillText('0'+(n+1),95,1020);
   ctx.lineWidth=3;ctx.strokeStyle='#fff2d999';
   for(let i=0;i<7;i++){
    ctx.beginPath();ctx.arc(594+21*i,835-21*i,144,0,Math.PI*2);ctx.stroke()
   }
   ctx.font='500 38px Onest';ctx.fillText(document.querySelectorAll('[data-step] summary')[n].innerText.slice(2).trim(),108,1166,700);
   for(let i=0;i<48000;i++){ctx.fillStyle=i%2?'#46130512':'#ffc18d13';ctx.fillRect(Math.random()*w,Math.random()*h,1.6,1.4)}
  });
  print.material.map?.dispose();print.material.map=map;print.material.needsUpdate=true;
  tabs.forEach((m,i)=>{m.position.x=i===n?1.44:1.24;m.material.color.set(i===n?0xe7481e:0xd9c5b0)})
 }
 let frame=0,current=-1,px=0,py=0,tx=0,ty=0,t0=-1;
 function tick(now){
  const t=reduce?1:Math.min((now-t0)/1160,1);
  const swing=Math.sin(Math.max(0,t)*Math.PI);
  px+=(tx-px)*.13;py+=(ty-py)*.13;
  group.rotation.set(.315+py+.095*swing,-.43+px+.13*swing,-.202+.05*swing);
  group.position.y=.03*swing;lid.rotation.y=-swing*.24;
  key.position.x=-4+6*swing;render();
  if(t<1||Math.abs(tx-px)+Math.abs(ty-py)>.0008)frame=requestAnimationFrame(tick);else frame=0
 }
 function aim(x,y){tx=x;ty=y;if(!frame)frame=requestAnimationFrame(tick)}
 if(!reduce&&matchMedia('(pointer:fine)').matches){
  box.addEventListener('pointermove',e=>{const r=box.getBoundingClientRect();aim(((e.clientX-r.left)/r.width-.5)*.65,((e.clientY-r.top)/r.height-.5)*.4)});
  box.onpointerleave=()=>aim(0,0)
 }
 return n=>{if(n===current)return;current=n;cover(n);t0=performance.now();if(!frame)frame=requestAnimationFrame(tick)}
}
export function makeLogo(box){
 const rig=studio(box,7.35);if(!rig)return;
 const {group,key,render}=rig;
 const d=new T.Shape();d.moveTo(0,0);d.lineTo(0,60);d.lineTo(24,60);d.absarc(24,30,30,Math.PI/2,-Math.PI/2,true);d.closePath();
 const hole=new T.Path();hole.moveTo(13,12);hole.lineTo(24,12);hole.absarc(24,30,18,-Math.PI/2,Math.PI/2,false);hole.lineTo(13,48);hole.closePath();d.holes.push(hole);
 const face=material(0xf4471c,.28,.38),sides=material(0xb73717,.27,.57);
 const parts=[d,...[[[48,60],[94,60],[94,48],[59,48]],[[63,36],[88,36],[88,24],[63,24]],[[59,12],[94,12],[94,0],[48,0]]].map(vertices=>new T.Shape(vertices.map(([x,y])=>new T.Vector2(x,y))))].map((shape,i)=>{
  const geo=new T.ExtrudeGeometry(shape,{depth:8,bevelSegments:5,bevelSize:.62,bevelThickness:.65,curveSegments:40});
  geo.computeBoundingBox();const origin=geo.boundingBox.getCenter(new T.Vector3());geo.center();
  const m=mesh(group,geo,[face,sides]);return {m,x:origin.x-47,y:origin.y-30}
 });
 group.scale.setScalar(.055);let frame;
 return ()=>{
  cancelAnimationFrame(frame);const start=performance.now();
  function animate(t){
   const s=reduce?4:Math.max(0,(t-start)/1000);
   const p=smooth(s/2.65),shine=Math.sin(Math.min(1,s/3.6)*Math.PI);
   group.rotation.set(-.32*(1-p),-1.6*(1-p)+shine*.24,-.54*(1-p));
   key.position.set(-5+12*shine,4-2*shine,5);
   parts.forEach(({m,x,y},i)=>{
    const a=smooth((s-i*.165)/1.64);
    m.position.set(x+(i===0?-45:45)*(1-a),y*(1+(1-a)*1.25),(1-a)*(i-1)*34);
    m.rotation.set((i+1)*Math.PI*(1-a),i*.92*(1-a),.5*(1-a));m.scale.setScalar(.015+a*.985)
   });
   render();if(s<3.6&&box.clientWidth)frame=requestAnimationFrame(animate)
  }frame=requestAnimationFrame(animate)
 }
}
