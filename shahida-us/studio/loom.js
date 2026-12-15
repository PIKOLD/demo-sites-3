(()=>{
const canvas=document.querySelector('#cloth');
if(!canvas)return;
const still=matchMedia('(prefers-reduced-motion: reduce)');
if(still.matches || navigator.connection?.saveData)return;
const gl=canvas.getContext('webgl2',{antialias:false,alpha:false,powerPreference:'low-power',depth:false});
if(!gl)return;
function shader(type,source){
 const s=gl.createShader(type);
 gl.shaderSource(s,source);gl.compileShader(s);
 if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(s));
 return s;
}
const vert=`#version 300 es
precision highp float;
in vec2 uv;
out vec3 pos;
out vec3 norm;
uniform vec2 offset;
uniform float phase,portrait;
float cloth(vec2 p){
 float t=phase;
 float u=p.x*1.2,v=p.y*1.16;
 float swing=.026*sin(t*.71+v*2.8+u*4.5)+.018*cos(u*5.-v*4.+t*.97);
 float warp=sin(v*3.9+u*4.1+t*.29)*.082+.041*sin(v*7.3-u*2.5+1.2);
 float x=(u+warp+swing+.13*(v-.5));
 float y=v+.077*sin(6.3*u+t*.24)+swing*.36;
 float diag=x*1.29-y*.77+.21*sin(2.*y-3.2*x);
 float a=6.283185*(x*2.42-.34*y+.3*sin(y*2.34+x*1.4)+.18);
 float b=6.283185*(1.95*y-1.17*x+.32*sin(2.6*x+2.1*y)-.3);
 float A=sin(a+.66*sin(a+.64)+.2*cos(b))*.71+.19*sin(2.*a-.41*b);
 float B=sin(b+.8*sin(b-1.06)+.3*cos(a))*.72+.2*sin(2.1*b+.23*a);
 float z=mix(A,B,smoothstep(-.62,.75,diag+.24));
 z+=.64*cos(5.3*diag-1.4*y+.9)+.094*sin(13.*diag-2.65*y+.5);
 z+=.22*sin(9.2*y+4.4*x+.27*sin(t))+.038*sin(19.*y-11.*x);
 return z*.119;
}
void main(){
 vec2 p=uv+offset;
 p.x=mix(p.x,p.x*.72+.13,portrait);
 float z=cloth(p);
 vec2 d=vec2(.0025,0.);
 norm=vec3((cloth(p-d)-cloth(p+d))/mix(1.48,.83,portrait),cloth(p-d.yx)-cloth(p+d.yx),.005);
 pos=vec3(p.x*mix(1.48,.83,portrait),p.y,z);
 gl_Position=vec4(uv*2.-1.,0.,1.);
}`;
const frag=`#version 300 es
precision highp float;
in vec3 pos;
in vec3 norm;
out vec4 color;
float hash(vec2 p){vec3 q=fract(vec3(p.xyx)*vec3(.1031,.11369,.13787));q+=dot(q,q.yzx+19.19);return fract((q.x+q.y)*q.z);}
void main(){
 vec3 N=normalize(norm);
 vec3 L=normalize(vec3(-.65,.73,.84));
 float key=dot(N,L);
 float occlusion=smoothstep(-.168,.138,pos.z);
 float velvet=pow(1.-max(N.z,0.),2.25);
 float rim=pow(max(0.,dot(N,normalize(vec3(.74,-.22,.4)))),5.);
 float pile=pow(max(0.,key),4.)*.36+velvet*.76;
 vec2 p=gl_FragCoord.xy;
 float fuzz=hash(p)-.5;
 float weave=hash(floor(p/2.))-.5;
 float light=.005+.5*occlusion+.31*key+.49*pile+.34*rim;
 light+=fuzz*(.068+.105*pile)+weave*.026;
 vec3 col=mix(vec3(.086,.009,.021),vec3(.51,.015,.082),smoothstep(-.1,.65,light));
 col+=vec3(.325,.082,.106)*smoothstep(.58,1.05,light);
 col+=vec3(.048,.026,.023)*fuzz*max(.35,light+.24);
 color=vec4(col,1.);
}`;
const program=gl.createProgram();
try{
 gl.attachShader(program,shader(gl.VERTEX_SHADER,vert));gl.attachShader(program,shader(gl.FRAGMENT_SHADER,frag));gl.linkProgram(program);
 if(!gl.getProgramParameter(program,gl.LINK_STATUS))return;
}catch(e){return}
gl.useProgram(program);
const n=180,verts=[],faces=[];
for(let j=0;j<=n;j++)for(let i=0;i<=n;i++){
 verts.push(i/n,j/n);
 if(i&&j){const a=j*(n+1)+i;faces.push(a-n-2,a-n-1,a-1,a-1,a-n-1,a)}
}
function buffer(type,array){gl.bindBuffer(type,gl.createBuffer());gl.bufferData(type,array,gl.STATIC_DRAW)}
buffer(gl.ARRAY_BUFFER,new Float32Array(verts));buffer(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array(faces));
const v=gl.getAttribLocation(program,'uv');gl.vertexAttribPointer(v,2,gl.FLOAT,false,0,0);gl.enableVertexAttribArray(v);
const loc=s=>gl.getUniformLocation(program,s),clock=loc('phase'),shift=loc('offset'),portrait=loc('portrait');
let active=true,frame=0,start=performance.now(),last=-99,x=0,y=0,px=0,py=0;
let paused=false,frozen=0;
const ctrl=document.createElement('button'),ru=document.documentElement.lang==='ru';
ctrl.className='motion';
function label(){
 ctrl.setAttribute('aria-label',paused?(ru?'Включить анимацию':'Play animation'):(ru?'Остановить анимацию':'Pause animation'));
 ctrl.innerHTML='<svg aria-hidden="true" viewBox="0 0 20 20" fill="currentColor"><path d="'+(paused?'M4 2 17 10 4 18Z':'M5 3h2v14H5ZM13 3h2v14h-2Z')+'"/></svg>';
}
ctrl.onclick=()=>{
 paused=!paused;label();
 if(paused)frozen=performance.now();
 else{start+=performance.now()-frozen;run()}
};
label();document.querySelector('.stage')?.append(ctrl);
function resize(){
 const w=canvas.clientWidth,h=canvas.clientHeight;if(!w||!h)return;
 const d=Math.min(devicePixelRatio,2,Math.sqrt(1500000/(w*h)));
 if(paused)return;canvas.width=Math.round(w*d);canvas.height=Math.round(h*d);gl.viewport(0,0,canvas.width,canvas.height);
 gl.uniform1f(portrait,Math.max(0,Math.min(1,(1.17-w/h)*1.75)));
}
function draw(t){
 frame=0;
 if(paused||!active||document.hidden||still.matches)return;
 if(t-last>=1000/26){
  px+=(x-px)*.045;py+=(y-py)*.045;last=t;
  gl.uniform1f(clock,(t-start)*.00056);
  gl.uniform2f(shift,px*.03,py*.032+Math.max(0,scrollY)/innerHeight*.051);
  gl.drawElements(gl.TRIANGLES,faces.length,gl.UNSIGNED_SHORT,0);
  canvas.classList.add('ready')
 }
 frame=requestAnimationFrame(draw)
}
function run(){if(!frame)frame=requestAnimationFrame(draw)}
new ResizeObserver(()=>{resize();run()}).observe(canvas);
new IntersectionObserver(([e])=>{active=e.isIntersecting;run()}).observe(canvas);
document.addEventListener('visibilitychange',run);
still.addEventListener('change',()=>{ctrl.hidden=still.matches;canvas.classList.toggle('ready',!still.matches);run()});
canvas.addEventListener('webglcontextlost',()=>{ctrl.hidden=true;active=false;canvas.classList.remove('ready')});
canvas.parentElement.addEventListener('pointermove',e=>{if(e.pointerType==='mouse'){x=e.clientX/innerWidth-.5;y=e.clientY/innerHeight-.5}},{passive:true});
canvas.parentElement.addEventListener('pointerleave',()=>{x=y=0});
resize();run();
})();
