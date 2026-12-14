const ntConnection={endpoint:'',assistant:'NataliaTrusAdminBot'}
const reportService='https://functions.yandexcloud.net/d4ejd5v4ifa6u99g7uba'
// Continue to the studio's direct chat until both recipients have activated reports.
async function connectReports(){
 if(ntConnection.endpoint||location.origin!=='https://pikold.github.io')return
 try{
  const r=await fetch(reportService+'?route=ready',{cache:'no-store',signal:AbortSignal.timeout(6500)})
  if(r.ok&&(await r.json()).ready===true)ntConnection.endpoint=reportService
 }catch{}
}
connectReports()
function installAssistant(){
 if(!ntConnection.assistant)return
 for(const panel of document.querySelectorAll('#page .contacts>div:first-child')){
  if(panel.querySelector('.nt-chat'))continue
  panel.insertAdjacentHTML('beforeend',link('https://t.me/'+ntConnection.assistant+'?start=site','Спросить у администратора','line nt-chat'))
 }
}
function requestForm(event,order,summary){
 if(!ntConnection.endpoint||event.ctrlKey||event.metaKey)return
 event.preventDefault()
 event.stopPropagation()
 const parent=event.currentTarget.closest('dialog')
 const fallback=event.currentTarget.href
 const d=document.createElement('dialog')
 d.className='nt-lead'
 d.setAttribute('aria-label','Заявка в студию')
 d.innerHTML=`<div><button type="button" class="pass-x" aria-label="Закрыть">${ntIcon('close')}</button>
 <div class="pass-eyebrow">Natalia Trus Studio</div>
 <h3>${order.kind==='gift'?'Заказать сертификат':'Получить предложение'}</h3>
 <p class="nt-summary"></p>
 <form><label>Телефон или ник в Telegram<input name="contact" required maxlength="40" autocomplete="off" placeholder="+7 или @username"></label>
 <label class="nt-consent"><input type="checkbox" required> Разрешаю передать данные заявки Наталье и администратору сайта через Telegram для связи со мной.</label>
 <button type="submit" class="btn">Отправить заявку</button><p role="status"></p></form>
 <a class="line" target="_blank" rel="noopener">Написать напрямую</a></div>`
 document.body.append(d)
 d.querySelector('a').href=fallback
 d.querySelector('.nt-summary').textContent=summary
 d.querySelector('.pass-x').onclick=()=>d.close()
 d.onclick=e=>{e.stopPropagation();if(e.target===d)d.close()}
 d.onclose=()=>d.remove()
 const form=d.querySelector('form'),status=d.querySelector('[role=status]'),submit=form.querySelector('button')
 const request=Array.from(crypto.getRandomValues(new Uint8Array(16)),x=>x.toString(16).padStart(2,'0')).join('')
 form.onsubmit=async e=>{
  e.preventDefault()
  if(submit.disabled)return
  const contact=form.elements.contact.value.trim()
  if(!/^@[a-zA-Z]\w{3,30}[a-zA-Z0-9]$/.test(contact)&&!/^(?:\+7|8)\d{10}$/.test(contact.replace(/[ ()-]/g,''))){
   status.textContent='Введите @username или номер телефона с +7 или 8.';return
  }
  submit.disabled=true;status.textContent='Отправляем…'
  try{
   const r=await fetch(ntConnection.endpoint===reportService?reportService+'?route=request':ntConnection.endpoint+'/request',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({...order,contact,request,consent:true}),signal:AbortSignal.timeout(10000)})
   if(!r.ok)throw Error()
   const data=await r.json()
   if(!data.reference)throw Error()
   form.replaceChildren(status)
   status.textContent='Заявка № '+data.reference+' принята. '+(order.kind==='gift'?'Оплату и отправку сертификата согласуйте с Натальей.':'Выберите время и подтвердите запись в YCLIENTS.')
   if(order.kind!=='gift')form.insertAdjacentHTML('beforeend',book())
   parent?.close()
  }catch{
   submit.disabled=false;status.textContent='Не удалось подтвердить отправку. Повторите попытку или напишите Наталье напрямую.'
  }
 }
 d.showModal()
}

