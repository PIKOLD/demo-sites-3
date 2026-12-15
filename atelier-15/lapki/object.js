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

function make(root,el){
 const black=paint(0x202339),white=paint(0xfff3d9),salmon=paint(0xfe735b),brown=paint(0x984425),fur=paint(0xee9446),blue=paint(0x2547c5),gold=paint(0xffbc24,{metalness:.3}),silver=paint(0x9badd1);
 const head=group(root),dog=group(head),cat=group(head);
 head.position.y=.28;
 ball(head,fur,0,0,0,1.26,1.14,1.04);
 for(const i of [-1,1]){
  const ear=ball(dog,brown,i*1.09,.14,0,.48,.98,.58);ear.rotation.z=i*.38;
  const triangle=mesh(cat,new T.ConeGeometry(.6,1.3,30),silver,.82*i,.81,0);triangle.rotation.z=-i*.4;
  ball(cat,salmon,.87*i,.95,.3,.21,.4,.17).rotation.z=-i*.4;
  ball(head,black,i*.53,.15,.956,.128,.16,.09);
  ball(head,white,i*.53-.036,.197,1.03,.035);
  ball(head,white,i*.235,-.26,.956,.37,.3,.23);
  ball(head,salmon,i*.817,-.17,.796,.146,.073,.05);
  for(let k=0;k<3;k++)tube(cat,black,.017,[.57*i,-.245-.075*k,.977],[1.05*i,-.216-.125*k,.904],[1.49*i,-.16-.22*k,.795]);
  ball(dog,white,i*.45,.47,.86,.17,.082,.087).rotation.z=i*.31
 }
 ball(head,black,0,-.12,1.16,.2,.13,.108);ball(dog,salmon,0,-.56,1,.18,.22,.108);
 ball(head,blue,0,-1,0,.92,.24,.72);
 ball(head,gold,0,-1.23,.61,.273,.273,.086);
 for(let i=-1;i<=1;i++)ball(head,black,i*.093,-1.14-.034*Math.abs(i),.7,.036);
 ball(head,black,0,-1.28,.7,.096,.071,.022);
 return {h:4.1,w:4.3,update({cat:c}){cat.visible=c;dog.visible=!c;head.children[2].material=c?silver:fur},frame(x,y,t){root.rotation.y=x*.96+t*.21;head.rotation.z=-.09+t*.07;root.rotation.x=y*.45;head.position.y=.27+t*.05}}
}
