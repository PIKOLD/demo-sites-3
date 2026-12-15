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


play(document.querySelector('.fx'),(scene,cam,r,m)=>{
 const count=800,geometry=new T.BufferGeometry(),pos=new Float32Array(count*3),seeds=Array.from({length:count},()=>[Math.random()*18-9,Math.random()*8,Math.random()*5-2.8,Math.random()*.32+.17]);
 let tex=document.createElement('canvas');tex.width=tex.height=40;let ctx=tex.getContext('2d'),g=ctx.createRadialGradient(20,20,0,20,20,19);g.addColorStop(0,'#fff');g.addColorStop(.55,'#fffd');g.addColorStop(1,'#fff0');ctx.fillStyle=g;ctx.fillRect(0,0,40,40);
 geometry.setAttribute('position',new T.BufferAttribute(pos,3));
 const mat=new T.PointsMaterial({size:.036,map:new T.CanvasTexture(tex),transparent:true,opacity:.76,depthWrite:false});
 const s=new T.Points(geometry,mat);s.frustumCulled=false;scene.add(s);
 return t=>{
 const warm=document.querySelector('.hero').classList.contains('warm');mat.color.set(warm?0xffea99:0xffffff);mat.opacity=warm?.36:.82;
 seeds.forEach(([x,y,z,v],i)=>{pos[3*i]=x+.175*Math.sin(t*.7+y)+m.x*z*.2;pos[3*i+1]=((y+t*v*(warm?-.24:1))%8+8)%8*-1+4;pos[3*i+2]=z});geometry.attributes.position.needsUpdate=true
 }
})
