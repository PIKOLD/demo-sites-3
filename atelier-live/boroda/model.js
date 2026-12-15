import * as T from '../lib/three.module.js';
const pi=Math.PI,clamp=T.MathUtils.clamp;
export function mount(root){
 const stage=root.querySelector('.stage'), canvas=document.createElement('canvas');
 const scene=new T.Scene(), camera=new T.OrthographicCamera(-1,1,1,-1,.01,600);
 let renderer,ctx;
 if(canvas.getContext('webgl2',{antialias:true,alpha:true})){
 renderer=new T.WebGLRenderer({canvas,antialias:true,alpha:true});
 renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap;
 renderer.setPixelRatio(Math.min(devicePixelRatio,1.8));
 }else ctx=canvas.getContext('2d');
 stage.append(canvas);
 const hemi=new T.HemisphereLight(0xfff9ef,0xe9ded4,1.98), sun=new T.DirectionalLight(0xfff3db,2.32),rim=new T.DirectionalLight(0xd8ecff,1.1);
 sun.position.set(-6,10,5);rim.position.set(4,5,-5);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);sun.shadow.normalBias=.009;
 scene.add(hemi,sun,rim,sun.target);
 const object=new T.Group();scene.add(object);
 const unit=new T.BoxGeometry(),mats=new Map(),geos=new Set();
 function material(color){
  if(color.isMaterial)return color;
  if(!mats.has(color))mats.set(color,new T.MeshStandardMaterial({color,roughness:.79}));
  return mats.get(color)
 }
 function group(x=0,y=0,z=0,parent=object){let g=new T.Group();g.position.set(x,y,z);parent.add(g);return g}
 function mesh(geometry,color,x,y,z,parent=object){
  geos.add(geometry);let m=new T.Mesh(geometry,material(color));m.position.set(x,y,z);m.castShadow=!m.material.transparent;m.receiveShadow=true;parent.add(m);return m
 }
 function box(w,h,d,x,y,z,color,parent){let m=mesh(unit,color,x,y,z,parent);m.scale.set(w,h,d);return m}
 function cyl(top,bottom,h,x,y,z,color,parent,n=16){return mesh(new T.CylinderGeometry(top,bottom,h,n),color,x,y,z,parent)}
 function glass(color,opacity=.5){return new T.MeshPhysicalMaterial({color,transparent:true,opacity,roughness:.18,metalness:.14,depthWrite:false})}
 function lit(color,power=.3){return new T.MeshStandardMaterial({color,emissive:color,emissiveIntensity:power})}
 function light(x,y,z,col,value,dist){let l=new T.PointLight(col,value,dist);l.position.set(x,y,z);object.add(l);return l}
 const floor=new T.Mesh(new T.PlaneGeometry(400,400),new T.ShadowMaterial({opacity:.16}));floor.rotation.x=-pi/2;floor.receiveShadow=true;scene.add(floor);
 let az=0,el=0,home=0,slope=0,W,H,limits,offset=0,scale=1,job,pivot=new T.Vector3(),turning,anim=0,frame,bound;
 const api={box,cyl,group,glass,lit,mesh,hemi,sun,rim,light,object,stage};
 const draw=()=>{
  if(!W||!H||!bound)return;
  camera.position.set(200*Math.sin(az)*Math.cos(el),200*Math.sin(el),200*Math.cos(az)*Math.cos(el)).add(pivot);
  camera.lookAt(pivot);camera.updateMatrixWorld();
  let minX=Infinity,maxX=-Infinity,minY=Infinity,maxY=-Infinity;
  for(let pt of bound){let p=pt.clone().applyMatrix4(camera.matrixWorldInverse);minX=Math.min(minX,p.x);minY=Math.min(minY,p.y);maxX=Math.max(maxX,p.x);maxY=Math.max(maxY,p.y)}
  let height=Math.max((maxX-minX)*H/W,maxY-minY)*scale,width=height*W/H,cx=(minX+maxX)/2,cy=(minY+maxY)/2-offset*height;
  Object.assign(camera,{left:cx-width/2,right:cx+width/2,top:cy+height/2,bottom:cy-height/2});camera.updateProjectionMatrix();
  if(renderer)renderer.render(scene,camera);else software(ctx,object,camera)
 };
 function redraw(){cancelAnimationFrame(job);job=requestAnimationFrame(draw)}
 function resize(){W=stage.clientWidth;H=stage.clientHeight;if(renderer)renderer.setSize(W,H,false);else{canvas.width=W*1.5;canvas.height=H*1.5}redraw()}
 new ResizeObserver(resize).observe(stage);
 function point(e){if(!turning)return;let dx=(e.clientX-turning.x),dy=(e.clientY-turning.y);az=turning.az+dx/W*4.2;el=clamp(turning.el+dy/H*1.5,-.08,1.52);redraw()}
 canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId);cancelAnimationFrame(anim);turning={x:e.clientX,y:e.clientY,az,el}};
 canvas.onpointermove=point;canvas.onlostpointercapture=()=>turning=null;
 function turn(a,b){
  cancelAnimationFrame(anim);let x=az,y=el,t=performance.now(),duration=matchMedia('(prefers-reduced-motion: reduce)').matches?1:520;
  function step(now){let k=clamp((now-t)/duration,0,1);az=a+(x-a)*(1-k)**3;el=b+(y-b)*(1-k)**3;draw();if(k<1)anim=requestAnimationFrame(step)}
  anim=requestAnimationFrame(step)
 }
 root.querySelectorAll('[data-turn]').forEach(b=>b.onclick=()=>{let d=+b.dataset.turn;turn(d?az+d*.49:home,d?el:slope)});
