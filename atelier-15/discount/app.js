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

if($('#vanity'))$('#vanity').onchange=refresh
all('.book').forEach(a=>all('button:not(.zoom)',a).forEach(b=>b.onclick=()=>{
 all('button:not(.zoom)',a).forEach(el=>el.setAttribute('aria-pressed',el===b))
 swap($('.zoom img',a),$('img',b).getAttribute('src'),$('img',b).alt);refresh()
}))
function refresh(){
 let {show,set:j,k}=state
 if($('.switcher'))swap($('.switcher img'),'t1892-'+(show?3:2)+'.webp','Шкаф Мист')
 if($('.pair')){
 let on=state.vanity=$('#vanity').checked,one=140300+37600*on,two=271000+53100*on,t=['Мист','Дуб галиано'][j]
 $('#spec').textContent=['Корпус и фасады из ЛДСП «Мист», кромка 1 мм. Золотистая штанга и выдвижная брючница.','Корпус из ЛДСП «Дуб шамони», фасады и видимая боковина из МДФ 16 мм в плёнке «Дуб галиано». Чёрная штанга.'][j]+' Петли Blum с доводчиками, ручки Boyard.'
 $('#dim').textContent=['1 850 × 2 650 × 570','2 990 × 2 765 × 575'][j]+' мм'
 $('#row').hidden=!on
 $('#totals').innerHTML='<b>Итого</b><b>'+money(one)+'</b><b>'+money(two)+'</b>'
 $('.comparison').dataset.active=j
 $('#diff').textContent='Разница — '+money(two-one)+'. У проектов разные размеры и материалы.'
 draft('Хочу рассчитать шкаф по примеру «'+t+'» '+(on?'с консолью и зеркалом':'без консоли')+'. В публикации от 10.12.2026 сумма '+money(j?two:one)+'. Какие размеры нужны для уточнения цены?')
 all('.originals img').forEach((im,i)=>swap(im,'t1892-'+[[2,4],[7,9]][j][i]+'.webp',i?'Консоль':'Шкаф'))
 draw()
 }
 if($('.rooms')){
 all('article').forEach((el,i)=>el.hidden=k!==i)
 let j=all('.book button:not(.zoom)',all('article')[k]).findIndex(el=>el.getAttribute('aria-pressed')==='true')
 let variant=[['зелёная угловая','серая прямая','серая с подсветкой','светлая угловая'],['Мист','Мист с консолью','Дуб галиано','консоль у окна'],['пенал','хранение над инсталляцией','полки','тумба под раковину'],['стол со стеллажом','стол под окном','деревянная столешница','зелёный шкаф']][k][j]
 draft('Интересует мебель на заказ. '+['Кухня','Спальня','Ванная','Кабинет'][k]+' — '+variant+'. Что нужно для расчёта и когда можно договориться о замере?')
 }
}
start()
