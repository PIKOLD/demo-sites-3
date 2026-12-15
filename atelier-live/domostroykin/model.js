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

function build({box,cyl,group,mesh,glass,hemi,rim,object},{w=8,d=6,h=2.8,floors=1,t=1.5,hide=false,room=false},previous){
 const H=h*floors,r=Math.min(w,d),front=d/2,wood=[0xb47547,0xb97848,0xcc8a54,0xbc7441],pine=0x245544,metal=0x253533,frame=0xf2dfb6;
 hemi.intensity=1.66;rim.intensity=.88;
 box(w+.05,.29,d+.05,0,-.15,0,0x757976);
 for(let i=0;i<24;i++)box(w/24-.008,.05,d,(i-11.5)*w/24,.005,0,wood[i%4]);
 let N=Math.ceil(H/.21);
 for(let i=0;i<N;i++){
 let y=(i+.5)*H/N;
 box(w,H/N-.009,.16,0,y,-front,wood[(i*3)%4]);
 box(.16,H/N-.009,d,-w/2,y,0,wood[i%4]);
 if(!room){box(.16,H/N-.009,d,w/2,y,0,wood[i%4]);box(w,H/N-.009,.16,0,y,front,wood[i%4])}}
 if(room){box(w-.16,.105,.06,.065,.08,-front+.09,frame);return {a:.55,e:.55}}
 function windowAt(x,y,z,W,L,a=0,door=false){
 let g=group(x,y,z);g.rotation.y=a;
 box(W+.13,L+.14,.11,0,0,0,frame,g);
 box(W,L,.08,0,0,.08,metal,g);
 box(W*.9,L*.93,.05,0,0,.121,door?0x925433:0x597b7c,g);
 if(door){box(W*.6,L*.45,.04,0,L*.17,.166,0x294843,g);box(.05,.18,.07,W*.33,0,.176,frame,g)}
 else{box(.05,L,.04,0,0,.16,metal,g);box(W,.05,.04,0,L*.19,.16,metal,g);box(W+.24,.065,.28,0,-L*.53,.09,frame,g)}
 }
 for(let i=0;i<floors;i++){
 if(w>=3)for(let s of [-1,1])windowAt(s*w*.316,h*(.5+i),front+.1,Math.min(w*.207,2.5),h*.55);
 windowAt(0,(i+.43)*h,front+.11,Math.min(1.06,w*.26),h*.775,0,!i);
 for(let side of [-1,1])for(let p of (d>3?[-.25,.25]:[0]))windowAt(side*(w/2+.1),(i+.5)*h,p*d,Math.min(d*.255,1.9),h*.48,side*pi/2);
 if(i>0)box(w,.08,d,0,h*i,0,frame)
 }
 for(let i of [-1,1])for(let j of [-1,1])box(.19,H,.19,i*w/2,H/2,j*front,frame);
 if(t>0){
 const count=Math.ceil(t/.15);
 for(let i=0;i<count;i++)box(w,.14,t/count-.012,0,-.03,front+t*(i+.5)/count,wood[i%4]);
 for(let x of [-.47,-.18,.18,.47])box(.14,.2,t,w*x,-.2,front+t/2,metal);
 for(let i of [-1,1]){box(w*.34,.09,.1,i*w*.33,.83,front+t,frame);box(.09,.09,t,i*w*.49,.83,front+t/2,frame);
 for(let j=0;j<=7;j++)box(.061,.86,.061,i*w*(.17+j*.045),.41,front+t,wood[2]);
 for(let p of [.2,.45,.75])box(.055,.86,.055,i*w*.49,.41,front+t*p,wood[2])}
 }
 const split=previous&&!!previous.hide!==!!hide&&!previous.room;
 let motion;
 if(!hide||split){
 const partsStart=object.children.length;
 let rise=Math.min(d*.34,3.6),angle=Math.atan2(rise,front),l=Math.hypot(front,rise)+.34;
 for(let i=0;i<12;i++)box(w,rise/12+.003,d*(1-(i+.5)/12),0,H+(i+.5)*rise/12,0,wood[i%4]);
 for(let s of [-1,1]){
 let g=group(0,H+rise,0);g.rotation.x=s*angle;
 box(w+.69,.16,l,0,.02,s*l/2,metal,g);
 for(let i=0;i<=Math.ceil(w/.36);i++)box(.038,.072,l,-w/2-.28+i*(w+.56)/Math.ceil(w/.36),.105,s*l/2,0x374641,g);
 for(let side of [-1,1])box(.09,.19,l,side*(w/2+.34),-.02,s*l/2,frame,g)}
 box(.45,1.43,.46,w*.265,H+rise+.1,-d*.14,0x705343);box(.55,.15,.55,w*.265,H+rise+.86,-d*.14,metal)
 if(split){
   const pieces=object.children.slice(partsStart);
   const starts=pieces.map(g=>g.position.y);
   pieces.forEach(g=>g.traverse(o=>{if(o.material){o.material=o.material.clone();o.material.transparent=true}}));
   motion=t=>{let a=hide?t:1-t;pieces.forEach((g,i)=>{g.position.y=starts[i]+a*1.35;g.traverse(o=>{if(o.material){o.material.opacity=1-a;o.visible=a<1}})})}
  }
 }
 if(hide){
 box(w,.2,.12,0,H,front,frame);
 box(.11,H,d,-w*.18,H/2,0,wood[1]);box(w*.68,H,.12,w*.16,H/2,-d*.11,wood[1])}
 box(w+2,.16,d+t+1.8,0,-.38,t/2,0xbabc93);
 function tree(x,z,h){
 cyl(.085,.145,h*.4,x,h*.16,z,0x724934);
 for(let i=0;i<4;i++)cyl(.01,h*(.195-i*.025),h*.4,x,h*(.3+i*.172),z,[0x214334,0x365640,0x40664e,0x50765b][i],undefined,9)}
 let ht=Math.min(r,5.6);
 tree(-w/2-.66,-d*.38,ht);tree(-w/2-.87,d*.29,ht*.7);tree(w/2+.85,-d*.38,ht*.76);
 return {a:.68,e:.34,scale:1.09,off:.045,motion}
}