function exportPlan(){
 const record=document.querySelector('#answer');
 if(!record)return;
 const save=document.createElement('button');
 save.type='button';save.className='download';save.textContent='Скачать эскиз';save.title='Сохранить изображение с параметрами';
 root.querySelector('.orbit').append(save);
 save.onclick=()=>{
  if(root.classList.contains('invalid'))return;
  const img=document.createElement('canvas'),paint=img.getContext('2d');
  const result=record.querySelector('strong').textContent,story=record.querySelector('span').textContent;
  const brand=document.querySelector('.head .brand').innerText.replace(/\n/g,' '),title=document.querySelector('h1').textContent;
  const current=document.querySelector('#tabs [aria-pressed=true]')?.textContent;
  const details=[...document.querySelectorAll('.controls .field')].filter(e=>!e.closest('[hidden]')).map(b=>{
   const input=b.querySelector('input,select');let value=input.tagName==='SELECT'?input.selectedOptions[0]?.textContent:input.value.replace('.',',');
   return b.firstChild.textContent.trim()+' — '+value
  });
  const choices=[...document.querySelectorAll('.controls .choices')].filter(b=>!b.closest('[hidden]')).map(b=>{
   let items=[...b.querySelectorAll('input:checked + span,button[aria-pressed=true]')].map(el=>el.textContent);
   return items.length?((b.closest('fieldset')?.querySelector('legend')?.textContent||b.previousElementSibling?.textContent||'Выбор')+' — '+items.join(', ')):''
  }).filter(Boolean);
  const lines=[];
  function wrap(line){let row='';for(let word of line.replace(/\u00a0/g,' ').split(' ')){if(paint.measureText(row+' '+word).width>1070){lines.push(row);row=''}row+=(row?' ':'')+word}if(row)lines.push(row)}
  paint.font='400 29px Text, Arial';wrap(story);wrap(details.join('   ·   '));wrap(choices.join('   ·   '));
  if(current)document.querySelectorAll('#table>div').forEach(row=>wrap([...row.children].map(el=>el.textContent).join('  /  ')));
  if(document.querySelector('#fit')&&!document.querySelector('#length').hidden)wrap(document.querySelector('#fit').textContent);
  if(document.querySelector('#chosen'))document.querySelectorAll('#chosen img').forEach(img=>wrap(img.alt));
  img.width=1200;img.height=1130+lines.length*45;
  const style=getComputedStyle(document.body),color=k=>style.getPropertyValue('--'+k);
  paint.fillStyle=color('bg');paint.fillRect(0,0,img.width,img.height);
  paint.fillStyle=color('ink');paint.font='600 29px Text, Arial';paint.fillText(brand,58,69);
  paint.font='600 49px Text, Arial';paint.fillText(title+(current?' / '+current:''),58,148,1080);
  paint.fillStyle=brand.includes('бородой')?'#483224':'#e6ebec';paint.fillRect(56,190,1088,650);
  const factor=Math.min(1088/canvas.width,650/canvas.height),iw=canvas.width*factor,ih=canvas.height*factor;
  if(renderer)renderer.setSize(iw/renderer.getPixelRatio(),ih/renderer.getPixelRatio(),false);
  draw();paint.drawImage(canvas,600-iw/2,518-ih/2,iw,ih);
  if(renderer){renderer.setSize(W,H,false);draw()}
  paint.fillStyle=color('ink');paint.font='600 52px Text, Arial';paint.fillText(result,58,933,1080);
  paint.font='400 29px Text, Arial';lines.forEach((t,i)=>paint.fillText(t,58,1000+i*45,1080));
  paint.font='400 25px Text, Arial';paint.fillText('Предварительный эскиз. Размеры требуют проверки на объекте.',58,img.height-62);
  img.toBlob(blob=>{const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=title+'.png';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000)})
 }
}
exportPlan();

 let first=true,previous=null,motionFrame;
 return data=>{
  const disposable=new Set();
  object.traverse(o=>{if(o.material)disposable.add(o.material)});
  disposable.forEach(m=>{m.map?.dispose();m.dispose()});geos.forEach(g=>{if(g!==unit)g.dispose()});geos.clear();mats.clear();object.clear();
  cancelAnimationFrame(motionFrame);const opt=build(api,data,previous);previous=data;
  home=opt.a??.62;slope=opt.e??.38;scale=opt.scale??1.18;offset=opt.off??.045;
  object.updateMatrixWorld(true);
  let b=new T.Box3().setFromObject(object,true);
  b.getCenter(pivot);const size=b.getSize(new T.Vector3()).length();
  bound=[];
  object.traverse(o=>{if(!o.geometry)return;let g=o.geometry;if(!g.boundingBox)g.computeBoundingBox();let bb=g.boundingBox;
  for(let x of [bb.min.x,bb.max.x])for(let y of [bb.min.y,bb.max.y])for(let z of [bb.min.z,bb.max.z])bound.push(new T.Vector3(x,y,z).applyMatrix4(o.matrixWorld))});
  floor.position.y=b.min.y-.006;floor.visible=opt.floor!==false;
  sun.position.set(-size,1.55*size,size*.84).add(pivot);sun.target.position.copy(pivot);
  Object.assign(sun.shadow.camera,{left:-size,right:size,bottom:-size,top:size,near:.01,far:size*5});sun.shadow.camera.updateProjectionMatrix();
  if(opt.motion&&!first&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
   const start=performance.now();
   const run=now=>{let t=clamp((now-start)/490,0,1);opt.motion(1-(1-t)**3);draw();if(t<1)motionFrame=requestAnimationFrame(run)};
   run(start)
  }else opt.motion?.(1);
  if(first){az=home-.32;el=slope+.06;first=false;resize();turn(home,slope)}else redraw()
 }
}
function software(ctx,model,camera){
 const w=ctx.canvas.width,h=ctx.canvas.height;
 if(!w||!h)return;
 let frame=ctx.frameData;
 if(!frame||frame.width!==w||frame.height!==h){
  frame=ctx.frameData=ctx.createImageData(w,h);ctx.depthBuffer=new Float32Array(w*h);
 }
 const pixels=frame.data,depth=ctx.depthBuffer,normal=new T.Vector3(),world=new T.Matrix4(),projection=new T.Matrix4().multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse);
 pixels.fill(0);depth.fill(Infinity);
 model.updateMatrixWorld();
 const a=new T.Vector3(),b=new T.Vector3(),c=new T.Vector3(),tint=new T.Color();
 model.traverse(o=>{
  if(!o.geometry||!o.visible)return;
  const g=o.geometry,attr=g.attributes.position,idx=g.index,norm=g.attributes.normal,tran=new T.Matrix3().getNormalMatrix(o.matrixWorld);
  const vert=(v,k)=>{v.fromBufferAttribute(attr,idx?idx.getX(k):k).applyMatrix4(world);v.x=(v.x+1)*w*.5;v.y=(1-v.y)*h*.5};
  world.multiplyMatrices(projection,o.matrixWorld);
  for(let i=0;i<(idx?idx.count:attr.count);i+=3){
   vert(a,i);vert(b,i+1);vert(c,i+2);
   const bx=b.x-a.x,by=b.y-a.y,cx=c.x-a.x,cy=c.y-a.y,det=bx*cy-cx*by;
   if(det>=-1e-7)continue;
   normal.fromBufferAttribute(norm,idx?idx.getX(i):i).applyNormalMatrix(tran);
   const power=.54+Math.max(0,normal.y*.7-normal.x*.39+normal.z*.39);
   tint.copy(o.material.color).multiplyScalar(power);
   if(o.material.emissive)tint.add(o.material.emissive.clone().multiplyScalar(o.material.emissiveIntensity));
   const rgb=tint.getHex(),R=rgb>>16,G=rgb>>8&255,B=rgb&255,glazed=!!o.material.map;
   const minX=Math.max(0,Math.floor(Math.min(a.x,b.x,c.x))),maxX=Math.min(w,Math.ceil(Math.max(a.x,b.x,c.x))),minY=Math.max(0,Math.floor(Math.min(a.y,b.y,c.y))),maxY=Math.min(h,Math.ceil(Math.max(a.y,b.y,c.y)));
   const du=cy/det,dv=-by/det;
   for(let y=minY;y<maxY;y++){
    let u=((minX+.5-a.x)*cy-(y+.5-a.y)*cx)/det,v=((y+.5-a.y)*bx-(minX+.5-a.x)*by)/det;
    for(let x=minX,index=y*w+minX;x<maxX;x++,index++,u+=du,v+=dv){
     if(u<0||v<0||u+v>1)continue;
     const z=a.z+(b.z-a.z)*u+(c.z-a.z)*v;
     if(depth[index]<=z)continue;
     depth[index]=z;const k=index*4;
     if(glazed){
      const stripe=((x+y*.53)/w*3)%1,light=stripe>.4&&stripe<.59?29:0;
      pixels[k]=65+y/h*148+light;pixels[k+1]=132+y/h*106+light;pixels[k+2]=224+y/h*21+light
     }else{pixels[k]=R;pixels[k+1]=G;pixels[k+2]=B}
     pixels[k+3]=255
    }
   }
  }
 });
 ctx.putImageData(frame,0,0)
}

