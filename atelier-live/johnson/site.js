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


if($('.lens')){
 const lens=$('.lens'),mag=$('.macro span'),area=$('.optics')
 let pinned=false
 const move=(x,y)=>{
  const im=$('.macro img'),w=im.offsetWidth,h=im.offsetHeight
  const z=Math.max(w/1280,h/800),bw=1280*z,bh=800*z
  y-=im.offsetTop+im.parentElement.offsetTop;const size=mag.offsetWidth/2
  mag.style.left=x+'px';mag.style.top=y+'px'
  mag.style.backgroundSize=bw*2.15+'px auto'
  mag.style.backgroundPosition=(size-2.15*(x+(bw-w)*.5))+'px '+(size-2.15*(y+(bh-h)*.5))+'px'
 }
 lens.onclick=()=>{
  pinned=!pinned
  lens.setAttribute('aria-pressed',pinned)
  $('span',lens).textContent=pinned?'Закрыть лупу':'Увеличить'
  mag.classList.toggle('on',pinned);move(area.offsetWidth*.34,area.offsetHeight*.41)
 }
 area.addEventListener('pointermove',e=>{if(pinned){const r=area.getBoundingClientRect();move(e.clientX-r.left,e.clientY-r.top)}})
 area.addEventListener('pointerdown',e=>{if(pinned){const r=area.getBoundingClientRect();move(e.clientX-r.left,e.clientY-r.top)}})
 document.addEventListener('labchange',()=>$('.chromatic a').href='stones.html?stone='+lab().stone)
}
if($('.testing')){
 const chosen=$$('[name=stone]').find(el=>el.value===params.get('stone'))
 if(chosen){chosen.checked=true;labChange()}
}
if($('.plate')){
 document.addEventListener('labchange',()=>{
  let out=$('output'),d=lab()
  out.textContent=d.letters||'А & К';out.className=d.script;out.style.setProperty('--len',Math.max(5,out.textContent.length))
 })
}
if(!$('.pickbar')&&!$('.booking')){
 try{
  const selection=JSON.parse(sessionStorage.getItem('cj-refs'))
  if(selection&&(selection.form||selection.color))$$('.quick').forEach(el=>el.href='order.html?'+new URLSearchParams({path:'jewel',...selection}))
 }catch{}
}
if($('.pickbar')){
 let selected={}
 try{selected=JSON.parse(sessionStorage.getItem('cj-refs'))||{}}catch{}
 function redraw(){
  for(const part of ['color','form']){
   let val=selected[part],text=part==='color'?'Цвет':'Форма'
   if(!$$('[data-id]').some(e=>e.dataset.id===val)){delete selected[part];val=null}
   let btn=$('[data-clear="'+part+'"]')
   btn.textContent=text
   btn.disabled=!val
   if(val){
    const thumb=document.createElement('img');thumb.src=val+'.webp';thumb.alt='';btn.prepend(thumb);btn.append(' ×');btn.setAttribute('aria-label','Убрать · '+text)
   }else btn.removeAttribute('aria-label')
   btn.onclick=()=>{delete selected[part];redraw()}
   for(const el of $$('[data-part="'+part+'"]')){
    const on=el.dataset.id===val
    el.textContent=(on?'✓ ':'+ ')+text;el.setAttribute('aria-pressed',on)
    el.onclick=()=>{if(on)delete selected[part];else selected[part]=el.dataset.id;redraw()}
   }
  }
  let link='order.html?'+new URLSearchParams({path:'jewel',...selected})
  $('#chosen').href=link;$$('.quick').forEach(el=>el.href=link)
  try{sessionStorage.setItem('cj-refs',JSON.stringify(selected))}catch{}
 }
 redraw()
}
if($('#plan-task')){
 const task=$('#plan-task'),lists=$$('[data-task]')
 function checklist(){
  lists.forEach(el=>el.hidden=el.dataset.task!==task.value)
  const active=lists.find(el=>!el.hidden),boxes=$$('input',active),count=boxes.filter(n=>n.checked).length
  $('.checklist output').textContent=count===boxes.length?'Все ракурсы готовы':'Готово '+count+' из '+boxes.length
 }
 task.onchange=checklist
 $('.checklist').addEventListener('change',checklist)
 checklist()
}
