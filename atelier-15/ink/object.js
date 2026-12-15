import * as T from '../lib/three.module.js';

// A tapered arm with the flash wrapped around its surface. Render only on changes.
export function mount(el) {
  const renderer = new T.WebGLRenderer({alpha:true,antialias:true,preserveDrawingBuffer:true,powerPreference:'low-power'});
  renderer.setPixelRatio(Math.min(devicePixelRatio,2));
  const scene = new T.Scene();
  const cam = new T.OrthographicCamera(-2,2,3,-3,.1,20);
  cam.position.z=9;
  const geometry = new T.CylinderGeometry(1,1,7.2,120,60,true,-Math.PI);
  const pos=geometry.attributes.position;
  for(let i=0;i<pos.count;i++){
    const x=pos.getX(i),y=pos.getY(i),z=pos.getZ(i),f=(y+3.6)/7.2;
    const radius=.71+.34*f+.14*Math.sin(f*f*Math.PI)-.056*Math.sin(f*2*Math.PI);
    pos.setXYZ(i,x*radius+.06*Math.sin(y*1.15),y,z*radius*.87);
  }
  geometry.computeVertexNormals();

  const paper=document.createElement('canvas');
  paper.width=paper.height=1024;
  const ctx=paper.getContext('2d');
  const texture=new T.CanvasTexture(paper);
  texture.anisotropy=Math.min(4,renderer.capabilities.getMaxAnisotropy());
  const material=new T.ShaderMaterial({
    uniforms:{flash:{value:texture}},
    vertexShader:`
      varying vec3 n;
      varying vec2 point;
      void main(){
        point=uv;
        n=normalMatrix*normal;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,
    fragmentShader:`
      uniform sampler2D flash;
      varying vec2 point;
      varying vec3 n;
      void main(){
        vec3 N=normalize(n);
        vec3 ink=vec3(.088,.15,.32);
        vec3 paper=vec3(.985,.967,.916);
        float shade=1.-max(dot(N,normalize(vec3(.36,.15,1.))),0.);
        float hatch=sin((gl_FragCoord.x*.64+gl_FragCoord.y)*1.35);
        float edge=1.-smoothstep(.12,.23,N.z);
        float line=shade*(.32+.5*smoothstep(.1,.9,hatch));
        vec3 base=mix(paper,ink,max(edge,line));
        vec4 motif=texture2D(flash,point);
        gl_FragColor=vec4(mix(base,base*motif.rgb,motif.a),1.);
      }`
  });
  const arm=new T.Mesh(geometry,material);
  arm.rotation.order='ZXY';
  scene.add(arm);
  el.append(renderer.domElement);
  const motion=matchMedia('(prefers-reduced-motion: reduce)');
  let target=0,frame=0,startX=0,origin=0,stamp=null,source='';
  function draw(){
    frame=0;
    
    const diff=target-arm.rotation.y;
    arm.rotation.y+=Math.abs(diff)<.001||motion.matches?diff:diff*.24;
    renderer.render(scene,cam);
    if(stamp?.naturalWidth)el.classList.add('ready');
    if(Math.abs(target-arm.rotation.y)>.0001)wake();
  }
  function wake(){if(!frame)frame=requestAnimationFrame(draw)}
  function turn(deg){
    const value=Math.round(Math.max(-70,Math.min(70,deg)));
    target=value*Math.PI/180;
    el.setAttribute('aria-valuenow',value);
    el.setAttribute('aria-valuetext',value+'°');
    wake();
  }
  el.onpointerdown=e=>{
    startX=e.clientX;
    origin=target*180/Math.PI;
    el.setPointerCapture(e.pointerId);
  };
  el.onpointermove=e=>{
    if(el.hasPointerCapture(e.pointerId))turn(origin+(e.clientX-startX)*250/el.clientWidth);
  };
  el.onkeydown=e=>{
    const v=Number(el.getAttribute('aria-valuenow'));
    const next={ArrowUp:v+5,ArrowRight:v+5,ArrowDown:v-5,ArrowLeft:v-5,Home:-70,End:70,Enter:0}[e.key];
    if(next!==undefined){e.preventDefault();turn(next)}
  };
  function paint(){
    const {arm:right,size,place,angle}=el.info;
    arm.rotation.z=right ? .17 : -.17;
    ctx.clearRect(0,0,1024,1024);
    ctx.save();
    ctx.translate(512,512-place*26);
    ctx.scale(1.07,.88);
    ctx.rotate(angle*Math.PI/180);
    const w=size*30;
    ctx.drawImage(stamp,-w/2,-w/2,w,w);
    ctx.restore();
    texture.needsUpdate=true;
    wake();
  }
  el.refresh=()=>{
    if(el.info.svg!==source){
      source=el.info.svg;
      stamp=new Image();
      stamp.onload=paint;
      stamp.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(source);
    }else if(stamp.naturalWidth)paint();
  };
  new ResizeObserver(()=>{
    const w=el.clientWidth,h=el.clientHeight;
    if(!(w&&h))return;
    renderer.setSize(w,h,false);
    const height=Math.max(5.7,3.65*h/w);
    cam.top=height/2;
    cam.bottom=-cam.top;
    cam.right=cam.top*w/h;
    cam.left=-cam.right;
    cam.updateProjectionMatrix();
    wake();
  }).observe(el);
  new IntersectionObserver(([entry])=>{
    if(entry.isIntersecting)wake();
  }).observe(el);
  renderer.domElement.addEventListener('webglcontextlost',()=>el.classList.remove('ready'));
  renderer.domElement.addEventListener('webglcontextrestored',wake);
  el.refresh();
}