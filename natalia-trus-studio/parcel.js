// Natalia Trus — digital gift
const ntIcon=(name)=>{
 const d={
  arrow:'M4 12h16m-6-6 6 6-6 6',back:'M20 12H4m6-6-6 6 6 6',close:'M5 5l14 14M5 19 19 5',
  flip:'M4 10c2-7 14-7 16 0M16 9l4 1 1-4M20 14c-2 7-14 7-16 0M8 15l-4-1-1 4',
  tick:'M4 12l5 5L20 6',edit:'M3 21l4-1L21 6l-3-3L4 17zm12-15 3 3',
  gift:'M3 9h18v4H3zM5 13v8h14v-8M12 9v12M12 9C-2 7 8-4 12 9zm0 0C26 7 16-4 12 9z',
  send:'M2 11 22 3l-4 18-7-6 6-7-9 6z',copy:'M8 8h13v13H8zM4 16H3V3h13v1'
 }
 return '<svg class="ui-icon" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="'+d[name]+'"/></svg>'
}
const parcel=(()=>{
 const editions=['Коньяк','Жемчуг','Румянец','Полночь']
 const steps=['Дизайн','Номинал','Имена','Пожелание','Проверка']
 const state={design:0,amount:'5000',to:'',from:'',wish:''}
 const notes=['Пусть у тебя всегда будет время на себя. Обнимаю!', 'Спасибо, что ты рядом. Сегодня этот подарок только для тебя.', 'С днём рождения! Пусть каждый день начинается с улыбки.']
 let step=0
 const esc=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
 const value=()=>cash(Number(state.amount)||0)
 const mark='<svg class="monogram" viewBox="0 0 80 80" fill="none" stroke="currentColor" aria-hidden="true"><circle cx="40" cy="40" r="38"/><circle cx="40" cy="40" r="34" stroke-width=".5"/><path d="M16 60h14m-7 0V21l29 39V21M17 21h9l23 31M36 30V20h31v10M45 60h14M20 21l30 40" stroke-width="1.65"/></svg>'
 // Four engraved motifs share a circular foil die.
 const motifs=[
 'M0 0C80-3 85-111 1-157C-70-95-71-32 0 0Z',
 'M0 0Q-41-80 0-179Q112-67 0 0Z',
 'M0 0C132-51-17-220-32-133C-45-74-4-81 0 0Z',
 'M0 0Q-22-70 0-162Q23-70 0 0Z']
 const engraving=n=>'<svg class="etch" viewBox="-185 -185 370 370" fill="none" stroke="currentColor" aria-hidden="true">'+
  Array.from({length:56},(_,i)=>'<path transform="rotate('+(360*i/56)+') scale('+(0.91+0.085*Math.cos(i*Math.PI*[6,8,10,16][n]/56))+')" d="'+motifs[n]+'"/>').join('')+'</svg>'
 const card=()=>`<div class="nt-spin">
 <div class="nt-side face-a"><div class="nt-print">${engraving(state.design)}</div>
 <div class="nt-type"><div class="nt-name">NATALIA TRUS<small>STUDIO</small></div><div class="nt-gold">Подарочный<br>сертификат</div><div class="nt-denom"></div></div>
 ${mark}<div class="nt-glint"></div></div>
 <div class="nt-side face-b">${mark}<b class="nt-to"></b><div class="nt-note"></div><span class="nt-from"></span></div>
 </div>`
 const scene=()=>`<div class="nt-scene" data-edition="${state.design}">
 <div class="nt-shadow"></div>
 <div class="nt-mail"><div class="nt-flap"></div></div>
 <button class="nt-turn" aria-label="Перевернуть сертификат" type="button">${card()}</button>
 <div class="nt-wrap"><div class="nt-pocket"></div><div class="nt-seal">${mark}</div></div>
 </div>`
 const html=()=>`<div class="atelier">
 <div class="nt-veil"></div>
 <div class="nt-top"><a href="#/" class="nt-home">${mark}<span>Natalia Trus<small>STUDIO</small></span></a>
 <h1>Подарочный сертификат</h1>
 <a href="#/" class="nt-exit" aria-label="На главную">${ntIcon('close')}</a></div>
 <div class="nt-body"><div class="nt-display">${scene()}
 <button class="nt-flip" type="button">${ntIcon('flip')}<span>Перевернуть</span></button>
 </div>
 <div class="nt-panel">
 <div class="nt-track" aria-label="Шаги оформления"></div>
 <form id="giftForm"><div id="giftFields"></div>
 <div class="nt-commands"><button type="button" class="nt-prev" aria-label="Предыдущий шаг">${ntIcon('back')}</button>
 <button class="nt-next">Далее ${ntIcon('arrow')}</button>
 <a class="nt-order" target="_blank" rel="noopener">Открыть Telegram ${ntIcon('send')}</a></div>
 <div class="nt-hint"></div><button type="button" data-ask-nt>Задать вопрос ИИ-администратору</button></form></div></div></div>`
 function preview(){
  const root=$('.nt-scene')
  root.dataset.edition=state.design
  $('.nt-denom').textContent=state.amount?value():'—'
  $('.nt-to').textContent=state.to.trim()||(state.from.trim()?'Для вас':'С заботой')
  $('.nt-note').textContent=state.wish.trim()||'Natalia Trus Studio'
  $('.nt-from').textContent=state.from.trim()
  $('.nt-note').classList.toggle('dense',state.wish.length>85)
  $('.face-b').classList.toggle('full-note',state.to.length+state.from.length>32||state.wish.length>100)
 }
 const orderText=()=>['Хочу оформить электронный сертификат Natalia Trus Studio.', 'Дизайн — '+editions[state.design], 'Номинал — '+value(), state.to.trim()&&'Кому — '+state.to.trim(),state.from.trim()&&'От кого — '+state.from.trim(),state.wish.trim()&&'Пожелание — '+state.wish.trim(),'Пришлите сертификат мне в этот чат. Как его оплатить?'].filter(Boolean).join('\n')
 const title=(t)=>'<h2 tabindex="-1">'+t+'</h2>'
 function fields(){
  switch(step){
  case 0:return title('Выберите оформление')+`<div class="nt-styles">${editions.map((e,i)=>`<button type="button" data-style="${i}" aria-pressed="${i===state.design}"><span class="nt-swatch" data-edition="${i}">${engraving(i)}${mark}</span><span>${e}</span>${ntIcon('tick')}</button>`).join('')}</div>`
  case 1:return title('На какую сумму?')+
   '<div class="nt-sums">'+[3000,5000,7000,10000].map(n=>'<button type="button" data-sum="'+n+'" aria-pressed="'+(+state.amount===n)+'">'+cash(n)+'</button>').join('')+'</div>'+
   '<label>Своя сумма, ₽<input name="amount" inputmode="numeric" maxlength="6" value="'+state.amount+'" required pattern="[1-9][0-9]{0,5}" title="Введите сумму от 1 до 999 999 рублей"></label>'
  case 2:return title('Кому подарок?')+`<label>Имя получателя<input name="to" maxlength="30" value="${esc(state.to)}" placeholder="Например, Аня"></label><label>Ваша подпись<input name="from" maxlength="30" value="${esc(state.from)}" placeholder="С любовью, Маша"></label>`
  case 3:return title('Пара тёплых слов')+`<label>Пожелание <output>${state.wish.length} / 140</output><textarea name="wish" rows="3" maxlength="140" placeholder="Напишите своё или выберите подсказку">${esc(state.wish)}</textarea></label><div class="nt-notes">${['С заботой','В благодарность','С днём рождения'].map((n,i)=>'<button type="button" data-note="'+i+'">'+n+'</button>').join('')}</div>`
  case 4:return title('Всё верно?')+'<div class="nt-check">'+[editions[state.design],value(),[state.to,state.from].map(x=>x.trim()).filter(Boolean).join(' · ')||'Без имён',state.wish.trim()||'Без пожелания'].map((v,i)=>'<button type="button" data-step="'+i+'"><small>'+steps[i]+'</small><span>'+esc(v)+'</span>'+ntIcon('edit')+'</button>').join('')+'</div><button class="nt-copy" type="button">'+ntIcon('copy')+' Скопировать заказ</button>'
  }
 }
 function flip(back){
  const el=$('.nt-scene')
  el.classList.toggle('flipped',back)
  $('.nt-flip span').textContent=back?'На лицевую сторону':'Посмотреть оборот'
  $('.face-a').setAttribute('aria-hidden',back)
  $('.face-b').setAttribute('aria-hidden',!back)
 }
 function show(move=false){
  const done=step===4
  $('.nt-panel').dataset.step=step
  $('.nt-track').innerHTML=steps.map((label,i)=>`<button type="button" data-step="${i}" aria-label="${i+1}. ${label}" ${i===step?'aria-current="step"':''} ${i>step?'disabled':''}>0${i+1}<span>${label}</span></button>`).join('')
  $('#giftFields').innerHTML=fields()
  $('.nt-prev').hidden=!step
  $('.nt-next').hidden=done
  $('.nt-order').hidden=!done
  if(done){
   const send=$('.nt-order')
   send.href=tg(orderText())
   send.onclick=e=>requestForm(e,{...state,design:editions[state.design],kind:'gift',amount:Number(state.amount)},'Сертификат «'+editions[state.design]+'» · '+value())
   if(ntConnection.endpoint)send.innerHTML='Заказать сертификат '+ntIcon('send')
  }
  $('.nt-hint').textContent=['Электронный сертификат. Оплату и получение согласуем в Telegram.','Получатель сам выберет процедуру в студии.','Имена появятся на обороте. Можно оставить поля пустыми.','Пожелание можно пропустить.','В Telegram откроется черновик. Отправьте его Наталье, чтобы согласовать оплату и получить сертификат.'][step]
  if(done&&ntConnection.endpoint)$('.nt-hint').textContent='Оставьте контакт для согласования оплаты и получения сертификата.'
  $('.nt-scene').classList.toggle('packed',done)
  preview()
  flip(step===2||step===3)
  if(move){$('#giftFields h2').focus({preventScroll:true});window.scrollTo(0,0)}
 }
 function bind(){
  const form=$('#giftForm'), sceneEl=$('.nt-scene')
  const toggle=()=>flip(!sceneEl.classList.contains('flipped'))
  $('.nt-turn').onclick=$('.nt-flip').onclick=toggle
  if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
   $('.nt-display').onpointermove=e=>{
    if(e.pointerType!=='mouse')return
    const r=sceneEl.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5
    sceneEl.style.setProperty('--rx',-14*y+'deg')
    sceneEl.style.setProperty('--ry',18*x+'deg')
    sceneEl.style.setProperty('--shine',x*85+'%')
   }
   $('.nt-display').onpointerleave=()=>['--rx','--ry','--shine'].forEach(k=>sceneEl.style.removeProperty(k))
  }
  form.oninput=({target:input})=>{
   if(input.name==='amount'){
    input.value=input.value.replace(/[^0-9]/g,'').replace(/^0+/,'')
    all('[data-sum]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.sum===input.value))
   }
   if(input.name==='wish')$('output').textContent=input.value.length+' / 140'
   state[input.name]=input.value
   preview()
   flip(step>=2)
  }
  form.onsubmit=e=>{e.preventDefault();if(step<4){step++;show(true)}}
  $('.nt-panel').onclick=async e=>{
   const b=e.target.closest('button')
   if(!b)return
   const d=b.dataset
   if(b.matches('.nt-prev')||'step'in d){
    if(b.disabled)return
    if(step===1&&!state.amount)state.amount='5000'
    step=b.matches('.nt-prev')?step-1:+d.step
    show(true)
   }else if('style'in d){
    state.design=+d.style
    $('.nt-print').innerHTML=engraving(state.design)
    all('[data-style]').forEach(el=>el.setAttribute('aria-pressed',el===b))
    preview();flip(false)
   }else if('sum'in d||'note'in d){
    const el='sum'in d?form.elements.amount:form.elements.wish
    el.value='sum'in d?d.sum:notes[d.note]
    el.dispatchEvent(new Event('input',{bubbles:true}))
   }else if(b.matches('.nt-copy')){
    try{await navigator.clipboard.writeText('Наталья, здравствуйте! '+orderText());b.textContent='Заказ скопирован'}
    catch{b.outerHTML='<textarea aria-label="Текст заказа" readonly>'+esc(orderText())+'</textarea>'}
   }
  }
  show()
 }
 return {html,bind,mark,engraving}
})()
