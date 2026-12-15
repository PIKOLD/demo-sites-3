import * as T from '../lib/three.module.js';
const box=document.getElementById('rim'),canvas=document.createElement('canvas');
if(canvas.getContext('webgl2',{alpha:true,antialias:true})){
 const r=new T.WebGLRenderer({canvas,alpha:true,antialias:true}),scene=new T.Scene(),camera=new T.OrthographicCamera(-2,2,1.5,-1.5,.1,100);
 r.setPixelRatio(Math.min(devicePixelRatio,1.6));camera.position.z=8;
 const metal=(color,m=.6)=>new T.MeshStandardMaterial({color,metalness:m,roughness:.28}),steel=metal(0xd9d9d9),rubber=metal(0x262628,.1),red=metal(0xff5212,.25);
 function mesh(parent,g,m){const v=new T.Mesh(g,m);parent.add(v);return v}
 function wheel(){
  const root=new T.Group();scene.add(root);
  const ring=(radius,width,m,z=0)=>{const a=mesh(root,new T.TorusGeometry(radius,width,14,92),m);a.position.z=z};
  ring(1.13,.135,rubber);ring(1.06,.025,rubber,.105);ring(1,.053,steel);ring(.945,.024,red,.035);
  const tread=new T.InstancedMesh(new T.BoxGeometry(.105,.09,.22),rubber,54);
  for(let i=0;i<54;i++){const a=i*Math.PI/27;tread.setMatrixAt(i,new T.Matrix4().makeRotationZ(a).setPosition(-1.245*Math.sin(a),1.245*Math.cos(a),0))}root.add(tread);
  const spokes=new T.InstancedMesh(new T.CylinderGeometry(.009,.009,.84,6),steel,36);
  for(let i=0;i<36;i++){
   let a=i*Math.PI/18,z=i%2?1:-1;
   spokes.setMatrixAt(i,new T.Matrix4().makeRotationZ(a+z*.105).multiply(new T.Matrix4().makeRotationX(-.16*z)).setPosition(-.553*Math.sin(a),.553*Math.cos(a),z*.067))
  }
  root.add(spokes);mesh(root,new T.CylinderGeometry(.18,.18,.31,36),steel).rotation.x=Math.PI/2;
  ring(.158,.035,red,.165);ring(.06,.034,rubber,.165);return root
 }
 const a=wheel(),b=wheel();a.position.x=-1.32;b.position.x=1.32;
 scene.add(new T.HemisphereLight(0xfffbee,0xe5dac7,1.8));
 for(let [x,y,z,w] of [[2,3,2,3],[-4,4,-3,4],[-2,-2,3,1.4]]){let l=new T.DirectionalLight(0xffffff,w);l.position.set(x,y,z);scene.add(l)}
 let dest=[17,14],k=0,frame=0;
 function update(){
  const x=box.clientWidth,y=box.clientHeight;r.setSize(x,y,false);
  camera.right=Math.max(2.74,1.4*x/y);camera.left=-camera.right;camera.top=camera.right*y/x;camera.bottom=-camera.top;camera.updateProjectionMatrix();render();
 }
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
 function render(){
  cancelAnimationFrame(frame);let d=0;
  [a,b].forEach((o,i)=>{let s=dest[i]/21-o.scale.x;d+=Math.abs(s);o.scale.setScalar(o.scale.x+s*(reduced?1:.15));o.rotation.y=.35+k;o.rotation.z+=reduced?0:s*.27});
  r.render(scene,camera);if(d>.001&&!reduced)frame=requestAnimationFrame(render)
 }
 box.addEventListener('size',e=>{dest=e.detail;render()});box.onpointermove=e=>{if(reduced)return;k=(e.clientX-box.getBoundingClientRect().x)/box.clientWidth-.5;render()};box.onpointerleave=()=>{k=0;render()};
 box.replaceChildren(canvas);new ResizeObserver(update).observe(box);update()
}

