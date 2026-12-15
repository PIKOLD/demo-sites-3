import * as T from '../lib/three.module.js'
const V=(...p)=>new T.Vector3(...p),pi=Math.PI,tau=2*pi,{sin,cos}=Math;
const gl=new T.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true}),world=new T.Scene(),camera=new T.OrthographicCamera(-3,3,3,-3,.1,50),pivot=new T.Group(),root=new T.Group()
world.add(pivot);pivot.add(root);camera.position.z=14;
const canvas=document.createElement('canvas');canvas.width=1024;canvas.height=512
const c=canvas.getContext('2d'),grad=c.createLinearGradient(0,0,0,512)
;['#eceaf3','#575050','#151411','#e2ddd9','#36363e','#101015','#fff','#6e6561','#27272a'].forEach((color,i)=>grad.addColorStop(i/8,color))
c.fillStyle=grad;c.fillRect(0,0,1024,512)
for(let i=0;i<16;i++){c.fillStyle=i%3?'white':'#100e0c';c.fillRect(61*i,60+70*sin(i),i%4?9+i*2:48,210+120*cos(i))}
const env=new T.CanvasTexture(canvas);env.mapping=T.EquirectangularReflectionMapping;env.colorSpace=T.SRGBColorSpace;world.environment=env;world.environmentIntensity=1.45
world.add(new T.HemisphereLight(0xfffafa,0xb89982,1.22))
for(let [x,y,z,s] of [[-5,6,5,2.1],[4,1,-4,4],[2,-3,3,.68]]){let light=new T.DirectionalLight(0xffffff,s);light.position.set(x,y,z);world.add(light)}
function mat(color,metalness=.94,roughness=.19,opts={}){return new T.MeshStandardMaterial({color,metalness,roughness,...opts})}
function mesh(g,m,x=0,y=0,z=0,p=root){let obj=new T.Mesh(g,m);obj.position.set(x,y,z);p.add(obj);return obj}
function ball(r,m,...x){return mesh(new T.SphereGeometry(r,24,18),m,...x)}
function hoop(r,w,m,...x){return mesh(new T.TorusGeometry(r,w,14,128),m,...x)}
function cube(x,y,z,m,...p){return mesh(new T.BoxGeometry(x,y,z),m,...p)}
function path(fn,n,w,m,p=root,closed=false){let a=Array.from({length:n+1},(_,i)=>V(...fn(i/n)));return mesh(new T.TubeGeometry(new T.CatmullRomCurve3(a,closed),Math.max(25,n),w,8,closed),m,0,0,0,p)}
let pitch=0,yaw=0,drag,x,y,raf,live=false
function render(){raf=0;pivot.rotation.set(pitch,yaw,0);gl.render(world,camera);if(!live){live=true;stage.classList.add('live')}}
function draw(){if(!raf)raf=requestAnimationFrame(render)}
function resize(){let w=stage.clientWidth,h=stage.clientHeight;if(!w||!h)return;let d=Math.min(devicePixelRatio,1.8,1150/w);gl.setSize(w*d,h*d,false);camera.left=-3*w/h;camera.right=3*w/h;camera.updateProjectionMatrix();draw()}
function start(){
 stage.append(gl.domElement)
 window.rebuild=()=>{root.traverse(o=>{if(o.geometry)o.geometry.dispose();if(o.material){o.material.map?.dispose();o.material.dispose()}});root.clear();model();draw()}
 stage.onpointerdown=e=>{x=e.clientX;y=e.clientY;drag=true;stage.setPointerCapture(e.pointerId)}
 stage.onpointermove=e=>{if(!drag)return;yaw+=(e.clientX-x)*.012;pitch=Math.max(-1.3,Math.min(1.3,pitch+(e.clientY-y)*.009));x=e.clientX;y=e.clientY;draw()}
 stage.onpointercancel=stage.onlostpointercapture=stage.onpointerup=()=>drag=false
 stage.onkeydown=e=>{if(!e.key.startsWith('Arrow'))return;e.preventDefault();yaw+=({ArrowLeft:-.2,ArrowRight:.2}[e.key]||0);pitch+=({ArrowUp:-.2,ArrowDown:.2}[e.key]||0);draw()}
 stage.ondblclick=()=>{pitch=yaw=0;draw()}
 window.rebuild();resize();new ResizeObserver(resize).observe(stage)
 if(!reduced){let t=performance.now();function enter(now){if(drag)return;let a=Math.min(1,(now-t)/1700);yaw=-.76*(1-a)**3;draw();if(a<1)requestAnimationFrame(enter)}requestAnimationFrame(enter)}
}

