/* Общие части сайта Soi Éclat: шапка, меню, подвал, чат-администратор, появление блоков */
(function(){
  var page=document.body.dataset.page||'';
  var AR='<svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M3 11 11 3M5 3h6v6" stroke="currentColor" stroke-width="1.6"/></svg>';
  window.SE_AR=AR;
  var NAV=[['index.html','Главная','',''],['procedures.html','Процедуры','procedures','карта лица и паспорта'],['prices.html','Цены','prices','прайс и план визита'],['care.html','Восстановление','care','календарь по дням'],['clinic.html','Клиника','clinic','врачи и пространство'],['gift.html','Сертификаты','gift','конструктор онлайн'],['docs.html','Документы','docs','лицензия и правила'],['contacts.html','Контакты','contacts','адрес и запись']];
  var TEL='+7 (8452) __-__-__';

  var top=document.createElement('div');
  top.innerHTML='<div class="legal-strip">Имеются противопоказания. Необходима консультация специалиста</div>'+
  '<div class="wrap"><header class="hdr"><div class="hdr__in">'+
  '<a class="logo" href="index.html" aria-label="Soi Éclat — на главную"><b>SOI ÉCLAT</b><small>суа экла · клиника</small></a>'+
  '<nav class="nav" aria-label="Разделы">'+NAV.slice(1).map(function(n){return '<a href="'+n[0]+'"'+(n[2]===page?' aria-current="page"':'')+'>'+n[1]+'</a>'}).join('')+'</nav>'+
  '<a class="btn" href="#" data-book>Записаться <span class="ar">'+AR+'</span></a>'+
  '<button class="burger" aria-label="Открыть меню" data-menu><svg width="18" height="12" viewBox="0 0 18 12"><path d="M0 1h18M0 11h18" stroke="currentColor" stroke-width="1.6"/></svg></button>'+
  '</div></header></div>'+
  '<nav class="mmenu" aria-label="Меню"><button class="x" aria-label="Закрыть меню" data-close>×</button>'+NAV.map(function(n){return '<a href="'+n[0]+'">'+n[1]+'<small>'+n[3]+'</small></a>'}).join('')+
  '<a href="#" data-book style="border:0;margin-top:20px;justify-content:center;background:var(--ink);color:#fff;border-radius:99px;font-size:18px;padding:16px">Записаться на консультацию</a></nav>';
  var ref=document.body.firstChild;
  while(top.firstChild)document.body.insertBefore(top.firstChild,ref);

  var f=document.createElement('footer');f.className='ftr';
  f.innerHTML='<div class="wrap"><div class="ftr__g">'+
  '<div><h4>Soi Éclat</h4><p>Суа Экла — клиника естественной эстетики.<br>Эстетическая косметология с медицинским подходом. Саратов.</p></div>'+
  '<div><h4>Пациентам</h4><a href="procedures.html">Процедуры</a><a href="prices.html">Цены</a><a href="care.html">Восстановление по дням</a><a href="gift.html">Подарочные сертификаты</a></div>'+
  '<div><h4>Клиника</h4><a href="clinic.html">Врачи и пространство</a><a href="docs.html">Лицензия и документы</a><a href="docs.html#policy">Политика конфиденциальности</a><a href="contacts.html">Как добраться</a></div>'+
  '<div><h4>Связь</h4><a href="tel:+78452000000">'+TEL+'</a><a href="https://t.me/beauty_estetic64" target="_blank" rel="noopener">Telegram</a><a href="https://vk.com/beauty_estetic64" target="_blank" rel="noopener">ВКонтакте</a><p style="color:var(--mut)">Пн–Сб 10:00–20:00</p></div>'+
  '</div><div class="word" aria-hidden="true">SOI <i class="s">É</i>CLAT</div>'+
  '<div class="ftr__contra">Имеются противопоказания. Необходима консультация специалиста</div>'+
  '<div class="ftr__legal"><span>ООО «…» · ОГРН … · ИНН … · Лицензия № Л041-… от …</span><span>Информация на сайте не является публичной офертой</span></div></div>';
  document.body.appendChild(f);
  var demo=document.createElement('div');demo.className='demo';demo.textContent='Демо-концепт';document.body.appendChild(demo);

  /* меню */
  var mm=document.querySelector('.mmenu');
  document.querySelector('[data-menu]').onclick=function(){mm.classList.add('open')};
  mm.querySelector('[data-close]').onclick=function(){mm.classList.remove('open')};

  /* ---------- чат-администратор ---------- */
  var fab=document.createElement('button');fab.className='chat-fab';fab.innerHTML='<span class="av">É</span>Записаться в чате';fab.setAttribute('aria-label','Открыть чат записи');
  var ch=document.createElement('div');ch.className='chat';ch.setAttribute('role','dialog');ch.setAttribute('aria-label','Чат с администратором');
  ch.innerHTML='<div class="chat__top"><span class="av">É</span><div><b>Администратор Soi Éclat</b><small>● отвечает сразу</small></div><button aria-label="Закрыть чат">×</button></div>'+
  '<div class="chat__body" aria-live="polite"></div><div class="chat__opts"></div>'+
  '<form class="chat__in" hidden><input aria-label="Ваш ответ"><button aria-label="Отправить"><svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M2 8h11M9 4l4 4-4 4" stroke="currentColor" stroke-width="1.7"/></svg></button></form>'+
  '<p class="chat__note">Пожалуйста, не пишите в чат сведения о здоровье — их обсудите с врачом лично.</p>';
  document.body.appendChild(fab);document.body.appendChild(ch);
  var body=ch.querySelector('.chat__body'),opts=ch.querySelector('.chat__opts'),form=ch.querySelector('.chat__in'),inp=form.querySelector('input');
  var st={},started=false,onInput=null;
  function scroll(){body.scrollTop=body.scrollHeight}
  function me(t){var m=document.createElement('div');m.className='msg me';m.textContent=t;body.appendChild(m);scroll()}
  function bot(t,cb){var ty=document.createElement('div');ty.className='typing';ty.innerHTML='<i></i><i></i><i></i>';body.appendChild(ty);scroll();
    setTimeout(function(){ty.remove();var m=document.createElement('div');m.className='msg bot';m.innerHTML=t;body.appendChild(m);scroll();cb&&cb()},Math.min(1100,350+t.length*7))}
  function choose(list,cb){opts.innerHTML='';form.hidden=true;list.forEach(function(o){var b=document.createElement('button');b.type='button';b.textContent=o;b.onclick=function(){opts.innerHTML='';me(o);cb(o)};opts.appendChild(b)})}
  function ask(ph,type,cb){opts.innerHTML='';form.hidden=false;inp.value='';inp.placeholder=ph;inp.type=type;inp.autocomplete=type==='tel'?'tel':'given-name';onInput=cb;setTimeout(function(){inp.focus()},50)}
  form.onsubmit=function(e){e.preventDefault();var v=inp.value.trim();if(!v)return;if(onInput)onInput(v)};
  var CONCERNS=['Тусклый тон','Первые морщины','Акне и постакне','Сухость кожи','Пигментация','Профилактика 25+','Просто на консультацию'];
  var FAQ={
    'Сколько стоит консультация?':'Стоимость консультации — в <a href="prices.html" style="text-decoration:underline">прайсе</a>. На ней врач составит план и смету, так что дальше никаких сюрпризов.',
    'Больно ли это?':'Большинство процедур проходят комфортно, при необходимости с местной анестезией. Врач заранее расскажет об ощущениях.',
    'Можно при беременности?':'Большинство инъекционных и аппаратных процедур при беременности и ГВ противопоказаны. Врач подберёт безопасный уход.',
    'Где вы находитесь?':'Саратов, адрес и схема проезда — на странице <a href="contacts.html" style="text-decoration:underline">«Контакты»</a>. Пн–Сб 10:00–20:00.'
  };
  function start(topic){
    if(started&&!topic)return;
    started=true;body.innerHTML='';st={};
    bot('Здравствуйте! Я администратор Soi Éclat ✨<br>Помогу записаться на консультацию к врачу или отвечу на вопрос.',function(){
      if(topic){me('Интересует: '+topic);st.topic=topic;return exp()}
      bot('Что хочется изменить в коже?',function(){choose(CONCERNS.concat(['У меня вопрос']),function(o){if(o==='У меня вопрос')return faq();st.topic=o;exp()})});
    });
  }
  function faq(){bot('Конечно, выберите вопрос:',function(){choose(Object.keys(FAQ),function(q){bot(FAQ[q],function(){bot('Записать вас на консультацию?',function(){choose(['Да, записаться','Ещё вопрос'],function(o){o==='Ещё вопрос'?faq():(st.topic=st.topic||'Консультация',exp())})})})})})}
  function exp(){bot('Поняла 🤍 Вы раньше были у косметолога?',function(){choose(['Да, бывала','Нет, впервые'],function(o){st.first=o;
    var t=o[0]==='Н'?'Отлично, начнём с консультации: врач осмотрит кожу, расскажет о вариантах и противопоказаниях. Это 30–40 минут, без спешки.':'Хорошо. На консультации врач учтёт ваш опыт и составит план с учётом прошлых процедур.';
    bot(t,function(){bot('Когда вам удобно прийти?',function(){choose(['Утром','Днём','Вечером','В выходные'],function(w){st.when=w;name()})})})})})}
  function name(){bot('Как к вам обращаться?',function(){ask('Ваше имя','text',function(v){me(v);st.name=v;form.hidden=true;phone()})})}
  function phone(){bot('Приятно познакомиться, '+st.name.replace(/</g,'')+'! Оставьте номер — перезвоню и подберу точное время.',function(){ask('+7 (___) ___-__-__','tel',function(v){if(v.replace(/\D/g,'').length<10){inp.value='';inp.placeholder='Нужно 10–11 цифр';return}me(v);form.hidden=true;done()})})}
  function done(){bot('Готово! Записала:<br>• '+st.topic+'<br>• '+st.when.toLowerCase()+'<br>Перезвоним в рабочее время. До встречи в Soi Éclat ✨',function(){bot('<span style="color:var(--mut);font-size:13px">Это демо: заявка никуда не отправляется. На реальном сайте она сразу придёт администратору в Telegram, а ИИ-администратор сможет сам записать в расписание.</span>',function(){choose(['Начать заново'],function(){started=false;start()})})})}
  function open(topic){ch.classList.add('open');fab.style.display='none';start(topic)}
  function close(){ch.classList.remove('open');fab.style.display=''}
  fab.onclick=function(){open()};ch.querySelector('.chat__top button').onclick=close;
  document.addEventListener('keydown',function(e){if(e.key==='Escape'){close();mm.classList.remove('open')}});
  document.addEventListener('click',function(e){var a=e.target.closest('[data-book]');if(!a)return;e.preventDefault();mm.classList.remove('open');open(a.dataset.book||undefined)});
  window.SE={book:open};

  /* появление */
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.1});
  document.querySelectorAll('.rv').forEach(function(el,i){el.style.transitionDelay=(i%3)*80+'ms';io.observe(el)});
})();
