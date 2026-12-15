import * as T from '../lib/three.module.js';
const stage=document.querySelector('.figure');
const canvas=stage.querySelector('canvas');
const ctx=canvas.getContext('webgl2',{alpha:true,antialias:true,preserveDrawingBuffer:true});
if(ctx)build();
function build(){
 const renderer=new T.WebGLRenderer({canvas,context:ctx,alpha:true,antialias:true,preserveDrawingBuffer:true});
 renderer.setPixelRatio(Math.min(devicePixelRatio,1.8));
 renderer.outputColorSpace=T.SRGBColorSpace;
 const scene=new T.Scene(),camera=new T.OrthographicCamera(-3.5,3.5,4.25,-4.25,.1,40);
 camera.position.set(0,4,14);camera.lookAt(0,0,0);
 const group=p=>{const g=new T.Group();p.add(g);return g};
 const obj=(p,geo,mat,x=0,y=0,z=0)=>{const m=new T.Mesh(geo,mat);m.position.set(x,y,z);p.add(m);return m};
 const finish=(color,roughness=.4,metalness=.015)=>new T.MeshStandardMaterial({color,roughness,metalness});
 const cherry=finish(0xff243f,.305),pink=finish(0xff8992),ink=finish(0x2a142e,.27),milk=finish(0xfffaeb,.31),gold=finish(0xffae13,.26),blue=finish(0x234ef7,.37),cobalt=finish(0x142bba),air=finish(0x53dcff),sun=finish(0xffc208,.29);
 const sphere=new T.SphereGeometry(1,44,30);
 function oval(p,m,x,y,z,a,b=a,c=a){const o=obj(p,sphere,m,x,y,z);o.scale.set(a,b,c);return o}
 function tube(p,m,points,r,n=24){
  const path=new T.CatmullRomCurve3(points.map(a=>new T.Vector3(...a)));
  return obj(p,new T.TubeGeometry(path,n,r,9,false),m)
 }
 const lamp=(x,y,z,color,i)=>{const l=new T.DirectionalLight(color,i);l.position.set(x,y,z);scene.add(l)};
 scene.add(new T.HemisphereLight(0xfffaff,0xabbcff,1.72));
 lamp(-4.3,6,5.6,0xffeee5,2.4);lamp(5,3,-4,0xffe6cd,2.75);lamp(2,-4,1,0xffbac4,.38);
 const Pi=Math.PI,tau=2*Pi;
 // A continuous convex front, with the heart's central cusp receding into the seam.
 function heartMesh(){
  let pos=[],ind=[],s=112,b=68;
  for(let j=0;j<=b;j++){
   const v=(j/b-.5)*Pi,ring=Math.cos(v);
   for(let i=0;i<=s;i++){
    const u=i/s*tau,r=Math.sin(u),a=Math.cos(u);
    let x=1.54*r*Math.pow(.07+.93*r*r,.68);
    let y=(13*a-5*Math.cos(2*u)-2*Math.cos(3*u)-Math.cos(4*u)+2.25)*.093;
    x=ring*(x*ring+.98*r*(1-ring));y=ring*(y*ring+1.22*a*(1-ring));
    let z=.87*Math.sin(v)*(1-.18*ring**4*Math.exp(-x*x*10)*Math.max(0,y));
    pos.push(x,y,z);
    if(j<b&&i<s){
     const k=j*(s+1)+i;
     ind.push(k,k+s+1,k+1,k+1,k+s+1,k+s+2)
    }
   }
  }
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setIndex(ind);g.computeVertexNormals();return g
 }
 const balloon=group(scene),body=group(balloon);
 const h=obj(body,heartMesh(),cherry);
 const faceZ=(x,y)=>{
  let ray=new T.Raycaster(new T.Vector3(x,y,3),new T.Vector3(0,0,-1));
  let hit=ray.intersectObject(h,false)[0];return hit?.point.z??.78
 };
 function stroke(points,width,mat){
  const points3=points.map(([x,y])=>[x,y,faceZ(x,y)+.018]);
  tube(body,mat,points3,width);
  [points3[0],points3.at(-1)].forEach(t=>oval(body,mat,...t,width))
 }
 const wings=[],eyes=[];
 for(let side of [-1,1]){
  const wing=group(body);wings.push(wing);wing.position.set(1.16*side,-.04,-.05);
  for(let [idx,[x,y,a,rot]] of [[.77,.33,.83,.54],[.69,-.02,.73,.23],[.52,-.28,.53,.00]].entries()){
   const f=oval(wing,milk,x*side,y,.04*idx,a,.245,.23);f.rotation.z=rot*side;
  }
  oval(wing,milk,.34*side,-.01,.01,.52,.48,.22);
  let x=side*.495,y=.12;
  const eye=oval(body,ink,x,y,faceZ(x,y),.092,.167,.074);eyes.push(eye);
  oval(eye,milk,-.17,.39,.86,.21,.14,.21);
  x=side*.795;y=-.109;
  let cheek=oval(body,pink,x,y,faceZ(x,y),.165,.082,.038);cheek.rotation.y=.36*side;cheek.rotation.z=.14*side;
 }
 stroke([[-.23,-.155],[-.16,-.25],[0,-.312],[.16,-.25],[.23,-.155]],.044,ink);
 stroke([[-1.17,.68],[-1.103,.805],[-.99,.898],[-.86,.95]],.048,milk);
 oval(body,milk,-1.23,.51,faceZ(-1.23,.51),.048,.053,.047);
 // Woven mat, stitched rings and three dimensional coil springs.
 const rig=group(scene);rig.position.y=-2;
 const tip=group(rig),matGroup=group(tip);
 function ring(parent,m,r,thickness,y){const part=obj(parent,new T.TorusGeometry(r,thickness,20,104),m,0,y,0);part.rotation.x=Pi*.5;return part}
 ring(tip,cobalt,1.99,.21,-.12);ring(tip,blue,2,.22,.046);ring(tip,air,1.854,.042,.161);
 const net=new T.CircleGeometry(1.82,100,0,tau);
 const fabric=obj(matGroup,net,finish(0x82dffe,.6),0,.03,0);fabric.rotation.x=-Pi/2;
 ring(matGroup,milk,1.49,.018,.055);ring(matGroup,blue,1.36,.017,.054);
 for(let i=0;i<24;i++){
  const u=tau*i/24;
  let stripe=obj(tip,new T.TorusGeometry(2.02,.227,12,5,.045),i%3?air:milk);stripe.rotation.order='YXZ';stripe.rotation.y=u;stripe.rotation.x=Pi*.5;stripe.position.y=.045
 }
 const springs=[];
 for(let i=0;i<6;i++){
  const x=Math.cos(i*Pi/3+Pi/6)*1.68,z=Math.sin(i*Pi/3+Pi/6)*1.68;
  const leg=group(rig);leg.position.set(x,-.99,z);
  const points=Array.from({length:88},(_,i)=>[.158*Math.sin(i/87*6*Pi),.02+.84*i/87,.158*Math.cos(i/87*6*Pi)]);
  springs.push(tube(leg,gold,points,.056,84));oval(leg,cobalt,0,-.04,0,.292,.109,.292);oval(leg,blue,0,.017,0,.25,.082,.25)
 }
 function shadow(parent,x,y,z,sz,opacity){
  const c=document.createElement('canvas');c.width=c.height=128;const d=c.getContext('2d'),g=d.createRadialGradient(64,64,0,64,64,64);
  g.addColorStop(0,'rgba(22,41,147,1)');g.addColorStop(.45,'rgba(32,42,178,.6)');g.addColorStop(1,'rgba(23,33,197,0)');
  d.fillStyle=g;d.fillRect(0,0,128,128);
  const sh=obj(parent,new T.PlaneGeometry(sz,sz),new T.MeshBasicMaterial({map:new T.CanvasTexture(c),transparent:true,opacity,depthWrite:false}),x,y,z);sh.rotation.x=-Pi/2;return sh
 }
 shadow(rig,0,-1.165,0,5.9,.27);
 const spot=shadow(matGroup,0,.1,0,2.93,.46);
 function star(parent,m,x,y,z,scale,r){
  const path=new T.Shape();
  for(let i=0;i<8;i++){
   const a=i/4*Pi,d=i%2?.36:1;
   if(i===0)path.moveTo(1,0);else path.lineTo(d*Math.cos(a),d*Math.sin(a))
  }path.closePath();
  const o=obj(parent,new T.ExtrudeGeometry(path,{depth:.29,bevelEnabled:true,bevelSize:.131,bevelThickness:.18,bevelSegments:5}),m,x,y,z);o.scale.setScalar(scale);o.rotation.set(-.29,.26,r);return o
 }
 const stars=[star(scene,sun,-2.03,2.43,.62,.34,.23),star(scene,gold,2.08,2.65,-.1,.23,-.32),star(scene,sun,2.38,-.62,.78,.28,-.17),star(scene,milk,-2.64,-.76,0,.16,.2)];
 const reduced=matchMedia('(prefers-reduced-motion: reduce)'),now=()=>performance.now();
 let frame,t0=0,spin=0,tx=0,ty=0,px=0,py=0;
 function paint(t){
  const dt=reduced.matches?3:(t-t0)/1000;
  const arc=(t,a,b)=>Math.max(0,Math.sin(Pi*Math.min(1,Math.max(0,(t-a)/(b-a)))));
  const down=arc(dt,.36,.55)+arc(dt,1.48,1.67),impact=down;
  const airTime=Math.min(1,Math.max(0,(dt-.55)/.93)),lift=4*airTime*(1-airTime);
  const calm=Math.max(0,1-dt/2.28);
  let height=-.57-.63*impact;
  if(dt<.36)height=1.07-1.64*(dt/.36)**2;
  else if(dt>=.55&&dt<=1.48)height=-.57+2.39*lift;
  else if(dt>=1.67)height=1.07-1.64*(1-Math.min(1,(dt-1.67)/.42))**2;
  px+=(tx-px)*.1;py+=(ty-py)*.1;
  balloon.position.set(-.06+Math.sin(dt*4)*calm*.17,height,0);
  balloon.rotation.set(-.23+py,-.2+px+.39*Math.sin(5*dt)*calm+spin*tau*(airTime*airTime*(3-2*airTime)),.131+Math.sin(6*dt)*.12*calm);
  body.scale.set(1+.13*impact,1-impact*.19,1);
  wings.forEach((w,i)=>w.rotation.z=(i?1:-1)*(.1+.31*Math.sin(dt*13)*calm));
  eyes.forEach(o=>o.scale.y=.167*(1-.9*down));
  stars.forEach((s,i)=>{s.rotation.y=.22+Math.sin(dt*4+i*1.1)*.74*calm;s.rotation.x=-.26+.47*calm*Math.sin(i+dt*7)});
  tip.position.y=-impact*.38;matGroup.scale.y=1-impact*.4;springs.forEach(m=>m.scale.y=1-impact*.47);
  spot.material.opacity=.24+impact*.3;
  renderer.render(scene,camera);
  if(dt<2.8||Math.abs(px-tx)+Math.abs(py-ty)>.001)frame=requestAnimationFrame(paint);else frame=0
 }
 function resize(){
  const w=stage.clientWidth,h=stage.clientHeight;if(!w||!h)return;
  const h2=Math.max(3.97,3.06*h/w);
  camera.left=-h2*w/h;camera.right=-camera.left;camera.top=h2;camera.bottom=-h2;camera.updateProjectionMatrix();renderer.setSize(w,h,false)
 }
 const jump=(s=0)=>{spin=s;t0=now();if(!frame)frame=requestAnimationFrame(paint)};
 stage.addEventListener('jump',()=>jump(1));
 if(!reduced.matches&&matchMedia('(pointer:fine)').matches){
  stage.addEventListener('pointermove',e=>{const r=stage.getBoundingClientRect();tx=.46*((e.clientX-r.x)/r.width-.5);ty=.3*((e.clientY-r.y)/r.height-.5);if(!frame)frame=requestAnimationFrame(paint)});
  stage.onpointerleave=()=>{tx=ty=0;if(!frame)frame=requestAnimationFrame(paint)}
 }
 new ResizeObserver(()=>{resize();if(!frame)frame=requestAnimationFrame(paint)}).observe(stage);
 canvas.addEventListener('webglcontextlost',()=>stage.classList.remove('live'));
 resize();t0=now()-1670;paint(now());stage.classList.add('live')
}
