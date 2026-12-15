const $=(q,el=document)=>el.querySelector(q),all=(q,el=document)=>[...el.querySelectorAll(q)],motion=!matchMedia('(prefers-reduced-motion: reduce)').matches
function menuOpen(open){$('header').classList.toggle('open',open);$('.menu').setAttribute('aria-expanded',open)}
$('.menu').onclick=()=>menuOpen(!$('header').classList.contains('open'))
document.addEventListener('keydown',e=>{if(e.key==='Escape')menuOpen(false)})
document.addEventListener('click',e=>{if(!e.target.closest('.menu'))menuOpen(false)})
const modal=$('dialog')
all('.zoom').forEach(el=>el.onclick=()=>{const im=$('img',el),big=$('img',modal);big.src=im.src;big.alt=im.alt;modal.showModal()})
modal.onclick=()=>modal.close()
const state={},query=new URLSearchParams(location.search)
function setPick(k,n){state[k]=+n;all('[data-pick='+k+'] button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.v==n))}
all('[data-pick]').forEach(group=>{
 let k=group.dataset.pick
 setPick(k,($('[data-v="'+CSS.escape(query.get(k)||'x')+'"]',group)||$('[aria-pressed=true]',group)).dataset.v)
 all('button',group).forEach(b=>b.onclick=()=>{setPick(k,b.dataset.v);refresh()})
})
function draft(t){
 $('#request').textContent=t
 $('.draft small').textContent=''
 if($('#wa'))$('#wa').href='https://wa.me/'+$('#wa').dataset.to+'?text='+encodeURIComponent(t)
}
if($('#copy'))$('#copy').onclick=async()=>{
 let msg=$('.draft small')
 try{await navigator.clipboard.writeText($('#request').textContent);msg.textContent='Запрос скопирован. Вставьте его в сообщение.'}
 catch{const r=document.createRange();r.selectNodeContents($('#request'));const s=getSelection();s.removeAllRanges();s.addRange(r);msg.textContent=document.execCommand('copy')?'Запрос скопирован':'Выделенный запрос можно скопировать вручную.'}
}
let view3d
let pendingFrame
function draw(){if(view3d){cancelAnimationFrame(pendingFrame);pendingFrame=requestAnimationFrame(()=>view3d({...state}))}}
function start(){
 refresh()
 if($('.model')){let io=new IntersectionObserver(entries=>{if(entries[0].isIntersecting){io.disconnect();import('./space.js').then(m=>{view3d=m.redraw;draw()}).catch(e=>{$('.model').classList.add('static');console.warn(e)})}},{rootMargin:'300px'});io.observe($('.model'))}
}
function swap(el,src,alt){
 if(el.getAttribute('src')===src)return
 el.src=src;el.alt=alt
 if(motion)el.animate([{opacity:.3,scale:1.04}, {opacity:1,scale:1}],{duration:480})
}
const money=n=>n.toLocaleString('ru-RU')+' ₽'
if(motion){
 let list=all('[data-scroll]'),run=()=>{for(let e of list){let r=e.getBoundingClientRect(),h=innerHeight;if(r.top<h&&r.bottom>0)e.style.setProperty('--p',((h-r.top)/(h+r.height)).toFixed(3))}}
 if(list.length){addEventListener('scroll',run,{passive:true});run()}
}

const nums=[1,0,0],edges=['матовый хром','чёрная','матовое золото']
state.edge=0;state.open=false
if($('.samples'))$('.samples').onclick=()=>{setPick('tex',(state.tex+1)%3);refresh()}
all('.rate').forEach((r,i)=>{
 let [pick,minus,more]=all('button',r)
 pick.onclick=()=>{state.edge=i;refresh()}
 minus.onclick=()=>{nums[i]--;pick.click()}
 more.onclick=()=>{nums[i]++;pick.click()}
})
if($('#swing'))$('#swing').onclick=()=>{state.open=!state.open;refresh()}
all('article').forEach(a=>all('.mini button',a).forEach((b,j)=>b.onclick=()=>{all('.mini button',a).forEach(el=>el.setAttribute('aria-pressed',el===b));swap($('.zoom img',a),$('img',b).getAttribute('src'),$('h2',a).textContent);refresh()}))
function refresh(){
 let {tex,unit,edge,open}=state
 if($('.walls')){
 all('.samples span').forEach((o,i)=>o.style.setProperty('--n',(i-tex+3)%3))
 $('#swatch').textContent='0'+(tex+1)+' / 03'
 }
 if($('.board')){
 all('article').forEach((a,i)=>a.hidden=i!==unit)
 let a=all('article')[unit],j=all('.mini button',a).findIndex(b=>b.matches('[aria-pressed=true]'))
 $('.tone',a).style.backgroundImage='url(pattern'+tex+'.webp)'
 draft('Хочу сравнить «'+$('h2',a).textContent+'»'+(unit===0?' ('+['белый','бежевый','антрацит','пыльная роза'][j]+')':' (фото №'+(j+1)+' в палитре)')+' с образцами плитки. Фактура — '+['тёмный камень с прожилками','песочная','тонкий рельеф'][tex]+'. Что можно посмотреть в шоуруме и какие сейчас цены?')
 }
 if($('.rates')){
 const sum=nums.reduce((v,n,i)=>v+n*[20700,22800,23800][i],0)
 all('.rate').forEach((r,i)=>{let [pick,minus,more]=all('button',r);pick.setAttribute('aria-pressed',edge===i);minus.disabled=!nums[i];more.disabled=nums[i]>=99;$('output',r).value=nums[i]})
 $('#sum').textContent='По акции — '+money(sum)
 $('#swing').textContent=open?'Закрыть дверь':'Приоткрыть дверь'
 $('.draft').hidden=!sum
 draft('Нужны двери скрытого монтажа. Кромка — '+edges.map((e,i)=>nums[i]?e+' × '+nums[i]:'').filter(Boolean).join(', ')+'. По посту от 11.11.2026 выходит '+money(sum)+'. Уточните текущую стоимость комплектов и сроки.')
 draw()
 }
}
if($('#save'))$('#save').onclick=async()=>{
 const b=$('#save'),info=$('#progress'),{unit,tex}=state,article=all('article')[unit]
 const j=all('.mini button',article).findIndex(o=>o.matches('[aria-pressed=true]'))
 b.disabled=true;info.textContent='Подготовка изображения…'
 try{
 const im=new Image(),material=new Image()
 im.src=$('.mini [aria-pressed=true] img',article).src;material.src='pattern'+tex+'.webp'
 await Promise.all([im.decode(),material.decode(),document.fonts.ready])
 const card=document.createElement('canvas');card.width=1080;card.height=1350
 const c=card.getContext('2d')
 function fill(x,y,w,h,color){c.fillStyle=color;c.fillRect(x,y,w,h)}
 function type(t,x,y,size,weight=500,color='#1d201f'){c.fillStyle=color;c.font=weight+' '+size+'px Text, Arial';c.fillText(t,x,y,930)}
 function fit(o,x,y,w,h){
 const scale=Math.max(w/o.width,h/o.height)
 c.drawImage(o,(o.width-w/scale)/2,(o.height-h/scale)/2,w/scale,h/scale,x,y,w,h)
 }
 fill(0,0,1080,1350,'#efeee9')
 type('OSNOVA',60,95,52,700)
 fill(320,60,32,32,'#c93f18')
 type('ПАЛИТРА ПРОЕКТА',748,88,26)
 fill(60,132,960,2,'#948f87')
 fit(material,60,174,960,770)
 let h=675,w=h*im.width/im.height
 c.save();c.shadowColor='#241f1a77';c.shadowBlur=48;c.shadowOffsetY=16
 c.drawImage(im,(1080-w)/2,221,w,h);c.restore()
 type($('h2',article).textContent,60,1025,50,600)
 type((unit===0?['Белый','Бежевый','Антрацит','Пыльная роза'][j]:'Фото '+(j+1))+'   /   Фон — '+['тёмный камень','песочный','рельеф'][tex],60,1081,32)
 type('Сверьте цвет с образцами в шоуруме на Дыбенко, 33 в Самаре.',60,1142,27)
 fill(60,1195,960,2,'#948f87')
 type('Источник  '+$('.src',article).href+'  и 2ГИС',60,1245,23)
 type('Демонстрационная версия',60,1290,22,400)
 const blob=await new Promise(r=>card.toBlob(r)),a=document.createElement('a')
 a.href=URL.createObjectURL(blob);a.download='osnova-'+(unit+1)+'-'+(j+1)+'-'+(tex+1)+'.png';a.click()
 setTimeout(()=>URL.revokeObjectURL(a.href),30000);info.textContent='PNG · 1080 × 1350'
 }catch(e){info.textContent='Не удалось сохранить изображение. Сделайте снимок экрана.'}
 finally{b.disabled=false}
}
start()
