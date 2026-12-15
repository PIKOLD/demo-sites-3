import * as T from '../lib/three.module.js';
const el=document.querySelector('[data-scene]'),canvas=el.querySelector('canvas'),r=new T.WebGLRenderer({canvas,alpha:true,antialias:true,preserveDrawingBuffer:true}),scene=new T.Scene(),group=new T.Group(),cam=new T.PerspectiveCamera(30,1,.05,120);
const PI=Math.PI,twice=PI*2,V=(...p)=>new T.Vector3(...p),metal=(color,metalness=0,roughness=.43,other={})=>new T.MeshStandardMaterial({color,metalness,roughness,...other});
function obj(geo,mat,x=0,y=0,z=0,parent=group){let m=new T.Mesh(geo,mat);m.position.set(x,y,z);parent.add(m);return m}
function box(w,h,d,mat,...args){return obj(new T.BoxGeometry(w,h,d),mat,...args)}
function rod(rad,len,mat,...args){return obj(new T.CylinderGeometry(rad,rad,len,40),mat,...args)}
function lamp(col,power,x,y,z){let l=new T.DirectionalLight(col,power);l.position.set(x,y,z);scene.add(l)}
function env(){
 const cv=document.createElement('canvas');cv.width=1024;cv.height=512;
 const c=cv.getContext('2d'),gradient=c.createLinearGradient(0,0,0,512);
 for(let [i,color] of [[0,'#fff'],[.28,'#dbdad9'],[.42,'#30302f'],[.48,'#080807'],[.51,'#fafaf8'],[.56,'#a49787'],[.61,'#292627'],[.85,'#eaddcd'],[1,'#655f5a']])gradient.addColorStop(i,color);
 c.fillStyle=gradient;c.fillRect(0,0,1024,512);
 for(let [x,y,w,h,color] of [[0,140,65,200,'white'],[71,96,45,230,'#100c0a'],[132,84,22,310,'white'],[205,78,138,270,'white'],[360,55,80,260,'black'],[430,20,28,300,'white'],[570,67,172,287,'white'],[755,35,50,320,'#090805'],[843,67,55,290,'white'],[935,79,20,280,'white']]){c.fillStyle=color;c.fillRect(x,y,w,h)}
 let map=new T.CanvasTexture(cv);map.mapping=T.EquirectangularReflectionMapping;map.colorSpace=T.SRGBColorSpace;scene.environment=map;return map
}
function clear(){
 let mats=new Set();group.traverse(o=>{if(o.geometry)o.geometry.dispose();if(o.material)mats.add(o.material)});mats.forEach(m=>m.dispose());group.clear()
}
scene.add(group);
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
function mount(build,orient,dist){
 let yaw=0,tilt=0,busy=0,start=performance.now(),drag,anim=0,dirty=true;
 function resize(){const w=el.clientWidth,h=el.clientHeight;if(!w||!h)return;cam.aspect=w/h;cam.updateProjectionMatrix();r.setPixelRatio(Math.min(2,devicePixelRatio,1550/Math.max(w,h)));r.setSize(w,h,false);order()}
 function order(){if(!busy)busy=requestAnimationFrame(draw)}
 function draw(t){busy=0;if(dirty){clear();build();dirty=false}
 let a=reduced?1:Math.min(1,(t-start)/1800);cam.position.z=dist()/Math.min(1,cam.aspect);
 orient(yaw,tilt,(1-a)**3);r.render(scene,cam);el.classList.add('ready');if(a<1)order()}
 el.addEventListener('pose',order);
 el.addEventListener('render',()=>{dirty=true;order()});
 el.onpointerdown=e=>{drag=[e.clientX,e.clientY,yaw,tilt];el.setPointerCapture(e.pointerId)};
 el.onpointermove=e=>{if(!drag)return;yaw=drag[2]+(e.clientX-drag[0])*.011;tilt=Math.max(-.6,Math.min(.6,drag[3]+(e.clientY-drag[1])*.008));order()};
 el.onpointerup=el.onpointercancel=()=>drag=null;
 el.onkeydown=e=>{if(!['ArrowLeft','ArrowRight','Home'].includes(e.key))return;e.preventDefault();if(e.key==='Home'){yaw=tilt=0}else yaw+=e.key==='ArrowLeft'?-.25:.25;order()};
 document.querySelectorAll('[data-turn]').forEach(b=>b.onclick=()=>{if(reduced){yaw+=PI/2;order();return}cancelAnimationFrame(anim);const from=yaw,t=performance.now();function step(n){let f=Math.min(1,(n-t)/620);yaw=from+PI/2*(1-Math.cos(f*PI))/2;order();if(f<1)anim=requestAnimationFrame(step)}anim=requestAnimationFrame(step)});
 new ResizeObserver(resize).observe(el);resize()
}
env();lamp(0xe5f3ff,1.9,-4,6,3);lamp(0xd8ffe9,1.25,4,0,-3);scene.add(new T.HemisphereLight(0xebf6ff,0x576d86,.7));
const screen=document.createElement('canvas');screen.width=580;screen.height=1250;
function wallpaper(color){
 const ctx=screen.getContext('2d');ctx.fillStyle='#020609';ctx.fillRect(0,0,580,1250);
 for(let j=0;j<6;j++){
 const g=ctx.createRadialGradient(330,620,90,300,620,675);
 g.addColorStop(0,'#172542');g.addColorStop(.56,color);g.addColorStop(.78,'#ecefff');g.addColorStop(1,'#0723ec');
 for(let i=0;i<30;i++){
 ctx.beginPath();ctx.ellipse(290+Math.cos(j*1.5)*165,118+j*209,193+i*2.45,455+i*3.8,1.09,0,PI*2);
 ctx.lineWidth=2.8;ctx.globalAlpha=.08+.86*(i/30)**3;ctx.strokeStyle=g;ctx.stroke()
 }}
 ctx.globalAlpha=1;
 const t=new T.CanvasTexture(screen);t.colorSpace=T.SRGBColorSpace;return t
}
function slab(parent,w,h,d,radius,m,z,x=0,y=0){
 const w2=w/2,h2=h/2,k=radius,shape=new T.Shape();shape.moveTo(w2-k,h2);
 shape.absarc(w2-k,h2-k,k,PI/2,0,true);shape.absarc(w2-k,-h2+k,k,0,-PI/2,true);shape.absarc(-w2+k,-h2+k,k,-PI/2,-PI,true);shape.absarc(-w2+k,h2-k,k,PI,PI/2,true);shape.closePath();
 const sz=d>.05?.024:.002;
 return obj(new T.ExtrudeGeometry(shape,{depth:d,bevelSize:sz,bevelThickness:sz,bevelSegments:4,curveSegments:18}),m,x,y,z,parent)
}
let old;
function build(){
 if(old)old.dispose();
 const idx=el.dataset.tint||0,color=[0xb1b6be,0xe28949,0x3c4655][idx],rim=metal(color,.92,.18),back=metal(color,.53,.37),black=metal(0x090b0e,.48,.22),lens=metal(0x060912,.35,.14),glass=metal(0x24296b,.5,.1),white=metal(0xffecda,.1,.4);
 old=wallpaper(['#57fcbe','#ff660b','#2781ff'][idx]);
 for(let i=0;i<2;i++){
 const device=new T.Group();group.add(device);
 slab(device,1.82,3.81,.176,.31,rim,-.088);
 slab(device,1.80,3.792,.015,.302,back,-.13);
 slab(device,1.81,3.8,.02,.315,black,.117);
 const front=slab(device,1.728,3.711,.006,.275,new T.MeshBasicMaterial({map:old}),.143);
 const pos=front.geometry.attributes.position,uv=front.geometry.attributes.uv;
 for(let v=0;v<pos.count;v++)uv.setXY(v,pos.getX(v)/1.728+.5,pos.getY(v)/3.711+.5);
 slab(device,.51,.148,.008,.074,black,.16,0,1.666);
 for(let j of [-1,1])slab(device,.039,j===1?.52:.32,.082,.018,rim,-.041,j*.93,j===1?.57:.46);
 slab(device,.04,.32,.08,.018,rim,-.04,-.93,.92);
 slab(device,1.651,1.08,.08,.219,back,-.214,0,1.254);
 function circle(x,y,z,rad,thickness,m){const a=rod(rad,thickness,m,x,y,z,device);a.rotation.x=PI/2}
 for(let [a,b] of [[.53,1.52],[.53,1.002],[.083,1.26]]){
 circle(a,b,-.269,.247,.111,rim);circle(a,b,-.329,.219,.022,black);circle(a,b,-.343,.184,.014,lens);circle(a,b,-.359,.115,.02,glass);circle(a,b,-.374,.087,.016,black);circle(a-.045,b+.049,-.388,.031,.008,glass)
 }
 circle(-.581,1.543,-.253,.102,.039,white);circle(-.581,1.02,-.253,.096,.035,black);circle(-.52,1.276,-.253,.034,.035,black);
 if(!i){device.position.set(-.68,.19,-.74);device.rotation.set(-.13,PI-.45,.26,'ZXY')}
 else{device.position.set(.684,-.09,.8);device.rotation.set(.01,-.39,-.19,'ZXY')}
 }
}
mount(build,(y,x,a)=>group.rotation.set(.10+x,.04+y+.66*a,.02,'YXZ'),()=>10.65);
