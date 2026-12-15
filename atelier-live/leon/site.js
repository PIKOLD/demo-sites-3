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


if($('#tune')) $('input[data-lab]').oninput=e=>$('#tune').href='model.html?'+new URLSearchParams({letters:e.target.value})
if($('#weight')){
 const calc=()=>{
 const weight=Number($('#weight').value),length=Number($('#length').value)
 $('output').textContent=weight>=.01&&length>=.01?(weight/length).toLocaleString('ru',{maximumFractionDigits:3})+' г/см':'Введите две положительные величины'
 }
 $('#length').oninput=$('#weight').oninput=calc;calc()
 $('[name=letters]').value=(params.get('letters')||'').slice(0,5);labChange()
}
if($('#sizing')){
 const tape=$('#sizing'),next=$('#tape-next'),note=$('output',tape),initial=note.textContent
 function record(){
  let filled=0,q=new URLSearchParams({path:'set'}),errors=[]
  for(const el of $$('input',tape)){
   const v=el.value.trim().replace(',','.')
   const invalid=!!v&&(!/^\d{1,4}([.]\d{1,2})?$/.test(v)||Number(v)<=0)
   el.setAttribute('aria-invalid',invalid)
   if(invalid)errors.push(el.name==='neck'?'длину цепи':'обхват запястья')
   else if(v){q.set(el.name,v);filled++}
  }
  if(errors.length){
   next.removeAttribute('href');next.setAttribute('aria-disabled','true')
   note.textContent='Проверьте '+errors.join(' и ')+'. Нужны положительные числа в сантиметрах, до двух знаков после запятой.'
  }else{
   next.removeAttribute('aria-disabled');next.href='order.html?'+q
   note.textContent=filled?(filled===2?'Обе мерки':'Одна мерка')+' — в заявке на комплект. Значения можно изменить на шаге «Подробности».':initial
  }
 }
 tape.oninput=record;tape.onsubmit=e=>{e.preventDefault();record();if(next.hasAttribute('href'))next.click()};record()
}
