import * as T from '../lib/three.module.js'
const stage=document.querySelector('[data-atelier]'),kind=stage.dataset.atelier
const state=()=>Object.fromEntries([...document.querySelectorAll('[data-lab]')].filter(el=>el.type!='radio'||el.checked).map(el=>[el.name,el.value]))
const PI=Math.PI,TAU=PI*2, V=T.Vector3, vec=(...args)=>new V(...args)
function group(parent,x=0,y=0,z=0){
 const g=new T.Group();g.position.set(x,y,z);parent.add(g);return g
}
const scene=new T.Scene(),root=group(scene),piece=group(root)
const geometry=new Map(),materials=new Map()
function cache(key,create){if(!geometry.has(key))geometry.set(key,create());return geometry.get(key)}
function mesh(parent,geo,mat,x=0,y=0,z=0){
 const a=new T.Mesh(geo,mat);a.position.set(x,y,z);parent.add(a);return a
}
// Shaped white panels and warm bounce cards in a virtual jewellery photo studio.
function studio(){
 const w=1024,h=512,buf=new Float32Array(w*h*4)
 const rects=[
 [0.02,.29,.084,.45,.004,3.2],[.12,.3,.072,.34,.012,1.5],[.2,.45,.018,.6,.003,5],
 [.35,.24,.22,.16,.025,4.3],[.48,.33,.06,.305,.003,2.3],[.525,.3,.014,.29,.001,6],
 [.64,.41,.052,.3,.008,1.5],[.8,.33,.18,.17,.003,3.4],[.92,.4,.014,.8,.002,4.5],
 [.79,.61,.38,.015,.002,2.4],[.4,.645,.36,.035,.007,2.7],[.55,.72,.62,.024,.015,.9],
 [.23,.71,.14,.1,.02,.7],[.2,.51,.2,.012,.005,2.8]]
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){
  const u=x/w,v=y/h, i=(y*w+x)*4
  let l=.016+Math.pow(Math.abs(v-.48)*2,3)*.43+Math.exp(-Math.pow((v-.54)*32,2))*.18
  for(let n=0;n<rects.length;n++){
   const [a,b,c,d,s,k]=rects[n],dx=Math.abs(u-a),dist=Math.max(Math.min(dx,1-dx)-c*.5,Math.abs(v-b)-d*.5)
   if(dist<s)l+=k*Math.min(1,(s-dist)/(2*s))
  }
  buf[i]=l*(v>.51?1.07:1);buf[i+1]=l;buf[i+2]=l*(v>.51?.88:1.05);buf[i+3]=1
 }
 const tex=new T.DataTexture(buf,w,h,T.RGBAFormat,T.FloatType)
 tex.mapping=T.EquirectangularReflectionMapping;tex.needsUpdate=true;return tex
}
const metals={gold:0xffbd54,silver:0xe7ecf4,rose:0xf29d78,black:0x383632}
function metal(name,roughness=.135){
 const k=name+roughness
 if(!materials.has(k))materials.set(k,new T.MeshStandardMaterial({color:metals[name],metalness:1,roughness,envMapIntensity:1.3}))
 return materials.get(k)
}
function loop(g,m,r,t,x=0,y=0,z=0,sy=1,n=96){
 let a=mesh(g,cache([r,t,n].join(),()=>new T.TorusGeometry(r,t,12,n)),m,x,y,z)
 a.scale.y=sy;return a
}
function bead(g,m,r,x,y,z){
 const a=mesh(g,cache('bead',()=>new T.SphereGeometry(1,12,10)),m,x,y,z);a.scale.setScalar(r);return a
}
function line(g,m,pts,t,closed=false,count=52){
 const k='curve'+pts[0].toArray().join(',')+pts.at(-1).toArray().join(',')
 return mesh(g,cache(k,()=>new T.TubeGeometry(new T.CatmullRomCurve3(pts,closed),count,t,9,closed)),m)
}
// A brilliant cut, with separate table, stars, girdle and pavilion.
function cut(shape){
 const positions=[],seed=[],N=16
 function point(i,r,z){
  const angle=i*TAU/N,p=shape==='cushion'?.55:1,sp=a=>Math.sign(a)*Math.pow(Math.abs(a),p)
  return [r*sp(Math.cos(angle)),r*sp(Math.sin(angle)),z]
 }
 function facet(...v){
  const key=Math.sin(positions.length*1.97)*.5+.5
  for(let i=1;i<v.length-1;i++){positions.push(...v[0],...v[i],...v[i+1]);seed.push(key,key,key)}
 }
 for(let i=0;i<N;i++){
  const table=j=>point(j,.53,.36),star=j=>point(j,.78,.265),rim=j=>point(j,1,.04)
  facet([0,0,.36],table(i),table(i+1))
  facet(table(i),star(i+.5),table(i+1))
  facet(table(i),star(i-.5),rim(i),star(i+.5))
  facet(star(i+.5),rim(i),rim(i+.5));facet(star(i+.5),rim(i+.5),rim(i+1))
  facet(rim(i),point(i,1,-.04),point(i+1,1,-.04),rim(i+1))
  facet(point(i,1,-.04),[0,0,-.7],point(i+1,1,-.04))
 }
 const a=new T.BufferGeometry();a.setAttribute('position',new T.Float32BufferAttribute(positions,3));a.setAttribute('seed',new T.Float32BufferAttribute(seed,1));a.computeVertexNormals();return a
}
const tint={green:[.018,.68,.41],blue:[.09,.29,.95],red:[.9,.067,.16],pink:[1,.42,.62],ice:[.84,.91,1],honey:[1,.53,.11]}
function crystal(g,color,r,x,y,z,shape='round'){
 const key='gem'+color
 if(!materials.has(key))materials.set(key,new T.ShaderMaterial({
 uniforms:{c:{value:vec(...tint[color])}},
 vertexShader:`attribute float seed;
 varying vec3 n,v,p;varying float f;
 void main(){f=seed;p=position;n=normalMatrix*normal;vec4 mv=modelViewMatrix*vec4(position,1.);v=-mv.xyz;gl_Position=projectionMatrix*mv;}`,
 fragmentShader:`varying vec3 n,v,p;varying float f;uniform vec3 c;
 void main(){
 vec3 N=normalize(n),V=normalize(v),R=reflect(-V,N);
 vec2 q=p.xy+.26*R.xy+.13*V.xy;
 float a=atan(q.y,q.x),d=length(q),sector=floor(a*3.82);
 float b=floor(d*4.+abs(fract(a*3.82)-.5)*2.);
 float ang=sector*3.87+f*43.+b*4.21;
 float light=sin(ang+R.x*6.+R.y*7.)*.5+.5;
 float ray=pow(light,4.);
 float strip=smoothstep(.91,.98,sin((R.x+R.y*.34)*11.+.32));
 float fire=pow(max(0.,dot(R,normalize(vec3(.62,.38,.69)))),32.);
 vec3 rgb=pow(c,vec3(1.75))*(.018+ray*1.46+light*.26)
 +pow(c,vec3(.65))*pow(light,14.)*.75+vec3(fire*.88+strip*.44+pow(light,64.)*.8);
 rgb+=vec3(.45,.6,.63)*pow(1.-abs(dot(N,V)),3.);
 gl_FragColor=vec4(rgb,1.);
 #include <colorspace_fragment>
 }`}))
 const obj=mesh(g,cache('cut'+shape,()=>cut(shape)),materials.get(key),x,y,z);obj.scale.setScalar(r);return obj
}
function pave(g,m,r,z,count,size,sy=1){
 for(let i=0;i<count;i++){
  const a=i*TAU/count,x=Math.cos(a),y=Math.sin(a)
  crystal(g,'ice',size,r*x,r*y*sy,z).rotation.z=i*.7
  const b=a+PI/count
  bead(g,m,size*.34,Math.cos(b)*r,Math.sin(b)*r*sy,z+.006)
 }
}





