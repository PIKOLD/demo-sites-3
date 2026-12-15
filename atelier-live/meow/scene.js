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
 const frame=new T.Group(),hinge=new T.Group();
 scene.add(frame);frame.add(hinge);
 const W=1.42,H=2.94;
 const shell=new T.MeshStandardMaterial({color:0x282834,roughness:.31,metalness:.55}),rim=new T.MeshStandardMaterial({color:0xacadb9,roughness:.25,metalness:.76}),black=new T.MeshStandardMaterial({color:0x0b0a13}),glass=new T.MeshStandardMaterial({color:0x23356c,metalness:.38,roughness:.11});
 const mesh=(g,material,parent,x,y,z)=>{let o=new T.Mesh(g,material);parent.add(o);o.position.set(x,y,z);return o};
 function screen(crop,ext){
 const c=document.createElement('canvas');c.width=ext?440:880;c.height=880;
 const a=c.getContext('2d'),g=a.createLinearGradient(0,0,c.width,880);
 g.addColorStop(0,'#14172a');g.addColorStop(.58,'#27253d');g.addColorStop(1,'#0e1221');a.fillStyle=g;a.fillRect(0,0,c.width,880);
 for(let j=-6;j<19;j++){
 a.beginPath();a.lineWidth=2;a.strokeStyle='#72749462';a.moveTo(-20,650-j*26);a.bezierCurveTo(280,530-j*36,440,900-j*42,1000,150-j*55);a.stroke()
 }
 const cat=['1100000000011','1110000000111','1111111111111','1111111111111','1100111110011','1100111110011','1111100011111','1111110111111','0111111111110','0011111111100'];
 let S=ext?23:31;
 for(let j=0;j<cat.length;j++)for(let i=0;i<13;i++)if(cat[j][i]==='1'){
 let x=c.width/2+(i-6.5)*S,y=403+(j-5)*S;
 a.fillStyle='#8382ff';a.fillRect(x+12,y+17,S+1,S+1);
 }
 for(let j=0;j<cat.length;j++)for(let i=0;i<13;i++)if(cat[j][i]==='1'){
 a.fillStyle='#ceff54';a.fillRect(c.width/2+(i-6.5)*S,403+(j-5)*S,S+1,S+1);
 }
 a.fillStyle='#f7f9f7';a.font='bold 25px monospace';a.fillText('11:00',26,54);a.fillRect(c.width-80,35,45,18);a.fillRect(c.width-32,39,5,10);
 a.fillRect(c.width/2-68,840,136,7);
 for(let i=0;i<5;i++){a.fillStyle=['#9eecff','#b292ff','#edfcfe','#ff745e','#b5ff4f'][i];a.beginPath();a.arc(c.width/2+(i-2)*(ext?71:103),755,ext?24:32,0,2*Math.PI);a.fill()}
 const beam=a.createLinearGradient(0,0,c.width,0);beam.addColorStop(0,'#fff1');beam.addColorStop(.45,'#fff0');beam.addColorStop(.48,'#fff2');beam.addColorStop(.51,'#0005');beam.addColorStop(.54,'#0000');beam.addColorStop(1,'#fff2');a.fillStyle=beam;a.fillRect(0,0,c.width,880);
 let tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;
 if(!ext){tex.offset.x=crop*.5;tex.repeat.x=.5}
 return new T.MeshBasicMaterial({map:tex})
 }
 function round(w,h,d,q,mat,parent,x,y,z,back=false){
 let s=new T.Shape(),l=-w/2,b=-h/2,u=h/2,v=w/2;
 s.moveTo(l+q,b);s.lineTo(v-q,b);s.quadraticCurveTo(v,b,v,b+q);s.lineTo(v,u-q);s.quadraticCurveTo(v,u,v-q,u);s.lineTo(l+q,u);s.quadraticCurveTo(l,u,l,u-q);s.lineTo(l,b+q);s.quadraticCurveTo(l,b,l+q,b);
 let geo=d?new T.ExtrudeGeometry(s,{depth:d,bevelSize:.017,bevelThickness:.017,bevelSegments:3}):new T.ShapeGeometry(s);
 let pos=geo.attributes.position,uv=geo.attributes.uv;
 for(let j=0;j<pos.count;j++)uv.setXY(j,pos.getX(j)/w+.5,pos.getY(j)/h+.5);
 let obj=mesh(geo,mat,parent,x,y,z);if(back)obj.rotation.y=Math.PI;return obj
 }
 function lens(parent,x,y,z,sz,mat){let o=mesh(new T.CylinderGeometry(sz,sz,.035,30),mat,parent,x,y,z);o.rotation.x=Math.PI/2}
 for(let side of [-1,1]){
 const p=side<0?hinge:frame,x=side*(W/2+.01);
 round(W,H,.116,.112,rim,p,x,0,-.174);
 round(W-.022,H-.022,.09,.108,shell,p,x,0,-.147);
 round(W-.035,H-.035,0,.101,black,p,x,0,-.033);
 round(W-.068,H-.115,0,.078,screen(side<0?0:1,false),p,x-side*.017,0,-.026);
 round(W-.026,H-.025,0,.103,black,p,x,0,-.195,true);
 if(side<0){
 round(W-.12,H-.13,0,.085,screen(0,true),p,x,0,-.2,true);lens(p,x,1.29,-.204,.046,black)
 }else{
 round(.42,1.17,.045,.17,shell,p,x+.28,.71,-.25);
 for(let y of [.33,.71,1.09]){lens(p,x+.28,y,-.28,.15,rim);lens(p,x+.28,y,-.307,.119,black);lens(p,x+.28,y,-.319,.077,glass)}
 }
 }
 mesh(new T.CylinderGeometry(.074,.074,H-.16,20),rim,frame,0,0,-.116);
 mesh(new T.BoxGeometry(.05,.38,.07),shell,frame,W+.03,.47,-.108);
 let angle=.88,view=0;
 return (t,dt,paused)=>{
 view=+document.querySelector('.model').dataset.view||0;
 const target=view===0?.87+Math.sin(t*.9)*.22:view===1?3.115:1.5+1.38*Math.sin(t*1.55);
 angle+=paused?target-angle:(target-angle)*Math.min(1,dt*5.7);
 hinge.rotation.y=angle;
 const pct=angle/Math.PI;
 frame.position.x=-pct*.65;
 frame.rotation.set(-.15+m.y*.25,-angle*.47+Math.sin(t*.51)*.16+m.x*.55+pct*pct*1.04,-.16+.03*Math.cos(t*.6));
 const scale=Math.min(1,cam.aspect*.93)*.94;
 frame.position.x*=scale;frame.position.y=.04*Math.sin(t*1.6);
 frame.scale.setScalar(scale)
 }
})
