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
if($('#starter')){
 $('#starter').oninput=e=>{
 let n=+e.target.value;$('.max').textContent=n+' мм';$('#matches span').textContent='Подходит '+heights.filter(x=>x<=n).length+' из 8';$('#matches').href=$('.splash .btn').href='fit.html?h='+n
 }
}
if($('#seat')){
 const bikes=all('.bike'),limit=$('#seat'),power=$('#power'),picked=new Set()
 function filter(){
 $('.max').textContent=limit.value+' мм'
 bikes.forEach(b=>b.hidden=+b.dataset.h>+limit.value||+b.dataset.hp>+power.value)
 let n=bikes.filter(x=>!x.hidden).length
 $('#total').textContent=n?'Подходит '+n+' из 8':'Нет совпадений. Измени пределы.'
 }
 function list(){
 all('.plus').forEach((b,i)=>{b.setAttribute('aria-pressed',picked.has(i));b.textContent=picked.has(i)?'Убрать из списка':'В список примерки'})
 $('.fit>.row .line').textContent='К списку ('+picked.size+')';let names=[...picked].map(i=>bikes[i].dataset.title)
 $('#picked').innerHTML=names.length?names.map(n=>'<button aria-label="Убрать '+n+'">'+n+' <svg width="18" height="18" viewBox="0 0 20 20"><path stroke="currentColor" stroke-width="2" d="M5 5 15 15M15 5 5 15"/></svg></button>').join(''):'<p>Добавь хотя бы один байк из подборки.</p>'
 on('#picked button',(e,j)=>{picked.delete([...picked][j]);list()})
 $('.ask').hidden=!names.length
 question('Здравствуйте! Хочу примерить '+names.join(', ')+'. Какие из этих мотоциклов сейчас есть в Красноярске и по какой цене?')
 }
 limit.oninput=power.onchange=filter
 on('#reset',()=>{limit.value=805;power.selectedIndex=0;filter()})
 on('.plus',(e,i)=>{if(picked.has(i))picked.delete(i);else picked.add(i);list()})
 limit.value=params.get('h')||805
 if(params.has('bike')&&bikes[+params.get('bike')])picked.add(+params.get('bike'))
 filter();list()
}
if($('#left')){
 function sum(){
 let [total,...costs]=all('.budget input').map(x=>x.value===''?0:x.valueAsNumber)
 let d=total-costs.reduce((a,x)=>a+x,0)
 $('#left').textContent=[total,...costs].some(x=>!(x>=0&&x<=1e8))?'Допустимы суммы от 0 до 100 млн ₽':(d<0?'Не хватает ':'На мотоцикл остаётся ')+rub(Math.abs(d))
 }
 all('.budget input').forEach(x=>x.oninput=sum);sum()
}
