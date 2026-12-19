'use strict';
// Fill only after the artist confirms a public account used for bookings.
const masterTelegram=''
const $=q=>document.querySelector(q), $$=q=>[...document.querySelectorAll(q)]
const palette=[
 ['Вишня','#940d24','#f7dfdf'],['Малина','#ce1f50','#fae1e7'],['Мак','#dc362a','#ffe2d3'],
 ['Чайная роза','#d99896','#f7e6dc'],['Молочный','#f3c8bf','#efe1cd'],['Жемчуг','#fff3dd','#e4e7e0'],
 ['Пыльный розовый','#bd7881','#efddda'],['Карамель','#b76a4c','#f6e7d9'],['Эспрессо','#562820','#d9e7ed'],
 ['Олива','#73784c','#ecead9'],['Ладога','#7892ac','#e5ebef'],['Чернила','#212334','#e2e3e7']
]
const forms=['Миндаль','Овал','Мягкий квадрат']
const paths=['M10 1C7 1 1 11 1 19Q1 27 10 27Q19 27 19 19C19 11 13 1 10 1Z','M10 1Q1 1 1 15L1 19Q1 27 10 27Q19 27 19 19L19 15Q19 1 10 1Z','M5 2H15Q19 2 19 6V19Q19 27 10 27Q1 27 1 19V6Q1 2 5 2Z']
const finishes=['Однотонный','Френч','Сияние']
const templates=[[0,0,0],[4,2,0],[8,0,0],[0,1,1]]
const valid=a=>Array.isArray(a)&&a.length===3&&a.every((n,i)=>Number.isInteger(n)&&n>=0&&n<[palette.length,3,3][i])
const reduce=()=>matchMedia('(prefers-reduced-motion: reduce)').matches
function read(k){try{return JSON.parse(localStorage.getItem('am-studio-'+k))}catch{return null}}
function write(k,x){try{localStorage.setItem('am-studio-'+k,JSON.stringify(x));return true}catch{return false}}
let choice=read('look')
if(!valid(choice))choice=templates[0].slice()
const queryLook=new URL(location.href).searchParams.get('look')
if(queryLook&&/^\d{1,2}-[0-2]-[0-2]$/.test(queryLook)){
 const option=queryLook.split('-').map(Number)
 if(valid(option)){
  choice=option;write('look',choice)
  const clean=new URL(location.href)
  clean.searchParams.delete('look')
  history.replaceState(null,'',clean)
  window.addEventListener('load',()=>requestAnimationFrame(()=>document.querySelector('#stage').scrollIntoView({block:'start',behavior:'instant'})),{once:true})
 }
}
function lookLink(cfg){
 const link=new URL(location.href);link.search=""
 link.searchParams.set('look',cfg.join('-'))
 link.hash='stage'
 return link.href
}
$('#shareIdea').onclick=async()=>{
 const url=lookLink(choice),text='Маникюр. '+nameOf(choice)
 if(typeof navigator.share==='function'){
  try{await navigator.share({title:'Эскиз маникюра',text,url});return}
  catch(error){if(error.name==='AbortError')return}
 }
 if(await copy(url))toast('Ссылка на эскиз скопирована')
 else prompt('Ссылка на выбранный маникюр',url)
}
let saved=read('favs')
saved=Array.isArray(saved)?saved.filter(valid).slice(0,108):[]
const equal=(x,y)=>x.join()===y.join()
const nameOf=([color,form,finish])=>[palette[color][0],forms[form],finishes[finish]].join(' · ')
let timer
function toast(t){
 const v=$('#flash')
 ;($('dialog[open]')?.querySelector('.drawer')||document.body).append(v)
 v.textContent=t
 clearTimeout(timer);timer=setTimeout(()=>v.textContent='',2500)
}
async function copy(t){
 try{await navigator.clipboard.writeText(t);return true}catch{
  const temp=document.createElement('textarea');temp.value=t;temp.style='position:fixed;top:0;left:-999px'
  ;($('dialog[open]')||document.body).append(temp)
  temp.focus();temp.select()
  let ok=false;try{ok=document.execCommand('copy')}catch{}
  temp.remove();return ok
 }
}
$('#copyAddress').onclick=async()=>toast(await copy('Санкт-Петербург, Богатырский проспект, 18, корпус 2, лит. А, ТЦ «Богатырь»')?'Адрес скопирован':'Богатырский пр., 18, корп. 2')
const menu=$('#menu'),nav=$('#nav')
function lock(){document.body.classList.toggle('blocked',!!$('dialog[open]')||nav.classList.contains('open'))}
function menuState(open){
 nav.classList.toggle('open',open)
 menu.setAttribute('aria-expanded',open)
 menu.setAttribute('aria-label',open?'Закрыть меню':'Открыть меню');lock()
}
menu.onclick=()=>menuState(!nav.classList.contains('open'))
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){menuState(false);menu.focus()}})
document.addEventListener('click',e=>{if(!e.target.closest('#menu'))menuState(false)})
matchMedia('(max-width:740px)').addEventListener('change',()=>menuState(false))
const open=id=>{
 menuState(false)
 const dialog=$('#'+id);dialog.showModal();lock();dialog.scrollTop=0
}
$$('dialog').forEach(d=>{
 d.addEventListener('click',e=>{
  if(e.target.closest('[data-close]')||e.target===d&&e.clientX<d.getBoundingClientRect().left)d.close()
 })
 d.addEventListener('close',()=>{lock();if(d.contains($('#flash')))document.body.append($('#flash'))})
})
function group(el,vals,onPick,icons){
 vals.forEach((s,i)=>{
  const b=document.createElement('button')
  b.type='button';b.textContent=s
  if(icons)b.insertAdjacentHTML('afterbegin','<svg viewBox="0 0 20 28" aria-hidden="true"><path d="'+paths[i]+'"/></svg>')
  b.onclick=()=>onPick(i)
  el.append(b)
 })
}
function pressed(el,num){
 Array.from(el.children).forEach((b,i)=>b.setAttribute('aria-pressed',i===num))
}
const tip=$('#tip'),samples=$('.samples'),stage=$('#stage')
const norm=n=>(n+palette.length)%palette.length
function render(canvas,cfg,move=0){Lacquer.draw(canvas,palette[cfg[0]][1],cfg[1],cfg[2],move)}
function savedCount(){
 $('#like').setAttribute('aria-pressed',saved.some(s=>equal(s,choice)))
 $('#like').setAttribute('aria-label',saved.some(s=>equal(s,choice))?'Удалить из сохранённых':'Сохранить идею')
 $('#nSaved').hidden=!saved.length;$('#nSaved').textContent=saved.length
}
function display(animate=true){
 const [k,form,finish]=choice
 $('#shadeTitle').textContent=palette[k][0]
 $('#shadeNum').textContent=String(k+1).padStart(2,'0')+' / '+palette.length
 stage.style.backgroundColor=palette[k][2]
 pressed($('#swatches'),k);pressed($('#shapes'),form);pressed($('#styles'),finish)
 render(tip,choice)
 const peek=$('#peek')
 peek.setAttribute('aria-label','Вернуться к эскизу. '+nameOf(choice))
 render(peek.querySelector('canvas'),choice)
 tip.setAttribute('aria-label',nameOf(choice))
 for(const [q,dir] of [['#tipL',-1],['#tipR',1]]){
  const canvas=$(q),n=norm(k+dir)
  render(canvas,[n,form,finish],dir*.6)
  canvas.parentElement.setAttribute('aria-label','Примерить цвет «'+palette[n][0]+'»')
 }
 if(animate&&!reduce())tip.animate([{scale:'.9',opacity:.6},{scale:'1',opacity:1}],{duration:340,easing:'cubic-bezier(.16,.8,.3,1)'})
 savedCount()
 if(animate)write('look',choice)
 document.dispatchEvent(new Event('polishchange'))
}
palette.forEach(([name,color],i)=>{
 const b=document.createElement('button')
 b.className='swatch';b.title=name;b.setAttribute('aria-label',name)
 b.innerHTML='<span style="--c:'+color+'"></span>'
 b.onclick=()=>{choice[0]=i;display()}
 $('#swatches').append(b)
})
group($('#shapes'),forms,n=>{choice[1]=n;display()},true)
group($('#styles'),finishes,n=>{choice[2]=n;display()})
function shift(dir){choice[0]=norm(choice[0]+dir);display()}
$$('[data-dir]').forEach(b=>b.onclick=()=>shift(Number(b.dataset.dir)))
let begin=null,ignoreUntil=0,raf=0,shine=0
function setLight(n){
 if(reduce())return
 shine=n
 if(!raf)raf=requestAnimationFrame(()=>{render(tip,choice,shine);raf=0})
}
samples.addEventListener('pointerdown',e=>{begin=[e.clientX,e.clientY]})
samples.addEventListener('pointermove',e=>{
 const r=samples.getBoundingClientRect()
 setLight((e.clientX-r.x)*2/r.width-1)
})
samples.addEventListener('pointerleave',()=>setLight(0))
samples.addEventListener('pointercancel',()=>{begin=null;setLight(0)})
samples.addEventListener('pointerup',e=>{
 const dx=e.clientX-begin?.[0],dy=e.clientY-begin?.[1]
 if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy)*1.3){ignoreUntil=Date.now()+350;shift(dx<0?1:-1)}
 begin=null;setLight(0)
})
samples.addEventListener('click',e=>{if(Date.now()<ignoreUntil)e.stopPropagation()},true)
function choose(c){
 choice=c.slice();display()
 if(location.hash!=='#lab')history.pushState(null,'','#lab')
 $('#lab').scrollIntoView({behavior:'instant'})
}
$$('[data-look]').forEach(b=>b.onclick=()=>choose(templates[b.dataset.look]))
function syncChapters(){
 const chapter=$('#ideas')
 for(const el of $$('.mo-ph__ch'))el.inert=chapter.classList.contains('is-live')&&!el.classList.contains('is-on')
}
new MutationObserver(syncChapters).observe($('#ideas'),{attributes:true,attributeFilter:['class'],subtree:true})
syncChapters()
$('#like').onclick=()=>{
 const adding=!saved.some(s=>equal(s,choice))
 if(adding)saved.unshift([...choice]);else saved=saved.filter(s=>!equal(s,choice))
 const ok=write('favs',saved);savedCount()
 toast(adding?(ok?'Идея сохранена':'Сохранено до закрытия страницы'):'Идея удалена')
}
function showSaved(){
 const box=$('#kept');box.replaceChildren()
 if(!saved.length)box.innerHTML='<p>Нажмите на сердечко в примерочной, чтобы вернуться к понравившемуся цвету.</p>'
 saved.forEach((item,i)=>{
  const row=document.createElement('article')
  row.innerHTML='<canvas width="110" height="188"></canvas><div><h3>'+palette[item[0]][0]+'</h3><p>'+forms[item[1]]+' · '+finishes[item[2]]+'</p><button class="plain">Примерить</button></div><button class="round" aria-label="Удалить идею '+palette[item[0]][0]+'"><svg class="ico"><use href="#close"/></svg></button>'
  render(row.querySelector('canvas'),item)
  row.querySelector('.plain').onclick=()=>{$('#favorites').close();choose(item)}
  row.querySelector('.round').onclick=()=>{saved.splice(i,1);write('favs',saved);savedCount();showSaved();($('#kept .round')||$('#favorites .close')).focus()}
  box.append(row)
 })
}
$('[data-open="favorites"]').onclick=()=>{showSaved();open('favorites')}
let repeat=false
const letter=$('#letter'),when=$('#when'),removal=$('#removal'),include=$('#withLook')
let lastAuto=''
function updateLink(){
 if(masterTelegram)$('#tg').href='https://t.me/'+masterTelegram+'?text='+encodeURIComponent(letter.value)
 const disabled=!letter.value.trim()
 $('#send').disabled=$('#copyLetter').disabled=disabled
}
function draft(){
 let t='Анна, здравствуйте! '
 if(repeat)t+=include.checked?'Я уже была у вас и хочу записаться снова.':'Я уже была у вас и хотела бы повторить прошлый маникюр.'
 else t+='Хочу впервые записаться к вам на маникюр.'
 if(include.checked)t+='\nПонравилась идея «'+palette[choice[0]][0]+'». Форма — '+forms[choice[1]].toLowerCase()+', дизайн — '+finishes[choice[2]].toLowerCase()+'. Получится так сделать?'
 if(removal.value)t+='\nСейчас у меня '+(removal.value==='Без покрытия'?'ногти без покрытия':removal.value.toLowerCase())+'.'
 if(when.value.trim())t+='\nМне удобно '+when.value.trim().replace(/[.!]+$/,'')+'.'
 t+='\nПодскажите, пожалуйста, '+(when.value.trim()?'есть ли время, ':'когда можно прийти, ')+'сколько будет стоить маникюр и сколько времени займёт?'
 if(!repeat)t+=' Как найти ваш кабинет в «Богатыре»?'
 if(letter.value===lastAuto||!letter.value.trim())letter.value=t
 else if(lastAuto&&letter.value.startsWith(lastAuto))letter.value=t+letter.value.slice(lastAuto.length)
 else {$('#refresh').hidden=false;return}
 lastAuto=t;updateLink()
}
const refresh=document.createElement('button');refresh.id='refresh';refresh.className='plain';refresh.textContent='Обновить текст по выбранным параметрам';refresh.hidden=true;letter.after(refresh)
refresh.onclick=()=>{lastAuto=letter.value;refresh.hidden=true;draft()}
function mode(index){
 repeat=index===1;pressed($('#mode'),index);include.checked=!repeat&&!!read('look');draft()
}
group($('#mode'),['Первый визит','Я уже была'],mode)
$$('[data-book]').forEach(b=>b.onclick=()=>{
 repeat=b.dataset.book==='repeat'
 pressed($('#mode'),repeat?1:0);include.checked=!repeat&&(b.dataset.book==='chosen'||!!read('look'))
 $('#yourLook').textContent='Добавить идею «'+palette[choice[0]][0]+'»'
 if(letter.value!==lastAuto){letter.value='';refresh.hidden=true}
 draft();open('booking')
})
for(const el of [when,removal,include])el.addEventListener('input',draft)
letter.oninput=updateLink
$('#copyLetter').onclick=async()=>{
 if(await copy(letter.value))toast('Сообщение скопировано')
 else{letter.focus();letter.select();toast('Текст выделен. Нажмите «Копировать».')}
}
if(masterTelegram){$('#notice').textContent='Отправьте сообщение Анне в Telegram. Анна подтвердит время и стоимость.';$('#tg').hidden=false}
else if(typeof navigator.share==='function'){
 $('#send').hidden=false;$('#send').onclick=async()=>{try{await navigator.share({text:letter.value})}catch(err){if(err.name!=='AbortError')toast('Скопируйте сообщение вручную')}}
}else $('#notice').textContent='Это демо. Скопируйте текст и отправьте его Анне в своём мессенджере. Время подтвердит мастер.'
display(false)
// Keep a small live sample within reach on narrow phones.
const quickView=$('#peek')
let scheduled=false
function previewPosition(){
 if(scheduled)return
 scheduled=true
 requestAnimationFrame(()=>{
  scheduled=false
  const head=$('.head').getBoundingClientRect().bottom
  const links=$$('.mainnav a')
  let active=links.filter(a=>$(a.hash)?.getBoundingClientRect().top<=head+innerHeight*.32).pop()
  if(innerHeight+scrollY>=document.documentElement.scrollHeight-4)active=links.at(-1)
  links.forEach(a=>{
   if(a===active){if(!a.hasAttribute('aria-current'))a.setAttribute('aria-current','location')}
   else if(a.hasAttribute('aria-current'))a.removeAttribute('aria-current')
  })
  const y=stage.getBoundingClientRect().bottom-80
  const end=$('.options').getBoundingClientRect().bottom
  quickView.hidden=innerWidth>740||y>head+56||end<head+80
 })
}
quickView.onclick=()=>stage.scrollIntoView({block:'start',behavior:reduce()?'instant':'smooth'})
window.addEventListener('scroll',previewPosition,{passive:true})
window.addEventListener('resize',previewPosition)
previewPosition()