function build({box,light,lit,hemi,sun,rim},{w=2.6,d=2.2,corner=1,steps=2,shine=75}){
 const h=2.15,k=shine/100,wall=[0xb17645,0xb7804d,0xb97c46,0xc28c57,0xca9255],wood=[0xe8ba80,0xe3b275,0xdba666];
 hemi.intensity=.88;sun.intensity=1.25;rim.intensity=.6;
 box(w,.095,d,0,-.05,0,0x452b21);
 let N=Math.ceil(w/.13);
 for(let i=0;i<N;i++)box(w/N-.004,.045,d,-w/2+(i+.5)*w/N,.016,0,wall[(i*7)%5]);
 for(let i=0;i<18;i++){
 box(w,h/18-.004,.05,0,h/18*(i+.5),-d/2,wall[(i*7)%5]);
 box(.05,h/18-.004,d,-w/2,h/18*(i+.5),0,wall[(i*3)%5])}
 const led=lit(k?0xffaa48:0x835533,k*2);
 for(let i=0;i<steps;i++){
 let y=.44+i*.43,z=-d/2+.04+(steps-1-i)*.42,dep=i===steps-1?.55:.42;
 let x=-w/2+.04+(steps-1-i)*.42;
 for(let j=0;j<5;j++){
 box(w-.09,.058,dep/5-.009,0,y,z+(j+.5)*dep/5,wood[j%3]);
 if(corner)box(dep/5-.009,.058,d/2-z-dep-.04,x+(j+.5)*dep/5,y,(z+dep+d/2-.04)/2,wood[j%3])
 }
 for(let j=0;j<3;j++){
 box(w-.095,.1,.035,0,y-.1-j*.115,z+dep-.04,wall[j]);
 if(corner)box(.035,.1,d/2-z-dep-.04,x+dep-.045,y-.1-j*.115,(z+dep+d/2-.04)/2,wall[j])}
 box(w-.1,.018,.03,0,y-.045,z+dep-.015,led);
 if(corner)box(.03,.018,d/2-z-dep-.04,x+dep-.019,y-.045,(z+dep+d/2-.04)/2,led)
 }
 for(let j=0;j<3;j++)box(w-.1,.094,.05,0,steps*.43+.28+j*.11,-d/2+.06,wood[j]);
 for(let s of [-1,1]){
 let x=s*w*.36;
 box(.19,.31,.07,x,1.67,-d/2+.08,led);
 for(let j=-2;j<3;j++)box(.016,.35,.04,x+j*.042,1.67,-d/2+.13,0x92592f);
 light(x,1.66,-d/2+.22,0xffac56,1.2*k,1.8)}
 light(0,.36,-d/2+1.08,0xff9036,1.2*k,2.4);
 return {a:.68,e:.42,scale:1.13}
}
