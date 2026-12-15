(async()=>{
const area=document.querySelector('#map'),tag=document.querySelector('.fromtag');
const tex=document.createElement('canvas');tex.width=1800;tex.height=900;
const pen=tex.getContext('2d'),coast=new Path2D();
for(const ring of shores){pen.beginPath();ring.forEach(([x,y],i)=>i?coast.lineTo((x+180)*5,(90-y)*5):coast.moveTo((x+180)*5,(90-y)*5));coast.closePath()}
pen.fillStyle='#1052dc';pen.fillRect(0,0,1800,900);
pen.strokeStyle='#6ea6ff';pen.lineWidth=.65;
for(let i=0;i<1800;i+=50){pen.beginPath();pen.moveTo(i,0);pen.lineTo(i,900);pen.moveTo(0,i);pen.lineTo(1800,i);pen.stroke()}
pen.fillStyle='#317eea';pen.fill(coast);pen.strokeStyle='#c3ecff';pen.lineWidth=1.25;pen.stroke(coast);
pen.save();pen.clip(coast);pen.fillStyle='#b3e6ff';for(let x=0;x<1800;x+=5)for(let y=0;y<900;y+=5)pen.fillRect(x,y,2.65,2.65);pen.restore();
try{
const T=await import('../lib/three.module.js'),r=new T.WebGLRenderer({canvas:area,antialias:true,alpha:true,powerPreference:'low-power'}),sc=new T.Scene(),cam=new T.PerspectiveCamera(40,1,.01,30);
r.setPixelRatio(Math.min(devicePixelRatio,1.75));cam.position.z=3.07;
const texture=new T.CanvasTexture(tex);texture.colorSpace=T.SRGBColorSpace;texture.anisotropy=4;
const orb=new T.Mesh(new T.SphereGeometry(1,100,72),new T.MeshPhongMaterial({map:texture,shininess:18,specular:0x18367f})),root=new T.Group();
root.add(orb);sc.add(root);sc.add(new T.AmbientLight(0xc2d9ff,.85));const sun=new T.DirectionalLight(0xffffff,2.65);sun.position.set(2,3,4);sc.add(sun);
const d=Math.PI/180,xyz=(lon,lat)=>new T.Vector3(Math.cos(lon*d)*Math.cos(lat*d),Math.sin(lat*d),-Math.sin(lon*d)*Math.cos(lat*d));
const dest=xyz(92.9,56),mark=(v,color,sz)=>{const dot=new T.Mesh(new T.SphereGeometry(sz,18,18),new T.MeshBasicMaterial({color}));dot.position.copy(v).multiplyScalar(1.009);root.add(dot);return dot};
mark(dest,0xffffff,.021);
const wire=new T.Group();root.add(wire);let v,active,target=0,spin=0,tilt=0,delta=0,lat=0,view=true,af,prev=0;
const label=new T.Vector3(),ripple=new T.Mesh(new T.RingGeometry(.021,.024,40),new T.MeshBasicMaterial({color:0xfffcda,side:T.DoubleSide,transparent:true}));root.add(ripple);
function route(i){
 while(wire.children.length){const m=wire.children[0];wire.remove(m);m.geometry.dispose();m.material.dispose()}
 if(active){root.remove(active);active.geometry.dispose();active.material.dispose()}
 v=xyz(...[[126.7,37.5],[139.6,35.6],[112,31]][i]);target=[112,126,101][i];
 active=mark(v,0xff690e,.027);ripple.position.copy(v).multiplyScalar(1.019);ripple.lookAt(v.clone().multiplyScalar(2));
 for(const [x,y,bold]of [[v,dest,true],[xyz(116.4,39.9),xyz(37.61,55.75),false],[xyz(126.7,37.5),xyz(131.9,43.1),false],[xyz(139.6,35.6),xyz(131.9,43.1),false]]){
 const a=x.clone().lerp(y,.5).normalize().multiplyScalar(1.28);
 const curve=new T.QuadraticBezierCurve3(x,a,y),line=new T.Mesh(new T.TubeGeometry(curve,44,bold?.005:.002,6,false),new T.MeshBasicMaterial({color:bold?0xff7816:0xf5fbff}));
 wire.add(line)
 }
}
route(0);spin=target;
function draw(t=0){
 if(motion&&view&&!document.hidden)af=requestAnimationFrame(draw);
 if(t&&t-prev<32)return;prev=t;
 spin=motion?spin+(target+delta-spin)*.075:target;lat=motion?lat+(tilt-lat)*.08:0;
 root.rotation.order='YXZ';root.rotation.y=(spin+90+(motion?Math.sin(.00052*t)*4:0))*d;root.rotation.x=(42+lat)*d;root.rotation.order='XYZ';
 const pct=t%1800/1800;ripple.scale.setScalar(1.4+pct*2.3);ripple.material.opacity=1-pct;
 r.render(sc,cam);label.copy(active.position).applyMatrix4(root.matrixWorld).project(cam);tag.style.left=(50+label.x*50)+'%';tag.style.top=(50-label.y*50)+'%'
}
function start(){cancelAnimationFrame(af);if(view&&!document.hidden)draw()}
new ResizeObserver(()=>{r.setSize(area.clientWidth,area.clientWidth,false);start()}).observe(area);
new IntersectionObserver(e=>{view=e[0].isIntersecting;start()}).observe(area);
addEventListener('air',e=>{route(e.detail);start()});document.addEventListener('visibilitychange',start);
if(motion){area.onpointermove=e=>{delta=25*(e.offsetX/area.clientWidth-.5);tilt=18*(e.offsetY/area.clientHeight-.5)};area.onpointerleave=()=>{tilt=delta=0}}
area.classList.add('built');start()
}catch(e){tag.hidden=true;area.hidden=true;area.parentNode.style.background='center/cover url('+tex.toDataURL()+')';area.parentNode.style.borderRadius='50%'}
})();
