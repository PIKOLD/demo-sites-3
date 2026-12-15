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
 const fabrics=[-1,1].map(side=>{
 let cloth=new T.PlaneGeometry(1,1,110,42),mat=new T.MeshStandardMaterial({color:0x8a0b20,roughness:.6,metalness:.15,side:T.DoubleSide});
 const drape=new T.Mesh(cloth,mat);scene.add(drape);return {side,cloth}
 });
 const light=new T.PointLight(0xffc587,10),fill=new T.DirectionalLight(0xff8585,1.1);
 scene.add(new T.AmbientLight(0x9b2838,1.1),light,fill);fill.position.set(0,4,4);
 const dust=new T.BufferGeometry(),ps=new Float32Array(160*3);
 for(let j=0;j<ps.length;j+=3){ps[j]=(Math.random()-.5)*11;ps[j+1]=(Math.random()-.5)*5;ps[j+2]=Math.random()}
 dust.setAttribute('position',new T.BufferAttribute(ps,3));
 const glints=new T.Points(dust,new T.PointsMaterial({size:.016,transparent:true,color:0xffdf8c,opacity:.42}));scene.add(glints);
 return (t,dt,paused)=>{
 const wide=cam.aspect,span=3.84*wide,K=paused?1:1-Math.pow(1-Math.min(t/1.55,1),4);
 light.position.set(Math.sin(t*.64)*span*.48+m.x,1+Math.cos(t*.67),1.5);
 glints.rotation.z=t*.024;glints.position.x=m.x*.16;
 for(const {side,cloth} of fabrics){
 const a=cloth.attributes.position,u=cloth.attributes.uv;
 for(let j=0;j<a.count;j++){
 let v=u.getY(j),x=u.getX(j),s=Math.sin(29*x+.7*v+.38*Math.cos(t*.78+v*4)),edge=.035+.10*Math.pow(v,5)+.026*Math.pow(1-v,6)+.007*Math.sin(t+v*4);
 let w=(.59*(1-K)+edge*K);
 a.setXYZ(j,side*span*(.54-w*x),4.3*(v-.5),.065*s+.021*Math.sin(55*x-v*2)+.045*Math.cos(v*4+x+t*.7))
 }
 a.needsUpdate=true;cloth.computeVertexNormals()
 }
 }
})
