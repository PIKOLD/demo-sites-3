import * as THREE from '../lib/three.module.js';
const stage=document.querySelector('.scene'),motion=!matchMedia('(prefers-reduced-motion: reduce)').matches;
let closed=false,a=1,angle=-.57,view=.54,visible=true,origin;
function dimensions(){const dims=['len','wid','hei'].map(id=>Math.max(1,Math.min(9999,Number(document.getElementById(id).value)||1)));document.querySelector('#meter').textContent=dims.join(' × ')+' мм';return dims}
function init(){
 const r=new THREE.WebGLRenderer({antialias:true,alpha:true});r.setPixelRatio(Math.min(devicePixelRatio,1.6));const s=new THREE.Scene(),cam=new THREE.OrthographicCamera(-1,1,1,-1,.1,50);cam.position.z=9;
 const obj=new THREE.Group();s.add(obj);s.add(new THREE.HemisphereLight(0xfff8e1,0xffd0ac,1.52));
 function sun(x,y,z,c,v){const l=new THREE.DirectionalLight(c,v);l.position.set(x,y,z);s.add(l)}sun(-4,6,4,0xfff7eb,2.18);sun(2,4,-2,0xf9ffe5,1.35);
 const c=document.createElement('canvas');c.width=1024;c.height=700;const ctx=c.getContext('2d');
 ctx.fillStyle='#cd935b';ctx.fillRect(0,0,1024,700);for(let i=0;i<49000;i++){ctx.fillStyle='rgba(70,36,15,'+Math.random()*.14+')';ctx.fillRect(Math.random()*1024,Math.random()*700,Math.random()*3,2)}
 const kraft=new THREE.CanvasTexture(c);kraft.colorSpace=THREE.SRGBColorSpace;
 const board=new THREE.MeshStandardMaterial({map:kraft}),inner=new THREE.MeshStandardMaterial({color:0x95633c}),ink='#143929';
 const getTex=()=>{let t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return t};
 const plain=document.createElement('canvas');plain.width=c.width;plain.height=c.height;plain.getContext('2d').drawImage(c,0,0);kraft.image=plain;
 ctx.fillStyle=ink;ctx.font='bold 58px Arial';ctx.fillText('ЦЕНТР УПАКОВКИ',62,112);ctx.font='bold 32px Arial';ctx.fillText('И ДИЗАЙНА',66,157);
 ctx.fillStyle='#bbfc47';ctx.fillRect(746,0,165,700);ctx.fillStyle=ink;ctx.font='bold 42px Arial';ctx.fillText('ЦУД',783,102);ctx.lineWidth=14;ctx.strokeStyle=ink;
 for(let k=0;k<3;k++){ctx.beginPath();ctx.moveTo(422,385+k*58);ctx.lineTo(231,296+k*58);ctx.lineTo(50,380+k*58);ctx.lineTo(231,469+k*58);ctx.lineTo(422,385+k*58);ctx.stroke()}
 ctx.font='bold 22px monospace';ctx.fillText('CENTERPACKS.RU',62,651);
 const printed=new THREE.MeshStandardMaterial({map:getTex()});let arms=[];
 function make(){
 obj.traverse(node=>{if(node.geometry)node.geometry.dispose()});obj.clear();arms=[];
 let values=dimensions(),scale=3.22/Math.max(...values),[w,d,h]=values.map(v=>Math.max(.07,v*scale)),th=.024;
 function panel(p,x,y,z,X,Y,Z,mat=board){let ms=new THREE.Mesh(new THREE.BoxGeometry(x,y,z),mat);ms.position.set(X,Y,Z);p.add(ms);return ms}
 panel(obj,w,th,d,0,-h/2,0,inner);
 for(let sign of [-1,1]){
 panel(obj,w,h,th,0,0,sign*d/2,sign===1?[board,board,board,board,printed,inner]:board);
 panel(obj,th,h,d,sign*w/2,0,0);
 for(let side of [true,false]){
 let hinge=new THREE.Group();obj.add(hinge);hinge.position.set(side?sign*w/2:0,h/2+(side?0:th*1.5),side?0:sign*d/2);
 let length=side?Math.min(w/2,d/2):d/2;panel(hinge,side?th:w-.012,length,side?d-.014:th,0,length/2,0);
 arms.push({hinge,dir:side?'z':'x',sign:side?sign:-sign,side});
 }}
 obj.position.y=-d*.146;fit()
 }
 function fit(){let W=stage.clientWidth,H=stage.clientHeight;let v=Math.max(3.05,3.43*W/H);r.setSize(W,H);cam.left=-v;cam.right=v;cam.top=v*H/W;cam.bottom=-cam.top;cam.updateProjectionMatrix()}
 make();stage.replaceChildren(r.domElement);new ResizeObserver(fit).observe(stage);
 document.querySelector('#build').oninput=make;
 document.querySelector('#lid').onclick=e=>{closed=!closed;e.target.textContent=closed?'Открыть короб':'Закрыть короб'};
 document.querySelector('#spin').onclick=()=>angle+=Math.PI/2;
 stage.onpointerdown=e=>{origin=[e.clientX,angle];stage.setPointerCapture(e.pointerId)};
 stage.onpointerup=stage.onpointercancel=()=>origin=undefined;
 stage.onpointermove=e=>{if(origin)angle=origin[1]+(e.clientX-origin[0])*.012};
 new IntersectionObserver(es=>visible=es[0].isIntersecting).observe(stage);
 let y=angle-.37;function tick(t){requestAnimationFrame(tick);if(!visible||document.hidden)return;
 a+=((closed?0:1)-a)*(motion?.095:1);y+=(angle-y)*(motion?.12:1);
 arms.forEach(({hinge,dir,sign,side})=>hinge.rotation[dir]=sign*(Math.PI*.5-(side?Math.max(0,a*1.22-.22)*2.22:Math.min(1,a*1.24)*2.67)));
 obj.rotation.set(view+(motion?.025*Math.sin(t/1150):0),y+(motion&&!origin?.09*Math.sin(t/1800):0),-.063,'ZXY');r.render(s,cam)
 }tick(0)
}
try{init()}catch{document.querySelector('.road').hidden=true;document.querySelector('#build').oninput=dimensions}
