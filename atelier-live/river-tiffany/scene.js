import * as T from '../lib/three.module.js';
function play(host,make){
 if(!host)return;
 let r;
 try{if(!window.WebGL2RenderingContext)return;r=new T.WebGLRenderer({antialias:true,alpha:true,powerPreference:'low-power'})}catch{return}
 r.setPixelRatio(Math.min(1.55,devicePixelRatio));host.append(r.domElement);
 const scene=new T.Scene(),cam=new T.PerspectiveCamera(42,1,.05,100);cam.position.z=5;
 const pointer=new T.Vector2(),m={x:0,y:0};
 const frame=make(scene,cam,r,m);
 let t=0,last=0,inside=false,loop=0,paused=matchMedia('(prefers-reduced-motion:reduce)').matches;
 let stop=document.createElement('button');stop.type='button';stop.className='stop';host.parentElement.append(stop);
 const label=()=>{stop.classList.toggle('off',paused);stop.setAttribute('aria-label',paused?'Включить анимацию':'Приостановить анимацию')};
 label();stop.onclick=()=>{paused=!paused;label();run()};
 function paint(time){
   if(!inside||paused||document.hidden){loop=0;return}
   loop=requestAnimationFrame(paint);if(time-last<30)return;
   const dt=Math.min(.06,(time-last)/1000);last=time;t+=dt;
   m.x+=(pointer.x-m.x)*.06;m.y+=(pointer.y-m.y)*.06;
   frame(t,dt,false);r.render(scene,cam)
 }
 function run(){if(!loop&&!paused&&inside&&!document.hidden){last=performance.now();loop=requestAnimationFrame(paint)}}
 function still(){frame(t,0,paused);r.render(scene,cam)}
 new ResizeObserver(()=>{let w=host.clientWidth,h=host.clientHeight;if(!w||!h)return;cam.aspect=w/h;cam.updateProjectionMatrix();r.setSize(w,h,false);still()}).observe(host);
 new IntersectionObserver(entries=>{inside=entries[0].isIntersecting;run()}).observe(host);
 document.addEventListener('visibilitychange',run);
 host.parentElement.addEventListener('pointermove',e=>{let b=host.getBoundingClientRect();pointer.set((e.clientX-b.x)/b.width-.5,(e.clientY-b.y)/b.height-.5)});
 host.addEventListener('refresh',still)
}


play(document.querySelector('.fx'),(scene,cam,r,m)=>{
 const mesh=new T.PlaneGeometry(28,12,180,85);mesh.rotateX(-Math.PI/2);
 const mat=new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{t:{value:0},k:{value:0}},vertexShader:`
 uniform float t,k;varying vec3 wp;varying float crest;
 void main(){vec3 p=position;p.z-=2.;
 float x=p.x+k,z=p.z;
 float h=.065*sin(2.6*x+4.1*z+t*1.6)+.059*cos(2.2*x-6.6*z+t*2.)+.034*sin(9.*x+2.*z+2.*t)+.015*sin(z*19.+3.*x-t*2.);
 p.y=h-1.18;wp=p;crest=h;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}
 `,fragmentShader:`
 varying vec3 wp;varying float crest;
 uniform float t,k;
 void main(){float x=wp.x+k,z=wp.z;
 float a=.065*cos(2.6*x+4.1*z+t*1.6),b=-.059*sin(2.2*x-6.6*z+t*2.),c=.034*cos(9.*x+2.*z+2.*t),d=.015*cos(z*19.+3.*x-t*2.);
 vec3 n=normalize(vec3(-2.6*a-2.2*b-9.*c-3.*d,1.,-4.1*a+6.6*b-2.*c-19.*d));
 float g=pow(max(dot(n,normalize(vec3(.04,1.,.12))),0.),25.);
 float fade=smoothstep(-4.,1.,wp.z);
 vec3 color=mix(vec3(.012,.14,.23),vec3(.18,.63,.68),max(0.,crest*2.5));
 color+=vec3(1.,.78,.46)*g*(.08+.66*exp(-pow(abs(wp.x-1.8),2.)*.42));
 gl_FragColor=vec4(color,fade*(.34+g*.25));}
 `});
 scene.add(new T.Mesh(mesh,mat));
 return t=>{mat.uniforms.t.value=t;mat.uniforms.k.value=m.x*.38}
})
