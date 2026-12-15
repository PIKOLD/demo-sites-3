'use strict'
const $=s=>document.querySelector(s),all=s=>Array.from(document.querySelectorAll(s)),
val=id=>$('#'+id).value, checked=id=>$('#'+id+' input:checked')?.value,
picks=id=>all('#'+id+' input:checked').map(e=>e.value),
param=id=>new URLSearchParams(location.search).get(id),
rub=n=>n.toLocaleString('ru-RU')+' ₽',
decrease=matchMedia('(prefers-reduced-motion: reduce)').matches;
const toggle=$('#toggle')
function openNav(open){
 $('header').classList.toggle('opened',open)
 toggle.setAttribute('aria-expanded',String(open))
 toggle.setAttribute('aria-label',open?'Закрыть меню':'Меню')
}
toggle.onclick=()=>openNav(toggle.getAttribute('aria-expanded')!=='true')
document.addEventListener('click',e=>{if(!e.target.closest('#toggle'))openNav(false)})
document.addEventListener('keydown',e=>{if(e.key==='Escape')openNav(false)})
for(const btn of all('[data-zoom]'))btn.onclick=()=>{
 const d=document.createElement('dialog')
 d.append(btn.querySelector('img').cloneNode())
 d.insertAdjacentHTML('beforeend','<button aria-label="Закрыть"><svg class="icon" viewBox="0 0 32 32" stroke="currentColor"><path d="M8 8L24 24M8 24L24 8"/></svg></button>')
 document.body.append(d);d.onclick=()=>d.close();d.onclose=()=>d.remove();d.showModal()
}
function bind(f){
 const refresh=()=>{for(const x of all('input[type=range]'))x.previousElementSibling.textContent=x.value.replace('.',',')+x.dataset.unit
 f()}
 document.addEventListener('input',refresh);refresh()
}
function message(s){
 $('#message').textContent=s
 $('#status').textContent=''
 if($('#wa'))$('#wa').href='https://wa.me/'+$('#wa').dataset.tel+'?text='+encodeURIComponent(s)
}
async function clipboard(el,status){
 try{await navigator.clipboard.writeText(el.innerText);status.textContent='Текст скопирован'}
 catch{const sel=getSelection(),r=document.createRange();r.selectNodeContents(el);sel.removeAllRanges();sel.addRange(r)
 status.textContent=document.execCommand('copy')?'Текст скопирован':'Текст выделен. Выберите «Копировать».'}
}
if($('#copy'))$('#copy').onclick=()=>clipboard($('#message'),$('#status'))
const drifting=all('[data-flow]')
if(!decrease&&drifting.length){
 const frame=()=>drifting.forEach(n=>{
  const b=n.getBoundingClientRect()
  const shift=Math.max(-1,Math.min(1,(innerHeight/2-b.y-b.height/2)/innerHeight))
  n.style.setProperty('--shift',shift)
 })
 document.addEventListener('scroll',frame,{passive:true});frame()
}

all('.tabs button').forEach((btn,i)=>btn.onclick=()=>{
 all('.tabs button').forEach(b=>b.setAttribute('aria-pressed',btn===b))
 $('.slide').classList.toggle('other',i===1)
 $('#case strong').textContent=i?'6 × 3,6 м':'7 × 3,5 м'
 $('#case').href=i?'built.html#six':'built.html#seven'
})
if($('#shed')){
 if(param('size')==='small')$('#size input').checked=true
 const fmt=n=>Number(n.toFixed(1)).toLocaleString('ru'),dims=(x,y)=>fmt(x)+' × '+fmt(y)+' м'
 let turned=false
 function update(){
  const x=+val('x'),y=+val('y'),small=checked('size')==='small'
  let l=small?6:7,w=small?3.6:3.5
  const label=dims(l,w)
  if(turned)[l,w]=[w,l]
  const fit=x>=l&&y>=w
  const unit=84/Math.max(x,y,l,w)
  $('.grid').style.backgroundSize=unit+'% '+unit+'%'
  $('#lot').style.width=x*unit+'%';$('#lot').style.height=y*unit+'%'
  $('#shed').style.width=l*unit+'%';$('#shed').style.height=w*unit+'%'
  $('#shed').classList.toggle('over',!fit)
  $('#shed').textContent=dims(l,w)
  const spare=(a,b)=>a<b?'не хватает '+fmt(b-a)+' м':'остаток '+fmt(a-b)+' м'
  $('#verdict').textContent=fmt(l*w)+' м². '+(fit?'Баня помещается. ':'Баня не помещается. '+(x>=w&&y>=l?'Попробуйте повернуть её. ':''))+'По длине '+spare(x,l)+', по ширине '+spare(y,w)+'.'
  $('.preview img').src=small?'t745-2.webp':'t757-2.webp'
  message('Здравствуйте! Интересует баня '+label+'. Свободная площадка '+dims(x,y)+'. '+(fit?'Хочу поставить баню так, чтобы сторона '+fmt(l)+' м шла вдоль участка.':'По габаритам места недостаточно, возможна ли адаптация?')+' Подскажите стоимость комплектации, условия доставки и что подготовить для установки.')
 }
 $('#rotate').onclick=()=>{turned=!turned;update()}
 bind(update)
}
