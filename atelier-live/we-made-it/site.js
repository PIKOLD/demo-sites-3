'use strict'
const $=(s,e=document)=>e.querySelector(s), $$=(s,e=document)=>[...e.querySelectorAll(s)]
const menu=$('.menu'),nav=$('#nav')
function showNav(on){
 menu.setAttribute('aria-expanded',on)
 document.body.classList.toggle('open',on)
}
menu.onclick=()=>showNav(menu.getAttribute('aria-expanded')!=='true')
nav.onclick=()=>showNav(false)
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&document.body.classList.contains('open')){showNav(false);menu.focus()}
 if(e.key==='Tab'&&document.body.classList.contains('open')){
  const list=$$('header a,header button').filter(n=>n.offsetWidth>0)
  if(document.activeElement===list.at(-1)&&!e.shiftKey){e.preventDefault();list[0].focus()}
  else if(document.activeElement===list[0]&&e.shiftKey){e.preventDefault();list.at(-1).focus()}
 }
})
matchMedia('(min-width:981px)').onchange=()=>showNav(false)
const dialog=$('dialog')
let set=[],index=0,origin
function preview(n){
 index=(n+set.length)%set.length
 let el=set[index],photo=$('img',el)
 $('img',dialog).src=photo.src;$('img',dialog).alt=photo.alt
 $('.zoombar span',dialog).textContent=photo.alt
 $$('.next,.prev',dialog).forEach(el=>el.hidden=set.length<2)
 $('.zoombar a',dialog)?.remove()
 const link=el.closest('article')?.querySelector('a[href^="order"]')
 if(link)$('.zoombar span',dialog).append(link.cloneNode(true))
}
$$('[data-zoom]').forEach(el=>el.onclick=()=>{
 origin=el;set=$$('[data-zoom]').filter(n=>n.offsetWidth)
 preview(set.indexOf(el));dialog.showModal()
})
$('.close').onclick=()=>dialog.close()
$('.prev').onclick=()=>preview(index-1)
$('.next').onclick=()=>preview(index+1)
dialog.addEventListener('keydown',e=>{if(e.key==='ArrowRight')preview(index+1);if(e.key==='ArrowLeft')preview(index-1)})
dialog.onclick=e=>{if(e.target===dialog||e.target===$('img',dialog))dialog.close()}
dialog.onclose=()=>origin?.focus({preventScroll:true})
function filter(k){
 $$('[data-filter]').forEach(btn=>btn.setAttribute('aria-pressed',btn.dataset.filter===k))
 $$('[data-cat]').forEach(article=>article.hidden=!!k&&!article.dataset.cat.split(' ').includes(k))
}
$$('[data-filter]').forEach(btn=>btn.onclick=()=>{filter(btn.dataset.filter);history.replaceState({},'',location.pathname+(btn.dataset.filter?'?show='+btn.dataset.filter:''))})
const params=new URLSearchParams(location.search),pick=params.get('show')
if(pick&&$$('[data-filter]').some(el=>el.dataset.filter===pick))filter(pick)
const lab=()=>Object.fromEntries($$('[data-lab]').filter(el=>el.type!=='radio'||el.checked).map(el=>[el.name,el.value]))
function labChange(){
 document.dispatchEvent(new Event('labchange'))
 $$('[data-apply]').forEach(link=>{
  const q=new URLSearchParams({path:link.dataset.apply,...lab()})
  link.href='order.html?'+q.toString()
 })
}
$$('[data-lab]').forEach(el=>el.addEventListener('input',labChange))
labChange()
const rise=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('seen');rise.unobserve(e.target)}}),{threshold:.12})
$$('.photo,.tile,.roll,.reel,.rubric').forEach(el=>rise.observe(el))
document.addEventListener('toggle',e=>{if(e.target.tagName==='DETAILS'&&e.target.open){$$('details',e.target.parentElement).filter(x=>x!==e.target).forEach(x=>x.open=false)}},true)


let active=0
$$('[data-ring]').forEach((btn,i)=>btn.onclick=()=>{
 active=i;$$('[data-ring]').forEach(b=>b.setAttribute('aria-pressed',btn===b))
 $$('.single').forEach((el,j)=>el.hidden=i!==j)
 $('.mirror').textContent='Повторить на '+(i?'первом':'втором')
})
if($('.mirror')){
 $$('.single input[type=range]').forEach(el=>el.oninput=()=>el.parentElement.querySelector('output').textContent=el.value.replace('.',',')+' мм')
 $('.mirror').onclick=()=>{
  const dest=1-active,s=lab()
  for(let k of ['metal','style','width']){
   for(let el of $$('[name='+k+dest+']')){
    if(k==='width'){el.value=s[k+active];el.oninput()}else el.checked=el.value===s[k+active]
   }
  }
  labChange();$('[data-ring="'+dest+'"]').click()
 }
}
$$('[data-fmt]').forEach((b,i)=>b.onclick=()=>{
 $$('[data-fmt]').forEach(el=>el.setAttribute('aria-pressed',el===b))
 $$('.offer').forEach((el,j)=>el.hidden=i!==j)
})
if($('#wedding')){
 const field=$('#wedding'),plan=$('#plan'),intro=plan.textContent
 let now=new Date();now.setHours(0,0,0,0)
 field.min=[now.getFullYear(),String(now.getMonth()+1).padStart(2,'0'),String(now.getDate()).padStart(2,'0')].join('-')
 field.onchange=()=>{
  if(!field.value){plan.textContent=intro;return}
  const d=new Date(field.value+'T00:00:00'),limit=new Date(d)
  limit.setDate(d.getDate()-28)
  if(d<now)plan.textContent='Выберите будущую дату.'
  else if(limit<now)plan.textContent='До вашей даты меньше четырёх недель. Заранее уточните сроки проверки золота или обсудите серебряную пару.'
  else plan.textContent='За четыре недели до вашей даты будет '+limit.toLocaleDateString('ru',{day:'numeric',month:'long',year:'numeric'})+'. Обсудите встречу до этого дня. Дату выдачи золотых колец подтвердит студия.'
 }
}
if($('.two-inputs')){
 const rows=$$('.two-inputs fieldset'),apply=$('#pair-dim')
 function diameters(){
  const q=new URLSearchParams({path:'pair'})
  let valid=true
  rows.forEach((row,i)=>{
   const select=$('select',row),input=$('input',row),text=$('output',row)
   const raw=input.value.trim().replace(',','.')
   let d=Number(raw)/(select.value==='c'?Math.PI:1)
   const good=/^\d{1,4}(\.\d{1,2})?$/.test(raw)&&Number(d.toFixed(1))>0
   input.setAttribute('aria-invalid',!!raw&&!good)
   if(!raw){text.textContent='Нет замера';return}
   if(!good){text.textContent='Проверьте число';valid=false;return}
   const rounded=d.toFixed(1)
   text.textContent='Диаметр ≈ '+rounded.replace('.',',')+' мм'
   q.set('d'+(i+1),rounded)
  })
  if(valid){apply.href='order.html?'+q;apply.removeAttribute('aria-disabled')}
  else{apply.removeAttribute('href');apply.setAttribute('aria-disabled','true')}
 }
 rows.forEach(row=>{ $('select',row).onchange=diameters;$('input',row).oninput=diameters })
 diameters()
 const tabs=$$('.gift-tabs button')
 tabs.forEach((tab,i)=>tab.onclick=()=>{
  tabs.forEach(t=>t.setAttribute('aria-pressed',t===tab))
  $$('.gift-body').forEach((el,j)=>el.hidden=i!==j)
 })
}
