const $=(s,p=document)=>p.querySelector(s),all=(s,p=document)=>Array.from(p.querySelectorAll(s));
const menu=$('#menu'),nav=$('nav'),viewer=$('#viewer'),letter=$('#letter'),box=$('textarea',letter),form=$('form[data-subject]');
function showNav(on){nav.classList.toggle('open',on);menu.setAttribute('aria-expanded',on)}
document.addEventListener('click',e=>showNav(menu.contains(e.target)&&!nav.classList.contains('open')))
document.addEventListener('keydown',e=>{if(e.key==='Escape')showNav(false);if(viewer.open&&['ArrowLeft','ArrowRight'].includes(e.key))turn(e.key==='ArrowLeft'?-1:1)})
for (let q of all('dialog')){q.onclick=e=>{if(e.target===q||e.target.closest('.close'))q.close()}}
const gallery=all('[data-image]');let active=0,picks=new Map()
function turn(offset){active=(active+offset+gallery.length)%gallery.length;let x=gallery[active],img=$('img',x);$('img',viewer).src=img.src;$('img',viewer).alt=img.alt;$('strong',viewer).textContent=img.alt;$('#usePhoto').textContent=picks.has(x.dataset.image)?'Убрать из подборки':'Выбрать для запроса'}
gallery.forEach((el,i)=>el.onclick=()=>{active=i;turn(0);viewer.showModal()})
all('[data-turn]').forEach(b=>b.onclick=()=>turn(+b.dataset.turn))
$('#usePhoto').hidden=!form
function updatePicks(){
 let node=$('.chosen');node.hidden=!picks.size;node.replaceChildren('Ваш выбор ');for(let [k,v] of picks){let b=document.createElement('button');b.type='button';b.textContent=v+' ×';b.onclick=()=>{picks.delete(k);updatePicks()};node.append(b)}
}
$('#usePhoto').onclick=()=>{let el=gallery[active];let k=el.dataset.image;if(picks.has(k))picks.delete(k);else picks.set(k,$('img',el).alt);viewer.close();updatePicks();if(picks.size)$('#request').scrollIntoView()}
function sync(){let u=new URL(document.body.dataset.link);u.searchParams.set('text',box.value);$('a',letter).href=u.href}
box.oninput=sync;
function compose(t){box.value=t;sync();$('#copy').textContent='Скопировать';letter.showModal()}
$('#copy').onclick=async e=>{try{await navigator.clipboard.writeText(box.value);e.target.textContent='Скопировано'}catch{box.select();e.target.textContent=document.execCommand('copy')?'Скопировано':'Выделено'}}
if(form)form.onsubmit=e=>{e.preventDefault();let data=new FormData(form),msg=['Здравствуйте! '+form.dataset.subject];for(let k of new Set(data.keys())){let val=data.getAll(k).map(x=>x.trim()).filter(Boolean).join(', ');if(val)msg.push(k+': '+val)}if(picks.size)msg.push('В подборке: '+[...picks.values()].join(', '));compose(msg.join('\n'))}
all('input[type=date]').forEach(x=>{let t=new Date();x.min=new Date(t-t.getTimezoneOffset()*60000).toISOString().slice(0,10)})
if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
 const io=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('appear');io.unobserve(e.target)}}),{threshold:.04})
 all('section h2,.stories article,.frames button span,.fx').forEach(x=>io.observe(x))
 let ticking=false; function motion(){if(!ticking){requestAnimationFrame(()=>{document.documentElement.style.setProperty('--move',Math.min(scrollY,innerHeight)*.12+'px');ticking=false});ticking=true}}
 addEventListener('scroll',motion,{passive:true});motion()
}
function switcher(parent,cb){let group=all(parent+' button');group.forEach((b,i)=>b.onclick=()=>{group.forEach(a=>a.setAttribute('aria-pressed',a===b));cb(i,b)});group[0].click()}


const destinations=["https://b176040.yclients.com/company/179770/personal/select-master?o=s16674855", "https://b176040.yclients.com/company/179770/personal/select-master?o=s16674866", "https://b176040.yclients.com/company/179770/personal/select-master?o=s16674871", "https://b176040.yclients.com/company/179770/personal/select-master?o=s33729515", "https://b176040.yclients.com/company/179770/personal/select-master?o=s33729555"];switcher('.tabs',i=>{$('#cuts').innerHTML=[['Мужская стрижка','1 час',i?'1 900':'1 700'],['Борода','30 мин',i?'1 000':'800'],...(i?[['Стрижка и борода','1 ч 30 мин','2 900']]:[])].map(([a,b,c],j)=>'<a class="direct" href="'+destinations[(i?0:3)+j]+'"><span>'+a+'<small>'+b+' · К мастерам →</small></span><b>'+c+' ₽</b></a>').join('')})/*studio polish*/
if(form){
 let ctrl=document.createElement('div')
 ctrl.className='review'
 ctrl.innerHTML='<p class="selectedNote"></p><div class="selection"></div><button type="button" id="savepdf">Распечатать или сохранить в PDF</button>'
 box.after(ctrl)
 let observe=new MutationObserver(()=>{
  if(!letter.open)return;
  let list=$('.selection',ctrl);list.replaceChildren()
  $('.selectedNote',ctrl).textContent=picks.size?'Чтобы передать и фото, сохраните подборку и приложите её к сообщению.':''
  for(let [no,caption] of picks){
   let fig=document.createElement('figure'),img=new Image(),cap=document.createElement('figcaption')
   img.src=no+'.jpg';img.alt=caption;cap.textContent=caption;fig.append(img,cap);list.append(fig)
  }
 })
 observe.observe(letter,{attributes:true,attributeFilter:['open']})
 $('#savepdf').onclick=async()=>{
  let paper=document.createElement('article');paper.id='printout'
  let h=document.createElement('h2');h.textContent=document.title
  let msg=document.createElement('p');msg.textContent=box.value
  let contact=document.createElement('p');contact.textContent=$('footer .tel').textContent
  paper.append(h,contact,msg,$('.selection').cloneNode(true))
  document.body.append(paper)
  await Promise.all(all('img',paper).map(i=>i.decode().catch(()=>{})))
  window.print();paper.remove()
 }
}
if(!matchMedia('(prefers-reduced-motion:reduce)').matches){
 const moved=all('.frames img')
 const watch=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;let x=e.target;
 x.animate([{clipPath:'inset(0 0 24% 0)',transform:'scale(1.07)'},{clipPath:'inset(0)',transform:'scale(1)'}],{duration:690,easing:'cubic-bezier(.2,.65,.3,1)'})
 watch.unobserve(x)}))
 moved.forEach(x=>watch.observe(x))
}
const orderSummary=$('.chosen')
if(orderSummary){
 let next=document.createElement('button')
 next.type='button';next.className='morePhotos';next.textContent='Ещё фото'
 next.onclick=()=>{let section=$('#work');if(section)section.scrollIntoView()}
 let tray=$('#usePhoto')
 let again=document.createElement('button');again.type='button';again.className='selectMore';again.textContent='Добавить и продолжить просмотр'
 again.onclick=()=>{let s=gallery[active];picks.set(s.dataset.image,$('img',s).alt);updatePicks();turn(1)}
 tray.after(again)
 if(gallery.length)orderSummary.after(next)
}

