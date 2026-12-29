(()=>{
 'use strict';
 const $=(s,r=document)=>r.querySelector(s);
 const panel=document.createElement('dialog');
 panel.className='ku-panel';
 document.body.append(panel);
 const open=(view,label,html)=>{
   panel.className='ku-panel '+view;
   panel.setAttribute('aria-label',label);
   panel.innerHTML='<button class="ku-close" aria-label="Закрыть" autofocus>×</button>'+html;
   $('.ku-close',panel).onclick=()=>panel.close();
   if(!panel.open)panel.showModal();
   panel.scrollTop=0;
 };
 panel.onclick=e=>{if(e.target===panel){const r=panel.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)panel.close()}};
 function remember(){try{localStorage.setItem('ku.offer',Date.now())}catch{}}
 function seen(){try{return Date.now()-Number(localStorage.getItem('ku.offer'))<7*864e5}catch{return false}}
function privilege(){
  remember();
  if(!panel.open)panel.className='ku-panel priv-dialog';
  const engraving=Array.from({length:44},(_,i)=>{
    const t=i/43;
    return '<path d="M'+(135+290*t)+' 337 C'+(530-270*t)+' '+(191+46*t)+' '+(239+300*t)+' '+(106-140*t)+' 540 '+(9+177*t)+'"/>';
  }).join('');
  const card = `<div class="priv-wrap">
  <div class="priv-art">
    <div class="priv-eyebrow">Для новых клиентов</div>
    <section class="priv-card" aria-label="Карта KUKHTA номиналом 4 000 рублей">
      <svg class="priv-engrave" viewBox="0 0 500 307" aria-hidden="true" preserveAspectRatio="none">
        <defs>
          <linearGradient id="kp-metal" gradientUnits="userSpaceOnUse" x1="250" x2="495" y1="280" y2="55">
            <stop stop-color="#f5f6ff" stop-opacity="0"/>
            <stop offset=".25" stop-color="#9da0a8" stop-opacity=".35"/>
            <stop offset=".53" stop-color="#f4f4f8" stop-opacity=".85"/>
            <stop offset=".75" stop-color="#c56431" stop-opacity=".4"/>
            <stop offset="1" stop-color="#ff9746"/>
          </linearGradient>
          <radialGradient id="kp-glow"><stop stop-color="#ff9944"/><stop offset=".12" stop-color="#ff6504" stop-opacity=".74"/><stop offset="1" stop-color="#ff6400" stop-opacity="0"/></radialGradient>
        </defs>
        <g fill="none" stroke="url(#kp-metal)" stroke-width=".95">${engraving}</g>
        <path d="M160 352 C515 185 268 139 542 15" fill="none" stroke="#ff8130" stroke-width="2"/>
        <circle cx="395" cy="124" r="54" fill="url(#kp-glow)" opacity=".45"/>
      </svg>
      <div class="priv-brand">KUKHTA<i></i><small>Ekaterina</small></div>
      <div class="priv-balance">4 000 <span>₽</span></div>
      <div class="priv-signature"><strong>Карта привилегий</strong></div>
    </section>
    <div class="priv-details"><b>На первый визит</b>Карта бессрочная. Одно списание у Екатерины, Арины или Лизы. С другими акциями не суммируется. Сумму списания для вашей услуги уточнит администратор.</div>
  </div>
  <div class="priv-paper">
    <h2 class="priv-title">Ваша <span>карта</span> KUKHTA</h2>
    <p class="priv-lead">Оставьте заявку. Затем отправьте готовое сообщение в удобном мессенджере.</p>
    <form>
      <input class="priv-line" type="text" name="client" placeholder="Ваше имя" aria-label="Ваше имя" autocomplete="given-name" maxlength="60" required>
      <div class="priv-line priv-phone">
        <label><span class="priv-code">+7</span></label>
        <input type="tel" name="tel" aria-label="Телефон" inputmode="tel" placeholder="(000) 000-00-00" maxlength="22" autocomplete="tel" required>
      </div>
      <input class="priv-line" type="email" name="email" aria-label="Электронная почта" placeholder="Почта (необязательно)" autocomplete="email" maxlength="128">
      <input type="text" hidden name="website" autocomplete="off" tabindex="-1">
      <label class="priv-consent"><input type="checkbox" name="ok" required><span>Даю согласие на ${Studio.policy} для связи со мной</span></label>
      <div class="priv-error" role="alert"></div>
      <button class="btn btn-o priv-send" type="submit">Получить карту<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12h17m-7-7 7 7-7 7"/></svg></button>
    </form>
    <button type="button" class="priv-skip">Позже · вернуться на сайт</button>
  </div>
</div>`;
  open('priv-dialog','Персональная карта привилегий',card);
  panel.classList.add('priv-initial');
  $('.ku-close',panel).addEventListener('blur',()=>panel.classList.remove('priv-initial'),{once:true});
  const root=$('.priv-paper',panel), form=$('form',root), tel=form.elements.tel;
  const err=$('.priv-error',form), button=$('button',form);
  const fields=form.elements;
  fields.client.value=Studio.draft.name||'';
  tel.value=Studio.draft.phone||'';
  fields.email.value=Studio.draft.email||'';
  $('.priv-skip',root).onclick=()=>panel.close();
  let id=Studio.id();
  tel.oninput=()=>{
    if(/^\+(?!7)/.test(tel.value))return;
    let d=tel.value.replace(/\D/g,'');
    if((d.length>10&&/^[78]/.test(d))||(/^\+7/.test(tel.value)))d=d.slice(1);
    if(d.length>10)return;
    const caret=tel.selectionStart;
    if(caret!==tel.value.length)return;
    tel.value=d.length?'('+d.slice(0,3)+(d.length>3?') '+d.slice(3,6):'')+(d.length>6?'-'+d.slice(6,8):'')+(d.length>8?'-'+d.slice(8):''):'';
  };
  tel.oninput();
  form.oninput=()=>{
    Object.assign(Studio.draft,{name:fields.client.value,phone:tel.value,email:fields.email.value});
    id=Studio.id();err.textContent='';
    $('.priv-signature strong',panel).textContent=form.elements.client.value.trim()||'Карта привилегий';
  };
  form.oninput();
  form.onsubmit=async event=>{
    event.preventDefault();
    if(button.disabled)return;
    const v=Object.fromEntries(new FormData(form));
    let number=v.tel.replace(/\D/g,'');
    if(number.length===11&&/^[78]/.test(number))number=number.slice(1);
    const phone='+7'+number;
    err.textContent=Studio.validate(v.client,phone,v.ok);
    if(/^\+(?!7)/.test(v.tel)||number.length!==10)err.textContent='Нужен номер +7. Для другого кода напишите Екатерине в Telegram.';
    if(err.textContent){
      const link=document.createElement('a');link.href='https://t.me/katekukhta';link.rel='noreferrer';link.target='_blank';link.textContent=' Написать в Telegram';err.append(link);return
    }
    const selected=Studio.choice().label;
    const msg=(selected?'Меня интересует услуга «'+selected+'». ':'')+'Я впервые в KUKHTA. Хочу получить карту на 4 000 ₽. Подскажите, сколько можно списать на мою услугу и когда можно записаться?';
    button.disabled=true;
    try{
      await Studio.submit({id,kind:'offer',name:v.client.trim(),phone,website:v.website,consent:true,detail:msg+(v.email?' Email: '+v.email.trim():'')},root,msg);
      if(!root.isConnected||!panel.open)return;
      root.scrollIntoView({block:'nearest'});
    }catch(error){Studio.retry(err,msg);button.disabled=false}
  };
}

 function form(kind='offer',detail=''){
   if(kind==='work'&&!/^[-\w]+\.(?:webp|jpg)$/.test(detail.split('/').pop()))return;
   if(kind==='offer')return privilege();
   const study=kind==='course', work=kind==='work';
   remember();
   const title=study?'Узнать даты':work?'Обсудить работу':'Связаться со студией';
   const intro=study?'Оставьте контакты. Администратор расскажет о программе и ближайших датах.':work?'Вместе с заявкой мастеру передадим ссылку на выбранную работу.':'Администратор свяжется с вами, чтобы обсудить вопрос.';
   open('ku-offer',title,'<div class="ku-photo"><img src="ph/'+(work?detail.split('/').pop():study?'school-practice-s.webp':'process-brows-s.webp')+'" alt=""><span>KUKHTA<small>Ekaterina</small></span></div>'+
    '<div class="ku-content"><div class="eb">'+(study?'Академия · '+detail.replace(/[<>&]/g,''):work?'Ваш ориентир':'Консультация')+'</div><h2>'+title+'</h2><p>'+intro+'</p>'+
    '<form><label>Ваше имя<input class="inp" name="client" placeholder="Как к вам обращаться" required maxlength="60" autocomplete="given-name"></label>'+
    '<label>Телефон<input class="inp" name="tel" type="tel" inputmode="tel" placeholder="+7 900 000-00-00" required maxlength="24" autocomplete="tel"></label>'+
    '<input type="text" hidden tabindex="-1" name="website" autocomplete="off"><label class="check"><input type="checkbox" required name="ok"><span>Даю согласие на '+Studio.policy+' для связи со мной</span></label>'+
    '<div class="err" role="alert"></div><button class="btn btn-o btn-b">'+'Оставить заявку'+'</button></form></div>');
   const f=$('form',panel),root=$('.ku-content',panel);
   f.elements.client.value=Studio.draft.name||'';
   f.elements.tel.value=Studio.draft.phone||'';
   let key=Studio.id();
   f.oninput=()=>{key=Studio.id();Studio.draft.name=f.elements.client.value;Studio.draft.phone=f.elements.tel.value};
   f.onsubmit=async e=>{
     e.preventDefault();
     const v=Object.fromEntries(new FormData(f));
     const err=$('.err',f),b=$('button',f);
     err.textContent=Studio.validate(v.client,v.tel,v.ok);
     if(err.textContent||b.disabled)return;
     const note=study?'Интересует '+detail+'. Подскажите ближайшие даты.':work?'Хочу обсудить похожий результат. Пример работы — '+detail:'Хочу проконсультироваться с администратором.'+(Studio.choice().label?' Мой выбор — '+Studio.choice().label+'.':'');
     b.disabled=true;
     try{await Studio.submit({id:key,kind,name:v.client.trim(),phone:v.tel,website:v.website,consent:true,detail:note},root,note);panel.scrollTop=0}
     catch(x){Studio.retry(err,note);b.disabled=false}
   }
 }
 const chatBtn=document.createElement('button');
 chatBtn.className='ku-launch';chatBtn.dataset.chat='';
 chatBtn.innerHTML='<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M20 14a5 5 0 0 1-5 5H9l-6 3V8a5 5 0 0 1 5-5h7a5 5 0 0 1 5 5z"/><path d="M7 9h9M7 13h6"/></svg>Чат студии';
 document.body.append(chatBtn);
 const log=document.createElement('div');log.className='ku-log';log.setAttribute('aria-live','polite');
 function line(text,who=''){const p=document.createElement('p');p.className=who;p.textContent=text;log.append(p);log.scrollTop=log.scrollHeight;return p}
 let waiting=false;
 function chat(){
   remember();
   open('ku-chat','Чат студии','<header><div class="eb">KUKHTA</div><h2>Чат студии</h2><small>Виртуальный администратор</small></header><div class="ku-quick"><button>Цены на брови</button><button>Курсы</button><button>Адрес</button><button>Сертификат</button></div><form><input class="inp" maxlength="450" placeholder="Ваш вопрос" aria-label="Ваш вопрос" required><button class="btn btn-o" aria-label="Отправить вопрос">↑</button></form><div class="ku-next"><button data-offer>Карта первого визита</button><button data-human>Перезвоните мне</button><a href="https://t.me/katekukhta" target="_blank" rel="noopener">Екатерина ↗</a></div>');
   const quick=$('.ku-quick',panel),f=$('form',panel),inp=$('input',f);
   quick.before(log);
   if(!log.childElementCount)line('Здравствуйте! Подскажу стоимость процедуры, расскажу о мастерах или обучении. Пожалуйста, не пишите в чат личные и медицинские данные.');
   log.scrollTop=log.scrollHeight;
   const botStart=()=>{const s=Studio.choice();return 'site_'+(/^(brows|eyes|lips)-/.test(s.id)?s.id.replace('-','_'):s.zone||'hello')};
   Studio.ready.then(c=>{if(c?.bot&&/^\w+$/.test(c.bot)){const a=document.createElement('a');a.href='https://t.me/'+c.bot+'?start='+botStart();a.textContent='Бот в Telegram ↗';a.onclick=()=>{a.href='https://t.me/'+c.bot+'?start='+botStart()};a.target='_blank';if(f.isConnected) $('.ku-next',f.parentNode)?.append(a)}});
   async function ask(q){
     if(waiting||!q)return;
     waiting=true;inp.value='';line(q,'mine');const msg=line('Подбираю ответ…');
     try{
       const r=await Studio.post('chat',{text:q,previous:Studio.choice().zone});
       const topic=r.topic;
       const zone=r.service??topic;
       if(['gift','move','health'].includes(topic))Studio.select('');
       else if(r.technique&&Object.hasOwn(window.KUKHTA.S,r.technique))Studio.select(r.technique);
       else if(zone&&zone!==Studio.choice().zone)Studio.select(zone);
       const current=Studio.choice();
       msg.textContent=r.reply;
       if(topic==='offer'){
         const a=document.createElement('button');a.dataset.offer='';a.textContent='Открыть карту';msg.append(a);
       }
       if(['booking','brows','lips','eyes','laser','correction','offer','returning','works','price'].includes(topic)){
         const a=document.createElement('button');
         a.dataset.book=current.id||({laser:'laser',school:'school',advanced:'school',model:'model'}[current.zone]||'');
         if(!a.dataset.book&&['brows','eyes','lips'].includes(current.zone))a.dataset.zone=current.zone;
         if(current.zone==='remove')a.dataset.book='consult';
         a.textContent=current.label?'Записаться · '+current.label:'Выбрать услугу';msg.append(a);
       }
       const direct='https://t.me/katekukhta';
       const gallery=['brows','eyes','lips'].includes(current.zone)?current.zone:current.zone==='remove'?'fix':'all';
       const link={works:['works.html#'+gallery,'Смотреть работы'],guide:['index.html#quiz','Подобрать технику'],feedback:['https://yandex.ru/maps/org/ekaterina_kukhta/86609556750/reviews/','Оставить отзыв'],care:['care.html','Памятка'],move:[direct,'Согласовать с Екатериной'],human:[direct,'Написать Екатерине'],remove:[direct,'Обсудить с мастером'],health:[direct,'Связаться со студией'],gift:['gift/','Собрать сертификат'],school:['school.html#tiers','Сравнить тарифы'],advanced:['school.html','Курсы'],laser:['laser.html#lzc','Посчитать стоимость'],price:['prices.html','Открыть прайс'],brows:['prices.html#calc-s','Рассчитать стоимость'],lips:['prices.html#calc-s','Рассчитать стоимость'],eyes:['prices.html#calc-s','Рассчитать стоимость'],address:['studio.html','Посмотреть студию']}[topic];
       if(link){const a=document.createElement('a');a.href=link[0];a.textContent=link[1]+' ↗';if(a.origin!==location.origin){a.target='_blank';a.rel='noreferrer'}else a.addEventListener('click',()=>panel.close());msg.append(a)}
     }catch{msg.textContent='Чат временно недоступен. Попробуйте ещё раз или напишите Екатерине.';inp.value=inp.value||q;
       const a=document.createElement('a');a.href='https://t.me/katekukhta';a.target='_blank';a.rel='noreferrer';a.textContent='Написать Екатерине ↗';msg.append(a)}
     finally{waiting=false;log.scrollTop=log.scrollHeight}
   }
   f.onsubmit=e=>{e.preventDefault();ask(inp.value.trim())};
   quick.onclick=e=>{if(e.target.tagName==='BUTTON')ask(e.target.textContent)}
 }
 const academy=key=>form('course',({'school-free':'Бесплатный урок',school:'Подбор курса',model:'Стать моделью'})[key]);
 document.addEventListener('ku:academy',e=>academy(e.detail));
 document.addEventListener('click',e=>{
   const t=e.target.closest('[data-offer],[data-chat],[data-human],[data-book],[data-work]');
   if(!t)return;
   document.body.classList.remove('menu-open');$('.burger')?.setAttribute('aria-expanded','false');
   if(t.hasAttribute('data-book')){
     remember();panel.close();
     if(!['school-free','school','model'].includes(t.dataset.book))return;
     e.stopPropagation();e.preventDefault();
     if(t.dataset.course)form('course',t.dataset.course);else academy(t.dataset.book);return
   }
   if(t.hasAttribute('data-chat'))chat();
   else if(t.hasAttribute('data-work'))form('work',t.dataset.work);
   else form(t.hasAttribute('data-human')?'chat':'offer');
 },true);
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&document.body.classList.contains('menu-open'))$('.burger').click()});
 let busy=false;
 for(const name of ['input','change','submit','focusin','click'])document.addEventListener(name,e=>{
   if(e.target.closest('input,select,textarea,[contenteditable],button,a,form,#quiz,#calc,#lzcalc,dialog,.bk,.lbx'))busy=true;
 },true);
 addEventListener('hashchange',()=>{
   if($('.bk.open,.lbx.open')||panel.open)return;
   if(['#offer','#first'].includes(location.hash)&&!$('input:focus,textarea:focus,select:focus,[contenteditable]:focus'))form();
 });
 if(['#offer','#first'].includes(location.hash))form();
 else if(!location.hash&&/\/(?:index\.html|prices\.html|works\.html|studio\.html)?$/.test(location.pathname)){
   setTimeout(()=>{
     if(busy||seen()||document.hidden||panel.open||location.hash||$('.bk.open,.lbx.open,.menu-open,input:focus,select:focus,textarea:focus,details[open],#quiz .q-res')||$('#quiz:hover,#calc:hover'))return;
     form()
   },12000)
 }
})();
