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

if($('#song')){
 let tracks=[]
 try{tracks=JSON.parse(sessionStorage.getItem('karaokeSongs')||'[]')}catch{}
 const redraw=()=>{
  $('#list').replaceChildren()
  tracks.forEach(([title,who],i)=>{
   const row=document.createElement('li'),s=document.createElement('span')
   s.textContent=(i+1)+'. '+title+' / '+who;row.append(s)
   for(const [dir,label,action] of [[-1,'Выше',()=>tracks.splice(i-1,0,...tracks.splice(i,1))],[1,'Ниже',()=>tracks.splice(i+1,0,...tracks.splice(i,1))],[0,'Удалить',()=>tracks.splice(i,1)]]){
    const b=document.createElement('button')
    b.innerHTML='<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="'+(dir===1?'M5 8L12 15L19 8':dir?'M5 15L12 8L19 15':'M6 6L18 18M18 6L6 18')+'"/></svg>'
    b.setAttribute('aria-label',label+' — '+title);b.disabled=dir===1&&i===tracks.length-1||dir===-1&&!i
    b.onclick=()=>{action();redraw()};row.append(b)
   }
   $('#list').append(row)
  })
  $('#random').disabled=tracks.length<2;$('#empty').hidden=!!tracks.length
  $('#counter').textContent='Песен — '+tracks.length
  $('#take').disabled=!tracks.length;$('#result').textContent=''
  try{sessionStorage.setItem('karaokeSongs',JSON.stringify(tracks))}catch{}
 }
 $('#song').onsubmit=e=>{e.preventDefault()
 const s=val('track').trim();if(!s)return
 tracks.push([s,checked('voice')]);$('#track').value='';redraw()
 $('#result').textContent='Песня добавлена. Всего в списке — '+tracks.length
 if(innerWidth<720)$('#counter').scrollIntoView({block:'center'})
 }
 $('#take').onclick=()=>clipboard($('#list'),$('#result'))
 $('#random').onclick=()=>{
 let before=tracks[0]
 for(let j=tracks.length-1;j>0;j--){const k=Math.floor(Math.random()*(j+1));[tracks[k],tracks[j]]=[tracks[j],tracks[k]]}
 if(tracks[0]===before)tracks.push(tracks.shift())
 redraw()
 }
 redraw()
}
if($('#date')){
 let now=new Date(),fields=Object.fromEntries(new Intl.DateTimeFormat('en-US',{year:'numeric',month:'numeric',day:'numeric',hour:'numeric',hourCycle:'h23',timeZone:'Europe/Volgograd'}).formatToParts(now).map(t=>[t.type,+t.value]))
 for(let j=fields.hour>=23?1:0;j<23;j++){
  let d=new Date(fields.year,fields.month-1,fields.day+j,12)
  if(d.getDay()===0||d.getDay()>=4)$('#date').add(new Option(d.toLocaleDateString('ru',{weekday:'long',day:'numeric',month:'long',year:'numeric'}),String(j)))
 }
 if(param('mode')==='party')$('#mode input[value=party]').checked=true
 bind(()=>{
  all('#hour input').forEach(x=>x.disabled=val('date')==='0'&&+x.value<=fields.hour)
  if($('#hour :checked').disabled)$('#hour input:enabled').checked=true
  const hour=checked('hour')
  $('#time').textContent=hour==='19'?'В канале указано открытие в 19:00, в 2ГИС — в 20:00. Уточните начало по телефону.':'Работаем до 03:00 следующего дня.'
  message('Здравствуйте! Планируем вечер в Караоке-Театре ('+$('#date').selectedOptions[0].text+', к '+hour+':00). Гостей — '+val('count')+'. '+(checked('mode')==='party'?'Можно обсудить условия банкета и меню?':'Есть ли столик с видом на сцену?')+' Какая будет программа?'+(hour==='19'?' Будет ли уже открыт зал?':''))
 })
}