async function lookFile(){
 const cfg=[...choice]
 await document.fonts.ready
 const a=document.createElement('canvas');a.width=1080;a.height=1350
 const c=a.getContext('2d')
 c.fillStyle=palette[cfg[0]][2];c.fillRect(0,0,a.width,a.height)
 c.textAlign='center';c.fillStyle='#690e25'
 c.font='italic 650 134px Cormorant';c.fillText('am',540,155)
 c.font='500 24px Onest';c.fillText('А Н Н А   М А Л Ы Ш Е В А     /     М А Н И К Ю Р',540,220)
 const item=document.createElement('canvas');item.width=405;item.height=630
 render(item,cfg)
 c.save();c.shadowColor='#40061b4d';c.shadowOffsetX=18;c.shadowOffsetY=40;c.shadowBlur=38;c.drawImage(item,338,272);c.restore()
 c.font='italic 500 112px Cormorant';c.fillText(palette[cfg[0]][0],540,1055,962)
 c.font='450 37px Onest';c.fillText(forms[cfg[1]]+'   /   '+finishes[cfg[2]],540,1140)
 c.font='400 26px Onest';c.fillText('Эскиз для визита    ·    Санкт-Петербург, ТЦ «Богатырь»',540,1260,924)
 return new Promise((resolve,reject)=>a.toBlob(blob=>blob?resolve(blob):reject(),'image/png'))
}
$('#download').onclick=async()=>{
 try{
 const blob=await lookFile(),name='AM-'+choice.join('-')+'.png'
 const file=new File([blob],name,{type:'image/png'})
 if(navigator.canShare?.({files:[file]})&&matchMedia('(pointer:coarse)').matches){
  try{await navigator.share({files:[file]});return}catch(err){if(err.name==='AbortError')return}
 }
 const href=URL.createObjectURL(blob),a=document.createElement('a')
 a.href=href;a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(href),60000)
 }catch{toast('Не удалось сохранить картинку. Попробуйте ещё раз.')}
}

