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
if($('.slot')){
 const controls=all('select')
 function pair(changed){
 let [a,b]=controls.map(e=>+e.value)
 if(a===b) controls[1-changed].value=(a+1)%lots.length
 const [x,y]=controls.map((e,i)=>{
 let [m,year,km,cc,price,type]=lots[e.value],slot=all('.slot')[i]
 changePic($('img',slot),'t3140-'+(+e.value+1)+'.jpg',m)
 $('.stats',slot).innerHTML='<h3>'+rub(price*1000)+'</h3><small>Оценка до Владивостока · 11.03.2026</small>'+[['Год',year],['Пробег',num(km)+' км'],['Объём',cc+' см³']].map(([k,v])=>'<div class="row">'+k+'<b>'+v+'</b></div>').join('')+'<p>'+type+'</p>'
 return lots[e.value]
 })
 $('#bars').innerHTML=[x,y].map(v=>'<div class="row"><strong>'+v[0]+'</strong><b>'+rub(v[4]*1000)+'</b></div><div class="bar"><div style="width:'+(v[4]*100/Math.max(x[4],y[4]))+'%"></div></div>').join('')+'<small>До Владивостока · Архив от 11.03.2026</small>'
 const cheap=x[4]<y[4]?x:y,low=x[2]<y[2]?x:y
 $('#diff').textContent='Оценка '+cheap[0]+' ниже на '+rub(Math.abs(x[4]-y[4])*1000)+'. У '+low[0]+' на '+num(Math.abs(x[2]-y[2]))+' км меньше пробег.'
 question('Здравствуйте! Сравниваю '+x[0]+' и '+y[0]+' из подборки от 11 марта 2026. Можете найти похожие лоты, показать аукционные листы и прислать свежий расчёт под ключ?')
 }
 controls.forEach((e,i)=>{let a=params.get('a');e.value=i?4:(a&&lots[+a]?+a:3);e.onchange=()=>pair(i)})
 pair(0)
}
if($('.film')){
 flag('.film button',0)
 on('.film button',(b,i)=>{flag('.film button',i);changePic($('.wall img'),$('img',b).src,'Electra Glide · '+(i+1))})
 question('Здравствуйте! Смотрю Electra Glide из публикации 7 марта 2026 года. Есть ли такой мотоцикл сейчас? Интересуют свежие фото, видео и условия доставки.')
}
