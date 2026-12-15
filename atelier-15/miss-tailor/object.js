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
 let len=[2.92,3.72,4.22][state.len],up=state.band===1?.42:.06,hem=len*.5
 root.rotation.set(.16,.42,0)
 let fabric=[0x342f35,0x96344b,0xe3a88f][state.fabric]
 const tex=document.createElement('canvas');tex.width=tex.height=256;let ctx=tex.getContext('2d');ctx.fillStyle='#ddd';ctx.fillRect(0,0,256,256)
 for(let i=0;i<256;i++){ctx.fillStyle=i%2?'#ffffff42':'#16100f29';ctx.fillRect(i,0,1,256);ctx.fillRect(0,i,256,1)}
 let weave=new T.CanvasTexture(tex);weave.wrapS=weave.wrapT=T.RepeatWrapping;weave.repeat.set(8,4)
 let cloth=mat(fabric,.01,.79,{map:weave,side:T.DoubleSide}),stitch=mat([0x201c20,0x501a24,0x855542][state.fabric],0,.97)
 const surface=(u,v,add=0)=>{
 let t=v*len,r=1.03+.43*(1-Math.exp(-t*2.3))-.32*v**2+.014*cos(16*pi*u+t)*sin(pi*v)+.01*cos(47*u-2*v)
 if(state.band===2&&t<.13)r-=.025
 if(t<0)r+=t*.15
 let angle=(u-.5)*tau
 let slit=Math.max((v-.73)/.27,0)
 if(state.vent===1)angle-=(u-.5)*.33*slit
 else if(u>.96&&v>.71)angle+=.125*Math.min(1,(v-.71)*18)*(u-.96)/.04
 let z=(r*.635+.095*Math.exp(-6*(t-1)**2)+add)*cos(angle)
 if(state.vent===0&&u>.96&&v>.71)z-=.041*(u-.96)/.04
 return [(r+add)*sin(angle),hem-t-.14,z]
 }
 function panel(v1,v2,extra){
 let a=[],uv=[],indices=[],g=new T.BufferGeometry()
 for(let j=0;j<=88;j++)for(let i=0;i<=120;i++){
 let u=i/120,v=v1+(v2-v1)*j/88,k=a.length/3;a.push(...surface(u,v,extra));uv.push(u,v)
 if(j*i)indices.push(k,k-121,k-1,k-1,k-121,k-122)
 }
 g.setAttribute('position',new T.Float32BufferAttribute(a,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(indices);g.computeVertexNormals();mesh(g,cloth)
 }
 panel(0,1,0)
 if(state.band!==2)panel(-up/len,.05,.028)
 for(let v of [1,.978,state.band===2?0:-up/len,state.band===2?.02:.05])path(u=>surface(u,v,.03),132,.008,stitch)
 for(let u of [.25,.75,0,1])path(v=>surface(u,v,.013),95,.011,stitch)
 for(let u of [.085,.915,.43,.57])path(t=>surface(u+.012*sin(pi*t),.05+.19*t,.006),40,.009,stitch)
 if(state.band!==2){
 let m=mat(0xc09b69,.82,.36)
 ball(.062,m,0,hem+up*.52-.2,-.71).scale.z=.37
 for(let u of [.17,.35,.65,.83])path(t=>surface(u,-up/len+t*(up/len+.07),.06),22,.028,cloth)
 }
}
window.flip=back=>{let t0=performance.now(),target=back?pi:0,init=yaw;pitch=0;function move(t){let f=reduced?1:Math.min(1,(t-t0)/500);yaw=init+(target-init)*(.5-.5*cos(pi*f));draw();if(f<1)requestAnimationFrame(move)}requestAnimationFrame(move)}

start();