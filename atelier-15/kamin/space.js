import * as T from '../lib/three.module.js'
const host=document.querySelector('.model'),renderer=new T.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true,powerPreference:'low-power'}),scene=new T.Scene(),cam=new T.PerspectiveCamera(28,1,.05,90),root=new T.Group(),canvas=renderer.domElement
renderer.setPixelRatio(Math.min(devicePixelRatio,1.75))
renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap
renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.07
host.append(canvas);scene.add(root)
canvas.setAttribute('aria-label',host.getAttribute('aria-label'))
const key=new T.DirectionalLight(0xffebd8,2.5)
key.position.set(-4,7,4);key.castShadow=true;key.shadow.mapSize.set(1024,1024);Object.assign(key.shadow.camera,{left:-3,right:3,top:3,bottom:-3,near:.2,far:18});key.shadow.normalBias=.008;key.shadow.bias=-.0004
const hemi=new T.HemisphereLight(0xf7faff,0xf4ded3,1.65)
scene.add(key,hemi)
function texture(w,h,paint){let c=document.createElement('canvas');c.width=w;c.height=h;paint(c.getContext('2d'),w,h);let tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;return tex}
const env=texture(1024,512,(c,w,h)=>{c.fillStyle='#544a48';c.fillRect(0,0,w,h);c.fillStyle='#aaa69b';c.fillRect(0,0,w,h/2);for(let x of [100,255,270,285,500,740]){c.fillStyle='#fff';c.fillRect(x,85,x==500?150:x<300&&x>200?10:65,240)}c.fillStyle='#24292c';c.fillRect(330,0,90,480)})
env.mapping=T.EquirectangularReflectionMapping;scene.environment=env;scene.environmentIntensity=.75
const grain=texture(384,768,(c,w,h)=>{c.fillStyle='#edddc4';c.fillRect(0,0,w,h);for(let i=0;i<2300;i++){let x=Math.random()*w,y=Math.random()*h;c.strokeStyle='rgba(90,46,11,'+Math.random()*.16+')';c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+Math.random()*12-6,y+120,x,y+Math.random()*640);c.stroke()}})
const shadow=texture(256,256,c=>{let g=c.createRadialGradient(128,128,0,128,128,128);g.addColorStop(0,'#120702bf');g.addColorStop(.54,'#160d0555');g.addColorStop(1,'#0000');c.fillStyle=g;c.fillRect(0,0,256,256)})
function mat(color,metalness=.04,roughness=.47,opts={}){return new T.MeshStandardMaterial({color,metalness,roughness,...opts})}
function add(geo,m,x,y,z,g=root){let o=new T.Mesh(geo,m.isMaterial?m:mat(m));o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;g.add(o);return o}
function group(x=0,y=0,z=0,g=root){let a=new T.Group();a.position.set(x,y,z);g.add(a);return a}
function box(w,h,d,x,y,z,m,g){return add(new T.BoxGeometry(w,h,d),m,x,y,z,g)}
function cyl(r,h,x,y,z,m,g){return add(new T.CylinderGeometry(r,r,h,56),m,x,y,z,g)}
function lathe(p,m,x=0,y=0,z=0,g=root){return add(new T.LatheGeometry(p.map(q=>new T.Vector2(...q)),100),m,x,y,z,g)}
function ground(w,d){let o=add(new T.PlaneGeometry(w,d),new T.MeshBasicMaterial({map:shadow,transparent:true,depthWrite:false}),0,.001,0);o.rotation.x=-Math.PI/2;o.castShadow=false
 let f=add(new T.PlaneGeometry(16,16),new T.ShadowMaterial({opacity:.13}),0,0,0);f.rotation.x=-Math.PI/2;f.castShadow=false}
let built=false,aim=0,width=3,height=3,pitch=.18,angle=-.52,target=-.27,anim,raf,active=false,dirty=true
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches
function frame(ms){
 raf=0;if(!active)return
 let diff=target-angle
 angle+=diff*(reduce?1:.13)
 root.rotation.y=angle
 const topBar=host.parentElement.querySelector('.shutter'),tight=host.clientHeight<460
 let z=Math.max(width/cam.aspect,height*(tight?(topBar?1.23:1.13):1))*2.08
 let center=aim+(tight&&topBar ? .18:0)
 cam.position.set(0,center+z*Math.sin(pitch),z*Math.cos(pitch));cam.lookAt(0,center,0)
 if(anim)anim(ms/1000)
 renderer.render(scene,cam)
 host.classList.add('ready')
 if(Math.abs(diff)>.0005||(anim&&!reduce))tick()
}
function tick(){if(!raf)raf=requestAnimationFrame(frame)}
new ResizeObserver(()=>{let w=host.clientWidth,h=host.clientHeight;if(!w||!h)return;renderer.setSize(w,h);cam.aspect=w/h;cam.updateProjectionMatrix();tick()}).observe(host)
const poster=new Image()
poster.alt='';poster.className='rest'

