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
 root.rotation.set(-.16,-.34,-.22);root.position.y=-.12;root.scale.set(1,1.15,1)
 const metal=mat(0xeee9dc,1,.135),pearl=mat(0xd2cec8,.84,.24),dark=mat(0x413e3a),trim=mat(0xffe2af,.96,.2)
 const tex=document.createElement('canvas');tex.width=tex.height=512;const ctx=tex.getContext('2d'),im=ctx.createImageData(512,512)
 const [a,b]=[[[2,50,32],[70,230,176]],[[61,8,32],[230,95,123]],[[25,13,49],[162,122,231]],[[5,71,102],[93,205,232]]][state.stone]
 for(let i=0;i<512*512;i++){let x=(i%512)/51,y=Math.floor(i/512)/30,u=x+y*.29,v=y+.23*sin(4*u+cos(2*y))+.5*sin(u*2)+sin(y*.8+u)+.025*sin(32*u-16*y);let f=.37+.13*sin(v*.8)+.09*sin(v*2)+.06*cos(v*4)+.04*cos(v*8)+.02*sin(28*v)+.035*Math.random();if(state.stone===3&&sin(v*2)>.974)f-=.3
 for(let j=0;j<3;j++)im.data[4*i+j]=a[j]+(b[j]-a[j])*f;im.data[4*i+3]=255}
 ctx.putImageData(im,0,0);const map=new T.CanvasTexture(tex);map.colorSpace=T.SRGBColorSpace
 mesh(new T.SphereGeometry(.985,96,64),new T.MeshPhysicalMaterial({map,color:0xffffff,metalness:.09,roughness:.22,clearcoat:1,clearcoatRoughness:.1,envMapIntensity:.56}),0,0,.095).scale.set(.945,1,.59)
 hoop(.97,.09,dark);hoop(.956,.048,metal,0,0,.21);hoop(1.055,.044,metal);hoop(1.78,.041,metal)
 for(let r of [1.09,1.75])for(let s of [-1,1])path(t=>{let q=t*tau,h=r+s*.023*cos(q*105);return [h*cos(q),h*sin(q),.05+s*.023*sin(q*105)]},960,.021,metal)
 for(let i=0;i<16;i++){
 let q=i*pi/8,g=new T.Group();root.add(g);g.rotation.z=q
 path(t=>[.285*sin(t*tau)*sin(pi*t),1.1+.63*sin(pi*t),.015],60,.032,metal,g)
 for(let s of [-1,1])path(t=>{let v=t*9,r=.19*(1-t)+.022;return [s*(.115+r*sin(v)),1.31+r*cos(v),.084]},55,.021,pearl,g)
 ball(.065,trim,0,1.56,.065,g);ball(.054,metal,0,1.785,.06,g)
 ball(.045,metal,.17,1.79,.02,g)
 }
 const bail=hoop(.213,.066,metal,0,1.97,0);bail.scale.x=.75
 for(let i=-1;i<=1;i++)hoop(.16,.034,metal,i*.06,2.18,0).rotation.y=1.3
}

start();