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
 if($('.model')){let io=new IntersectionObserver(entries=>{if(entries[0].isIntersecting){io.disconnect();import('./space.js?v=atelier2').then(m=>{view3d=m.redraw;draw()}).catch(e=>{$('.model').classList.add('static');console.warn(e)})}},{rootMargin:'300px'});io.observe($('.model'))}
}
function swap(el,src,alt){
 if(el.getAttribute('src')===src)return
 el.src=src;el.alt=alt
 if(motion)el.animate([{opacity:.3,scale:1.04}, {opacity:1,scale:1}],{duration:480})
}
const money=n=>n.toLocaleString('ru-RU')+' ₽'
function refresh(){
 let {type:t,stage,light,tile,look}=state

 all('article').forEach((a,i)=>a.hidden=i!==look)
 if($('#request')){
 let title=['Дровяной камин','Электрокамин','Уличный костровый камин'][t]
 $('#variant').textContent=title
 $('#tip').textContent=['Для обзора с двух сторон присмотритесь к угловой топке. Возможность установки и технический расчёт обсудите со специалистом.','Сравните эффект пламени на выставке в салоне. Для подбора подготовьте размеры стены и фото комнаты.','Сравните контур рёбер при разном свете. Ниже есть фотографии конструкции.'][t]
 $('.living').hidden=t!==0;$('.electric').hidden=t!==1
 for(let el of all('.model,#offer,#mood'))el.hidden=t!==2
 $('.visual').classList.toggle('day',light===1)
 draft('Интересует '+title.toLowerCase()+' '+['для дома','для квартиры','для сада'][t]+'. '+['Пока есть идея.','План уже готов.','Идёт отделка.'][stage]+' Подскажите, что нужно для расчёта и сколько стоит '+(t===2?'ваша модель с доставкой?':'подбор оборудования с монтажом?'))
 }
 draw()
}
start()

if($('#choose')){
 const options=[
 ['m17','Гостиная с угловым камином','Обсудить камин для дома',$('#details').textContent],
 ['m4','Электрический камин под телевизором','Выбрать электрокамин','В салоне можно сравнить эффект пламени у разных моделей. Чтобы сузить выбор, измерьте ширину стены и сфотографируйте место установки.'],
 ['t351-5','Костровая чаша салона для улицы','Посмотреть очаг в 3D','У салона есть собственная модель для сада. Рассмотрите её со всех сторон и переключите освещение с дневного на вечернее.']
 ];
 all('[data-place]').forEach((b,i)=>b.onclick=()=>{
  all('[data-place]').forEach(el=>el.setAttribute('aria-pressed',el===b))
  const [src,alt,cta,details]=options[i]
  swap($('#room'),src+'.webp',alt)
  $('#details').textContent=details
  $('#where').href='fire.html?type='+i
  $('#where').firstChild.nodeValue=cta+' '
 });
 const lens=$('#lens'),setView=()=>{
  $('.detail').style.setProperty('--pos',lens.value+'%')
  lens.setAttribute('aria-valuetext','Общий вид на '+lens.value+' %')
 }
 lens.oninput=setView; setView()
 all('[data-zoom]').forEach(btn=>btn.onclick=()=>{lens.value=btn.dataset.zoom;setView()})
}
