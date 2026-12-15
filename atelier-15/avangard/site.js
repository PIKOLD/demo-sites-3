const $=(s,e=document)=>e.querySelector(s),all=(s,e=document)=>Array.from(e.querySelectorAll(s)),on=(s,f)=>all(s).forEach((e,i)=>e.addEventListener('click',()=>f(e,i))),num=x=>Number(x).toLocaleString('ru-RU'),rub=x=>num(x)+' ₽',params=new URLSearchParams(location.search),reduced=matchMedia('(prefers-reduced-motion:reduce)').matches
function menu(open){$('header').classList.toggle('open',open);$('.burger').setAttribute('aria-expanded',open)}
on('.burger',()=>menu(!$('header').classList.contains('open')))
on('nav a,main',()=>menu(false))
addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)})
const dialog=$('dialog')
document.addEventListener('click',e=>{
 let t=e.target.closest('[data-full]')
 if(t){let im=$('img',dialog);im.src=t.dataset.full||$('img',t).src;im.alt=$('img',t)?.alt||'Фото из публикации';dialog.showModal()}
 if(e.target.closest('dialog'))dialog.close()
})
function question(text){
 $('#q').textContent=text;$('#status').textContent=''
 if($('#draft'))$('#draft').href='https://t.me/'+$('#draft').dataset.chat+'?text='+encodeURIComponent(text)
}
on('#copy',async()=>{try{await navigator.clipboard.writeText($('#q').textContent);$('#status').textContent='Текст скопирован'}catch{let s=getSelection();s.selectAllChildren($('#q'));$('#status').textContent='Текст выделен. Выберите «Копировать».'}})
function flag(s,n){all(s).forEach((x,i)=>x.setAttribute('aria-pressed',i===n))}
function changePic(el,src,alt){el.src=src;el.alt=alt;if(!reduced)el.animate({opacity:[.45,1]},350)}
const motion=all('[data-move]')
if(motion.length&&!reduced){
 let queued=false
 function paint(){queued=false;for(const e of motion){let r=e.getBoundingClientRect();if(r.top<innerHeight&&r.bottom>0)e.style.setProperty('--travel',(innerHeight*.5-r.top-r.height*.5)/(innerHeight+r.height))}}
 paint();addEventListener('scroll',()=>{if(!queued){queued=true;requestAnimationFrame(paint)}},{passive:true})
}
const stage=$('.model')
if(stage){let watch=new IntersectionObserver(entries=>{if(entries[0].isIntersecting){watch.disconnect();import('./model.js').catch(()=>stage.removeAttribute('tabindex'))}},{rootMargin:'450px'});watch.observe(stage)}


const swipable=$('#big')||$('#exposure')||$('.hd .wall')
if(swipable){
 const thumbs=$('#big')?'#photos':$('#exposure')?'.roll':'.film'
 function turn(delta){let buttons=all(thumbs+' button:not([hidden])');let index=buttons.findIndex(e=>e.getAttribute('aria-pressed')==='true');buttons[(index+delta+buttons.length)%buttons.length].click()}
 let startX,startY,slid=false
 swipable.addEventListener('touchstart',e=>{startX=e.touches[0].clientX;startY=e.touches[0].clientY;slid=false},{passive:true})
 swipable.addEventListener('touchend',e=>{let dx=e.changedTouches[0].clientX-startX,dy=e.changedTouches[0].clientY-startY;if(Math.abs(dx)>42&&Math.abs(dx)>Math.abs(dy)*1.5){slid=true;turn(dx<0?1:-1);setTimeout(()=>slid=false,320)}},{passive:true})
 swipable.addEventListener('click',e=>{if(slid)e.stopPropagation()})
 swipable.addEventListener('keydown',e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();turn(e.key==='ArrowLeft'?-1:1)}})
}
if($('.legend')){
 flag('[data-demo]',0)
 on('[data-demo]',(b,j)=>{let i=$('img',b);flag('[data-demo]',j);changePic($('.facade img'),i.src,i.alt);$('#toAuto').firstChild.nodeValue=i.alt+' ';$('#toAuto').href='park.html#auto'+b.dataset.demo})
}
if($('#filters')){
 const m=$('#money'),k=$('#km'),g=$('#box'),w=$('#wheels'),memory='avangard:dec26'
 let stored=[]
 try{stored=JSON.parse(localStorage.getItem(memory)||'[]')}catch{}
 const ids=new Set(stored.filter(i=>Number.isInteger(i)&&cars[i]).slice(0,3))
 m.value=params.get('max')||3600
 if(params.get('km')==='30000')k.value='30000'
 if(params.has('awd'))w.value='Полный'
 if(params.has('manual'))g.value='MT'
 function draw(){
 $('#feedback').textContent=''
 let max=+m.value
 $('#limit').textContent=rub(max*1000)
 all('article').forEach(a=>{
 let id=+a.dataset.index,[n,y,price,km,t,f,hp,drive]=cars[id]
 a.hidden=price>max||km>+k.value||g.value&&g.value!==t||w.value&&w.value!==drive
 $('.save',a).setAttribute('aria-pressed',ids.has(id))
 $('.save',a).textContent=ids.has(id)?'Убрать со стоянки':ids.size===3?'Заменить первую машину':'На мою стоянку'
 })
 let visible=all('article:not([hidden])').length
 $('#found').textContent='Найдено '+visible
 if(!visible)$('#feedback').textContent='Нет совпадений. Попробуйте увеличить бюджет или сбросить фильтры.'
 $('#count').textContent=ids.size
 let picked=[...ids].map(i=>cars[i])
 $('#saved').innerHTML=picked.length?picked.map(([n,y,price,km,t,f,hp,d,img,src])=>{
 let delta=max-price
 return '<div><img src="'+img+'.jpg" alt="'+n+'"><div><strong>'+n+' · '+y+'</strong><b>'+rub(price*1000)+' · '+(delta<0?'сверх бюджета ':'остаток ')+rub(Math.abs(delta)*1000)+'</b>'+src+'</div><button>Убрать</button></div>'
 }).join(''):'<p>Добавьте до трёх машин из архива.</p>'
 on('#saved button',(b,i)=>{ids.delete([...ids][i]);save()})
 $('.ask').hidden=!ids.size
 question('Здравствуйте! Ищу автомобиль до '+rub(max*1000)+'. В декабрьском архиве заинтересовали '+picked.map(c=>c[0]+' '+c[1]+' г.').join(', ')+'. Что есть сейчас из похожих машин в этом бюджете?')
 }
 function save(){try{localStorage.setItem(memory,JSON.stringify([...ids]))}catch{}draw()}
 on('.save',b=>{
 let i=+b.closest('article').dataset.index
 if(ids.has(i))ids.delete(i);else{if(ids.size===3)ids.delete([...ids][0]);ids.add(i)}
 save()
 })
 on('#reset',()=>{m.value=3600;k.selectedIndex=g.selectedIndex=w.selectedIndex=0;draw()})
 all('#filters input,#filters select').forEach(s=>s.oninput=draw)
 draw()
}
if($('#task')){
 function task(j){flag('[data-way]',j);$('#task').textContent=ways[j][0];$('#why').textContent=ways[j][1];question('Здравствуйте! '+ways[j][2])}
 on('[data-way]',(b,j)=>task(j));task(ways[+params.get('way')]?+params.get('way'):0)
}
