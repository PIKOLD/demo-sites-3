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
scene.add(new T.HemisphereLight(0xfffcf5,0xbfb4ae,1.39));lamp(0xfff6e7,1.86,-3,7,5);lamp(0x96b2d9,.78,5,1,3);env();
let side=0,depth=0;
const cv=document.createElement('canvas');cv.width=650;cv.height=820;
const ctx=cv.getContext('2d'),sky=ctx.createLinearGradient(0,0,0,820);
sky.addColorStop(0,'#60aff0');sky.addColorStop(.7,'#c2ecff');sky.addColorStop(1,'#fffde6');ctx.fillStyle=sky;ctx.fillRect(0,0,650,820);
ctx.fillStyle='#ffffff48';ctx.beginPath();ctx.moveTo(0,450);ctx.lineTo(650,30);ctx.lineTo(650,130);ctx.lineTo(0,590);ctx.fill();
ctx.fillStyle='#ffffff50';ctx.beginPath();ctx.moveTo(0,610);ctx.lineTo(650,151);ctx.lineTo(650,170);ctx.lineTo(0,634);ctx.fill();
const tex=new T.CanvasTexture(cv);tex.colorSpace=T.SRGBColorSpace;
let leaf,baseRotation=1;
function windowModel(){
 leaf=null;
 const w=Number(el.dataset.w||156)/52,h=Number(el.dataset.h||152)/52,n=Number(el.dataset.n||2),sash=Number(el.dataset.sash??1),isDark=el.dataset.tone==='1';
 depth=Math.max(w+.6,h+.44)*2.65;side=w/n;
 const pvc=metal(isDark?0x323940:0xfbf9f3,.14,.32),seal=metal(0x3d494e),joint=metal(isDark?0x111921:0xb9bbbc),glass=new T.MeshBasicMaterial({map:tex,side:T.DoubleSide}),shiny=metal(0xf6f2ed,.4,.2),dark=metal(0x596572);
 function frame(x,y,z,wd,ht,t,thick,m,p=group){
 for(let k of [-1,1]){
 box(wd,t,thick,m,x,y+k*(ht-t)/2,z,p);
 box(t,ht-t*2,thick,m,x+k*(wd-t)/2,y,z,p)
 }}
 frame(0,0,0,w+.1,h+.1,.13,.26,pvc);
 box(w+.45,.085,.58,pvc,0,-h/2-.09,.11);
 box(w+.4,.045,.54,joint,0,-h/2-.153,.11);
 for(let i=0;i<n;i++){
 const x=-w/2+side*(i+.5);
 if(i)box(.12,h,.23,pvc,x-side/2,0,0);
 frame(x,0,.03,side-.1,h-.1,.035,.16,joint);
 const parent=new T.Group();group.add(parent);
 const hinge=i===0?-1:1,opening=i===sash,xx=opening?-hinge*side*.5:0;
 parent.position.set(x-xx,0,.08);
 if(opening){leaf=parent;baseRotation=hinge;parent.rotation.y=hinge*Number(el.dataset.open||.97);
 for(let k of [-1,1])rod(.034,.19,shiny,-hinge*.037,k*(h/2-.31),.018,parent)
 }
 frame(xx,0,0,side-.14,h-.18,.106,.17,pvc,parent);
 frame(xx,0,-.02,side-.34,h-.38,.025,.08,seal,parent);
 box(side-.36,h-.4,.045,glass,xx,0,-.05,parent);
 if(opening){
 const hx=xx-hinge*(side/2-.128);
 box(.065,.15,.09,joint,hx,0,.108,parent);rod(.033,.26,shiny,hx,-.08,.21,parent);box(.06,.06,.13,shiny,hx,.02,.158,parent)
 }
 }
}
mount(windowModel,(y,x,a)=>{group.rotation.set(.155+x,-.115+y-a*.29,.014);if(leaf)leaf.rotation.y=baseRotation*Number(el.dataset.open||.97)*(1-a)},()=>depth);
