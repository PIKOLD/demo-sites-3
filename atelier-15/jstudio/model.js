import * as T from '../lib/three.module.js';
const el=document.querySelector('[data-scene]'),canvas=el.querySelector('canvas'),r=new T.WebGLRenderer({canvas,alpha:true,antialias:true,preserveDrawingBuffer:true}),scene=new T.Scene(),group=new T.Group(),cam=new T.PerspectiveCamera(30,1,.05,120);
const PI=Math.PI,twice=PI*2,V=(...p)=>new T.Vector3(...p),metal=(color,metalness=0,roughness=.43,other={})=>new T.MeshStandardMaterial({color,metalness,roughness,...other});
function obj(geo,mat,x=0,y=0,z=0,parent=group){let m=new T.Mesh(geo,mat);m.position.set(x,y,z);parent.add(m);return m}
function box(w,h,d,mat,...args){return obj(new T.BoxGeometry(w,h,d),mat,...args)}
function rod(rad,len,mat,...args){return obj(new T.CylinderGeometry(rad,rad,len,40),mat,...args)}
function lamp(col,power,x,y,z){let l=new T.DirectionalLight(col,power);l.position.set(x,y,z);scene.add(l)}
function env(){
 const cv=document.createElement('canvas');cv.width=1024;cv.height=512;
 const c=cv.getContext('2d'),gradient=c.createLinearGradient(0,0,0,512);
 for(let [i,color] of [[0,'#fff'],[.28,'#dbdad9'],[.42,'#30302f'],[.48,'#080807'],[.51,'#fafaf8'],[.56,'#a49787'],[.61,'#292627'],[.85,'#eaddcd'],[1,'#655f5a']])gradient.addColorStop(i,color);
 c.fillStyle=gradient;c.fillRect(0,0,1024,512);
 for(let [x,y,w,h,color] of [[0,140,65,200,'white'],[71,96,45,230,'#100c0a'],[132,84,22,310,'white'],[205,78,138,270,'white'],[360,55,80,260,'black'],[430,20,28,300,'white'],[570,67,172,287,'white'],[755,35,50,320,'#090805'],[843,67,55,290,'white'],[935,79,20,280,'white']]){c.fillStyle=color;c.fillRect(x,y,w,h)}
 let map=new T.CanvasTexture(cv);map.mapping=T.EquirectangularReflectionMapping;map.colorSpace=T.SRGBColorSpace;scene.environment=map;return map
}
function clear(){
 let mats=new Set();group.traverse(o=>{if(o.geometry)o.geometry.dispose();if(o.material)mats.add(o.material)});mats.forEach(m=>m.dispose());group.clear()
}
scene.add(group);
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
function mount(build,orient,dist){
 let yaw=0,tilt=0,busy=0,start=performance.now(),drag,anim=0,dirty=true;
 function resize(){const w=el.clientWidth,h=el.clientHeight;if(!w||!h)return;cam.aspect=w/h;cam.updateProjectionMatrix();r.setPixelRatio(Math.min(2,devicePixelRatio,1550/Math.max(w,h)));r.setSize(w,h,false);order()}
 function order(){if(!busy)busy=requestAnimationFrame(draw)}
 function draw(t){busy=0;if(dirty){clear();build();dirty=false}
 let a=reduced?1:Math.min(1,(t-start)/1800);cam.position.z=dist()/Math.min(1,cam.aspect);
 orient(yaw,tilt,(1-a)**3);r.render(scene,cam);el.classList.add('ready');if(a<1)order()}
 el.addEventListener('pose',order);
 el.addEventListener('render',()=>{dirty=true;order()});
 el.onpointerdown=e=>{drag=[e.clientX,e.clientY,yaw,tilt];el.setPointerCapture(e.pointerId)};
 el.onpointermove=e=>{if(!drag)return;yaw=drag[2]+(e.clientX-drag[0])*.011;tilt=Math.max(-.6,Math.min(.6,drag[3]+(e.clientY-drag[1])*.008));order()};
 el.onpointerup=el.onpointercancel=()=>drag=null;
 el.onkeydown=e=>{if(!['ArrowLeft','ArrowRight','Home'].includes(e.key))return;e.preventDefault();if(e.key==='Home'){yaw=tilt=0}else yaw+=e.key==='ArrowLeft'?-.25:.25;order()};
 document.querySelectorAll('[data-turn]').forEach(b=>b.onclick=()=>{if(reduced){yaw+=PI/2;order();return}cancelAnimationFrame(anim);const from=yaw,t=performance.now();function step(n){let f=Math.min(1,(n-t)/620);yaw=from+PI/2*(1-Math.cos(f*PI))/2;order();if(f<1)anim=requestAnimationFrame(step)}anim=requestAnimationFrame(step)});
 new ResizeObserver(resize).observe(el);resize()
}
const envMap=env();lamp(0xfff7e4,2.7,1,8,4);lamp(0xe8f3ff,2,-3,3,-5);scene.add(new T.HemisphereLight(0xffffff,0xffd9ac,.6));
function cut(rad,height,color){
 const geo=new T.BufferGeometry(),vertices=[],colors=[];
 const point=(i,d,h)=>[Math.cos(i*twice/16)*d*rad,h*height,Math.sin(i*twice/16)*d*rad];
 function face(a,b,c,i){const col=new T.Color(color).lerp(new T.Color(0xffffff),[.01,.25,.04,.7,.04,.15,.005,.01][(i+40)%8]).multiplyScalar([.3,.9,1,.7,.54,1.1,.18,1][(i+40)%8]);vertices.push(...a,...b,...c);for(let j=0;j<3;j++)colors.push(...col.toArray())}
 for(let i=0;i<16;i++){
 const a=point(i,.54,.41),b=point(i+1,.54,.41),u=point(i-.5,.82,.27),v=point(i+.5,.82,.27),p=point(i,1,0),q=point(i+1,1,0);
 face([0,.41*height,0],a,b,i*3);face(a,b,v,i+1);face(a,u,v,i*5);face(u,v,p,i+2);face(p,q,v,i*3+2);face(p,q,[0,-.62*height,0],i*5+4)
 }
 geo.setAttribute('position',new T.Float32BufferAttribute(vertices,3));geo.setAttribute('color',new T.Float32BufferAttribute(colors,3));geo.computeVertexNormals();
 if(rad<.3)return new T.Mesh(geo,new T.MeshStandardMaterial({vertexColors:true,flatShading:true,side:T.DoubleSide,roughness:.09,metalness:.28,envMapIntensity:1.15}));
 const gem=new T.ShaderMaterial({
 side:T.DoubleSide,uniforms:{hue:{value:new T.Color(color)}},
 vertexShader:`varying vec3 P;varying vec3 N;varying vec3 V;
 void main(){P=position;N=normalMatrix*normal;V=(modelViewMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*vec4(V,1.);}
 `,fragmentShader:`varying vec3 P;varying vec3 N;varying vec3 V;uniform vec3 hue;
 float h(vec2 u){return fract(sin(dot(u,vec2(35.41,17.3)))*314.147);}
 void main(){
 vec3 eye=normalize(V),n=normalize(N);n=faceforward(n,eye,n);vec3 ray=reflect(eye,n);
 float polar=atan(P.x,P.z)*2.54648;float rad=length(P.xz)*1.595;
 float bend=polar+(sin(polar*3.14159)*.29)+rad*1.18+ray.x*.43;
 float shift=abs(fract(bend)-.5);
 float k=floor(bend*2.0)+floor((rad+shift*.33)*4.5)*16.;
 float depth=h(vec2(k,17.));
 float flash=sin(depth*29.+dot(ray,vec3(6.,5.,6.)));
 float fres=pow(1.-abs(dot(n,eye)),3.);
 vec3 light=mix(hue,vec3(.57,.8,1.),.065)*(0.035+depth*depth*2.45)*(.68+.51*flash);
 light+=vec3(.56,.84,1.)*smoothstep(.75,1.,flash)*.46;
 light+=vec3(1.)*(.68*fres+.95*pow(max(0.,dot(ray,normalize(vec3(.31,.45,.9)))),33.));
 light+=vec3(1.)*.17*smoothstep(.98,1.,sin((polar+rad)*6.283))*rad;
 light*=.53+.42*smoothstep(-.1,.78,ray.y+.52);
 gl_FragColor=vec4(light,1.);
 #include <colorspace_fragment>
 }`});
 return new T.Mesh(geo,gem)
}
function ring(){
 const {metal:gold='0',stone='0',shape='0',width='2.4'}=el.dataset;
 let alloy=metal([0xffcf81,0xf0f2f8,0xfab098][gold],1,.115,{envMapIntensity:1.42});
 const rail=new T.Mesh(new T.TorusGeometry(1.29,.135,32,160),alloy);rail.scale.z=Number(width)/1.75;group.add(rail);
 for(let i=-1;i<=1;i+=2)for(let j=0;j<8;j++){
 let angle=i*(.4+j*.117),cx=Math.sin(angle),cy=Math.cos(angle);
 let stone=cut(.073,.091,0xffffff);stone.rotation.z=-angle;stone.position.set(cx*1.438,cy*1.438,0);group.add(stone);
 }
 const gem=cut(.623,.78,[0x1235ac,0xebecff,0x00936c,0xc61530][stone]);gem.position.y=1.757;
 gem.scale.z=shape==='1'?1.32:1;group.add(gem);
 for(let j=0;j<6;j++){
 const a=(j+.5)*twice/6,x=Math.cos(a),z=Math.sin(a)*gem.scale.z;
 const tip=V(.586*x,1.904,.586*z),foot=V(.24*x,1.244,.24*z);
 const mid=tip.clone().lerp(foot,.5),m=rod(.048,tip.distanceTo(foot),alloy,...mid.toArray());m.quaternion.setFromUnitVectors(V(0,1,0),tip.clone().sub(foot).normalize());obj(new T.SphereGeometry(.059,20,16),alloy,...tip.toArray())
 }
 const hoop=obj(new T.TorusGeometry(.477,.041,10,64),alloy,0,1.55);hoop.rotation.x=PI/2;hoop.scale.y=gem.scale.z;
 group.position.y=-.19
}
mount(ring,(y,x,a)=>{group.rotation.set(.82+x,-.7+y-a*.72,-.5,'YXZ')},()=>8.05);
