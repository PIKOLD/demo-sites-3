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

const schedule={day:[1500,3,7,'Будни с 09:00 до 16:00'],late:[1800,2,8,'Будни после 16:00'],week:[2000,2,12,'Суббота или воскресенье']}
function phrase(n){return n+(n===2||n===3||n===4?' часа':' часов')}
if($('#length')){
 const options=()=>{
 const s=schedule[val('period')],length=$('#length'),was=length.value
 length.replaceChildren()
 for(let i=s[1];i<=s[2];i++)length.add(new Option(phrase(i),i))
 length.value=Math.min(s[2],Math.max(s[1],was))
 }
 $('#period').onchange=options;options()
}
if($('#hours')){
 const preset=param('time')
 if(Object.hasOwn(schedule,preset))$('#tariff [value="'+preset+'"]').checked=true
 const hrs=$('#hours')
 hrs.max=12;hrs.min=2;hrs.value=Number(param('hours'))||3
 bind(()=>{
 const [rate,min,max,when]=schedule[checked('tariff')]
 hrs.min=min;hrs.max=max
 const n=+hrs.value,people=+val('people'),addons=picks('services')
 $('[for=hours]').textContent=n
 $('#rule').textContent=when+' · '+rub(rate)+'/ч · минимум '+phrase(min)
 const add=addons.reduce((a,i)=>a+[500,2000,3500,150][i],0),sum=n*rate+add
 $('#total').textContent=(add?'от ':'')+rub(sum)
 $('#breakdown').textContent='Аренда '+n+' × '+rub(rate)+(add?' и услуги от '+rub(add):'')
 $('#each').textContent='На человека '+(add?'от ':'≈ ')+rub(Math.ceil(sum/people))
 message('Здравствуйте! Хотим в Баньку на Тамбовской. '+when+', на '+phrase(n)+'. Нас '+people+'. '+(add?'Интересуют также '+addons.map(i=>['веники','парение','массаж','прокат принадлежностей'][i]).join(', ')+'. ':'')+'Подскажите свободное время, полную стоимость и где находится вход.')
 })
}
