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
 const loader=new T.TextureLoader(),cache={},ivory=paint(0xfdf4e4),leather=paint(0x5e1629);
 const album=group(root);album.rotation.x=-.28;
 function load(id){
 if(cache[id])return cache[id];
 const tex=loader.load('m'+id+'.webp',t=>{
 const ratio=t.image.width/t.image.height,ideal=1.92/3.15;
 t.repeat.x=Math.min(1,ideal/ratio);t.repeat.y=Math.min(1,ratio/ideal);t.offset.set((1-t.repeat.x)*.5,(1-t.repeat.y)*.6);refresh()});
 tex.colorSpace=T.SRGBColorSpace;cache[id]=tex;return tex
 }
 const sides=[];
 for(let dir of [-1,1]){
 let parent=group(album);parent.rotation.y=dir*.09;
 mesh(parent,new T.BoxGeometry(2.41,3.7,.085),leather,dir*1.20,0,-.14);
 mesh(parent,new T.BoxGeometry(2.35,3.62,.13),ivory,dir*1.18,0,-.036);
 for(let i=0;i<4;i++)mesh(parent,new T.BoxGeometry(2.34-.014*i,3.6,.014),ivory,dir*(1.17-.007*i),0,.032+i*.017)
 const geo=new T.PlaneGeometry(2.29,3.58,42,1);
 const r=geo.attributes.position;
 for(let i=0;i<r.count;i++)r.setZ(i,.133*Math.sin((r.getX(i)/2.29+.5)*pi));geo.computeVertexNormals();
 const paper=mesh(parent,geo,ivory,dir*1.145,0,.11)
 const face=new T.PlaneGeometry(1.92,3.15,42,1);
 const p=face.attributes.position;
 for(let i=0;i<p.count;i++)p.setZ(i,.133*Math.sin((p.getX(i)/2.29+.5)*pi));face.computeVertexNormals();
 const mat=paint(0xffffff,{map:load(el.info.photos[0][dir<0?0:1]),roughness:.89});
 mesh(parent,face,mat,dir*1.145,0,.119);
 sides.push(mat)
 }
 const hinge=group(album),leaf=group(hinge);
 mesh(leaf,new T.BoxGeometry(2.28,3.55,.015),ivory,1.14,0,.009);
 const page=mesh(leaf,new T.PlaneGeometry(1.92,3.15),new T.MeshBasicMaterial({map:load(13),side:T.DoubleSide}),1.14,0,.023);
 const rev=mesh(leaf,new T.PlaneGeometry(1.92,3.15),new T.MeshBasicMaterial({map:load(16)}),1.14,0,-.004);rev.rotation.y=pi;
 hinge.position.z=.195;
 let anim=1,dir=1,last=0;
 return {w:5.45,h:4.48,ready(){return sides.every(m=>m.map.image)},update({photos,spread,step}){if(step){dir=step;anim=0;page.material.map=load(photos[step>0?last:spread][1]);rev.material.map=load(photos[step>0?spread:last][0])}sides.forEach((m,i)=>m.map=load(photos[spread][i]));last=spread},
 frame(x,y,t,reduced){root.rotation.y=x*.6+t*.12;root.rotation.x=y*.28;
 anim=Math.min(1,anim+(reduced?1:.041));hinge.visible=anim<1;
 const f=.5-.5*Math.cos(anim*pi);hinge.rotation.y=-.02-(dir>0?f:1-f)*(pi-.04);return anim<1}}
}