function links(s){
 const m=metal(s.finish||'silver',.18),g=group(piece)
 g.rotation.set(.27,-.15,.28,'ZXY')
 const size=s.mass=='fine'?.77:s.mass=='bold'?1.23:1
 for(let side of [-1,1])for(let i=0;i<11;i++){
  const b=group(g,side*(1.1+i*.37*size),-.012*i*i)
  b.scale.setScalar(size);b.rotation.z=-side*i*.06
  for(let j of [-1,1]){
   const a=mesh(b,cache('curb',()=>{
    const pts=[]
    for(let k=0;k<72;k++){
     let u=TAU*k/72
     pts.push(vec(.45*Math.cos(u),.24*Math.sin(u),.116*Math.sin(2*u)))
    }
    return new T.TubeGeometry(new T.CatmullRomCurve3(pts,true),90,.067,12,true)
   }),m,0,j*.178,0)
   a.rotation.x=.48*(i%2?1:-1)
  }
 }
 const shape=new T.Shape()
 shape.moveTo(-.67,-.48);shape.lineTo(.67,-.48);shape.quadraticCurveTo(.75,-.48,.75,-.4);shape.lineTo(.75,.4);shape.quadraticCurveTo(.75,.48,.67,.48)
 shape.lineTo(-.67,.48);shape.quadraticCurveTo(-.75,.48,-.75,.4);shape.lineTo(-.75,-.4);shape.quadraticCurveTo(-.75,-.48,-.67,-.48)
 const geo=cache('lock',()=>new T.ExtrudeGeometry(shape,{depth:.29,bevelThickness:.067,bevelSize:.057,bevelSegments:6}))
 mesh(g,geo,m,0,0,-.145)
 for(let side of [-1,1]){
  const e=mesh(g,geo,m,side*.66,0,-.185);e.scale.set(.084,1.02,1.2)
  for(let i=-5;i<=5;i++)bead(g,m,.044,side*.66,i*.085,.253)
 }
 if(s.letters){
  if(!materials.has('text')){
   const tex=new T.CanvasTexture(document.createElement('canvas'));tex.image.width=768;tex.image.height=450
   materials.set('text',new T.MeshBasicMaterial({map:tex,transparent:true}))
  }
  const mat=materials.get('text'),ctx=mat.map.image.getContext('2d')
  ctx.clearRect(0,0,768,450);ctx.font='bold 200px Georgia';ctx.textAlign='center';ctx.textBaseline='middle'
  ctx.fillStyle='rgba(255,255,255,.88)';ctx.fillText(s.letters,383,247,735)
  ctx.fillStyle='#191715';ctx.fillText(s.letters,384,241,735);mat.map.needsUpdate=true
  mesh(g,cache('sign',()=>new T.PlaneGeometry(1.02,.6)),mat,0,0,.214)
 }
}
const builders={leon:links}
function init(){
 const rendererOptions={alpha:true,antialias:true,powerPreference:'low-power',preserveDrawingBuffer:true}
 const canvas=document.createElement('canvas'),context=canvas.getContext('webgl2',rendererOptions)
 if(!context){stage.classList.add('still');return}
 const renderer=new T.WebGLRenderer({canvas,context,...rendererOptions})
 renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.07
 const pm=new T.PMREMGenerator(renderer),map=studio(),env=pm.fromEquirectangular(map)
 scene.environment=env.texture;map.dispose();pm.dispose()
 const camera=new T.PerspectiveCamera(32,1,.1,80),c=renderer.domElement
 function resize(){
  let w=stage.clientWidth,h=stage.clientHeight
  if(!w||!h)return
  renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2,1450/Math.max(w,h)))
  renderer.setSize(w,h,false);camera.aspect=w/h
  const [ww,hh]={iva:[2.85,3.56],leon:[6.2,3.42],we:[3.95,3.22],cj:[3.1,3.45]}[kind]
  camera.position.z=Math.max(ww/camera.aspect,hh)/(2*Math.tan(PI*16/180))
  camera.updateProjectionMatrix();draw()
 }
 let x=0,y=0,drag=null,t=0,visible=false,paused=matchMedia('(prefers-reduced-motion: reduce)').matches,last=0
 function draw(){
  root.rotation.y=x+Math.sin(t*.82)*.32+(kind==='iva'?.19:0)
  root.rotation.x=y+Math.cos(t*.72)*.13
  piece.rotation.z=.046*Math.sin(t*.63)
  root.position.y=.045*Math.sin(t*.93)
  renderer.render(scene,camera)
 }
 function tick(now){
  if(!visible||paused||document.hidden||drag||now-last<39)return
  t+=Math.min((now-last)/1000,.06);last=now;draw()
 }
 function update(){piece.clear();builders[kind](state());draw()}
 stage.prepend(c);resize();update();stage.classList.add('live')
 new ResizeObserver(resize).observe(stage)
 new IntersectionObserver(([e])=>{visible=e.isIntersecting;renderer.setAnimationLoop(visible&&!paused?tick:null)}).observe(stage)
 document.addEventListener('labchange',update)
 const pause=stage.querySelector('button')
 function label(){pause.setAttribute('aria-label',paused?'Включить вращение':'Остановить вращение');pause.classList.toggle('stopped',paused);renderer.setAnimationLoop(visible&&!paused?tick:null)}
 label();pause.onclick=()=>{paused=!paused;label()}
 c.addEventListener('pointerdown',e=>{drag=[e.clientX,e.clientY,x,y];c.setPointerCapture(e.pointerId)})
 c.addEventListener('pointermove',e=>{
  if(!drag)return
  x=drag[2]+(e.clientX-drag[0])*.012;y=drag[3]+(e.clientY-drag[1])*.009;draw()
 })
 c.onlostpointercapture=()=>drag=null
 stage.addEventListener('keydown',e=>{if(e.key.startsWith('Arrow')){e.preventDefault();x+=e.key==='ArrowLeft'?-.22:e.key==='ArrowRight'?.22:0;y+=e.key==='ArrowDown'?.21:e.key==='ArrowUp'?-.21:0;draw()}})
}
const loader=new IntersectionObserver(([event])=>{
 if(!event.isIntersecting)return
 loader.disconnect()
 try{init()}catch(error){stage.classList.add('still');console.warn('Показан статичный эскиз',error)}
},{rootMargin:'400px'})
loader.observe(stage)

