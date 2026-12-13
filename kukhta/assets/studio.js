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
 function form(kind='offer',detail=''){
   if(kind==='work'&&!/^[-\w]+\.webp$/.test(detail.split('/').pop()))return;
   const promo=kind==='offer', study=kind==='course', work=kind==='work';
   remember();
   const title=promo?'−10% на первый визит':study?'Узнать даты':work?'Обсудить работу':'Связаться со студией';
   const intro=promo?'Примерьте форму и цвет до процедуры. Эскиз тенями — в подарок новым клиентам студии перманентного макияжа.':study?'Оставьте контакты. Администратор расскажет о программе и ближайших датах.':work?'Вместе с заявкой мастеру передадим ссылку на выбранную работу.':'Администратор свяжется с вами, чтобы обсудить вопрос.';
   open('ku-offer',title,'<div class="ku-photo"><img src="ph/'+(work?detail.split('/').pop():study?'school-practice-s.webp':'process-brows-s.webp')+'" alt=""><span>KUKHTA<small>Ekaterina</small></span></div>'+
    '<div class="ku-content"><div class="eb">'+(promo?'Спецпредложение':study?'Академия · '+detail.replace(/[<>&]/g,''):work?'Ваш ориентир':'Консультация')+'</div><h2>'+title+'</h2><p>'+intro+'</p>'+
    '<form><label>Ваше имя<input class="inp" name="client" placeholder="Как к вам обращаться" required maxlength="60" autocomplete="given-name"></label>'+
    '<label>Телефон<input class="inp" name="tel" type="tel" inputmode="tel" placeholder="+7 900 000-00-00" required maxlength="24" autocomplete="tel"></label>'+
    (promo?'<label>Что вас интересует?<select name="zone" class="inp"><option>Нужен совет мастера</option><option>Брови</option><option>Губы</option><option>Веки</option></select></label>':'')+
    '<input type="text" hidden tabindex="-1" name="website" autocomplete="off"><label class="check"><input type="checkbox" required name="ok"><span>Даю согласие на '+Studio.policy+' для связи со мной</span></label>'+
    '<div class="err" role="alert"></div><button class="btn btn-o btn-b">'+(promo?'Получить предложение':'Оставить заявку')+'</button></form></div>');
   const f=$('form',panel),root=$('.ku-content',panel);
   let key=Studio.id();
   f.oninput=()=>{key=Studio.id()};
   f.onsubmit=async e=>{
     e.preventDefault();
     const v=Object.fromEntries(new FormData(f));
     const err=$('.err',f),b=$('button',f);
     err.textContent=Studio.validate(v.client,v.tel,v.ok);
     if(err.textContent||b.disabled)return;
     const note=promo?'Хочу получить скидку 10% на первую процедуру и бесплатный эскиз тенями. '+v.zone+'.':
       study?'Интересует '+detail+'. Подскажите ближайшие даты.':work?'Хочу обсудить похожий результат. Пример работы — '+detail:'Хочу проконсультироваться с администратором.';
     b.disabled=true;
     try{await Studio.submit({id:key,kind,name:v.client.trim(),phone:v.tel,website:v.website,consent:true,detail:note},root,note);panel.scrollTop=0}
     catch(x){err.textContent=x.message;b.disabled=false}
   }
 }
 const chatBtn=document.createElement('button');
 chatBtn.className='ku-launch';chatBtn.dataset.chat='';
 chatBtn.innerHTML='<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M20 14a5 5 0 0 1-5 5H9l-6 3V8a5 5 0 0 1 5-5h7a5 5 0 0 1 5 5z"/><path d="M7 9h9M7 13h6"/></svg>Чат студии';
 document.body.append(chatBtn);
 const log=document.createElement('div');log.className='ku-log';log.setAttribute('aria-live','polite');
 function line(text,who=''){const p=document.createElement('p');p.className=who;p.textContent=text;log.append(p);log.scrollTop=log.scrollHeight;return p}
 let topic='',waiting=false;
 function chat(){
   remember();
   open('ku-chat','Чат студии','<header><div class="eb">KUKHTA</div><h2>Чат студии</h2><small>Виртуальный администратор</small></header><div class="ku-quick"><button>Цены на брови</button><button>Курсы</button><button>Адрес</button><button>Сертификат</button></div><form><input class="inp" maxlength="450" placeholder="Ваш вопрос" aria-label="Ваш вопрос" required><button class="btn btn-o" aria-label="Отправить вопрос">↑</button></form><div class="ku-next"><button data-offer>Первый визит</button><button data-human>Перезвоните мне</button><a href="https://t.me/katekukhta" target="_blank" rel="noopener">Екатерина ↗</a></div>');
   const quick=$('.ku-quick',panel),f=$('form',panel),inp=$('input',f);
   quick.before(log);
   if(!log.childElementCount)line('Здравствуйте! Подскажу стоимость процедуры, расскажу о мастерах или обучении. Пожалуйста, не пишите в чат личные и медицинские данные.');
   log.scrollTop=log.scrollHeight;
   Studio.ready.then(c=>{if(c?.bot&&/^\w+$/.test(c.bot)){const a=document.createElement('a');a.href='https://t.me/'+c.bot;a.textContent='Бот в Telegram ↗';a.target='_blank';if(f.isConnected) $('.ku-next',f.parentNode)?.append(a)}});
   async function ask(q){
     if(waiting||!q)return;
     waiting=true;inp.value='';line(q,'mine');const msg=line('Подбираю ответ…');
     try{
       const r=await Studio.post('chat',{text:q,previous:topic});topic=r.topic;msg.textContent=r.reply;
       const link={gift:['gift/','Собрать сертификат'],school:['school.html#tiers','Сравнить тарифы'],advanced:['school.html','Курсы'],laser:['laser.html#lzc','Посчитать стоимость'],price:['prices.html','Открыть прайс'],brows:['prices.html#calc-s','Рассчитать стоимость'],lips:['prices.html#calc-s','Рассчитать стоимость'],eyes:['prices.html#calc-s','Рассчитать стоимость'],address:['studio.html','Посмотреть студию'],booking:['#book','Оставить заявку']}[topic];
       if(link){const a=document.createElement('a');a.href=link[0];a.textContent=link[1]+' ↗';if(topic==='booking')a.dataset.book='';msg.append(a)}
     }catch{msg.textContent='Сейчас чат недоступен. Напишите Екатерине в Telegram или позвоните в студию по номеру +7 911 159-59-36.'}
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
 if(location.hash==='#offer')form();
 else if(!location.hash&&/\/(?:index\.html|prices\.html|works\.html|studio\.html)?$/.test(location.pathname)){
   setTimeout(()=>{
     if(seen()||document.hidden||panel.open||location.hash||$('.bk.open,.lbx.open,.menu-open,input:focus,select:focus,textarea:focus,details[open],#quiz .q-res')||$('#quiz:hover,#calc:hover'))return;
     form()
   },16000)
 }
})();