new IntersectionObserver(([e])=>{
 active=e.isIntersecting
 if(active){host.classList.remove('idle');tick()}
 else if(host.classList.contains('ready')){
  if(!poster.isConnected)host.append(poster)
  poster.src=canvas.toDataURL('image/webp',.91)
  host.classList.add('idle')
 }
},{rootMargin:'80px'}).observe(host)
canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();host.classList.remove('ready','idle');host.classList.add('static')})
canvas.addEventListener('webglcontextrestored',()=>{host.classList.remove('static');tick()})
let drag
canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId);drag=[e.clientX,target]}
canvas.onlostpointercapture=()=>drag=null
canvas.onpointermove=e=>{if(drag){target=drag[1]+(e.clientX-drag[0])*.013;tick()}}
host.querySelectorAll('[data-spin]').forEach(b=>b.onclick=()=>{target+=Number(b.dataset.spin)*.55;tick()})
export function redraw(s){
 root.traverse(o=>{o.geometry?.dispose();o.material?.dispose()});const previous=target;root.clear();anim=null;build(s);if(!built){angle=target-(reduce?0:.38);built=true}else target=previous;tick()
}

function build({light=0}){
 aim=.88;pitch=.31;width=2.8;height=2.85
 const steel=mat(0x323234,.72,.38),fire=new T.PointLight(0xff690d,light?1:7,4)
 fire.position.set(0,.78,0);root.add(fire)
 key.intensity=light?3:.8;hemi.intensity=light?1.9:.25
 ground(2.5,2);cyl(.67,.12,0,.085,0,steel);cyl(.72,.26,0,.23,0,steel)
 for(let i=0;i<34;i++){
 let a=i*Math.PI/17,plane=group(),f=new T.Shape(),top=.42+1.66*Math.pow((1-Math.cos(a))*.5,.78)
 plane.rotation.y=a
 const r=y=>.68+.29*Math.sin(y*2.12)-.012*y
 f.moveTo(r(0),0);for(let k=1;k<=25;k++)f.lineTo(r(top*k/25),top*k/25)
 for(let k=25;k>=0;k--)f.lineTo(r(top*k/25)-.142,top*k/25)
 f.closePath()
 add(new T.ExtrudeGeometry(f,{depth:.022,bevelThickness:.005,bevelSize:.004,bevelSegments:2}),steel,0,.01,0,plane).rotation.y=-Math.PI/2
 }
 if(!light){
 const time={value:0}

 for(let i=0;i<4;i++){
 const sm=new T.ShaderMaterial({
 uniforms:{clock:time,offset:{value:i*32.71}},
 transparent:true,side:T.DoubleSide,blending:T.AdditiveBlending,depthWrite:false,
 vertexShader:`varying vec2 uvp;
 void main(){uvp=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}`,
 fragmentShader:`uniform float clock;uniform float offset;varying vec2 uvp;
 float hash(vec2 v){vec3 a=fract(vec3(v.xyx)*vec3(.1031,.1119,.0992));a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
 float noise(vec2 v){
 vec2 cell=floor(v), f=fract(v); f=f*f*(3.-2.*f);
 return mix(mix(hash(cell),hash(cell+vec2(1,0)),f.x),mix(hash(cell+vec2(0,1)),hash(cell+vec2(1,1)),f.x),f.y);}
 float fbm(vec2 p){return .56*noise(p)+.27*noise(p*2.1)+.12*noise(p*4.5)+.05*noise(p*9.);}
 void main(){
 float y=uvp.y,x=uvp.x-.5;
 vec2 p=vec2(x*7.+offset,y*3.-clock*1.5);
 float wind=fbm(p*.63)-.5;
 float tongue=fbm(p+vec2(1.4*wind,-clock*.28));
 float edge=1.-2.55*abs(x+wind*y*.73)-y*1.06;
 float power=(tongue-.52)*1.16+edge;
 float glow=smoothstep(.14,.72,power)*(1.-smoothstep(.68,1.,y))*(1.-smoothstep(.35,.5,abs(x)));
 vec3 col=mix(vec3(.94,.117,.006),vec3(1.,.57,.06),smoothstep(.52,.87,power));
 col=mix(col,vec3(1.,.93,.51),smoothstep(.83,1.12,power));
 gl_FragColor=vec4(col,glow*.81);
 }`})
 const f=add(new T.PlaneGeometry(1.35,1.08+.18*(i%2)),sm,0,.895+.09*(i%2),0)
 f.castShadow=false;f.rotation.y=i*Math.PI/4
 }
 const ember=mat(0x42271d,.03,.88,{emissive:0x741902})
 for(let i=0;i<6;i++){
 const log=cyl(.064,.69,Math.sin(2.4*i)*.24,.399+.014*i,Math.cos(2.4*i)*.22,ember)
 log.rotation.set(.28*i,2.4*i,1.36)
 }
 anim=t=>{time.value=t;fire.intensity=6+.9*Math.sin(t*9)+.54*Math.cos(t*15)}
 }
}
