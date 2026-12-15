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
 const warm=new T.DirectionalLight(0xffe2a5,3.2);warm.position.set(-4,4,6);scene.add(warm,new T.AmbientLight(0xffc68f,1.2));
 const seed=new T.SphereGeometry(.023,8,6),pepper=new T.IcosahedronGeometry(.03,1);
 const mats=[0xffd283,0x24090b,0xba3113].map(color=>new T.MeshStandardMaterial({color,roughness:.65}));
 const spice=Array.from({length:30},(_,i)=>{let o=new T.Mesh(i%3===0?seed:pepper,mats[i%3]);if(i%3===0)o.scale.set(.63,1.6,.6);scene.add(o);return o});
 return t=>spice.forEach((o,i)=>{
 let k=i*14.46,a=k+t*.058;
 o.position.set((cam.aspect>1?.62:0)+Math.sin(a)*(1.86+Math.cos(k*6)*.32)+m.x*.15,Math.cos(a)*(1.58+.42*Math.sin(i))-(cam.aspect>1?0:1.15)+m.y*.12,.4+.89*Math.sin(i));
 o.rotation.set(t*.26,k+t*.34,t*.7+k)
 })
})
