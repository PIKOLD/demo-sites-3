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
 const black=mat(0x272627,.78,.285),gold=mat(0xb1793a,.81,.36),iron=mat(0x625e59,.79,.34)
 let w=+$('#width').value/100,h=+$('#height').value/100,gate=state.wicket,pattern=state.pattern
 let sc=Math.min(7.8/(w+gate*1.15+.4),4.65/(h+.44))
 root.scale.setScalar(sc);root.position.y=-(h/2+.1)*sc;root.rotation.set(-.16,-.26,0)
 function post(x){
 cube(.132,h+.245,.132,black,x,(h+.245)/2,0)
 cube(.195,.065,.195,iron,x,h+.245,0)
 for(let y of [.12,h,h+.19])cube(.15,.03,.15,gold,x,y,0)
 mesh(new T.ConeGeometry(.15,.144,4),black,x,h+.34,0).rotation.y=pi/4
 ball(.043,gold,x,h+.435,0)
 }
 let middle=gate*-.58
 post(middle-w/2-.07);post(middle+w/2+.07)
 function leaf(left,size,dir,single=false){
 let g=new T.Group();g.position.x=left;root.add(g);g.scale.x=dir
 g.rotation.y=single?0:-dir*Number($('#open').value)*pi/180
 let count=Math.max(4,Math.round(size/.22))
 const y=u=>h-.13+(state.crown?.26*(single?sin(pi*u):sin(pi*u*.5)):0)
 for(let i=0;i<=count;i++){
 let t=i/count,xx=t*(size-.08)+.04
 cube(i==0||i==count?.053:.021,y(t),.035,black,xx,y(t)/2+.07,0,g)
 if(i==0||i==count)continue
 let tip=y(t)+.06
 mesh(new T.OctahedronGeometry(.048),gold,xx,tip,0,g).scale.y=2.15
 for(let yy of [.32,y(t)-.23])cube(.044,.057,.047,gold,xx,yy,.01,g)
 if(pattern===1){
 let obj=cube(.137,.137,.027,iron,xx,y(t)*.5,.02,g);obj.rotation.z=pi*.25
 ball(.039,gold,xx,y(t)*.5,.05,g)
 }else if(pattern===0){
 for(let s of [1,-1])path(t=>{let a=t*pi*2.35,r=.128*(1-t)+.026;return [xx+s*(.092-r*cos(a)),y(i/count)*.5+s*(.223+r*sin(a)),.034]},53,.015,iron,g)
 ball(.029,gold,xx,y(t)*.5,.06,g)
 }
 }
 for(let dy of [.02,-.23])path(t=>[.022+t*(size-.044),dy+y(t),0],40,dy>0?.036:.018,black,g)
 for(let z of [.093,.32])cube(size-.04,.045,.044,black,size/2,z,0,g)
 for(let i=0;i<count;i++)hoop(Math.min(.087,(size-.04)/count*.43),.014,iron,.04+(i+.5)*(size-.08)/count,.21,.01,g)
 if(single)cube(.135,.04,.066,gold,size-.11,h*.55,.056,g)
 }
 leaf(middle-w/2,w/2,1);leaf(middle+w/2,w/2,-1)
 if(gate){post(middle+w/2+1.23);leaf(middle+w/2+1.15,1,-1,true)}
}

start();