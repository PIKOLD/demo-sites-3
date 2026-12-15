import * as T from '../lib/three.module.js';
const box=document.getElementById('monitor'),canvas=document.createElement('canvas');
if(canvas.getContext('webgl2',{alpha:true,antialias:true})){
 const scene=new T.Scene(),cam=new T.PerspectiveCamera(35,1,.1,50);
 const renderer=new T.WebGLRenderer({canvas,antialias:true,alpha:true});
 renderer.setPixelRatio(Math.min(devicePixelRatio,1.65));renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.12;
 const pi=Math.PI,tr=Math.PI*2,root=new T.Group(),moving=new T.Group();scene.add(root);root.add(moving);
 function mat(col,rough,metal,opt={}){return new T.MeshStandardMaterial({color:col,roughness:rough,metalness:metal,side:T.DoubleSide,...opt})}
 function weave(){
  const pix=new Uint8Array(128*128*4);
  for(let i=0;i<128;i++)for(let k=0;k<128;k++){
   const shift=((i>>3)+(k>>3))%2,f=shift?i:k;
   const val=130+Math.round(94*Math.sin((f%8+.5)/8*pi))+((i*17+k*997)%10);
   pix.set([val,val,val,255],(k*128+i)*4)
  }
  const tex=new T.DataTexture(pix,128,128);tex.wrapS=tex.wrapT=T.RepeatWrapping;
  tex.repeat.set(18,4);tex.magFilter=T.LinearFilter;tex.minFilter=T.LinearMipmapLinearFilter;tex.generateMipmaps=true;tex.needsUpdate=true;return tex
 }
 const carbon=weave(),frame=mat(0x222527,.37,.71),steel=mat(0x9ba3a8,.23,.85),black=mat(0x07090b,.43,.2),rubber=mat(0x171a1e,.52,.11),cloth=mat(0x43484b,.36,.38,{map:carbon,bumpMap:carbon,bumpScale:.009}),lime=mat(0xbaf327,.31,.27,{emissive:0x79ab09,emissiveIntensity:.7});
 function piece(g,m,z=0,parent=root){let o=new T.Mesh(g,m);parent.add(o);o.position.z=z;return o}
 function turned(points,m,parent=root){
  let g=new T.LatheGeometry(points.map(v=>new T.Vector2(...v)),144);
  g.rotateX(pi/2);return piece(g,m,0,parent)
 }
 function bead(radius,width,z,m,parent){return piece(new T.TorusGeometry(radius,width,12,144),m,z,parent)}
 function disc(rad,h,z,m,parent,sides=96){const o=piece(new T.CylinderGeometry(rad,rad,h,sides),m,z,parent);o.rotation.x=pi/2;return o}
 // Magnetic assembly and chassis
 disc(.82,.56,-1.04,frame);disc(.86,.078,-1.34,steel);bead(.8,.021,-1.35,lime);disc(.86,.08,-.73,steel);disc(.57,.24,-.56,rubber);
 turned([[1.72,-.06],[1.84,-.16],[1.9,-.13],[1.95,-.06],[1.95,.12],[1.93,.155],[1.76,.155],[1.72,.105],[1.72,-.06]],frame);
 for(let i=0;i<10;i++){
  const a=i*tr/10,arm=new T.Group();root.add(arm);arm.rotation.z=a;
  const rib=piece(new T.BoxGeometry(.21,1.26,.1),frame,-.4,arm);rib.position.y=1.26;rib.rotation.x=.59;
  const lip=piece(new T.BoxGeometry(.035,1.26,.096),steel,-.44,arm);lip.position.y=1.26;lip.rotation.x=.59;
  const screw=new T.Group();root.add(screw);screw.position.set(Math.cos(a)*1.837,Math.sin(a)*1.837,.16);
  disc(.083,.012,-.003,black,screw,36);disc(.059,.023,.013,steel,screw,36);disc(.031,.014,.025,black,screw,6);screw.rotation.z=a;
 }
 bead(1.939,.016,.117,steel);bead(1.749,.022,.156,black);bead(1.72,.011,.14,lime);
 turned([[1.73,.125],[1.69,.16],[1.665,.228],[1.62,.3],[1.55,.34],[1.47,.34],[1.4,.30],[1.355,.235],[1.34,.17],[1.305,.136]],rubber);
 bead(1.307,.024,.147,black);bead(1.276,.009,.144,lime);
 turned([[1.317,.14],[1.26,.106],[1.08,-.015],[.89,-.12],[.68,-.205],[.4,-.3],[0,-.31]],cloth,moving);
 for(let k=0;k<4;k++)bead(1.21-k*.018,.006,.078-k*.012,frame,moving);
 bead(.63,.041,-.184,black,moving);bead(.612,.008,-.15,steel,moving);
 turned([[.62,-.188],[.58,-.113],[.50,-.043],[.42,.007],[.32,.052],[.22,.079],[.09,.097],[0,.1]],frame,moving);
 for(let j=0;j<5;j++){const bar=piece(new T.BoxGeometry(.032,[.105,.232,.149,.3,.12][j],.012),lime,.103,moving);bar.position.x=(j-2)*.068;bar.position.z-=.011*Math.abs(j-2)}
 scene.add(new T.HemisphereLight(0xd2d8ed,0x838480,1.65));
 function beam(c,x,y,z,v){const l=new T.DirectionalLight(c,v);l.position.set(x,y,z);scene.add(l);return l}
 beam(0xffffff,3,5,3,4.3);beam(0xccff44,4,1,-4,5.7);beam(0xc6dcff,-5,-1,2,2.7);beam(0xffffff,-1,3,-3,3);
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
 let targetX=.25,targetY=-.47,frameId=0,pulse=0,mode=0;
 root.rotation.x=reduced?.25:.47;root.rotation.y=reduced?-.47:-.95;root.rotation.z=-.15;
 function draw(){
  cancelAnimationFrame(frameId);
  root.rotation.x+=(targetX-root.rotation.x)*.092;root.rotation.y+=(targetY-root.rotation.y)*.092;
  moving.position.z=pulse*.093;lime.emissiveIntensity=.54+pulse*.96;renderer.render(scene,cam);
  if(Math.abs(root.rotation.x-targetX)+Math.abs(root.rotation.y-targetY)>.001)frameId=requestAnimationFrame(draw)
 }
 function resize(){
  const w=box.clientWidth,h=box.clientHeight;renderer.setSize(w,h,false);
  cam.aspect=w/h;cam.position.z=7.1/Math.min(cam.aspect,1);cam.updateProjectionMatrix();draw()
 }
 box.addEventListener('pulse',e=>{pulse=e.detail;draw()});
 function align(){targetX=[.25,.11,.34][mode];targetY=[-.47,-.21,-.62][mode];draw()}
 box.addEventListener('tune',e=>{mode=e.detail.mode;if(!reduced)align()});
 box.onpointermove=e=>{if(reduced||e.pointerType!=='mouse')return;
 const rect=box.getBoundingClientRect();targetX=.25+((e.clientY-rect.top)/rect.height-.5)*.78;targetY=-.47+((e.clientX-rect.left)/rect.width-.5)*1.44;draw()
 };box.onpointerleave=()=>{if(!reduced)align()};
 resize();box.replaceChildren(canvas);new ResizeObserver(resize).observe(box)
}
