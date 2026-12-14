// Public site only knows the gateway URL. No credentials or personal history in storage.
(()=>{
 const gateway='https://functions.yandexcloud.net/d4efe8lvitn7trmqjnr3'
 const opener=document.createElement('button')
 opener.id='nt-ask'
 opener.setAttribute('aria-haspopup','dialog')
 opener.setAttribute('aria-label','Спросить у администратора')
 opener.innerHTML='<svg width="25" height="25" viewBox="0 0 28 28" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-width="1.7" aria-hidden="true"><path d="M23 14a10 10 0 0 1-13.8 9.3L4 25l1.6-5.1A10 10 0 0 1 15.5 4"/><path d="M21 1c0 5-2 7-6 7 4 0 6 2 6 6 0-4 2-6 6-6-4 0-6-2-6-7Z"/><path stroke-linecap="round" d="M10 14h5m-5 4h7"/></svg><span>Спросить у администратора</span>'
 const panel=document.createElement('dialog')
 panel.id='nt-assistant'
 panel.setAttribute('aria-label','ИИ-администратор Natalia Trus Studio')
 panel.innerHTML=`<div class="ai-window">
 <div class="ai-head"><img src="nt.svg?v=25" alt=""><div>Администратор<small>Natalia Trus Studio</small></div>
 <button class="ai-new" title="Очистить диалог" aria-label="Очистить диалог">${ntIcon('flip')}</button>
 <button class="ai-close" autofocus aria-label="Закрыть чат">${ntIcon('close')}</button></div>
 <div class="ai-log" role="log" aria-live="polite"></div>
 <div class="ai-write"><form><textarea rows="1" aria-label="Ваш вопрос" placeholder="Задайте вопрос…" maxlength="600" required></textarea>
 <button type="submit" aria-label="Отправить">${ntIcon('send')}</button></form>
 <small>Отвечает Alice AI. Не указывайте личные и медицинские данные.</small></div>
 </div>`
 document.body.append(opener,panel)
 const el=s=>panel.querySelector(s)
 const log=el('.ai-log'),form=el('form'),input=el('textarea'),send=el('[type=submit]')
 let context=[],pending=null,lastTime=0
 function msg(text,kind=''){
  const box=document.createElement('div')
  box.className='ai-bubble '+kind;box.textContent=text;log.append(box)
  return box
 }
 function addLink(box,title,url){
  const a=document.createElement('a');a.textContent=title;a.href=url
  if(url.startsWith('#/')){a.onclick=()=>panel.close();box.append(a);localLinks(box)}
  else {a.rel='noopener';a.target='_blank';box.append(a)}
 }
 function start(){
  pending?.abort();pending=null;send.disabled=false;context=[]
  log.replaceChildren();input.value='';input.style.height=''
  const welcome=msg('Здравствуйте! Я ИИ-помощник Натальи. Подскажу цены и помогу выбрать процедуру. Для записи сразу откройте календарь.')
  addLink(welcome,bookLabel,yc)
  const prompts=document.createElement('div')
  prompts.className='ai-prompts'
  for(const [title,q] of [['Первый визит','Впервые хочу попробовать лазер. С чего начать?'],['Сравнить цены','Сколько стоят подмышки по классике, методу «5 сеансов» и воском?'],['Сертификат','Как подарить электронный сертификат?']]){
   const b=document.createElement('button')
   b.type='button';b.textContent=title;b.onclick=()=>ask(q);prompts.append(b)
  }
  log.append(prompts)
  const connect=document.createElement('div');connect.className='ai-contact'
  if(ntConnection.assistant)addLink(connect,'Администратор в Telegram','https://t.me/'+ntConnection.assistant+'?start=site')
  addLink(connect,'Написать Наталье',tg('У меня вопрос о визите.'))
  log.append(connect)
 }
 async function ask(text){
  text=text.trim()
  if(!text||pending)return
  if(lastTime&&Date.now()-lastTime>1800000)start()
  lastTime=Date.now()
  el('.ai-prompts')?.remove();el('.ai-contact')?.remove()
  msg(text,'mine')
  input.value='';input.style.height='';send.disabled=true
  const box=msg('Уточняю…','waiting')
  log.scrollTop=log.scrollHeight
  const ctrl=pending=new AbortController(),timer=setTimeout(()=>ctrl.abort(),32000)
  try{
   const r=await fetch(gateway,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({text,context}),signal:ctrl.signal})
   if(!r.ok)throw Error(String(r.status))
   const reply=await r.json()
   if(ctrl!==pending)return
   if(!reply.answer)throw Error()
   box.textContent=reply.answer
   if(reply.turn)context=[...context,reply.turn].slice(-3)
   if(['info','map','book','offers'].includes(reply.action))addLink(box,bookLabel,yc)
   if(reply.action==='offers')addLink(box,'Все предложения','#/predlozheniya')
   if(reply.action==='gift')addLink(box,'Оформить сертификат','#/sertifikat')
   if(reply.action==='map')addLink(box,'Открыть карту',maps)
   if(reply.action==='info'&&get(reply.category))addLink(box,'Цены и подробности','#/uslugi/'+reply.category)
   if(reply.action==='human'||!box.querySelector('a'))addLink(box,'Написать Наталье',tg('У меня вопрос о визите.'))
  }catch(err){
   if(ctrl!==pending)return
   box.textContent=err.message==='429'?'Сейчас достигнут лимит вопросов. Попробуйте позже или напишите Наталье.':'Не получилось получить ответ. Попробуйте ещё раз или напишите Наталье.'
   addLink(box,bookLabel,yc);addLink(box,'Открыть прайс','#/tseny');addLink(box,'Связаться с Натальей',tg('У меня вопрос о визите.'))
  }finally{
   clearTimeout(timer)
   if(ctrl===pending){box.classList.remove('waiting');pending=null;send.disabled=false;log.scrollTop=log.scrollHeight}
  }
 }
 function resize(){
  if(!panel.open||!window.visualViewport)return
  const v=window.visualViewport
  panel.style.setProperty('--chat-height',v.height+'px')
  panel.style.setProperty('--chat-offset',v.offsetTop+'px')
  log.scrollTop=log.scrollHeight
 }
 window.visualViewport?.addEventListener('resize',resize)
 window.visualViewport?.addEventListener('scroll',resize)
 opener.onclick=()=>{
  if(!log.childElementCount||(lastTime&&Date.now()-lastTime>1800000))start()
  panel.showModal();resize()
 }
 el('.ai-close').onclick=()=>panel.close()
 el('.ai-new').onclick=start
 panel.onclick=e=>{if(e.target===panel)panel.close()}
 window.addEventListener('nt-route',()=>panel.close())
 document.addEventListener('click',e=>{if(e.target.closest('[data-ask-nt]'))opener.click()})
 let frame
 function avoidCoveringOffer(){
  frame=0
  const cta=document.querySelector('.silk [data-offer]')
  const box=cta?.getBoundingClientRect()
  document.body.classList.toggle('has-offer-in-view',!!box&&box.bottom>innerHeight-160&&box.top<innerHeight)
 }
 function scheduleCheck(){if(!frame)frame=requestAnimationFrame(avoidCoveringOffer)}
 for(const ev of ['scroll','resize','nt-route'])window.addEventListener(ev,scheduleCheck,{passive:true})
 scheduleCheck()
 input.oninput=()=>{input.style.height='auto';input.style.height=Math.min(input.scrollHeight,105)+'px'}
 input.onkeydown=e=>{if(e.key==='Enter'&&!e.shiftKey&&!e.isComposing){e.preventDefault();ask(input.value)}}
 form.onsubmit=e=>{e.preventDefault();ask(input.value)}
})()
