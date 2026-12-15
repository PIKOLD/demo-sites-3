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

if($('.helm')){
 const descriptions=['Выйдите в море под шум моторов.<br>Выберите яхту для своей компании.','Поймайте ветер в паруса.<br>Посмотрите на Сочи со стороны моря.','Пройдите вдоль побережья на катере.<br>Выберите время для прогулки.']
 all('[data-mode]').forEach((b,i)=>b.onclick=()=>{
  all('[data-mode]').forEach(x=>x.setAttribute('aria-pressed',x===b))
  all('.tide img').forEach((x,j)=>x.classList.toggle('active',i===j))
  $('#intro').innerHTML=descriptions[i];$('.choose').href='plan.html?type='+b.dataset.mode
  $('.needle').style.transform='rotate('+(30+i*86)+'deg)'
 })
}
if($('#crew')){
 const catalog={motor:[4,'моторная яхта'],sail:[8,'прогулка под парусом'],boat:[18,'катер'],fish:[9,'рыболовный тур']}
 const type=param('type')
 if(Object.hasOwn(catalog,type))$('#type input[value="'+type+'"]').checked=true
 bind(()=>{
 const [n,title]=catalog[checked('type')],wish=picks('needs')
 const img=$('.preview img');img.src='m'+n+'.webp';img.alt=checked('type')==='fish'?'Яхта у берега':title
 const a=+val('when'),b=a+(+val('length')),hm=h=>String(h%24).padStart(2,'0')+':00'
 const period=hm(a)+' – '+hm(b)+(b>=24?' следующих суток':'')
 $('#passage').innerHTML='<div class="times"><span>Выход<br><b>'+hm(a)+'</b></span><span>Возвращение'+(b>=24?' на следующий день':'')+'<br><b>'+hm(b)+'</b></span></div><div class="clockline"><div style="left:'+((a-6)*100/21)+'%;width:'+((b-a)*100/21)+'%"></div></div>'
 message('Здравствуйте, AN Yachts! Интересует '+title+' в Сочи. Гостей — '+val('crew')+'. Хотим выйти на '+$('#length').selectedOptions[0].textContent+' ('+period+'). '+(wish.length?'Хочу уточнить детали ('+wish.join(', ').toLowerCase()+'). ':'')+'Какие есть варианты для нашей компании, сколько стоит выход и что входит в цену?')
 })
}
