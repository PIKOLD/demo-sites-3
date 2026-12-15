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
 let fur=mat(0xf5ede1,.01,.97),sole=mat(0x442721,.1,.69),lining=mat(0xbca08f,.01,.86),seam=mat(0xffe8cf,.08,.8),hide=mat([0x862239,0x502721,0xbb6828][state.tone],.01,.83,{side:T.DoubleSide})
 let split=state.layer
 root.rotation.set(.49,-.5,-.09);root.position.y=-.15
 const a=split?.75:0,b=split?-.82:0
 let outline=new T.Shape()
 for(let i=0;i<=160;i++){
 let t=i*pi/80,x=2.25*cos(t),z=(.96+.13*cos(t))*sin(t)
 if(i===0)outline.moveTo(x,z);else outline.lineTo(x,z)
 }
 mesh(new T.ExtrudeGeometry(outline,{depth:.1,bevelSize:.045,bevelThickness:.06,bevelSegments:5}),sole,0,-.76+b,0).rotation.x=pi/2
 for(let i=-8;i<=8;i++)cube(.06,.05,1.67*Math.sqrt(1-i*i/81),sole,i*.24,-.93+b,0)
 let foot=ball(1,lining,0,-.69,0);foot.scale.set(2.15,.11,.84)
 const at=(t,v)=>{
 let q=t*tau,f=cos(q),z=sin(q)
 return [(2.24-.98*v**1.92)*f-.85*v**1.56,-.65+a+v*(1.56-.05*f)-.56*Math.max(0,f)*sin(pi*v),z*((.98+.12*f)*(1-v)+v*.76)]
 }
 let pts=[],ix=[],geo=new T.BufferGeometry()
 for(let i=0;i<=36;i++)for(let j=0;j<=120;j++){
 let k=pts.length/3;pts.push(...at(j/120,i/36));if(i*j)ix.push(k-1,k-121,k,k-122,k-121,k-1)
 }
 geo.setAttribute('position',new T.Float32BufferAttribute(pts,3));geo.setIndex(ix);geo.computeVertexNormals();mesh(geo,hide)
 path(t=>at(t,.04),140,.026,seam)
 for(let f of [.27,.73]){path(t=>at(f,t),70,.044,hide);path(t=>at(f+.008,t),68,.016,seam)}
 let roll=t=>[-.83+1.29*cos(t*tau),.9+a-.15*cos(t*tau),.755*sin(t*tau)]
 path(roll,175,.245,fur)
 let inst=new T.InstancedMesh(new T.IcosahedronGeometry(1,0),fur,5800),o=new T.Object3D()
 for(let i=0;i<inst.count;i++){
 let t=Math.random(),q=t*tau,h=Math.random()*tau,r=.22+.045*Math.random(),p=roll(t)
 o.position.set(p[0]+r*cos(h)*cos(q),p[1]+r*sin(h),p[2]+r*cos(h)*sin(q))
 o.scale.setScalar(.034+Math.random()*.036);o.rotation.set(h,q,h+q);o.updateMatrix();inst.setMatrixAt(i,o.matrix)
 }
 root.add(inst)
}

start();