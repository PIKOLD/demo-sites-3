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
 const data=[],v=(n,i,rad,z,offset=0)=>{let a=(i/n+offset)*Math.PI*2;return [rad*Math.cos(a)*.83,rad*Math.sin(a),z]};
 const tri=(a,b,c)=>data.push(...a,...b,...c);
 const N=16;
 for(let i=0;i<N;i++){
 const a=v(N,i,.51,.36),b=v(N,i+1,.51,.36),p=v(N,i,.775,.211,.5/N),q=v(N,i-1,.775,.211,.5/N),u=v(N*2,2*i,1,.023),w=v(2*N,i*2+1,1,.024),x=v(2*N,2*i+2,1,.023);
 tri([0,0,.36],a,b);tri(a,p,b);tri(a,q,u);tri(a,u,p);tri(u,w,p);tri(w,x,p);
 for(let k=i*2;k<=i*2+1;k++){
 let g=v(2*N,k,1,.023),h=v(2*N,k+1,1,.023),j=v(2*N,k,1,-.018),l=v(2*N,k+1,1,-.018);
 tri(g,j,h);tri(j,l,h);tri(l,j,[0,0,-.91])
 }
 }
 const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(data,3));geo.computeVertexNormals();
 const mat=new T.ShaderMaterial({side:T.DoubleSide,uniforms:{t:{value:0},tint:{value:new T.Color()}},vertexShader:`
 varying vec3 vn,wp,lp;
 void main(){lp=position;vn=normalize(normalMatrix*normal);vec4 p=modelViewMatrix*vec4(position,1.);wp=p.xyz;gl_Position=projectionMatrix*p;}
 `,fragmentShader:`
 varying vec3 vn,wp,lp;uniform float t;uniform vec3 tint;
 float stripe(float x,float k){return pow(max(0.,1.-abs(x)),k);}
 float studio(vec3 r){
 float a=dot(r,normalize(vec3(-.5,.76,.15)));
 float b=dot(r,normalize(vec3(.78,-.14,.55)));
 return 2.4*pow(max(0.,a),17.)+pow(max(0.,b),12.)+.55*stripe(r.x+.24*r.y-.45,15.)+.44*stripe(r.y-.44+.25*r.x,25.)+.4*stripe(r.x+.35,22.);
 }
 void main(){
 vec3 n=normalize(vn),eye=normalize(wp),dir=reflect(eye,n);
 vec3 d=refract(eye,n,.54);
 vec2 z=(lp.xy+d.xy*(.7+lp.z)) *vec2(1.22,1.);
 float phi=atan(z.y,z.x),rad=length(z);
 float stepA=.39269908,angle=(floor(phi/stepA+.5))*stepA;
 float ridges=cos(phi-angle)*rad;
 float slice=floor((ridges+.075*cos(8.*phi)) * 4.);
 float a=angle+slice*.19635;
 vec3 back=normalize(vec3(cos(a),sin(a),-.79-.06*slice));
 vec3 inner=reflect(d,back);
 vec3 f=normalize(reflect(inner,normalize(vec3(-back.y,back.x,.6))));
 float g=studio(inner)+studio(f)*.67;
 float p=.5+.5*sin(53.*a+slice*7.+n.x*16.+inner.z*4.+.8*sin(t));
 vec3 base=pow(tint,vec3(.42));
 vec3 c=base*(.14+.41*p+.4*g+.35*studio(dir))+vec3(.024,.031,.045);
 c+=vec3(.8,.91,1.)*(pow(clamp(g*.53,0.,1.),3.)*.84+studio(dir)*.38);
 c+=vec3(.4,.78,1.)*pow(1.-max(dot(-eye,n),0.),4.);
 gl_FragColor=vec4(c,1.);}
 `});
 const stone=new T.Mesh(geo,mat);scene.add(stone);
 return t=>{
 mat.uniforms.t.value=t;mat.uniforms.tint.value.set(document.querySelector('.tones [aria-pressed=true]').style.getPropertyValue('--stone'));
 stone.rotation.set(.13+Math.sin(t*.49)*.21+m.y*.82,.16+Math.sin(t*.51)*.27+m.x*.92,-.32+.055*Math.sin(t*.5));
 const w=cam.aspect,scale=Math.min(1.22,w*1.28);
 stone.scale.setScalar(scale);stone.position.y=Math.cos(t*.95)*.035
 }
})
