import * as T from '../lib/three.module.js';
const box=document.querySelector('.scene'),canvas=box.querySelector('canvas');
const gl=canvas.getContext('webgl2',{alpha:true,antialias:true});
if(!gl)box.classList.add('still');
else{
 const renderer=new T.WebGLRenderer({canvas,context:gl,antialias:true,alpha:true});
 renderer.setPixelRatio(Math.min(devicePixelRatio,1.6));
 const scene=new T.Scene(),camera=new T.OrthographicCamera(-5,5,5,-5,.01,100);
 camera.position.z=30;
 const group=new T.Group();scene.add(group);
 const mesh=(g,m,parent=group)=>{let o=new T.Mesh(g,m);parent.add(o);return o};
 const paint=(color,metalness=.44,roughness=.22,opts={})=>new T.MeshStandardMaterial({color,metalness,roughness,...opts});
 function tex(w,h,draw){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);let t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return t}
 const env=tex(512,256,(c,w,h)=>{let g=c.createLinearGradient(0,0,0,h);
 ['#faf9ff','#646577','#272336','#fff3e9','#14141c','#86818a','#fff'].forEach((v,i)=>g.addColorStop(i/6,v));c.fillStyle=g;c.fillRect(0,0,w,h);
 for(let x of [6,79,127,184,260,420]){c.fillStyle='white';c.fillRect(x,33,x%3?12:55,121);c.fillStyle='#11111d';c.fillRect(x-5,38,4,107)}});
 env.mapping=T.EquirectangularReflectionMapping;scene.environment=env;
 const key=new T.DirectionalLight(0xfff4ef,2.2);key.position.set(-4,5,5);scene.add(key,new T.HemisphereLight(0xfff8f6,0xb3a29d,1.3));
 let px=0,py=0,tx=0,ty=0,active=false,t=0,last=0,frame=0,aspect=1;
 const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
 function animate(update){
  function draw(now){frame=0;if(!active||document.hidden)return;if(now-last>32||still){
    t+=still?0:Math.min(.06,(now-last)*.001);last=now;px+=(tx-px)*.09;py+=(ty-py)*.09;
    update(t,px,py,aspect);renderer.render(scene,camera)
   }
   if(!still)frame=requestAnimationFrame(draw)
  }
  function start(){if(!frame)frame=requestAnimationFrame(draw)}
  new ResizeObserver(()=>{let w=box.clientWidth,h=box.clientHeight;if(!w||!h)return;aspect=w/h;renderer.setSize(w,h,false);camera.left=-5*aspect;camera.right=5*aspect;camera.updateProjectionMatrix();start()}).observe(box);
  new IntersectionObserver(([e])=>{active=e.isIntersecting;if(active)start()}).observe(box);
  document.addEventListener('visibilitychange',start);document.addEventListener('input',start);document.addEventListener('click',start);
  if(!still)window.addEventListener('pointermove',e=>{tx=e.clientX/innerWidth*2-1;ty=1-e.clientY/innerHeight*2},{passive:true})
 }

const hero=document.body.classList.contains('index');
const gold=paint(0xf1bc65,.94,.146,{envMapIntensity:1.45,side:T.DoubleSide});
const silver=paint(0xf2f0eb,.97,.135,{envMapIntensity:1.3,side:T.DoubleSide});
const highlight=new T.DirectionalLight(0xfff4de,4);highlight.position.set(1,-1,-4);scene.add(highlight);
function band(radius,w,thickness,kind){
 const positions=[],triangles=[],steps=kind===2?24:144,segs=32;
 for(let i=0;i<=steps;i++){
  const a=i/steps*2*Math.PI;
  for(let j=0;j<=segs;j++){
   const b=2*Math.PI*j/segs,power=kind===0?.64:.19;
   let x=Math.sign(Math.cos(b))*Math.abs(Math.cos(b))**power;
   let y=Math.sign(Math.sin(b))*Math.abs(Math.sin(b))**power;
   if(kind===0&&x>0)x*=1.34;
   const r=radius+thickness*x;
   positions.push(Math.cos(a)*r,Math.sin(a)*r,y*w/2);
   if(i&&j){const n=positions.length/3-1,m=n-segs-1;triangles.push(m-1,n-1,m,m,n-1,n)}
  }
 }
 let geometry=new T.BufferGeometry();geometry.setAttribute('position',new T.Float32BufferAttribute(positions,3));geometry.setIndex(triangles);
 if(kind===2)geometry=geometry.toNonIndexed();geometry.computeVertexNormals();return geometry
}
const a=mesh(band(2.73,1.18,.29,0),gold);
const b=hero?mesh(band(2.73,.85,.265,2),silver):null;
let signature='';
animate((t,x,y,aspect)=>{
 gold.color.set(box.dataset.color||'#f1bc65');
 if(hero){
  group.scale.setScalar(Math.min(1.15,aspect*1.09));group.rotation.y=x*.22+.12*Math.sin(t*.45);group.rotation.x=y*.15;
  a.position.set(-1.08,.43,.25);
  a.rotation.set(.63+Math.sin(t*.46)*.08,-.76,.2+t*.04,'ZXY');
  b.position.set(1.14,-.47,-.22);b.rotation.set(-.94+x*.07,.48,.4-t*.037,'ZXY')
 }else{
  let {profile,size,width}=box.dataset;
  if(signature!==profile+size+width){
   a.geometry.dispose();a.geometry=band(3.13,(+width)*5.6/(+size),.31,+profile);signature=profile+size+width
  }
  group.scale.setScalar(Math.min(1.16,aspect*1.21));
  a.rotation.set(.82+.12*Math.sin(t*.62)+y*.46,-.32+x*.68,-.24+t*.08,'ZXY')
 }
})

}