function model(){
 let metal=mat([0xffc062,0xfff9f1,0xffa488][state.gold],1,.165),dark=mat(0x392118,.85,.36)
 root.rotation.set(.87,-.25,.49);root.position.y=-.48
 let rose=state.shape===1,halo=state.halo!==1
 const shank=new T.Shape();shank.absarc(0,0,1.65,0,tau,false)
 const hole=new T.Path();hole.absarc(0,0,1.41,0,tau,true);shank.holes.push(hole)
 mesh(new T.ExtrudeGeometry(shank,{curveSegments:96,depth:.34,bevelSize:.068,bevelThickness:.065,bevelSegments:7}),metal,0,0,-.17)
 const table=new T.Group();table.position.y=1.65;table.rotation.x=-pi/2;root.add(table)
 function cut(diamond,n,r,z,group,x=0,y=0){
 let a=[],cols=[],p=(i,f,h)=>[r*cos(i*tau/n)*f,r*sin(i*tau/n)*f,z+r*h]
 const colors=diamond?[0xbbbacc,0x625f58,0xffffff,0xeae9ee,0x847869,0xffffff]:[0x027448,0x15ba77,0x011c14,0x01492d,0x07c666,0x169756,0x005434,0x56ed91]
 function tri(A,B,C,k){a.push(...A,...B,...C);let col=new T.Color(colors[Math.abs(k)%colors.length]);for(let j=0;j<3;j++)cols.push(...col.toArray())}
 for(let i=0;i<n;i++){
 let q=i*7+Math.floor(i/2),A=p(i,1,0),B=p(i+1,1,0),C=p(i+.5,.8,.23),D=p(i,.56,.38),E=p(i+1,.56,.38)
 tri(A,B,C,q);tri(A,C,D,q+3);tri(C,B,E,q+4);tri(C,E,D,q+5);tri(B,A,p(0,0,-.64),q)
 let F=p(i+.5,.29,.381);tri(D,E,F,q+3);tri(E,p(i+1.5,.29,.381),F,q+1);tri(F,p(i+1.5,.29,.381),p(0,0,.38),diamond?q:3)
 }
 let geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(a,3));geo.setAttribute('color',new T.Float32BufferAttribute(cols,3));geo.computeVertexNormals()
 return mesh(geo,mat(0xffffff,.26,.09,{vertexColors:true,envMapIntensity:.55,emissive:diamond?0x111115:0x001308,side:T.DoubleSide}),x,y,0,group)
 }
 table.scale.y=rose?1:1.18
 let gem=cut(false,rose?24:8,.75,.46,table);gem.rotation.z=pi/8;if(!rose)gem.scale.y=1.08
 for(let i=0;i<2;i++)hoop(.73+i*.07,.07,metal,0,0,.26+i*.065,table)
 for(let i=0;i<4;i++){let a=pi/4+i*pi/2,x=.69*cos(a),y=.69*sin(a);mesh(new T.CylinderGeometry(.044,.082,.57,16),metal,x,y,.31,table).rotation.x=pi/2;ball(.075,metal,x,y,.56,table)}
 if(halo){
 hoop(.89,.11,metal,0,0,.27,table)
 for(let i=0;i<24;i++){let a=i*pi/12;cut(true,10,.113,.411,table,.912*cos(a),.912*sin(a));ball(.029,metal,.99*cos(a+.13),.99*sin(a+.13),.41,table)}
 }
 for(let s of [-1,1]){for(let z of [-.18,.18])path(t=>[s*(.34+1.1*t),1.79-.98*t*t,z*(2-t)],30,.07,metal)
 for(let i=0;i<9;i++){let a=.54+i*.149,g=new T.Group();g.rotation.z=-s*a;root.add(g);let stone=cut(true,10,.113,0,g);stone.rotation.x=-pi/2;stone.position.y=1.726;hoop(.118,.022,metal,0,1.706,0,g).rotation.x=-pi/2}}
}

start();