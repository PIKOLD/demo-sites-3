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

if($('.shutter'))$('.shutter').onclick=()=>{state.closed=!state.closed;refresh()}
if($('#width')){
 $('#width').oninput=()=>{state.closed=false;refresh()}
 $('#reset').onclick=()=>{setPick('parts',1);setPick('finish',0);[0,2,1,1].forEach((v,i)=>setPick('slot'+i,v));$('#width').value=1800;state.closed=false;refresh()}
 all('.part button,[data-pick=parts] button').forEach(b=>b.addEventListener('click',()=>{state.closed=false},true))
}
function refresh(){
 let {job,parts,finish,side,kitchen,closed}=state
 if($('.shutter'))$('.shutter').textContent=closed?'Заглянуть внутрь':'Показать фасады'
 if($('#width')){
 const w=state.w=+$('#width').value,n=parts+2
 $('#wide').textContent=w+' мм'
 $('#size').textContent=n+' секц. / '+w+' мм'
 all('.part').forEach((el,i)=>el.hidden=i>=n)
 let plan=Array.from({length:n},(_,j)=>(j+1)+' — '+['штанга','полки','ящики и полки'][state['slot'+j]]).join(', ')
 draft('Хочу рассчитать шкаф шириной около '+w+' мм. Оттенок — '+['кремовый','под дерево','серый'][finish]+'. Секции слева направо — '+plan+'. Можно ли так распределить наполнение? Когда можно обсудить замер?')
 }
 if($('.works')){
 all('article').forEach((a,j)=>a.hidden=j!==job)
 draft('Интересует проект «'+$('.ey',all('article')[job]).textContent+'». Хочу узнать стоимость по своим размерам. Когда можно подъехать в офис на 3D-моделирование?')
 }
 if($('#inside')){
 swap($('#inside img'),'t958-'+(side+1)+'.webp',['Фасады шкафа','Полки за дверцами','Выдвижные ящики'][side])
 swap($('#kitchens img'),'m'+[11,14,20][kitchen]+'.webp',['Угловая кухня','Линейная кухня','Кухня с островом'][kitchen])
 }
 draw()
}
start()
