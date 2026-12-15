import * as T from '../lib/three.module.js';
const node=document.getElementById('land'),hold=node.parentNode,quiet=matchMedia('(prefers-reduced-motion: reduce)').matches;
const main=()=>{
 let renderer;
 try{renderer=new T.WebGLRenderer({canvas:node,antialias:true,alpha:true,powerPreference:'low-power'})}catch{node.hidden=true;return}
 const scene=new T.Scene(),cam=new T.PerspectiveCamera(28,1,.1,90),terrain=new T.Group();
 renderer.setPixelRatio(Math.min(1.6,devicePixelRatio));scene.add(terrain);
 let lamp=new T.DirectionalLight(0xaffff3,3.2);lamp.position.set(-2,4,-4);scene.add(lamp);
 lamp=new T.DirectionalLight(0xc9e1ff,1.9);lamp.position.set(1,1,3);scene.add(lamp);
 scene.add(new T.HemisphereLight(0xffeeee,0x060a0f,.55));
 const geo=new T.PlaneGeometry(5,4.1,82,66);geo.rotateX(-Math.PI/2);
 const m=new T.MeshStandardMaterial({color:0x408c83,roughness:.7,metalness:.18,side:T.DoubleSide,flatShading:true});
 const plane=new T.Mesh(geo,m);terrain.add(plane);
 const net=new T.Mesh(geo,new T.MeshBasicMaterial({transparent:true,opacity:.12,color:0xd2fff6,wireframe:true}));net.position.y=.009;terrain.add(net);
 const base=new T.Mesh(new T.BoxGeometry(5,.1,4.1),new T.MeshStandardMaterial({color:0x173b40}));terrain.add(base);
 const route=new T.Group();terrain.add(route);
 const spot=new T.Mesh(new T.SphereGeometry(.075,18,12),new T.MeshBasicMaterial({color:0xff134a}));terrain.add(spot);
 let t=0,pitch=.0,shift=.0,vis=false,stage,request;
 function shape(x,z){
  let edge=Math.max(0,Math.min(1,(2.5-Math.abs(x))*3,(2.05-Math.abs(z))*3));
  if(stage===2)return .06+edge*(.09+.07*Math.sin(6*x+4*z)+.036*Math.cos(z*5-x*3));
  let a=Math.sin(x*2.6+Math.sin(z*1.9)*1.3),b=Math.cos(z*3.1-x*.7),v=Math.cos(x*4+z*3);
  let peak=Math.exp(-1.32*((x+.3)**2+(z+.4)**2)),jag=Math.abs(Math.sin(x*7+2*z)*Math.cos(z*9-x));
  return edge*Math.max(.03,stage===1?.28+.11*a+.061*b+.05*v+.04*jag:.46+.25*a+.14*b+.8*peak+.08*v+.11*jag)+.04
 }
 function refresh(){
  stage=+hold.dataset.surface;
  m.color.set([0xcbe5ee,0x738665,0x219aad][stage]);
  let attrib=geo.attributes.position;
  for(let j=0;j<attrib.count;j++)attrib.setY(j,shape(attrib.getX(j),attrib.getZ(j)));
  attrib.needsUpdate=true;geo.computeVertexNormals();
  for(let o of [...route.children]){o.geometry.dispose();o.material.dispose();route.remove(o)}
  let trail=Array.from({length:130},(_,k)=>{let x=k/129*4.24-2.12,z=Math.sin(x*2.8+stage)*.39+.44;return new T.Vector3(x,shape(x,z)+.057,z)});
  const path=new T.CatmullRomCurve3(trail);
  route.add(new T.Mesh(new T.TubeGeometry(path,160,.022,6,false),new T.MeshBasicMaterial({color:0xff1143})));
  route.path=path;paint();
 }
 function paint(){
  terrain.rotation.y=-.52+Math.sin(t*.41)*.085+shift;
  terrain.rotation.x=.12+pitch;spot.position.copy(route.path.getPoint((.15*t+.44)%1));renderer.render(scene,cam)
 }
 function resize(){
  let w=hold.clientWidth,h=hold.clientHeight;cam.aspect=w/h;cam.position.set(0,6.2,8.7).multiplyScalar(Math.max(.95,1.46/cam.aspect));cam.lookAt(0,.4,0);cam.updateProjectionMatrix();renderer.setSize(w,h,false);paint()
 }
 function loop(){
  if(!vis||quiet||document.hidden)return;
  t=performance.now()*.001;paint();request=requestAnimationFrame(loop)
 }
 function start(){cancelAnimationFrame(request);loop()}
 refresh();resize();
 new ResizeObserver(resize).observe(hold);addEventListener('surface',refresh);
 new IntersectionObserver(([e])=>{vis=e.isIntersecting;start()}).observe(hold);document.addEventListener('visibilitychange',start);
 if(!quiet)node.onpointermove=e=>{shift=(e.offsetX/node.clientWidth-.5)*1.1;pitch=(e.offsetY/node.clientHeight-.5)*.44};
 hold.classList.add('has3d');
};
main()

