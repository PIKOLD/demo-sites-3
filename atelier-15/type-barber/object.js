import * as T from '../lib/three.module.js';
const pi=Math.PI;
function mesh(g,geo,mat,x=0,y=0,z=0){let m=new T.Mesh(geo,mat);m.position.set(x,y,z);g.add(m);return m}
const paint=(color,options={})=>new T.MeshStandardMaterial({color,roughness:.51,...options});
function group(g){const a=new T.Group();g.add(a);return a}
function ball(g,mat,x,y,z,w,h=w,d=w){let m=mesh(g,new T.SphereGeometry(1,36,24),mat,x,y,z);m.scale.set(w,h,d);return m}
function tube(g,mat,r,...p){return mesh(g,new T.TubeGeometry(new T.CatmullRomCurve3(p.map(v=>new T.Vector3(...v))),42,r,10,false),mat)}
export function mount(el){
 const renderer=new T.WebGLRenderer({alpha:true,preserveDrawingBuffer:true,antialias:true,powerPreference:'low-power'});
 const sc=new T.Scene(),cam=new T.PerspectiveCamera(32,1,.1,60),root=group(sc),reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
 renderer.setPixelRatio(Math.min(1.6,devicePixelRatio));el.append(renderer.domElement);
 let a=0,b=0,up=true,hold=false,lastX=0,x=0,y=0,live=false,frame=0,dirty=true;
 function light(c,intensity,x,y,z){const l=new T.DirectionalLight(c,intensity);l.position.set(x,y,z);sc.add(l)}
 sc.add(new T.HemisphereLight(0xfff9f2,0xf2e6ed,1.63));light(0xfff1de,2.05,5,8,7);light(0xe9f5ff,2,-6,2,-4);
 const obj=make(root,el,()=>{dirty=true;wake()});
 const resize=()=>{let w=el.clientWidth,h=el.clientHeight;if(!w||!h)return;renderer.setSize(w,h,false);cam.aspect=w/h;cam.position.z=Math.max(obj.h,obj.w/cam.aspect)*1.744;cam.updateProjectionMatrix();dirty=true;wake()};
 el.refresh=()=>{obj.update?.(el.info||{});dirty=true;wake()};
 el.onpointerdown=e=>{hold=true;lastX=e.clientX;el.setPointerCapture(e.pointerId)};
 el.onpointermove=e=>{if(hold){a+=.012*(e.clientX-lastX);lastX=e.clientX;a=Math.max(-1.25,Math.min(1.25,a))}else if(e.pointerType==='mouse'&&!reduced){let rect=el.getBoundingClientRect();a=(e.clientX-rect.left)/rect.width-.5;b=(e.clientY-rect.top)/rect.height-.5}wake()};
 el.onlostpointercapture=()=>{hold=false;b=0};el.onpointerleave=()=>{if(!hold&&!reduced){a=0;b=0;wake()}};
 renderer.domElement.addEventListener('webglcontextlost',()=>el.classList.remove('ready'));
 let start=0;
 function wake(){if(live&&!frame)frame=requestAnimationFrame(draw)}
 function draw(t){frame=0;if(!live)return;if(!start)start=t;
 let anim=!reduced&&t-start<3900,delta=Math.abs(a-x)+Math.abs(y-b);
 x+=(a-x)*(reduced?1:.13);y+=(b-y)*(reduced?1:.13);
 const pending=obj.frame(x,y,anim?Math.sin((t-start)*2*pi/3900):0,reduced);
 renderer.render(sc,cam);if(!obj.ready||obj.ready())el.classList.add('ready');dirty=false;
 if(anim||delta>.002||pending)wake()
 }
 new ResizeObserver(resize).observe(el);new IntersectionObserver(([v])=>{live=v.isIntersecting;if(live)wake()}).observe(el);
 el.refresh();resize()
}

function make(root,el,refresh){
 const loader=new T.TextureLoader(),step=pi/4;
 let goal=0,rot=0,last=0;
 const pan=group(root),grey=paint(0x151817);
 for(let i=0;i<8;i++){
 let a=i*step,g=group(pan);
 g.rotation.y=a;g.position.set(Math.sin(a)*2,0,Math.cos(a)*2);
 mesh(g,new T.BoxGeometry(1.65,2.42,.07),grey);
 const tex=loader.load(el.info.sources[i],t=>{let ar=t.image.width/t.image.height,r=1.57/2.34;t.repeat.x=Math.min(1,r/ar);t.repeat.y=Math.min(1,ar/r);t.offset.set((1-t.repeat.x)*.5,(1-t.repeat.y)*.5);refresh()});
 tex.colorSpace=T.SRGBColorSpace;
 const mat=new T.MeshBasicMaterial({map:tex});mesh(g,new T.PlaneGeometry(1.57,2.34),mat,0,0,.04);
 const line=mesh(g,new T.BoxGeometry(1.57,.03,.03),new T.MeshBasicMaterial({color:0xcbfc53}),0,-1.18,.048)
 }
 return {w:4.95,h:4.35,update({index}){goal-=((index-last+12)%8-4)*step;last=index},frame(x,y,t,reduced){rot+=(goal-rot)*(reduced?1:.125);pan.rotation.y=rot+x*.25+t*.19;root.rotation.x=.14+y*.2;return Math.abs(goal-rot)>.002}}
}
