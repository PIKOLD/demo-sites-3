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
 const canvas=document.createElement('canvas');canvas.width=2048;canvas.height=1536;
 const ctx=canvas.getContext('2d'),tex=new T.CanvasTexture(canvas);tex.colorSpace=T.SRGBColorSpace;
 const geom=new T.CylinderGeometry(1,1,5.7,128,60,true,-Math.PI,Math.PI*2),pos=geom.attributes.position;
 for(let i=0;i<pos.count;i++){
  const y=pos.getY(i),x=pos.getX(i),z=pos.getZ(i),f=(y+2.85)/5.7,r=.72+.35*f+.135*Math.sin(f*f*pi)-.046*Math.sin(f*2*pi);
  pos.setXYZ(i,x*r+.07*Math.sin(y*1.4),y,z*r*.89)
 }
 geom.computeVertexNormals();
 mesh(root,geom,paint(0xffffff,{map:tex,side:T.DoubleSide,roughness:.84}));
 const cap=paint(0x522d22);for(let i of [-1,1]){const m=mesh(root,new T.CircleGeometry(i>0?1.07:.72,80),cap,.07*Math.sin(i*2.85*1.4),i*2.85,0);m.rotation.x=-i*pi/2;m.scale.y=.89}
 let src='',im,curr;
 function paintSkin(){
 const {size,angle,place}=curr;
 ctx.fillStyle='#d9a688';ctx.fillRect(0,0,2048,1536);
 if(im&&im.naturalWidth){ctx.save();ctx.translate(1024,768-place*58);ctx.rotate(angle*pi/180);let sw=size*69;
 ctx.globalCompositeOperation='multiply';ctx.drawImage(im,-sw/2,-sw/2,sw,sw);ctx.restore()}
 tex.needsUpdate=true;refresh()
 }
 return {h:6.95,w:4.15,ready(){return im?.naturalWidth>0},update(data){
 curr=data;
 if(src!==data.svg){src=data.svg;im=new Image();im.onload=paintSkin;im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(src)}
 paintSkin()
 },frame(x,y,t){root.rotation.order='ZXY';root.rotation.z=curr.arm?.16:-.16;root.rotation.y=x+.22*t;root.rotation.x=y*.35}}
}