function initOffer(form,dialog,selection){
 const {name,phone,email}=form.elements
 const send=form.querySelector('[type=submit]'),notice=form.querySelector('[role=status]')
 const rid=Array.from(crypto.getRandomValues(new Uint8Array(16)),x=>x.toString(16).padStart(2,'0')).join('')
 form.oninput=e=>{e.target.setCustomValidity?.('');notice.textContent=''}
 function fail(el,text){el.setCustomValidity(text);el.reportValidity()}
 form.onsubmit=async e=>{
  e.preventDefault()
  if(send.disabled)return
  const person=name.value.trim(),number=phone.value.replace(/[ ()-]/g,''),address=email.value.trim()
  if(person.length<2||!/^\p{L}[\p{L} .’'-]*$/u.test(person))return fail(name,'Укажите имя буквами.')
  if(!/^(?:\+?7|8)\d{10}$/.test(number))return fail(phone,'Укажите номер с +7 или 8 и десятью цифрами.')
  if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(address)||address.includes('..'))return fail(email,'Проверьте адрес электронной почты.')
  const {order,details}=selection()
  const payload={...order,phone:'+7'+number.slice(-10),name:person,email:address,request:rid,consent:true}
  const controls=dialog.querySelectorAll('.nt-offer input,.pass-request,[data-deal],#pass-zone')
  controls.forEach(el=>el.disabled=true)
  notice.textContent='Отправляем…'
  try{
   const url=ntConnection.endpoint&&ntConnection.endpoint!==reportService?ntConnection.endpoint+'/request':reportService+'?route=request'
   const r=await fetch(url,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload),signal:AbortSignal.timeout(15000)})
   if(!r.ok)throw Error(r.status)
   const data=await r.json()
   if(!data.reference)throw Error()
   form.reset()
   showOfferDraft(dialog,data.reference,person,details)
  }catch(err){
   controls.forEach(el=>el.disabled=false)
   notice.textContent=err.message==='429'?'Слишком много попыток. Напишите Наталье напрямую.':'Не удалось подтвердить отправку. Попробуйте ещё раз или напишите Наталье.'
  }
 }
}

function showOfferDraft(dialog,reference,person,details){
 const message='Наталья, здравствуйте! Меня зовут '+person+'.\n\n'+details+'\n\nЗаявка № '+reference
 const area=dialog.querySelector('.pass-body')
 area.classList.add('nt-followup')
 area.innerHTML=`<div class="pass-eyebrow" role="status"></div>
  <h2 id="pass-title" tabindex="-1">Запись на визит</h2>
  <p class="pass-copy">Время пока не забронировано. В календаре укажите дату, время и услугу, затем подтвердите запись.</p>
  ${book()}
  <details class="nt-questions"><summary>Задать вопрос Наталье</summary>
  <div class="nt-draft"><p></p><button type="button">${ntIcon('copy')}<span aria-live="polite">Скопировать текст</span></button></div>
  <div class="nt-channels">
   <a target="_blank" rel="noopener noreferrer" class="nt-tg">${ntIcon('send')}Telegram</a>
   <a target="_blank" rel="noopener noreferrer" class="nt-wa"><svg class="ui-icon" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M3.6 17A9.7 9.7 0 1 1 7 20.4L2 22Z"/><path fill="currentColor" stroke="none" d="M8.4 6.6q.7-.3 1 .4l1 2.2q.2.5-.7 1.5-.3.3.1.9 1.2 1.9 3.3 2.7.5.2 1-.5l.6-.8q.3-.4.9-.1l2 1q.6.2.3 1.3-.6 2.3-3.4 1.7-4.7-1.1-7.1-5.4Q5.7 8.3 8.4 6.6Z"/></svg>WhatsApp</a>
  </div>
  </details>
  <button type="button" class="nt-finish">Закрыть</button>`
 area.querySelector('.pass-eyebrow').textContent='Заявка № '+reference+' сохранена'
 const preview=area.querySelector('.nt-draft p')
 preview.textContent=message
 const copy=area.querySelector('.nt-draft button')
 copy.onclick=async()=>{
  try{
   await navigator.clipboard.writeText(message)
   copy.querySelector('span').textContent='Текст скопирован'
  }catch{
   const range=document.createRange(),selection=window.getSelection()
   range.selectNodeContents(preview)
   selection.removeAllRanges()
   selection.addRange(range)
   copy.querySelector('span').textContent='Скопируйте выделенный текст'
  }
 }
 const encoded=encodeURIComponent(message)
 area.querySelector('.nt-tg').href='https://t.me/trusnatalya?text='+encoded
 area.querySelector('.nt-wa').href='https://wa.me/79671252508?text='+encoded
 area.querySelector('.nt-finish').onclick=()=>dialog.close()
 dialog.addEventListener('close',()=>dialog.remove(),{once:true})
 area.querySelector('h2').focus({preventScroll:true})
 dialog.scrollTop=0
}
