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
let d;
scene.add(new T.HemisphereLight(0xffffff,0xbaa284,1.46));lamp(0xffecd3,2.1,4,8,5);lamp(0xe4f3ff,.8,-5,2,-3);
function settlement(){
 const {width=8,length=9,floors=1,material=0}=el.dataset;
 const w=+width,l=+length,h=+floors*2.8,peak=w*.30;
 d=2.21*Math.max(Math.hypot(w+1,l+1),h+peak+1);
 let timber=metal([0xd99952,0xc88c51,0xe3e0d4][material]),roof=metal(0x263336),edge=metal(0x546065),frame=metal(0xfff2da),base=metal(0x68594a),glass=metal(0x365568,.08,.21),floor=metal(0x556756);
 box(w+.4,.28,l+.4,base,0,-.14,0);box(w+.88,.1,l+.88,floor,0,-.33,0);
 const parts=material==2?Math.round(h/.4):Math.round(h/.23),q=h/parts;
 box(w-.16,h,l-.16,timber,0,h/2,0);
 for(let i=0;i<parts;i++)for(let side of [-1,1]){
 let y=(i+.5)*q;
 if(material==1){
 rod(q*.56,w+.59,timber,0,y,side*l/2).rotation.z=PI/2;
 rod(q*.56,l+.59,timber,side*w/2,y+.05,0).rotation.x=PI/2
 }else{
 box(w+.18,q*.96,.16,timber,0,y,side*l/2);
 box(.16,q*.96,l+.18,timber,side*w/2,y,0)
 }
 }
 const a=Math.atan(peak/(w/2)),span=(w/2+.48)/Math.cos(a);
 for(let side of [-1,1]){
 const gable=new T.Shape();gable.moveTo(-w/2,0);gable.lineTo(0,peak);gable.lineTo(w/2,0);gable.closePath();
 obj(new T.ExtrudeGeometry(gable,{bevelEnabled:false,depth:.17}),timber,0,h,side*l/2-.085);
 let mid=h+peak-.5*span*Math.sin(a),x=side*(w/2+.48)*.5;
 box(span,.2,l+1,roof,x,mid,0).rotation.z=-side*a;
 box(span,.23,.09,frame,x,mid-.03,l/2+.5).rotation.z=-side*a;
 for(let p=-l/2-.45;p<l/2+.5;p+=.54)box(span,.05,.04,edge,x,mid+.11,p).rotation.z=-side*a;
 for(let i=0;i<floors;i++){
 const yy=1.44+i*2.8;
 if(w>=5||i===1){
 let xx=side*w*.315;
 box(w*.19,1.6,.17,frame,xx,yy,l/2+.14);box(w*.19-.18,1.39,.1,glass,xx,yy,l/2+.25);box(.055,1.39,.1,frame,xx,yy,l/2+.31)
 }
 for(let j=0;j<(l<6?1:2);j++){let z=l<6?0:(j-.5)*l*.51;
 box(.16,1.45,1.45,frame,side*(w/2+.14),yy,z);box(.1,1.25,1.25,glass,side*(w/2+.25),yy,z);box(.1,1.25,.065,frame,side*(w/2+.31),yy,z)}
 }
 }
 box(1.24,2.37,.15,frame,0,1.185,l/2+.15);box(1.06,2.24,.1,roof,0,1.12,l/2+.25);box(.72,1.12,.1,glass,0,1.55,l/2+.31);
 box(1.8,.15,1,base,0,-.02,l/2+.55);box(2.2,.16,1.4,base,0,-.18,l/2+.64);
 box(.65,peak*.76+1,.65,edge,w*.32,h+peak*.76,-l*.27);
 group.position.y=-(h+peak)*.45
}
mount(settlement,(y,x,start)=>group.rotation.set(.39+x,-.59+y+start*.62,0,'XYZ'),()=>d);
