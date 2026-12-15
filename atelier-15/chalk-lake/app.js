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

if($('#seats'))bind(()=>{
 const count=+checked('seats')
 $('#split').textContent=({6:'5 столов по 6 человек',8:'3 стола по 8 и один на 6 человек',10:'3 стола по 10 человек'})[count]
})
if($('#guests')){
 const ev=Number(param('event'))
 if([0,1,2].includes(ev))all('#event input')[ev].checked=true
 bind(()=>{
  const guests=+val('guests'),room=[25,30,50].find(n=>n>=guests)
  $('#stay').max=Math.min(30,guests)
  const stay=+val('stay'),addon=+val('artist')?+val('later'):0,artist=+val('artist')+addon*10000,opts=picks('extra')
  $('#performance').hidden=!artist
  $('[for=stay]').textContent=stay
  $('#room').textContent='На '+room+' гостей'
  $('#nights').textContent=(room-guests?'Свободных мест за столом — '+(room-guests)+'. ':'Все места за столом заняты. ')+(stay?'На ночь — '+stay+' из 30 мест.':'Без ночёвки.')
  $('#sum').textContent=rub(25000)+(artist?' + '+rub(artist)+' = '+rub(25000+artist):' за сутки')
  message('Здравствуйте! Планируем событие в «Меловом озере» ('+['свадьба','юбилей','корпоратив'][checked('event')]+'). Будет гостей — '+guests+', интересует зал на '+room+'. '+(stay?'Нужны спальные места — '+stay+'. ':'Без ночёвки. ')+(artist?'Программа Елены Кисловой — '+$('#artist').selectedOptions[0].textContent.toLowerCase()+(addon?', продление на '+addon+' ч':'')+'. ':'')+(opts.length?'Также хотим обсудить — '+opts.join(', ').toLowerCase()+'. ':'')+'Подскажите свободные даты и стоимость с банкетом. Когда можно посмотреть площадку?')
 })
}
