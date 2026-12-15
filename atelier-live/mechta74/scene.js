import * as T from '../lib/three.module.js';
function play(host,make){
 if(!host)return;
 let r;
 try{if(!window.WebGL2RenderingContext)return;r=new T.WebGLRenderer({antialias:true,alpha:true,powerPreference:'low-power'})}catch{return}
 r.setPixelRatio(Math.min(1.55,devicePixelRatio));host.append(r.domElement);
 const scene=new T.Scene(),cam=new T.PerspectiveCamera(42,1,.05,100);cam.position.z=5;
 const pointer=new T.Vector2(),m={x:0,y:0};
 const frame=make(scene,cam,r,m);
 let t=0,last=0,inside=false,loop=0,paused=matchMedia('(prefers-reduced-motion:reduce)').matches;
 let stop=document.createElement('button');stop.type='button';stop.className='stop';host.parentElement.append(stop);
 const label=()=>{stop.classList.toggle('off',paused);stop.setAttribute('aria-label',paused?'Включить анимацию':'Приостановить анимацию')};
 label();stop.onclick=()=>{paused=!paused;label();run()};
 function paint(time){
   if(!inside||paused||document.hidden){loop=0;return}
   loop=requestAnimationFrame(paint);if(time-last<30)return;
   const dt=Math.min(.06,(time-last)/1000);last=time;t+=dt;
   m.x+=(pointer.x-m.x)*.06;m.y+=(pointer.y-m.y)*.06;
   frame(t,dt,false);r.render(scene,cam)
 }
 function run(){if(!loop&&!paused&&inside&&!document.hidden){last=performance.now();loop=requestAnimationFrame(paint)}}
 function still(){frame(t,0,paused);r.render(scene,cam)}
 new ResizeObserver(()=>{let w=host.clientWidth,h=host.clientHeight;if(!w||!h)return;cam.aspect=w/h;cam.updateProjectionMatrix();r.setSize(w,h,false);still()}).observe(host);
 new IntersectionObserver(entries=>{inside=entries[0].isIntersecting;run()}).observe(host);
 document.addEventListener('visibilitychange',run);
 host.parentElement.addEventListener('pointermove',e=>{let b=host.getBoundingClientRect();pointer.set((e.clientX-b.x)/b.width-.5,(e.clientY-b.y)/b.height-.5)});
 host.addEventListener('refresh',still)
}


const host=document.querySelector('.fx');
if(document.querySelector('.sauna')){
 play(host,(scene,cam,r,m)=>{
 let canvas=document.createElement('canvas');canvas.width=canvas.height=128;
 let c=canvas.getContext('2d'),g=c.createRadialGradient(64,64,0,64,64,62);
 g.addColorStop(0,'#fff');g.addColorStop(.5,'#fff6');g.addColorStop(1,'#fff0');c.fillStyle=g;c.fillRect(0,0,128,128);
 const map=new T.CanvasTexture(canvas),puffs=Array.from({length:32},(_,i)=>{let sprite=new T.Sprite(new T.SpriteMaterial({map,transparent:true,opacity:0,depthWrite:false}));scene.add(sprite);return sprite});
 return t=>puffs.forEach((p,i)=>{let f=(t*.16+i/32)%1;p.position.set((.34-f*.09)*3.8*cam.aspect+Math.sin(i*.41+t*.65)*(.14+f*.5)+m.x*.18,-1.1+f*4.2,Math.cos(i*.43)*.6);p.scale.set(.55+f*1.5,.96+f*1.8,1);p.material.opacity=.10*Math.sin(f*Math.PI)})
 })
}else{
 play(host,(scene,cam,renderer,m)=>{
 cam.position.set(0,2.65,5.85);cam.lookAt(0,.36,0);
 const group=new T.Group();scene.add(group);
 const wood=new T.MeshStandardMaterial({color:0xe6ad63,roughness:.8}),metal=new T.MeshStandardMaterial({color:0x5c3a24,metalness:.62,roughness:.33});
 const put=(g,mat,x,y,z,parent=group)=>{let q=new T.Mesh(g,mat);parent.add(q);q.position.set(x,y,z);return q};
 for(let j=0;j<32;j++){
 let a=j*Math.PI/16,mat=wood.clone();mat.color.multiplyScalar(.77+.26*Math.sin(j*12)**2);
 let s=put(new T.BoxGeometry(.247,1.65,.13),mat,Math.sin(a)*1.28,0,Math.cos(a)*1.28);s.rotation.y=a;
 }
 put(new T.CylinderGeometry(1.23,1.23,.1,64),wood,0,-.74,0);
 put(new T.CylinderGeometry(1.21,1.21,.02,64),new T.MeshPhongMaterial({color:0x678284,shininess:96}),0,.25,0);
 for(let y of [-.56,.49]){
 put(new T.CylinderGeometry(1.365,1.365,.115,72,1,true),metal,0,y,0);
 for(let i=0;i<16;i++){let a=i*Math.PI/8;put(new T.SphereGeometry(.031,10,8),wood,Math.sin(a)*1.365,y,Math.cos(a)*1.365)}
 }
 const cup=new T.Group();group.add(cup);cup.position.set(-.4,.58,.26);cup.rotation.z=.5;
 put(new T.CylinderGeometry(.43,.39,.45,32,1,true),new T.MeshStandardMaterial({color:0xc87a34,side:T.DoubleSide}),0,0,0,cup);
 put(new T.CylinderGeometry(.41,.41,.06,32),wood,0,-.22,0,cup);
 put(new T.CylinderGeometry(.085,.10,1.8,24),wood,1.26,.1,0,cup).rotation.z=Math.PI*.5;
 const key=new T.DirectionalLight(0xffefd3,3.4);key.position.set(-4,6,5);scene.add(key,new T.HemisphereLight(0xfff5e8,0xff9b54,1.75));
 return t=>{group.rotation.y=Math.sin(.58*t)*.29+.42+m.x*.8;group.rotation.x=m.y*.23;cup.position.y=.59+Math.sin(t)*.04}
 })
}
