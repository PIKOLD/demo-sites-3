(()=>{
'use strict'
const $=(s,r=document)=>r.querySelector(s)
const $$=(s,r=document)=>[...r.querySelectorAll(s)]
const ru=document.documentElement.lang==='ru',t=(en,rus)=>ru?rus:en
const kind=document.body.dataset.art,pearl=kind==='pearl',silk=kind==='silk'
const state=JSON.parse($('#sk-data')?.textContent||'{}')
const {asset,links={},texts={},serviceMap={},examples={},catNames={},whatsapp}=state
const itemKeys=Object.keys(serviceMap)
const workKeys=Object.keys(examples)
const cats=Object.keys(catNames)
const query=new URLSearchParams(location.search)
const hint=()=>location.hash.slice(1)
const jumpTo=(node,block='start')=>node?.scrollIntoView({block,behavior:'instant'})
const toggle=(btn,isOn)=>{btn.classList.toggle('selected',!!isOn);btn.setAttribute('aria-pressed',String(!!isOn))}
const reduced=matchMedia('(prefers-reduced-motion:reduce)')
const putHash=(key,replace=true)=>{let u=new URL(location.href);u.hash=key?key:'';if(u.href!==location.href)history[replace?'replaceState':'pushState']({},'',u)}
const getSaved=(key,fallback,store='localStorage')=>{try{return JSON.parse(window[store].getItem('sk-duet-v1-'+key))??fallback}catch{return fallback}}
const persist=(key,value,store='localStorage')=>{try{window[store].setItem('sk-duet-v1-'+key,JSON.stringify(value));return true}catch{return false}}
const erase=(key,store='sessionStorage')=>{try{window[store].removeItem('sk-duet-v1-'+key)}catch{}}
let currentPrice='',currentGroup='pmu',currentFocus='',currentTopic=''
let currentVariant=0
const keepService=(id,v=null)=>{
 if(!itemKeys.includes(id))return
 const index=v==null&&id===currentPrice?currentVariant:Number(v)
 currentVariant=Number.isInteger(index)&&serviceMap[id].options[index]?index:0
 currentPrice=id
 const question=$('[data-topic-service]')
 if(question&&question.value!==id)question.value=id
 persist('service',id,'sessionStorage')
 persist('technique',currentVariant,'sessionStorage')
}
const oldChoice=getSaved('service','','sessionStorage')
if(itemKeys.includes(oldChoice))keepService(oldChoice,getSaved('technique',0,'sessionStorage'))
function directory(){
 const area=$('[data-prices]');if(!area)return
 const field=$('#service-search',area),clear=$('[data-clear]',area),heading=$('[data-cat-title]',area),poster=$('[data-sample]',area)
 const lines=$$('[data-service]',area),choose=$$('[data-short]',area)
 const more=$('[data-more-work]',area)
 const norm=s=>s.toLowerCase().replaceAll('ё','е').replace(/[^\p{L}\p{N}]+/gu,' ').trim()
 const needle=new Map(lines.map(row=>[row,norm(row.dataset.keywords)]))
 const photos={pmu:'gaze',facials:'facial',devices:'device',injectables:'needle'}
 let key='pmu'
 let latest=0
 function photo(name){
  if(!poster||!name)return
  const ver=++latest
  let src=asset+'media/'+name+'.webp'
  const tag=new Image()
  tag.onload=()=>{if(latest===ver){poster.src=tag.src;poster.alt=''}}
  tag.src=src
 }
 function apply(){
  const term=norm(field.value),terms=term.split(' ')
  let count=0
  for(const el of lines){
   const ok=term?terms.every(x=>needle.get(el).includes(x)):el.dataset.section.split(' ').includes(key)
   if(!ok)el.open=false
   el.hidden=!ok
   if(ok)count++
  }
  clear.hidden=!field.value
  $('.nothing',area).hidden=!!count
  heading.textContent=term?t('Found','Найдено')+' · '+count:catNames[key]
  currentGroup=key
  if(more){more.hidden=!!term;more.href=links.gallery+'#'+key}
  for(const el of choose){if(el.dataset.short===key&&!term)el.setAttribute('aria-current','true');else el.removeAttribute('aria-current')}
 }
 function set(k,seek=false){key=k;field.value='';for(const row of lines)row.open=false;apply();photo(photos[key]);if(seek)jumpTo(area)}
 for(const anchor of choose)anchor.addEventListener('click',event=>{
  event.preventDefault()
  const k=anchor.dataset.short
  set(k,true);putHash(k)
 })
 for(const el of lines){
  el.addEventListener('toggle',()=>{
   if(!el.open||el.hidden)return
   for(const other of lines)if(other!==el)other.open=false
   currentGroup=el.dataset.section.split(' ')[0]
   keepService(el.dataset.service)
   photo(el.dataset.art)
   putHash(el.id)
   requestAnimationFrame(()=>{
    const r=el.getBoundingClientRect()
    if(r.top<8||r.top>window.innerHeight*.53)jumpTo(el)
   })
  })
  $('summary',el).addEventListener('click',()=>{if(el.open){putHash(key);photo(photos[key])}})
 }
 field.addEventListener('input',()=>{apply();putHash('prices')})
 const reset=()=>{set(key);field.focus({preventScroll:true});if(field.getBoundingClientRect().top<0)jumpTo(field,'center')}
 clear.onclick=reset;$('[data-reset]',area).onclick=reset
 function route(){
  const token=hint()
  const line=lines.find(x=>x.id===token)
  if(line){
   set(line.dataset.section.split(' ')[0])
   line.open=true;requestAnimationFrame(()=>jumpTo(line));return
  }
  if(cats.includes(token)){set(token);requestAnimationFrame(()=>jumpTo(area));return}
  if(token==='prices')jumpTo(area)
 }
 apply();route();window.addEventListener('hashchange',route)
}

function photoClass(){
 const unit=$('.photo-class')
 if(!unit)return
 const form=$('.letter')
 const pick=k=>$('input[name="'+k+'"]:checked',form).value
 const check=(k,v)=>{const r=$$('input[name="'+k+'"]',form).find(x=>x.value===v);if(r)r.checked=true}
 const chosen=getSaved('training',{},'sessionStorage')
 for(const k of ['level','subject','topic'])if(typeof chosen?.[k]==='string')check(k,chosen[k])
 function compose(){
  const [level,subject,topic]=['level','subject','topic'].map(pick)
  persist('training',{level,subject,topic},'sessionStorage')
  for(const button of $$('[data-level]'))toggle(button,button.dataset.level===level)
  const tip=$('[data-student-tip]')
  if(tip)tip.textContent=level==='pro'?
   t('Pick a technique below. Ask Shakhida about feedback on your own work and time for hands-on practice.','Выберите технику и уточните у Шахиды, можно ли разобрать свои работы и сколько времени будет на практику.'):
   t('See how the techniques differ, then ask Shakhida where to start and what you’ll need for your first class.','Сравните техники по фото. Спросите Шахиду, с чего начать и что понадобится для первого занятия.')
  const base=level==='pro'?t('I’m a practicing artist.','Уже работаю мастером.'):t('I’m a beginner.','Начинаю с нуля.')
  const subjects={brows:t('brow techniques','техники бровей'),lips:t('lip blush','перманент губ'),eyes:t('eyeliner','перманент век')}
  const interest=subject==='other'?t('I’m interested in permanent makeup training and I’m deciding what to study.','Хочу учиться перманентному макияжу, пока выбираю направление.'):t('I’d like to learn about '+subjects[subject]+'.','Хочу подробнее изучить '+subjects[subject]+'.')
  const ask={
   fees:t('Could you tell me about tuition, upcoming dates and what’s included?','Сколько стоит обучение, что входит в цену и какие есть ближайшие даты?'),
   practice:t('Is hands-on practice included? How does feedback work and how much is the training?','Как проходит практика и будет ли обратная связь по моим работам? Подскажите ещё стоимость обучения.'),
   format:t('What training formats are available for my level? How long is the training and what is the tuition?','Как проходит обучение для моего уровня? Сколько оно длится и стоит?')
  }[topic]
  const body=[t('Hi Shakhida!','Шахида, здравствуйте!'),base,interest,ask].join(' ')
  currentTopic=subject
  $('[data-study-letter]',form).textContent=body
  $('[data-study-wa]',form).href=whatsapp+'?text='+encodeURIComponent(body)
  $('[data-study-copy]',form).dataset.copy=body
  const mail=$('[data-study-mail]',form)
  mail.href=mail.getAttribute('href').split('?')[0]+'?subject='+encodeURIComponent(t('PMU training','Обучение перманенту'))+'&body='+encodeURIComponent(body)
 }
 for(const b of $$('[data-level]'))b.onclick=()=>{check('level',b.dataset.level);compose()}
 for(const b of $$('[data-study-lens]'))b.onclick=()=>{
  const zoom=b.closest('.study-compare').classList.toggle('is-close')
  toggle(b,zoom)
  $('span',b).textContent=zoom?t('See full photos','Показать фото целиком'):t('Compare details','Сравнить детали')
 }
 form.addEventListener('change',compose);compose()
 const terms=$$('[data-chapter]',unit),tabs=$$('[data-assignment]',unit)
 const keys=terms.map(e=>e.dataset.chapter)
 function open(k,jump=true){
  if(!keys.includes(k))return
  for(const el of terms)el.hidden=el.dataset.chapter!==k
  for(const b of tabs)toggle(b,b.dataset.assignment===k)
  check('subject',k);compose()
  if(jump){putHash('lesson-'+k);jumpTo(unit)}
 }
 for(const button of tabs)button.onclick=()=>open(button.dataset.assignment)
 for(const b of $$('[data-proceed]',unit))b.onclick=()=>open(b.dataset.proceed)
 for(const b of $$('[data-answer-key]',unit))b.onclick=()=>{
  const section=b.closest('[data-chapter]')
  const right=section.dataset.answer===b.dataset.answerKey
  const reveal=$('.explanation',section)
  $('strong',reveal).textContent=right?t('That’s right','Верно'):t('What to look for','На что обратить внимание')
  $('.testing',section).hidden=true
  section.classList.add('answered')
  $('.question>p',section).hidden=true
  reveal.hidden=false
  if(reveal.getBoundingClientRect().bottom>innerHeight-12)jumpTo(section.getBoundingClientRect().height<innerHeight?section:reveal,'center')
  $('button,a',reveal)?.focus({preventScroll:true})
 }
 const visit=()=>{if(hint().startsWith('lesson-'))open(hint().slice(7));else if(hint()==='lesson')jumpTo(unit)}
 if(keys.includes(pick('subject'))&&!hint().startsWith('lesson-'))open(pick('subject'),false)
 visit();addEventListener('hashchange',visit)
}
function words(){
 const list=$$('[data-review]')
 if(!list.length)return
 let active=0
 for(const b of $$('[data-nudge]'))b.onclick=()=>{
  active=(active+Number(b.dataset.nudge)+list.length)%list.length
  list.forEach((x,n)=>x.hidden=n!==active)
  $('[data-review-page]').textContent=('0'+(active+1)).slice(-2)
 }
}

function appointment(){
 const section=$('.booking-body')
 if(!section)return
 const select=$('[name=appointment]'),tech=$('[name=technique]'),summary=$('.appointment-summary'),note=$('.appointment-note'),action=$('[data-time]'),caption=$('[data-var-caption]')
 let consultation=query.get('service')==='consult'
 const found=$$('option',select).map(o=>o.value).filter(Boolean)
 if(found.includes(query.get('service')))select.value=query.get('service')
 else if(found.includes(currentPrice))select.value=currentPrice
 function update(reset=false,first=false,pick=null){
  const selected=consultation?'consult':select.value,item=serviceMap[selected],on=!!selected
  const opts=item?.options||[]
  for(const b of $$('[data-visit]'))toggle(b,(b.dataset.visit==='consult')===consultation)
  $('.choose-service').hidden=consultation
  caption.hidden=opts.length<2||consultation
  if(reset||first){
   tech.replaceChildren(...opts.map(([name,p],j)=>new Option(name+' · '+p,''+j)))
   const own=first&&query.get('service')===selected?query.get('variant'):null
   const n=Number(pick??own??(selected===currentPrice?currentVariant:0))
   if(Number.isInteger(n)&&opts[n])tech.value=String(n)
  }
  if(!consultation&&item)keepService(selected,tech.value)
  if(!on){currentPrice='';currentVariant=0;erase('service');erase('technique')}
  $('.express-picks').hidden=on
  action.hidden=!on
  const chosen=opts[Number(tech.value)]||opts[0]
  const unknown=item&&!chosen?.[2]
  const cta=consultation||item?.query
  let fees=consultation?t('Free','Бесплатно'):chosen?.[1]||''
  const subject=(item?.title||t('a consultation','консультация'))+(item?.options?.length>1?', '+chosen[0]:'')
  const draft=!on?t('Hi Shakhida, could you help me book an appointment?','Шахида, здравствуйте! Помогите, пожалуйста, подобрать время для визита.'):t('Hi Shakhida, I’d like to ask about '+subject+'. '+(unknown?'How much is it?':'When would you be available?'),'Шахида, здравствуйте! Меня интересует «'+subject+'». '+(unknown?'Подскажите, пожалуйста, стоимость.':'Когда можно записаться?'))
  const href=whatsapp+'?text='+encodeURIComponent(draft)
  $('.check-wa').href=href
  summary.hidden=!on
  $('p',summary).textContent=consultation?t('First consultation','Первая консультация'):t('Treatment price','Стоимость процедуры')
  $('strong',summary).textContent=fees
  note.hidden=!cta&&!(on&&unknown)
  note.textContent=consultation?t('Discuss a goal, compare examples and ask about treatment options.','Обсудите пожелания и варианты процедур, покажите примеры и уточните цены.'):item?.query?t('Book a consultation first. The price shown is for the procedure.','Сначала нужна консультация. Выше указана цена процедуры.'):t('Please confirm the price before you book.','Перед выбором времени уточните цену.')
  const q=new URL(links.calendar)
  if(on)q.searchParams.set('service',['pmu-correction','exosomes'].includes(selected)?'consult':selected)
  if(!consultation&&opts.length>1)q.searchParams.set('variant',String(tech.value))
  action.href=unknown?href:q.href
  if(unknown){action.target='_blank';action.rel='noopener noreferrer'}
  else{action.target=window.top===window?'_self':'_top';action.removeAttribute('rel')}
  $('span',action).textContent=unknown?t('Ask for a price','Узнать стоимость'):cta?t('Pick a consultation time','Выбрать время консультации'):t('Choose a time','Выбрать время')
  $('.practice-info').hidden=!on||!!unknown
  const u=new URL(location.href)
  if(on)u.searchParams.set('service',selected);else u.searchParams.delete('service')
  if(q.searchParams.has('variant'))u.searchParams.set('variant',q.searchParams.get('variant'));else u.searchParams.delete('variant')
  if(u.href!==location.href)history.replaceState(null,'',u)
 }
 for(const b of $$('[data-visit]'))b.onclick=()=>{consultation=b.dataset.visit==='consult';update(true)}
 for(const b of $$('[data-pick]',section))b.onclick=()=>{
  select.value=b.dataset.pick;update(true,false,b.dataset.v)
  action.focus({preventScroll:true})
  if(action.getBoundingClientRect().bottom>innerHeight-15)jumpTo(section,'center')
 }
 select.onchange=()=>update(true);tech.onchange=()=>update()
 update(false,true)
}
let alertTimer=0
function dismissNotice(){
 clearTimeout(alertTimer)
 const n=$('.notice')
 if(n&&!n.hidden){n.hidden=true;document.body.append(n)}
}
function notice(message){
 let field=$('.notice')
 if(!field)return
 const open=$('dialog[open]')||document.body
 open.append(field);field.textContent=message;field.hidden=false
 clearTimeout(alertTimer)
 alertTimer=setTimeout(dismissNotice,2100)
 if(open===document.body)window.addEventListener('scroll',dismissNotice,{once:true,passive:true})
}
async function copyText(text){
 if(!text)return
 let done=false
 try{await navigator.clipboard.writeText(text);done=true}catch{
  const holder=document.createElement('textarea')
  holder.value=text;holder.setAttribute('readonly','')
  holder.style.cssText='position:fixed;width:1px;height:1px;opacity:0;left:0;top:0'
  const last=document.activeElement
  try{($('dialog[open]')||document.body).append(holder);holder.select();done=!!document.execCommand('copy')}catch{}
  holder.remove();last?.focus({preventScroll:true})
 }
 if(done)notice(t('Copied','Скопировано'))
 else prompt(t('Select and copy','Выделите и скопируйте'),text)
}
async function downloadSheet(node,name){
 const b=await new Promise((resolve,reject)=>node.toBlob(v=>v?resolve(v):reject(Error()),'image/png'))
 const a=document.createElement('a'),url=URL.createObjectURL(b)
 a.href=url;a.download=name;($('dialog[open]')||document.body).append(a);a.click();a.remove()
 setTimeout(()=>URL.revokeObjectURL(url),65000)
}
const activeDialog=()=>$('dialog[open]')
function closePanels(){
 for(const el of $$('dialog[open]'))el.close()
}
function present(id){
 const n=document.getElementById(id)
 if(!(n instanceof HTMLDialogElement))return
 if(!n.open){closePanels();n.showModal()}
 n.scrollTop=0
}
function offer(){
 const sel=$('[name=interest]')
 function setup(){
  const id=sel.value
  const s=serviceMap[id]
  if(id&&s)keepService(id)
  const name=s?s.title+(s.options.length>1?', '+s.options[currentVariant][0]:''):''
  const phrase=s?t(' for '+name,' на услугу «'+name+'»'):''
  const text=t('Hi Shakhida! Are there any current offers'+phrase+'? Could you share the terms and the price?','Шахида, здравствуйте! Подскажите, есть ли сейчас спецпредложение'+phrase+'? Хочу уточнить условия и стоимость.')
  $('[data-offer-text]').textContent=text
  $('[data-offer-out]').href=whatsapp+'?text='+encodeURIComponent(text)
 }
 sel.value=currentPrice||'';sel.onchange=setup;setup()
}
function popups(){
 for(const modal of $$('dialog')){
  modal.addEventListener('click',ev=>{
   if(ev.target!==modal||modal.id==='unbox')return
   const r=modal.getBoundingClientRect()
   if(ev.clientX<r.left||ev.clientX>r.right||ev.clientY<r.top||ev.clientY>r.bottom)modal.close()
  })
  modal.addEventListener('close',()=>{const n=$('.notice',modal);if(n){n.hidden=true;document.body.append(n)}})
 }
 document.addEventListener('click',e=>{
  const b=e.target.closest('button,a')
  if(!b)return
  if(b.hasAttribute('data-close')){b.closest('dialog')?.close();return}
  if(b.hasAttribute('data-copy'))return copyText(b.dataset.copy)
  if(b.hasAttribute('data-dialog')){
   const dialog=b.dataset.dialog
   if(dialog==='finder')finder()
   if(dialog==='offer')offer()
   if(dialog==='write-to')prepareMessage(b)
   present(dialog)
   return
  }
  if(b.hasAttribute('data-enlarge')){
   const file=b.dataset.enlarge
   if(!/^pmu[1-4][ab]$/.test(file))return
   const img=$('[data-closeup]');img.src=asset+'media/'+file+'.webp';img.alt=$('img',b).alt
   present('closeup');return
  }
  if(b.hasAttribute('data-lang')){
   const to=new URL(b.href)
   to.hash=location.hash
   const q=new URL(location.href).searchParams
   for(const k of ['service','variant'])if(q.has(k)&&(itemKeys.includes(q.get(k))||q.get(k)==='consult'||/^\d$/.test(q.get(k))))to.searchParams.set(k,q.get(k))
   b.href=to.href
  }
  if(b.matches('a')&&b.href.startsWith('https://d5ddr20mla24d3n2bq6i.pzzsjmlr.apigw.yandexcloud.net/')){
   const params=new URL(b.href).searchParams
   keepService(params.get('service'),params.get('variant'))
   if(window.top!==window)b.target='_top'
  }
  if(b.closest('dialog')&&b.matches('a')&&!b.target&&b.getAttribute('href')?.startsWith('#'))closePanels()
 })
}
function finder(){
 const area=$('.finder')
 const title=$('[data-finder-title]'),list=$('[data-choice-list]'),back=$('[data-find-back]'),details=$('[data-result-text]'),lower=$('.find-out')
 const art={brows:'sk-strokes',lips:'sk-tint',eyeliner:'sk-liner',facials:'sk-facial',devices:'sk-device',injectables:'sk-injectable',consult:'sk-eye'}
 const questions={
  brows:t('My brows','Брови'),lips:t('My lip color','Оттенок губ'),eyeliner:t('My lash line','Ресничный край'),facials:t('Skin care','Уход за лицом'),devices:t('Device treatments','Аппаратный уход'),injectables:t('Injectables','Инъекции')
 }
 const extra={facials:['classic-facial','deep-cleansing','hydration','facial-massage','chemical-peels'],devices:['cold-plasma','skin-tightening','rf','ultrasound','tattoo-removal'],injectables:['botox-dysport','fillers','biorevitalization','prp','mesotherapy']}
 const steps=[]
 function choose(prompt,options){
  details.hidden=true;list.hidden=false;lower.hidden=false
  title.textContent=prompt;back.hidden=!steps.length
  list.replaceChildren()
  for(const [label,next,model=''] of options){
   const b=document.createElement('button'),txt=document.createElement('span')
   b.type='button'
   if(model&&art[model]){let img=document.createElement('img');img.src=asset+'media/'+art[model]+'.svg';img.alt='';b.append(img)}
   txt.textContent=label;b.append(txt)
   const arrow=$('.find-out .icon').cloneNode(true);b.append(arrow)
   b.onclick=()=>{steps.push(()=>choose(prompt,options));next();$('#finder').scrollTop=0;back.focus({preventScroll:true})}
   list.append(b)
  }
 }
 function show(sid,num=0,old=false){
  back.hidden=false;details.hidden=false;lower.hidden=true;list.hidden=true
  const current=serviceMap[sid]
  if(current&&!old)keepService(sid,num)
  const entry=current?.options[num]
  const question=!current||old||current.query
  const quoted=entry?.[2]&&!old
  const s=current?(current.options.length>1&&!old?entry[0]:current.title):texts.consult
  const queryText=old?t('I have existing permanent makeup. Can we discuss it before I book?','У меня уже есть перманент. Можно обсудить его до записи?'):t('I’m interested in '+s+'. Could we discuss it?', 'Меня интересует «'+s+'». Можно уточнить подробности?')
  title.textContent=(old?t('Start with a consultation','Сначала консультация'):s)+(quoted?' · '+entry[1]:'')
  $('p',details).textContent=old?t('An artist needs to see the existing work before suggesting a technique or price.','Шахиде нужно увидеть предыдущую работу, прежде чем обсуждать технику и стоимость.'):!current?t('Share your goals and compare examples before choosing.','Покажите примеры и обсудите пожелания до выбора процедуры.'):question?t('The price refers to the treatment. Start with a consultation to discuss the details.','Цена указана за процедуру. Сначала её нужно обсудить на консультации.'):quoted?t('Compare the technique, see pricing or go straight to the calendar.','Можно открыть описание и цены или сразу выбрать время для визита.'):t('Ask Shakhida about the price and available options.','Стоимость и варианты можно уточнить у Шахиды.')
  const page=$('[data-pick-price]'),visit=$('[data-pick-book]'),ask=$('.pick-ask')
  const url=new URL(links.calendar)
  url.searchParams.set('service',!current||old||sid==='exosomes'?'consult':sid)
  if(current?.options.length>1&&!old)url.searchParams.set('variant',String(num))
  const cal=question?links.consult:url.href
  const message=whatsapp+'?text='+encodeURIComponent(t('Hi Shakhida! ','Шахида, здравствуйте! ')+queryText)
  page.href=question?cal:quoted?cal:message
  $('span',page).textContent=question?texts.consult:quoted?t('Choose a time','Выбрать время'):t('Ask the price','Узнать цену')
  page.target=page.href.startsWith(whatsapp)?'_blank':''
  page.rel='noopener noreferrer'
  visit.href=links.price.split('#')[0]+(current?'#service-'+sid:(pearl||silk)?'#prices':'')
  $('span',visit).textContent=current?t('Details & prices','Описание и цены'):texts.prices
  ask.href=message
 }
 const next=k=>{
  if(extra[k])return choose(t('Which treatment interests you?','Что вас интересует?'),[...extra[k].map(id=>[serviceMap[id].title,()=>show(id)]),[t('I’m not sure','Пока не знаю'),()=>show(null)]])
  choose(t('Have you had permanent makeup here before?','В этой зоне уже есть перманент?'),[
   [t('No, it’s my first time','Нет, делаю впервые'),()=>choose(t('What look do you like?','Какой результат ближе?'),[...serviceMap[k].options.map(([name],index)=>[name,()=>show(k,index)]),[t('Not sure yet','Пока не знаю'),()=>show(null)]])],
   [t('Yes, I have existing work','Да, уже есть'),()=>show(k,0,true)],
   [t('I’d like to discuss it','Хочу обсудить с Шахидой'),()=>show(k,0,true)]
  ])
 }
 back.onclick=()=>{const f=steps.pop();if(f){f();$('#finder').scrollTop=0}}
 choose(t('What would you like to explore?','Что хотите подобрать?'),Object.entries(questions).map(([k,l])=>[l,()=>next(k),k]))
}

function collections(){
 const modal=$('#picture'),list=$('#selection'),wall=$('[data-gallery]')
 const members=()=>{const remembered=getSaved('photos',[]);return new Set(Array.isArray(remembered)?remembered.filter(id=>workKeys.includes(id)):[])}
 let favourites=members(),sequence=workKeys.slice(),index=0,source='collection',fromHash=false
 const allPhotos=$$('[data-result]'),tabs=$$('[data-filter]')
 const filters=key=>{
  const fallback=wall?.classList.contains('condensed')?'pmu':'all'
  const active=cats.includes(key)?key:fallback
  allPhotos.forEach(x=>x.hidden=active!=='all'&&x.dataset.cat!==active)
  tabs.forEach(b=>toggle(b,b.dataset.filter===active))
  if(wall?.classList.contains('condensed'))$('.photo-wall',wall).scrollLeft=0
  if(active!=='all')currentGroup=active
  const catalog=$('[data-filter-price]',wall)
  if(catalog)catalog.href=links.price.split('#')[0]+'#'+active
 }
 const closeUp=()=>{
  let e=examples[sequence[index]]
  if(!e)return
  const photo=$('[data-proof]',modal)
  photo.src=asset+'media/'+e.file+'.webp';photo.alt=e.name
  $('[data-proof-title]',modal).textContent=e.name
  $('[data-proof-text]',modal).textContent=e.about
  $('.proof-cat',modal).textContent=e.group+' · '+e.number
  const book=$('[data-proof-book]',modal)
  book.href=e.book;$('span',book).textContent=e.price?texts.book+' · '+e.price:texts.consult
  const link=$('.proof-link a',modal)
  link.href=links.price.split('#')[0]+'#'+(e.sid?'service-'+e.sid:e.category)
  $('[data-save]',modal).dataset.save=e.file
  $('[data-slide-index]',modal).textContent=(index+1)+' / '+sequence.length
  $('.turns',modal).hidden=sequence.length<2
  if(e.sid)keepService(e.sid,e.variant)
  refresh()
 }
 function showWork(id,scope){
  if(!workKeys.includes(id))return
  source=scope
  sequence=scope==='selection'?[...favourites]:scope==='price'||scope==='album'?workKeys.filter(k=>examples[k].category==='pmu'):allPhotos.filter(el=>!el.hidden).map(el=>el.dataset.result)
  if(!sequence.includes(id))sequence=workKeys.slice()
  index=sequence.indexOf(id);closeUp();present('picture')
 }
 const rotate=n=>{index=(index+n+sequence.length)%sequence.length;closeUp()}
 for(const n of $$('[data-slide]'))n.onclick=()=>rotate(Number(n.dataset.slide))
 modal.addEventListener('keydown',e=>{
  if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.stopPropagation();e.preventDefault();rotate(e.key==='ArrowLeft'?-1:1)}
 })
 let pt=null
 const finger=$('.proof-img')
 finger.addEventListener('touchstart',e=>{pt=e.touches.length===1?e.touches[0]:null},{passive:true})
 finger.addEventListener('touchend',e=>{
  let end=e.changedTouches[0];if(pt&&end&&Math.abs(pt.clientY-end.clientY)<56&&Math.abs(pt.clientX-end.clientX)>56)rotate(pt.clientX>end.clientX?1:-1)
  pt=null
 })
 modal.addEventListener('close',()=>{if(fromHash){if(hint().startsWith('work-'))putHash('gallery');fromHash=false}})
 const route=()=>{
  if(!wall)return
  let hash=hint(),isMain=wall.classList.contains('condensed')
  if(isMain&&(pearl||(silk&&!/^(look-|work-)/.test(hash)))){if(silk&&allPhotos.every(x=>!x.hidden))filters('pmu');return}
  const key=hash.replace(/^look-/,'')
  if(hash.startsWith('work-')&&workKeys.includes(hash.slice(5))){
   const id=hash.slice(5)
   filters(examples[id].category);fromHash=true;showWork(id,'grid')
  }else if(tabs.some(el=>el.dataset.filter===key)){
   filters(key);requestAnimationFrame(()=>jumpTo(wall))
  }else filters('')
 }
 route()
 for(const tab of tabs)tab.onclick=()=>{
  const key=tab.dataset.filter
  filters(key);putHash((wall.classList.contains('condensed')?'look-':'')+key)
 }
 if(wall)window.addEventListener('hashchange',()=>{if(/^(look-|work-|pmu|facials|injectables|devices|all)/.test(hint()))route()})
 for(const btn of $$('[data-plate]'))btn.onclick=()=>{
  const k=btn.dataset.plate
  if(examples[k]?.sid)keepService(examples[k].sid,examples[k].variant)
  $$('[data-show]').forEach(el=>el.hidden=el.dataset.show!==k)
  $$('[data-plate]').forEach(el=>toggle(el,el===btn))
  if(!reduced.matches){
   const now=$('.leaves button:not([hidden])')
   now?.animate([{opacity:.4,transform:'translateX(9px)'},{opacity:1,transform:'none'}],{duration:340,easing:'ease-out'})
  }
  if(innerWidth<670&&$('.photobook').getBoundingClientRect().top< -40)jumpTo($('.photobook'))
 }
 function refresh(){
  for(const b of $$('[data-save]')){
   const e=examples[b.dataset.save]
   if(!e)continue
   toggle(b,favourites.has(e.file))
   b.setAttribute('aria-label',(favourites.has(e.file)?t('Remove from selection','Убрать из подборки'):texts.save)+' · '+e.name)
  }
  for(const v of $$('[data-count]')){
   v.textContent=String(favourites.size)
   v.hidden=!favourites.size
  }
  for(const x of $$('[data-recap]'))x.hidden=!favourites.size
 }
 function item(id){
  const n=document.createElement('div'),open=document.createElement('button'),remove=document.createElement('button')
  const pic=document.createElement('img'),text=document.createElement('span')
  open.type=remove.type='button'
  const e=examples[id]
  pic.alt='';pic.src=asset+'media/'+id+'-sm.webp'
  text.textContent=e.name
  open.dataset.work=id
  open.append(pic,text)
  const num=document.createElement('small')
  num.textContent=e.number+' · '+e.group
  text.append(num)
  remove.dataset.save=id;remove.className='remove-saved'
  remove.append($('.close-modal .icon').cloneNode(true));n.append(open,remove)
  return n
 }
 function fillList(){
  const ids=[...favourites]
  $('[data-empty-saves]').hidden=!!ids.length
  $('[data-have-saves]').hidden=!ids.length
  $('[data-save-actions]').hidden=!ids.length
  $('[data-picked]').replaceChildren(...ids.map(item))
  const lines=ids.map(k=>examples[k].number+' · '+examples[k].name).join(', ')
  const body=t('Hi Shakhida! I saved these looks from your site: ','Шахида, здравствуйте! На сайте понравились работы ')+lines+t('. Can we discuss them at a consultation?','. Можно обсудить их на консультации?')
  $('[data-list-wa]').href=whatsapp+'?text='+encodeURIComponent(body)
  refresh()
 }
 async function download(){
  const btn=$('[data-save-sheet]')
  if(btn.disabled||!favourites.size)return
  btn.disabled=true
  try{
   const ids=[...favourites],cols=ids.length===1?1:2
   const sheet=document.createElement('canvas');sheet.width=cols*580+60;sheet.height=280+Math.ceil(ids.length/cols)*765
   let g=sheet.getContext('2d')
   const dark=pearl?'#67233c':'#fef2ea'
   g.fillStyle=pearl?'#fff6eb':'#280111';g.fillRect(0,0,sheet.width,sheet.height)
   g.fillStyle=dark;g.font=(cols===1?54:76)+'px '+(pearl?'Relief':'Film')
   g.fillText(pearl?'Shakhida Karimova':'SHAKHIDA KARIMOVA',47,100,sheet.width-100)
   g.font='29px Papillon';g.fillText(t('My selection','Моя подборка'),50,150)
   for(const [n,id] of ids.entries()){
    const pic=new Image();pic.src=asset+'media/'+id+'.webp';await pic.decode()
    const x=50+(n%cols)*580,y=196+Math.floor(n/cols)*765
    const scale=Math.min(540/pic.naturalWidth,675/pic.naturalHeight)
    let w=pic.naturalWidth*scale,h=pic.naturalHeight*scale
    g.drawImage(pic,x+(540-w)/2,y+(675-h)/2,w,h)
    g.font='500 32px Papillon';g.fillText(examples[id].number+'   '+examples[id].name,x,y+721,526)
   }
   g.font='24px Papillon';g.fillText(t('Archived examples. Individual results vary.','Фото из архива. Результат индивидуален.'),50,sheet.height-54,sheet.width-100)
   await downloadSheet(sheet,'Shakhida-Karimova-'+kind+'-selection.png')
  }catch{notice(t('Could not save. Open the online preview or take a screenshot.','Не удалось сохранить. Откройте онлайн-версию или сделайте снимок экрана.'))}
  finally{btn.disabled=false}
 }
 $('[data-save-sheet]').onclick=download
 document.addEventListener('click',e=>{
  const b=e.target.closest('button')
  if(!b)return
  if(b.hasAttribute('data-work'))return showWork(b.dataset.work,b.closest('details')?'price':b.closest('.photobook')?'album':b.closest('#selection')?'selection':'grid')
  if(b.hasAttribute('data-save')){
   const id=b.dataset.save
   if(!workKeys.includes(id))return
   if(favourites.has(id))favourites.delete(id);else favourites.add(id)
   const ok=persist('photos',[...favourites])
   if(b.closest('#selection'))fillList()
   refresh()
   notice(!ok?t('Available only on this page.','Подборка доступна только на этой странице.'):favourites.has(id)?t('Added to your selection','Добавлено в подборку'):t('Removed from selection','Убрано из подборки'))
  }
  if(b.hasAttribute('data-collection')){fillList();present('selection')}
 })
 addEventListener('storage',e=>{if(e.key==='sk-duet-v1-photos'){favourites=members();refresh();if(list.open)fillList()}})
 refresh()
}
function cover(){
 const mirror=$('[data-mirror]')
 if(mirror){
  let on=false
  const button=$('[data-zoom]')
  const change=()=>{
   on=!on
   for(const el of [mirror,button]){toggle(el,on);el.setAttribute('aria-label',on?t('Zoom out','Уменьшить'):t('Zoom in','Приблизить'))}
   $('span',button).textContent=on?t('Zoom out','Уменьшить'):t('Zoom in','Приблизить')
   $('.mirror-frame').classList.toggle('closer',on)
  }
  mirror.onclick=change;button.onclick=change
  mirror.addEventListener('pointermove',e=>{
   if(e.pointerType!=='mouse')return
   const r=mirror.getBoundingClientRect()
   const px=Math.min(85,Math.max(15,(e.clientX-r.x)/r.width*100))
   const py=Math.min(77,Math.max(25,(e.clientY-r.y)/r.height*100))
   mirror.style.setProperty('--look',px+'% '+py+'%')
  })
 }
 const shots=$$('.still')
 if(shots.length){
  const hero=$('.enters .act')
  const base=hero.href,initial=$('span',hero).textContent
  const thumbs=$$('[data-thumb]')
  function choose(n){
   const key=Number(n),shot=shots[key]
   if(!shot)return
   shots.forEach(el=>toggle(el,el===shot));thumbs.forEach((el,j)=>toggle(el,j===key))
   const id=shot.dataset.id
   const e=examples[id]
   hero.href=key===1?base:links.price.split('#')[0]+'#service-'+e.sid
   if(key!==1)keepService(e.sid,e.variant)
   const opt=serviceMap[e.sid]?.options.filter(x=>x[2]).map(x=>Number.parseInt(x[1].replace(/\D/g,''),10)).filter(Number.isFinite)||[]
   $('span',hero).textContent=key===1?initial:(key===0?t('Brows','Брови'):t('Lips','Губы'))+(opt.length?t(' from $',' от $')+Math.min(...opt):'')
  }
  shots.forEach((b,n)=>b.onclick=()=>choose(n))
  thumbs.forEach((b,n)=>b.onclick=()=>choose(n))
  const viewport=matchMedia('(max-width:610px)')
  const adapt=()=>{for(const el of shots){el.tabIndex=viewport.matches?-1:0;el.toggleAttribute('inert',viewport.matches)}}
  adapt();viewport.addEventListener('change',adapt)
  let touchStart=null
  const cinema=$('.cinema')
  cinema.addEventListener('touchstart',e=>{touchStart=e.touches.length===1?e.touches[0]:null},{passive:true})
  cinema.addEventListener('touchend',e=>{
   const t=e.changedTouches[0]
   if(!touchStart||!t||!viewport.matches)return
   const dx=t.clientX-touchStart.clientX
   if(Math.abs(dx)>56&&Math.abs(t.clientY-touchStart.clientY)<39)choose((shots.indexOf($('.still.selected'))+3+(dx<0?1:-1))%3)
   touchStart=null
  })
 }
}

function turnaround(){
 const bar=$('.compact-nav')
 let y=scrollY,dir=0,moving=0
 if(!bar)return
 const reveal=v=>{bar.toggleAttribute('inert',!v);bar.classList.toggle('visible',v)}
 addEventListener('scroll',()=>{
  const next=scrollY,dy=next-y
  y=next
  if(!dy)return
  if(Math.sign(dy)!==dir){dir=Math.sign(dy);moving=0}
  moving+=Math.abs(dy)
  if(next<window.innerHeight*.7||dir>0&&moving>13||Math.abs(dy)>innerHeight*.61){reveal(false);return}
  if(dir<0&&moving>56&&!activeDialog()&&!/^(INPUT|SELECT|TEXTAREA)$/.test(document.activeElement.tagName))reveal(true)
 },{passive:true})
 bar.addEventListener('click',e=>{if(e.target.closest('a,button'))reveal(false)})
 const hide=ev=>{if(ev.target.closest('input,select,textarea'))reveal(false)}
 document.addEventListener('focusin',hide)
}

async function mountsGift(){
 const main=$('[data-front]')
 if(!main)return
 const stage=$('[data-builder]'),modal=$('#unbox')
 const value={amount:'150',theme:0,recipient:'',sender:'',message:''}
 const W=1440,H=884
 const colors=silk?[
  ['#5b4137','#875a40','#342422','#fff4df','#f5d7ae','#f6c995','#513734'],
  ['#fbecdc','#fffbef','#e7c7b5','#602036','#891a33','#ab7e55','#efdacf'],
  ['#443c51','#63586f','#2b2033','#fbf5ff','#e5d6ee','#d7c0e5','#413a51']
 ]:pearl?[
  ['#f3dac5','#fff9e9','#e9c5bf','#612939','#915531','#b98c5b','#f7e6d2'],
  ['#49122a','#95364a','#591228','#ffefdd','#f6cf9d','#f0b987','#621b33'],
  ['#abc1b4','#e8eadb','#8ea89d','#233f34','#585831','#8c6d38','#c9d6bc']
 ]:[
  ['#65000f','#c71425','#810017','#fff0de','#ffc5c2','#ffac9a','#a51021'],
  ['#101014','#383437','#0c0c10','#fff0eb','#f6d4bb','#dbb09c','#211d20'],
  ['#efad9b','#ffd4c1','#e9a8a5','#48020f','#780819','#c23b4c','#fbd0c2']
 ]
 const {accent}=state
 const A=silk?'Papillon':pearl?'Relief':'Film'
 const font=(name,x,w=400)=>w+' '+Math.round(x)+'px '+name+', sans-serif'
 const src=(n)=>new Promise(ok=>{const pic=new Image();pic.onload=()=>ok(pic);pic.onerror=()=>ok(null);pic.src=asset+'media/'+n})
 const files=silk?['silk-word.svg','satin.webp','cuff.webp',...stage?['crepe.webp','dove.webp']:[]]:pearl?['chain.webp','shell.webp','pearl.webp']:stage?['film.webp','chrome.webp','ruby.webp']:['film.webp']
 let art=[]
 let fronts=$$('[data-front]'),backs=$$('[data-back]')
 const f=fronts[0],b=backs[0]
 const basic=[document.fonts.load(font(A,136)),document.fonts.load(font('Papillon',36,500)),document.fonts.load(font('Papillon',32,400))]
 if(pearl)basic.push(document.fonts.load(font('Plume',121)))
 const clean=s=>String(s).replace(/[\u0000-\u001f\u007f]/gu,' ').replace(/\s+/g,' ').trim()
 const personal=()=>clean(value.recipient)||t('For you','Для вас')
 const palettes=()=>colors[value.theme]
 const sample=t('SAMPLE · NO CASH VALUE','ОБРАЗЕЦ · НЕ ДЛЯ ОПЛАТЫ')
 const styletext=t('Gift card','Сертификат')
 function line(g,s,name,size,x,y,max,color,align='left',weight=400,sp=0){
  g.save()
  g.fillStyle=color;g.textAlign=align;g.textBaseline='alphabetic'
  if('letterSpacing'in g)g.letterSpacing=sp+'px'
  g.font=font(name,size,weight)
  while(size>16&&g.measureText(s).width>max){size--;g.font=font(name,size,weight)}
  g.fillText(s,x,y,max);g.restore()
 }
 function picture(g,p,x,y,w,angle=0,dx=0,dy=0,soft=0){
  if(!p)return
  const hh=w*p.naturalHeight/p.naturalWidth
  g.save();g.translate(x+w/2,y+hh/2);g.rotate(angle)
  if(soft){g.shadowOffsetX=dx;g.shadowOffsetY=dy;g.shadowBlur=soft;g.shadowColor='#1e05066e'}
  g.drawImage(p,-w/2,-hh/2,w,hh);g.restore()
 }
 function bevel(g,reverse=false){
  const [a,b,c,d,e,f,h]=palettes()
  g.save();const mat=g.createLinearGradient(0,0,W,H)
  mat.addColorStop(0,a);mat.addColorStop(.48,reverse?h:b);mat.addColorStop(1,c);g.fillStyle=mat;g.fillRect(0,0,W,H)
  const polish=g.createLinearGradient(125,-300,W-40,H+280)
  for(const [j,color] of [[0,'#fff8ee35'],[.25,'#fff9ff00'],[.45,'#fff8ec0c'],[.62,'#fff8ec00'],[.85,'#51100b13'],[1,'#fffae92a']])polish.addColorStop(j,color)
  g.fillStyle=polish;g.fillRect(0,0,W,H)
  g.save();g.globalAlpha=reverse?.22:.38;g.lineWidth=1.4;g.strokeStyle=f
  if(silk){
   const shimmer=g.createLinearGradient(650,77,1300,H)
   shimmer.addColorStop(0,f);shimmer.addColorStop(.5,'#ffffff15');shimmer.addColorStop(1,e)
   g.strokeStyle=shimmer;g.globalAlpha=reverse?.13:.28
   for(let j=0;j<84;j++){
    g.beginPath();g.moveTo(-20,655+j*4)
    g.bezierCurveTo(800,907-j*.73,1042,246+j*4,1055+j*6,-72)
    g.stroke()
   }
  }else if(pearl){
   g.translate(1190,reverse?742:476);g.rotate(.77)
   for(let j=0;j<68;j++){
    g.beginPath();g.ellipse(0,0,541+8*Math.sin(j*.09),315+j*1.9,.035*j,0,Math.PI*2);g.stroke()
   }
  }else{
   g.translate(1170,481)
   for(let j=0;j<46;j++){
    g.beginPath()
    g.moveTo(-425+j*10,500)
    g.bezierCurveTo(250+j*3,103,-451+j*10,-111,291+j*7,-594)
    g.stroke()
   }
  }
  g.restore()
  if(silk){g.strokeStyle=f+'7d';g.lineWidth=1.55;g.beginPath();g.roundRect(21,21,W-42,H-42,30);g.stroke()}
  else if(pearl){g.strokeStyle=f;g.lineWidth=1.2;g.beginPath();g.roundRect(23,23,W-46,H-46,38);g.stroke()}
  else{
   const p=1310
   g.strokeStyle=e;g.lineWidth=1.6;g.setLineDash([9,10])
   g.beginPath();g.moveTo(p,5);g.lineTo(p,H-5);g.stroke()
   g.setLineDash([]);g.translate(1395,H/2);g.rotate(-Math.PI/2)
   line(g,'SHAKHIDA KARIMOVA   /   NEW YORK',A,43,0,0,761,e,'center',400,3)
  }
  g.restore()
 }
 function rim(g){
  const [a,b,c,d,e,f]=palettes()
  if(silk){
   if(art[0]){
    const lock=document.createElement('canvas')
    lock.width=802;lock.height=168
    const cx=lock.getContext('2d')
    cx.drawImage(art[0],0,0,802,168)
    cx.globalCompositeOperation='source-in';cx.fillStyle=d;cx.fillRect(0,0,802,168)
    g.drawImage(lock,80,71,371,78)
   }else line(g,'Shakhida',A,72,78,135,360,d)
   line(g,'K A R I M O V A',A,19,83,188,380,d,'left',500,4)
   line(g,'BROOKLYN, NY',A,24,82,809,291,e,'left',500,3.1)
   line(g,sample,A,24,914,809,550,d,'right',500,1.5)
  }else if(pearl){
   line(g,'Shakhida',A,75,75,122,450,d,'left',400,-2)
   line(g,'K A R I M O V A','Papillon',19,142,163,307,d,'left',500,4)
   line(g,'BROOKLYN, NY','Papillon',21,80,805,289,e,'left',500,4)
   line(g,sample,'Papillon',24,W-80,805,560,d,'right',500,2.45)
  }else{
   line(g,'SHAKHIDA KARIMOVA',A,66,65,104,846,d,'left',400,-1.5)
   line(g,sample,'Papillon',24,69,817,660,d,'left',500,2)
   line(g,'NYC','Papillon',27,1248,817,220,d,'right',500,3.4)
  }
 }
 function front(g){
  const [a,b,c,d,e,f]=palettes()
  bevel(g)
  if(silk){
   g.save()
   g.globalAlpha=.92
   const silkband=g.createLinearGradient(978,0,1208,6)
   const hues=value.theme===1?['#51162d','#b33c4e','#d8727c','#972139','#631432']:value.theme===2?['#7c6986','#b4a8ba','#ebdeeb','#ab9bb3','#85788f']:['#a47d54','#e4c391','#f6e5c6','#e8c797','#98724e']
   hues.forEach((h,n)=>silkband.addColorStop(n*.25,h))
   g.fillStyle=silkband;g.shadowBlur=22;g.shadowColor='#0d01054c';g.fillRect(978,-3,231,H+8)
   g.restore()
   picture(g,art[[1,3,4][value.theme]],736,87,697,-.075,8,19,32)
   line(g,styletext,A,80,77,334,668,d,'left',400,-3.5)
   line(g,'$'+value.amount,A,211,67,553,718,d,'left',400,-9)
   line(g,personal(),A,50,83,687,725,d,'left',400,-1.2)
  }else if(pearl){
   picture(g,art[0],720,6,784,-.78,0,9,11)
   picture(g,art[1],795,109,609,.28,5,23,27)
   picture(g,art[2],1042,633,78,0,7,11,12)
   picture(g,art[2],995,680,39,0,3,7,5)
   line(g,styletext,'Plume',98,77,317,770,d,'left',400,-1.3)
   line(g,'$'+value.amount,A,240,71,548,755,d,'left',400,-5)
   line(g,personal(),'Papillon',47,81,681,681,d)
  }else{
   picture(g,art[value.theme],697,46,651,.29,4,18,38)
   line(g,styletext.toUpperCase(),A,93,66,273,702,d,'left',400,-2)
   line(g,'$'+value.amount,A,317,54,554,661,d,'left',400,-6)
   line(g,personal(),'Papillon',49,71,701,649,d,'left',500)
  }
  rim(g)
 }
 function wrap(g,text,width){
  const list=[]
  let part=''
  for(const word of clean(text).split(' ')){
   let next=[part,word].filter(Boolean).join(' ')
   if(g.measureText(next).width<=width){part=next;continue}
   if(part)list.push(part)
   part=''
   for(const c of word){
    if(g.measureText(part+c).width>width){list.push(part);part=''}
    part+=c
   }
  }
  if(part)list.push(part)
  return list
 }
 function back(g){
  const [a,b,c,d,e,f]=palettes()
  bevel(g,true)
  const limit=pearl?960:904
  const x=pearl?84:69
  line(g,personal(),silk?A:pearl?'Plume':'Film',silk?92:pearl?110:120,x,silk?304:pearl?305:253,limit,d)
  const greeting=clean(value.message)||t('A little time just for you.','Немного времени только для вас.')
  let size=58,ls=[]
  while(size>=24){g.font=font('Papillon',size);ls=wrap(g,greeting,limit);if(ls.length*size*1.27<=309)break;size--}
  const y=silk?382:pearl?371:329
  ls.forEach((l,j)=>line(g,l,'Papillon',size,x,y+j*size*1.27,limit,d))
  const signature=clean(value.sender)
  if(signature)line(g,(/^(от|from)\s/iu.test(signature)?'':t('From ','От '))+signature,'Papillon',46,x,715,limit,d,'left',500)
  if(silk)picture(g,art[2],1114,310,210,-.14,7,18,30)
  else if(pearl)picture(g,art[1],1074,316,310,-.14,6,14,18)
  else picture(g,art[value.theme],1031,294,279,.26,3,12,17)
  rim(g)
 }
 function paint(){
  for(const [arr,fn] of [[fronts,front],[backs,back]]){
   const g=arr[0].getContext('2d')
   fn(g)
   for(const el of arr.slice(1))el.getContext('2d').drawImage(arr[0],0,0)
  }
 }
 let raf=0
 const redraw=()=>{cancelAnimationFrame(raf);raf=requestAnimationFrame(paint)}
 const assetsReady=Promise.all([Promise.allSettled(basic),Promise.all(files.map(src))]).then(([,images])=>{art=images;paint();main.dataset.ready='1'})
 if(!stage)return
 let step=0,turned=false,manual=false
 const sum=$('#sum'),sel=$('[name="by-price"]')
 const counts=$$('[data-amount]',stage)
 const amountButtons=()=>counts.forEach(el=>toggle(el,el.dataset.amount===value.amount&&!manual))
 const err=$('#sum-error',stage)
 const valid=()=>!manual||/^\d{1,4}$/.test(sum.value.trim())&&+sum.value>=25&&+sum.value<=2000
 function validate(){
  const v=valid()
  err.hidden=v
  sum.setAttribute('aria-invalid',String(!v))
  if(!v){sum.focus();return false}
  return true
 }
 const defaultPrice=()=>{if(!manual)return;manual=false;sum.value='';validate()}
 for(const button of counts)button.onclick=()=>{
  defaultPrice();sel.value='';value.amount=button.dataset.amount;amountButtons();redraw()
 }
 sum.oninput=()=>{
  manual=true;sel.value='';amountButtons()
  const ok=valid()
  if(ok){value.amount=String(+sum.value);redraw()}
  err.hidden=ok||sum.value.length<3
  sum.setAttribute('aria-invalid',String(!ok))
 }
 sum.onblur=()=>{if(manual&&!sum.value.trim()){manual=false;amountButtons();validate()}}
 const choices=[]
 for(const [id,s] of Object.entries(serviceMap)){
  if(s.query)continue
  for(const [nm,v] of s.options){
   if(!/^\$\d+$/.test(v))continue
   choices.push({amount:v.slice(1),name:s.title+(s.options.length>1?' · '+nm:'')+' · '+v})
  }
 }
 choices.sort((x,y)=>Number(x.amount)-Number(y.amount))
 for(const [n,opt] of choices.entries())sel.add(new Option(opt.name,String(n)))
 sel.onchange=()=>{
  if(sel.value==='')return
  const v=choices[Number(sel.value)]
  if(!v)return
  defaultPrice()
  value.amount=v.amount;sum.value=counts.some(el=>el.dataset.amount===v.amount)?'':v.amount
  manual=!!sum.value;validate();amountButtons();redraw()
 }
 for(const b of $$('[data-color]',stage))b.onclick=()=>{
  value.theme=Number(b.dataset.color)
  for(const el of $$('[data-color]',stage))toggle(el,el===b)
  flip(false);redraw()
 }
 const fields={recipient:$('[name=recipient]',stage),sender:$('[name=sender]',stage),message:$('[name=wish]',stage)}
 function flip(v){
  turned=v
  $('.gift-visual .gift-preview').classList.toggle('reverse',v)
  $('.flip-text span').textContent=v?t('See front','Лицевая сторона'):t('See back','Посмотреть оборот')
 }
 for(const b of $$('[data-flip]'))b.onclick=()=>flip(!turned)
 for(const [k,el] of Object.entries(fields)){
  el.oninput=()=>{value[k]=el.value;flip(true);$('[data-remaining]').textContent=value.message.length+' / 200';redraw()}
 }
 for(const b of $$('[data-wish]'))b.onclick=()=>{
  const text=[t('Happy birthday! I hope you get a little time just for yourself today.','С днём рождения! Пусть в этот день найдётся время только для тебя.'),t('With love, for a quiet moment just for you.','С любовью. Пусть это будет маленький подарок только для тебя.'),t('Thank you for always being there for me.','Спасибо, что всегда рядом!')][+b.dataset.wish]
  fields.message.value=text;fields.message.oninput()
 }
 function go(n){
  if(n<0||n>2||n>step&&!validate())return
  step=n;flip(n===1)
  for(const el of $$('[data-step]',stage))el.hidden=Number(el.dataset.step)!==n
  for(const el of $$('[data-to-step]',stage)){
   const on=Number(el.dataset.toStep)===n
   el.disabled=on
   if(on)el.setAttribute('aria-current','step');else el.removeAttribute('aria-current')
  }
  const details=['$'+value.amount,$('[data-color="'+value.theme+'"]').textContent,personal()]
  for(const btn of $$('[data-change]'))$('b',btn).textContent=details[+btn.dataset.change]
  $('[data-gift-ask]').href=whatsapp+'?text='+encodeURIComponent(t('Hi Shakhida, is it possible to purchase a $'+value.amount+' gift card?','Шахида, здравствуйте! Подскажите, можно ли купить подарочный сертификат на $'+value.amount+' и на каких условиях?'))
  if(window.innerWidth<=850)jumpTo(stage)
  else if($('.gift-panel').getBoundingClientRect().top<0)jumpTo($('.paper-theatre'))
 }
 $$('[data-continue]',stage).forEach(el=>el.onclick=()=>go(step+1))
 $$('[data-previous]',stage).forEach(el=>el.onclick=()=>go(step-1))
 $$('[data-to-step]',stage).forEach(el=>el.onclick=()=>go(+el.dataset.toStep))
 $$('[data-change]',stage).forEach(el=>el.onclick=()=>go(+el.dataset.change===2?1:0))
 const target=$('.unfold-button')
 if(matchMedia('(hover:hover)').matches&&!reduced.matches){
  target.addEventListener('pointermove',ev=>{
   const r=target.getBoundingClientRect()
   const x=(ev.clientX-r.left)/r.width,y=(ev.clientY-r.top)/r.height
   target.style.setProperty('--turn',((x-.5)*17)+'deg')
   target.style.setProperty('--pitch',((.5-y)*17)+'deg')
   target.style.setProperty('--glow',Math.round(x*100)+'%')
  })
  target.addEventListener('pointerleave',()=>{for(const v of ['--turn','--pitch','--glow'])target.style.removeProperty(v)})
 }
 function replay(){
  modal.classList.remove('rolling');$('.gift-preview',modal).classList.remove('reverse')
  void modal.offsetHeight
  modal.classList.add('rolling')
 }
 $('[data-cinema]').onclick=async()=>{
  await assetsReady
  if(!modal.open)modal.showModal()
  replay()
 }
 $('[data-replay]').onclick=replay
 $('[data-show-flip]').onclick=()=>$('.gift-preview',modal).classList.toggle('reverse')
 for(const b of $$('[data-download]'))b.addEventListener('click',async()=>{
  if(b.disabled)return
  b.disabled=true
  try{
   await assetsReady;paint()
   const sheet=document.createElement('canvas')
   sheet.width=W+160;sheet.height=H*2+290
   const g=sheet.getContext('2d')
   g.fillStyle=silk?'#f6efe4':pearl?'#f7eee6':'#310510'
   g.fillRect(0,0,sheet.width,sheet.height)
   for(const [j,el] of [f,backs[0]].entries()){
    const y=80+j*(H+48)
    g.save();g.beginPath();g.roundRect(80,y,W,H,silk?39:pearl?50:16);g.clip();g.drawImage(el,80,y);g.restore()
   }
   line(g,sample+'   ·   Shakhida Karimova','Papillon',30,sheet.width/2,sheet.height-85,sheet.width-150,silk?'#342623':pearl?'#622332':'#f1d0c4','center',500,1)
   await downloadSheet(sheet,'Shakhida-Karimova-'+kind+'-sample.png')
  }catch(e){notice(t('Could not save. Open the online preview or take a screenshot.','Не удалось сохранить. Откройте онлайн-версию или сделайте снимок экрана.'))}
  finally{b.disabled=false}
 })
}

function prepareMessage(trigger){
 const field=$('[data-topic-service]'),question=$('[data-topic-intent]')
 const inline=trigger.hasAttribute('data-intent')&&field&&question
 const key=inline?field.value:currentPrice
 const s=itemKeys.includes(key)?serviceMap[key]:null
 const name=s?s.title:''
 const subject=s?(t(' about ',' по услуге «')+name+(ru?'»':'')):''
 const requests={
  price:t('Could you tell me the price and what’s included?','Подскажите, пожалуйста, сколько стоит процедура и что в неё входит?'),
  time:t('When is your next opening?','Подскажите, пожалуйста, когда есть свободное время?'),
  offer:t('Are there any special offers at the moment?','Есть ли сейчас спецпредложения?'),
  visit:t('How does a first visit work?','Подскажите, пожалуйста, как проходит первый визит?')
 }
 const ask=inline?requests[question.value]:s?t('Could we discuss this before I book?','Можно кое-что уточнить до записи?'):t('I’d like to ask about a consultation.','Хочу узнать насчёт консультации.')
 const salutation=t('Hi Shakhida!','Шахида, здравствуйте!')
 const start=s?t(' I have a question'+subject+'.',' У меня вопрос'+subject+'.'):inline?t(' I’m still choosing a treatment.',' Пока не знаю, какую процедуру выбрать.'):''
 const text=salutation+start+' '+ask
 const mail=$('[data-send-mail]')
 mail.href=mail.getAttribute('href').split('?')[0]+'?subject='+encodeURIComponent(name||t('Consultation','Консультация'))+'&body='+encodeURIComponent(text)
 $('[data-note-body]').textContent=text
 $('[data-send-wa]').href=whatsapp+'?text='+encodeURIComponent(text)
}
function silkUi(){
 const area=$('[data-price-fold]')
 if(!area)return
 const field=$('#service-search',area),clear=$('[data-clear]',area),empty=$('.silk-empty',area),counter=$('output',area)
 const branches=$$('[data-branch]',area),lines=$$('[data-service]',area),select=$('[data-topic-service]')
 const plain=txt=>txt.trim().toLowerCase().replaceAll('ё','е').replace(/[^\p{L}\p{N}]+/gu,' ').trim()
 const findMap=lines.map(line=>[line,plain(line.dataset.keywords+' '+line.querySelector('.fee').textContent)])
 let searching=false
 const search=(term)=>{
  const pattern=plain(term)
  const bits=pattern.split(' ')
  let n=0
  for(const [el,words] of findMap){
   const matches=bits.every(b=>words.includes(b))
   el.hidden=!matches
   el.open=false
   if(matches)n++
  }
  counter.hidden=!pattern
  counter.textContent=pattern?t('Found: ','Найдено · ')+n:''
  clear.hidden=!term
  empty.hidden=!!n
  searching=!!pattern
  for(const b of branches){
   b.hidden=!$('[data-service]:not([hidden])',b)
   b.open=!!pattern&&!b.hidden
  }
  area.classList.toggle('searching',searching)
  if(!pattern)currentGroup='pmu'
 }
 field.oninput=()=>{search(field.value);putHash('prices')}
 clear.onclick=()=>{field.value='';search('');field.focus({preventScroll:true})}
 function openLine(key){
  const line=lines.find(e=>e.id===key)
  const target=line?.closest('[data-branch]')||branches.find(e=>e.id===key)
  if(!target)return false
  field.value='';search('')
  target.open=true
  if(line)line.open=true
  currentGroup=target.dataset.branch
  putHash(key)
  requestAnimationFrame(()=>jumpTo(line||target))
  return true
 }
 for(const b of branches){
  $('summary',b).addEventListener('click',ev=>{
   if(searching)return
   ev.preventDefault()
   if(b.open){
    b.open=false;putHash('prices')
    return
   }
   openLine(b.id)
  })
 }
 for(const line of lines){
  $('summary',line).addEventListener('click',()=>{
   if(line.open&&!searching)putHash(line.closest('[data-branch]').id)
  })
  line.addEventListener('toggle',()=>{
   if(!line.open||line.hidden)return
   for(const el of lines)if(el!==line)el.open=false
   keepService(line.dataset.service)
   select.value=currentPrice
   currentGroup=line.closest('[data-branch]').id
   if(!searching)putHash(line.id)
   requestAnimationFrame(()=>{
    const r=line.getBoundingClientRect()
    if(r.top<15||r.bottom>innerHeight*.97)jumpTo(line)
   })
  })
 }
 if(currentPrice)select.value=currentPrice
 select.onchange=()=>{if(itemKeys.includes(select.value))keepService(select.value)}
 const hashRoute=()=>{if(cats.includes(hint())||hint().startsWith('service-'))openLine(hint())}
 hashRoute()
 addEventListener('hashchange',hashRoute)
 document.addEventListener('click',ev=>{
  const link=ev.target.closest('a[href^="#"]')
  if(!link||ev.defaultPrevented||ev.ctrlKey||ev.metaKey||ev.shiftKey||ev.altKey)return
  const key=link.hash.slice(1)
  if(cats.includes(key)||key.startsWith('service-')){
   if(!branches.some(b=>b.id===key)&&!lines.some(row=>row.id===key))return
   ev.preventDefault()
   if(key!==hint())putHash(key,false)
   openLine(key)
  }
 })
 const rail=$('[data-hscroll]'),figures=$$('figure',rail),label=$('[data-sc-position]')
 function step(){return figures[1].offsetLeft-figures[0].offsetLeft}
 const atEnd=()=>Math.abs(rail.scrollWidth-rail.clientWidth-rail.scrollLeft)<3
 const pos=()=>Math.round(rail.scrollLeft/step())
 function page(){
  const left=pos()
  const count=Math.max(1,Math.round(rail.clientWidth/step()))
  const last=Math.min(figures.length,left+count)
  label.textContent=(left+1)+(last>left+1?'–'+last:'')+' / '+figures.length
 }
 const shift=delta=>{
  const x=atEnd()&&delta>0?0:(rail.scrollLeft<3&&delta<0)?rail.scrollWidth:Math.max(0,(pos()+delta)*step())
  rail.scrollTo({left:x,behavior:reduced.matches?'instant':'smooth'})
 }
 for(const btn of $$('[data-sc-move]'))btn.onclick=()=>shift(+btn.dataset.scMove)
 rail.addEventListener('scroll',page,{passive:true})
 addEventListener('resize',page)
 rail.onkeydown=ev=>{
  if(ev.key==='ArrowRight'||ev.key==='ArrowLeft'){
   ev.preventDefault();ev.stopPropagation();shift(ev.key==='ArrowLeft'?-1:1)
  }
 }
 page()
}

if(silk)silkUi()
directory();appointment();popups();words();collections();photoClass();cover();mountsGift()
if(location.protocol==='file:'){
 document.addEventListener('click',e=>{
  const anchor=e.target.closest('a[href]')
  if(!anchor||anchor.getAttribute('href').startsWith('#'))return
  const route=new URL(anchor.href)
  if(route.protocol!=='file:'||!route.pathname.endsWith('/'))return
  route.pathname+='index.html';anchor.href=route.href
 })
}
window.addEventListener('pageshow',ev=>{if(ev.persisted){const last=getSaved('service','','sessionStorage');if(itemKeys.includes(last))keepService(last,getSaved('technique',0,'sessionStorage'))}})
turnaround()

})();
