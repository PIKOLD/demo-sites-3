// Production switches stay off until both report chats have been linked.
const ntConnection={endpoint:'',assistant:''}
function installAssistant(){
 if(!ntConnection.assistant)return
 for(const panel of document.querySelectorAll('#page .contacts>div:first-child,.directory-feature')){
  if(panel.querySelector('.nt-chat'))continue
  panel.insertAdjacentHTML('beforeend',link('https://t.me/'+ntConnection.assistant+'?start=site','Спросить ИИ-администратора','line nt-chat'))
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
   const r=await fetch(ntConnection.endpoint+'/request',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({...order,contact,request,consent:true}),signal:AbortSignal.timeout(10000)})
   if(!r.ok)throw Error()
   const data=await r.json()
   if(!data.reference)throw Error()
   form.replaceChildren(status)
   status.textContent='Заявка № '+data.reference+' принята. '+(order.kind==='gift'?'Оплату и отправку сертификата согласуйте с Натальей.':'Дождитесь ответа Натальи, чтобы согласовать время.')
   parent?.close()
  }catch{
   submit.disabled=false;status.textContent='Не удалось подтвердить отправку. Повторите попытку или напишите Наталье напрямую.'
  }
 }
 d.showModal()
}
