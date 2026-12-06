/* GAEVAYA ACADEMY — вариант B. Общая логика: шапка, футер, чат, данные, интерактив. Ничего не отправляет. */
(function(){
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const PH=n=>`../ph/${n}.webp`, PHS=n=>`../ph/${n}-s.webp`;
const rub=n=>n.toLocaleString('ru-RU')+'\u00a0₽';
const C={tel:'+7 (927) 118-00-03',telh:'tel:+79271180003',wa:'https://wa.me/79271180003',tg:'https://t.me/+79271180003',dikidi:'https://dikidi.net/1615054',ig:'https://www.instagram.com/evgenia_gaevaya',vk:'https://vk.ru/evgeniagaevaya',ya:'https://yandex.ru/maps/org/beauty_home/12686292951/',gis:'https://2gis.ru/saratov/geo/70000001055308323',map:'https://yandex.ru/map-widget/v1/?ll=46.002941%2C51.528873&mode=search&oid=12686292951&ol=biz&z=16',addr:'Саратов, ул. Пугачёва, 51Б',addr2:'ЖК «Лазурный», Фрунзенский район',hours:'с 09:00 · по предварительной записи'};
const SZ={'ev-studio':[900,1600],'ev-white':[1024,1024],'ev-black':[1024,1024],'school-manual':[859,860],'press-magazine':[861,862],'camo-scalp':[540,540],'work-lips-1':[1024,853],'work-brows-1':[1024,1024],'work-brows-2':[1600,1600],'work-brows-lips':[1024,1024],'work-lips-2':[900,1600],'work-lips-3':[900,1600],'work-lips-4':[900,1600],'model-1':[852,856],'model-2':[1024,765],'model-3':[852,856],'model-4':[852,856],'model-5':[638,640],'skin-ba-1':[736,740],'skin-ba-2':[736,738],'lash-tint-ba':[1024,683],'studio-cabinet':[576,1024],'studio-led':[576,1024],'studio-shelf':[576,1024],'studio-procedure':[1023,1024],'entrance':[720,1280],'laser':[1024,1024],'team-1':[826,826],'team-2':[852,856],'team-3':[900,1600]};
const SM={'ev-studio':[394,700],'work-lips-2':[394,700],'work-lips-3':[394,700],'work-lips-4':[394,700],'studio-cabinet':[394,700],'studio-led':[394,700],'studio-shelf':[394,700],'entrance':[394,700],'team-3':[394,700],'camo-scalp':[540,540],'model-5':[638,640],'lash-tint-ba':[700,467],'model-2':[700,523],'work-lips-1':[700,583]};
const img=(n,alt,cls='',small=true)=>{const d=small?(SM[n]||[700,700]):(SZ[n]||[700,700]);return `<img src="${small?PHS(n):PH(n)}" alt="${alt}" width="${d[0]}" height="${d[1]}" loading="lazy" decoding="async" class="${cls}">`};

/* ---------- данные ---------- */
const COURSES=[
 {id:'base',n:'01',name:'Базовый курс PMU',short:'Базовый PMU',price:45000,img:'school-manual',page:'course-base.html',
  desc:'Брови • губы • межресничка. Полный старт в профессии.',tags:['с нуля','брови','губы','межресничка'],
  lead:'Программа для старта в профессии мастера перманентного макияжа: три базовые зоны, теория и практика с мастером-тренером.',
  forWho:['Тем, кто начинает с нуля и хочет новую профессию','Бьюти-мастерам, которые хотят добавить перманент','Тем, кто хочет учиться у практикующего мастера-тренера'],
  get:['Три базовые зоны: брови, губы, межресничка','Методичку «Перманентный макияж. Базовый курс»','Практику на моделях и разбор работ','Понимание, как стартовать в профессии'],
  meter:[['Теория',70],['Практика',90],['Зоны',100]]},
 {id:'lips',n:'02',name:'Magnum Lips',short:'Magnum Lips',price:35000,img:'work-lips-1',page:'course-lips.html',
  desc:'Авторская техника: естественные и объёмные губы.',tags:['авторская техника','губы','PRO'],
  lead:'Авторская техника Евгении Гаевой для перманентного макияжа губ: естественный цвет и объём.',
  forWho:['Мастерам ПМ, которые хотят усилить работу с губами','Тем, кто хочет предлагать клиенткам естественный объём','Выпускницам базового курса для развития'],
  get:['Авторскую технику Magnum Lips','Подход к естественным и объёмным губам','Отработку техники под контролем Евгении','Разбор цвета и работы с пигментом'],
  meter:[['Теория',55],['Практика',95],['Губы',100]]},
 {id:'camo',n:'03',name:'Камуфляж шрамов',short:'Камуфляж шрамов',price:45000,img:'camo-scalp',page:'course-camo.html',
  desc:'Эстетическое восстановление кожи. Работа с разными типами шрамов.',tags:['PRO','кожа','шрамы'],
  lead:'Направление, в котором Евгения работает в студии каждый день: камуфляж рубцов и шрамов, эстетическое восстановление кожи.',
  forWho:['Мастерам ПМ и тату, которые хотят работать с кожей','Тем, кто хочет освоить востребованное узкое направление','Мастерам, которые хотят помогать клиенткам вернуть уверенность'],
  get:['Эстетическое восстановление кожи методом камуфляжа','Работу с разными типами шрамов','Подбор цвета под кожу клиентки','Опыт Евгении в камуфляже и работе с ареолами'],
  meter:[['Теория',75],['Практика',85],['Кожа',100]]}
];
const REGALIA=['12+ лет практики в перманентном макияже','Амбассадор бренда A.Sivak','Участник и судья профессиональных чемпионатов','Международный опыт и обучение','Автор обучающих программ','Более 200 профильных обучений'];
const Q='по запросу';
const PRICES=[
 {id:'pm',t:'Перманентный макияж',items:[['ПМ бровей','1 ч 20 мин',8000,1],['ПМ губ','1 ч 20 мин',8000,1],['Губы 3D','1 ч 45 мин',15000],['Межресничка','1 ч 20 мин',5500,1],['Стрелка с растушёвкой','2 ч',10000],['Коррекция ПМ бровей','',5500,1],['Коррекция ПМ губ','',5500,1],['Коррекция губ 3D','',7500],['Коррекция межреснички','',4500,1],['Коррекция стрелки','',null],['Рефреш бровей спустя год','',12000],['Рефреш губ спустя год','',12000],['Консультация','20 мин',1000]]},
 {id:'camo',t:'Камуфляж и ареолы',items:[['Рубцы и шрамы','45 мин',5000,1],['Витилиго','1 ч',5000,1],['Восстановление ареолы','1 ч 50 мин',15500,1]]},
 {id:'rm',t:'Удаление',items:[['Удаление ремувером: брови / губы','',2000,1],['Удаление тату','',3500,1],['Удаление тату (стрелки)','',5000]]},
 {id:'lips',t:'Губы',items:[['Бьютификация губ','1 ч 30 мин',12600]]},
 {id:'plasma',t:'Плазменное омоложение',items:[['Блефаропластика верхних век','',13500],['Блефаропластика нижних век','',13500],['Коррекция лба','',13500],['Коррекция овала','',13500],['Носогубные складки','',9000],['Подтяжка декольте','',11500,1],['Подтяжка шеи','',null],['Растяжки, шрамы','',2500,1],['«Гусиные лапки»','',null],['Межбровные морщины','',null],['Морщины у рта','',null],['Околоушная зона','',null]]},
 {id:'cosm',t:'Косметология',items:[['Чистка лица «Классика»','',4500,1],['Вакуумная чистка','',4500],['Комбинированная чистка + альгинатная маска','',4000,1],['Комбинированная чистка + тыквенный пилинг','',6500],['Чистка + пилинг','',6500],['Комбинированная чистка + протеиновый уход','',4500],['Протеиновый уход','',2500],['Энзимно-протеиновый уход','',2500],['Салициловый пилинг','',2000],['Тыквенный пилинг','',3000],['Tsar Peel','',3500],['Карбоновый пилинг','',3000],['Ретиноидный пилинг 5%','',3000],['GSIS+ Retinoid','',5500],['Bio Cell Corrector','',3200],['Pumpkin Pulp Corrector','',3200],['Hair+ биоревитализация кожи головы','',3500],['Валькири','',7500,1],['Коллагениум','',10000,1],['Липолитик','',15000],['Монако','',15000],['Консультация косметолога','',null]]},
 {id:'brow',t:'Брови и ресницы',items:[['Коррекция бровей','',1000],['Коррекция + окрашивание бровей','',1200],['Окрашивание ресниц','',1200],['Ламинирование ресниц','',1800],['LED-наращивание, классика','',2000],['LED-наращивание 1,5–2D','',2300]]},
 {id:'laser',t:'Лазерная эпиляция',items:[['Подмышки','',990],['Межгрудная зона','',1000],['Ягодицы','',1000],['Колени','',1250],['Руки до локтя','',1550],['Голени','',2000],['Живот','',2000],['Руки полностью','',2450],['Бёдра','',2500],['Глубокое бикини','',2500],['Спина','',3450],['Акция: бикини + подмышки + ноги полностью','',3000]]}
];
const REVIEWS=[
 ['Bocharova Darya','28.01.2026','ПМ губ','Шикарный мастер! Работает со знанием своего дела на отлично! Таких сейчас трудно найти.'],
 ['Зоя','08.12.2025','ПМ бровей','Уже не первый раз хожу на процедуры по лицу к Евгении, а также на лучшие брови! Эксперт своего дела! Помимо того, что вы уйдете красивой так ещё и сама атмосфера в салоне даст позитивный настрой на весь день!'],
 ['Виктория','05.11.2025','ПМ бровей','Евгения, спасибо большое. Вы волшебница. Бровки просто огонь.'],
 ['Елена','10.11.2025','ПМ бровей','Очень рекомендую! Специалист в своем деле! Не первый год пользуюсь услугами Евгении и всегда супер!'],
 ['Марина','20.08.2025','Коррекция + окрашивание бровей','Женечка, как мастер, просто супер! Безболезненно, быстро, красиво и качественно все сделала!'],
 ['Елена','10.12.2025','Коррекция бровей','Отличный специалист, очень рекомендую обращаться к профессионалам таким как Евгения!'],
 ['Светлана','30.04.2026','Чистка с тыквенным пилингом','Была на процедуре чистки лица с пилингом. У Евангелины очень мягкие руки, все было сделано аккуратно и бережно. Евангелина подробно рассказывала про все манипуляции с лицом, про нужный уход. Отличный специалист, приду еще и обязательно советую.'],
 ['Евгения','28.01.2026','Лазерная эпиляция','Очень нравится этот салон, всегда уютно, эстетично. Красивые косметологи, вкусный кофе. У них супер аппарат лазерной эпиляции… темных волос, корешков уже года 2 не вижу, идеально гладкая кожа…'],
 ['Лулия','17.06.2026','LED-наращивание','Реснички супер, процесс наращивания был комфортным. Мастер очень аккуратно работает'],
 ['Анна','03.10.2025','Лазерная эпиляция','Отличное место, уютно, комфортно. Очень приятная обстановка.']
];
const WORKS=[
 ['work-brows-lips','brows lips','Брови и губы'],['work-lips-2','lips','Губы',1],['work-brows-1','brows','Брови'],['model-1','brows lips','Брови и губы'],
 ['work-lips-1','lips','Губы'],['studio-cabinet','studio','Кабинет ПМ',1],['skin-ba-1','skin','Кожа: до / после'],['work-brows-2','brows','Брови'],
 ['model-4','lips','Губы'],['work-lips-3','lips','Губы',1],['camo-scalp','skin','Кожа головы'],['model-3','brows lips','Брови и губы'],
 ['skin-ba-2','skin','Кожа: до / после'],['studio-led','studio','LED-терапия',1],['lash-tint-ba','brows','Ресницы: до / после'],['model-2','brows lips','Брови и губы'],
 ['work-lips-4','lips','Губы',1],['studio-procedure','studio','Процедура'],['model-5','lips','Портрет'],['laser','studio','Лазерная эпиляция'],['studio-shelf','studio','Космецевтика',1],['entrance','studio','Вход в студию',1]
];
const FAQ=[
 ['Можно ли прийти учиться с нуля?','Да. Базовый курс PMU рассчитан на полный старт в профессии: брови, губы и межресничка. Для практикующих мастеров есть программы PRO — Magnum Lips и Камуфляж шрамов.'],
 ['Сколько длится курс и когда ближайший поток?','Длительность, даты ближайшего потока и подробную программу пришлём по запросу — оставьте заявку или напишите в Telegram / WhatsApp.'],
 ['Как оплатить обучение?','Место на обучении подтверждается 100% предоплатой — картой на сайте или через СБП. Для обучения также возможна оплата по договору до начала занятий наличными или безналичным способом.'],
 ['Можно ли вернуть предоплату?','Предоплата возвращается при отмене не менее чем за 24 часа. Неоказанные услуги возвращаются по письменному заявлению за вычетом фактически проведённых занятий или процедур и подтверждённых расходов — в течение 10 рабочих дней тем же способом, которым была оплата.'],
 ['Где проходят занятия и процедуры?','В студии Beauty Home: Саратов, ул. Пугачёва, 51Б (ЖК «Лазурный», Фрунзенский район). Открываемся в 09:00, работаем по предварительной записи.'],
 ['Какие процедуры есть в студии, кроме перманента?','Камуфляж рубцов и шрамов, восстановление ареолы, удаление перманента и тату, косметология и пилинги, плазменное омоложение, брови и ресницы, лазерная эпиляция.'],
 ['Как записаться на процедуру?','Онлайн через DIKIDI в любое время, по телефону +7 (927) 118-00-03 или в WhatsApp / Telegram.']
];

/* ---------- шапка / меню ---------- */
const PAGES=[['school','school.html','Школа'],['prices','prices.html','Процедуры'],['works','works.html','Работы'],['about','about.html','О Евгении'],['gift','gift.html','Сертификат'],['contacts','contacts.html','Контакты']];
const page=document.body.dataset.page||'';
const navHtml=PAGES.map(([k,h,t],i)=>`<a href="${h}" class="${page===k||(k==='school'&&page.startsWith('course'))?'on':''}" data-i="0${i+1}">${t}</a>`).join('');
document.body.insertAdjacentHTML('afterbegin',`
<div class="ticker" aria-label="Набор открыт"><div class="live"><i class="dot"></i>LIVE</div><div class="run">${Array(2).fill(['Набор на обучение открыт','Саратов','С нуля и PRO','Базовый PMU · Magnum Lips · Камуфляж шрамов','Мастер-тренер Евгения Гаевая','Студия Beauty Home · Пугачёва, 51Б','Рейтинг 5.0 в DIKIDI'].map(s=>`<span>${s}</span>`).join('')).join('')}</div></div>
<header class="hdr"><div class="wrap">
 <a class="logo" href="index.html" aria-label="На главную"><i>GA</i><span>Gaevaya<small>PMU ACADEMY</small></span></a>
 <a class="back" href="../">← все варианты</a>
 <nav class="nav" aria-label="Меню">${navHtml}</nav>
 <a class="btn btn-blue" href="index.html#apply">Записаться <span class="arr">→</span></a>
 <button class="burger" aria-label="Меню" aria-expanded="false">МЕНЮ</button>
</div></header>
<div class="mnav" aria-hidden="true"><div class="mnav-top"><span class="mono">GAEVAYA / PMU ACADEMY</span><button class="mclose" aria-label="Закрыть">✕</button></div>
 <a href="index.html" class="${page==='home'?'on':''}" data-i="00">Главная</a>${navHtml}
 <div class="mnav-bot"><a class="btn btn-white" href="index.html#apply">Записаться на курс</a><a class="mono" href="${C.telh}">${C.tel}</a><a class="mono" href="../">← все варианты</a></div></div>
<div class="demo">Демо</div>`);
const mnav=$('.mnav'),burger=$('.burger');
const setMenu=o=>{mnav.classList.toggle('open',o);document.documentElement.style.overflow=o?'hidden':'';burger.setAttribute('aria-expanded',o)};
burger.onclick=()=>setMenu(true);$('.mclose').onclick=()=>setMenu(false);$$('.mnav a').forEach(a=>a.addEventListener('click',()=>setMenu(false)));

/* ---------- футер ---------- */
const ICON={tel:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2"/></svg>',
wa:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.3a.5.5 0 0 0 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.1 5.1 0 0 0 1.1 2.7 11.7 11.7 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 0 0 1.7-1.2 2.2 2.2 0 0 0 .2-1.2c-.1-.1-.3-.2-.5-.3z"/></svg>',
tg:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M21.9 4.3 18.7 19.4c-.2 1-.9 1.3-1.7.8l-4.8-3.6-2.3 2.2c-.3.3-.5.5-1 .5l.3-4.9 8.9-8c.4-.3-.1-.5-.6-.2L6.5 13.1 1.8 11.6c-1-.3-1-1 .2-1.5L20.5 3c.9-.3 1.6.2 1.4 1.3z"/></svg>',
dk:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4M8 15l2.5 2.5L16 13"/></svg>'};
const words=s=>s.split(' ').map(w=>`<em>${w}</em>`).join('');
document.body.insertAdjacentHTML('beforeend',`
<footer class="ftr" id="contacts"><div class="wrap">
 <div class="ftr-grid">
  <div>
   <div class="board" role="table" aria-label="Контакты">
    <div class="bh"><span>ТАБЛО · BEAUTY HOME</span><span id="clock">САРАТОВ</span></div>
    <div class="brow"><span>АДРЕС</span><a href="${C.ya}" target="_blank" rel="noopener"><b>${words('Пугачёва, 51Б')}</b></a></div>
    <div class="brow"><span>РАЙОН</span><b>${words('ЖК Лазурный · Фрунзенский')}</b></div>
    <div class="brow"><span>РЕЖИМ</span><b>${words('с 09:00 · по записи')}</b></div>
    <div class="brow"><span>ТЕЛЕФОН</span><a href="${C.telh}"><b>${words('+7 927 118-00-03')}</b></a></div>
    <div class="brow"><span>ОНЛАЙН</span><a href="${C.dikidi}" target="_blank" rel="noopener"><b>${words('DIKIDI · запись 24/7')}</b></a></div>
    <div class="brow"><span>НАБОР</span><b><em style="background:var(--red);color:#fff">ОТКРЫТ</em>${words('· 3 курса')}</b></div>
   </div>
   <div class="rounds">
    <a href="${C.telh}" aria-label="Позвонить">${ICON.tel}</a><a href="${C.wa}" target="_blank" rel="noopener" aria-label="WhatsApp">${ICON.wa}</a><a href="${C.tg}" target="_blank" rel="noopener" aria-label="Telegram">${ICON.tg}</a><a href="${C.dikidi}" target="_blank" rel="noopener" aria-label="Запись в DIKIDI">${ICON.dk}</a>
   </div>
   <div class="pills"><a href="${C.ig}" target="_blank" rel="noopener">Instagram</a><a href="${C.vk}" target="_blank" rel="noopener">ВКонтакте</a><a href="${C.ya}" target="_blank" rel="noopener">Яндекс Карты</a><a href="${C.gis}" target="_blank" rel="noopener">2ГИС</a></div>
  </div>
  <div class="map"><iframe src="${C.map}" title="Beauty Home на карте" loading="lazy"></iframe></div>
 </div>
 <div class="giant" aria-hidden="true"><span>GAEVAYA</span><span>ACADEMY</span></div>
 <div class="ftr-bot"><span>© Школа перманентного макияжа Евгении Гаевой · Студия Beauty Home</span><span>ИП Гаевая Е. А. · ИНН 645207249299</span><span>Демо-версия сайта</span></div>
</div></footer>`);

/* ---------- ИИ-администратор ---------- */
document.body.insertAdjacentHTML('beforeend',`
<button class="ai-fab" aria-label="ИИ-администратор"><i>AI</i><span><b>Администратор</b><small>ОТВЕТИТ ЗА МИНУТУ</small></span></button>
<div class="ai" role="dialog" aria-label="Чат с администратором">
 <div class="ai-h"><div class="av">GA</div><div><b>Администратор академии</b><small><i class="dot"></i>онлайн · ИИ-помощник</small></div><button class="x" aria-label="Закрыть">✕</button></div>
 <div class="ai-log"></div><div class="ai-q"></div>
 <form class="ai-f"><input placeholder="Напишите вопрос…" aria-label="Сообщение"><button aria-label="Отправить">→</button></form>
</div>`);
const ai=$('.ai'),log=$('.ai-log'),qb=$('.ai-q'),aiIn=$('.ai-f input');let aiStarted=false,lead={stage:0};
const add=(t,who='bot',cls='')=>{const m=document.createElement('div');m.className=`msg ${who} ${cls}`;m.innerHTML=t;log.appendChild(m);log.scrollTop=1e5;return m};
const quick=list=>{qb.innerHTML=list.map(x=>`<button type="button">${x}</button>`).join('');$$('button',qb).forEach(b=>b.onclick=()=>user(b.textContent))};
const say=(t,q)=>{const ty=add('администратор печатает<span>…</span>','bot','typing');setTimeout(()=>{ty.remove();add(t);if(q)quick(q)},650+Math.min(t.length*6,900))};
const MAIN=['Хочу учиться','Процедура','Сертификат','Цены','Адрес'];
const KB=[
 [/учи|курс|обуч|школ|научит|ученик|с нуля|pro/i,()=>{lead.topic='Обучение';say(`В школе три курса:<br>• Базовый PMU — от 45 000 ₽<br>• Magnum Lips — от 35 000 ₽<br>• Камуфляж шрамов — от 45 000 ₽<br>Какой интересен?`,['Базовый PMU','Magnum Lips','Камуфляж шрамов'])}],
 [/базов/i,()=>{lead.topic='Базовый курс PMU';ask('Базовый курс PMU: брови, губы и межресничка — полный старт в профессии, от 45 000 ₽. Даты и программу пришлём по запросу.')}],
 [/magnum|магнум/i,()=>{lead.topic='Magnum Lips';ask('Magnum Lips — авторская техника Евгении: естественные и объёмные губы, от 35 000 ₽.')}],
 [/камуфл.*шрам|курс.*камуф/i,()=>{lead.topic='Курс: камуфляж шрамов';ask('Курс «Камуфляж шрамов» — эстетическое восстановление кожи, работа с разными типами шрамов, от 45 000 ₽.')}],
 [/сертиф|подар/i,()=>{lead.topic='Сертификат';say('Подарочный сертификат можно собрать на сумму, процедуру или курс — оформление в разделе <a href="gift.html">Сертификат</a>. Помочь с выбором?',['Хочу сертификат','Цены'])}],
 [/хочу сертификат/i,()=>{lead.topic='Сертификат';ask('Отлично, подберём номинал вместе.')}],
 [/процедур|запис|сеанс/i,()=>{lead.topic='Процедура';say('Какая процедура интересует?',['ПМ бровей','ПМ губ','Шрамы','Ареолы','Лазер'])}],
 [/бров/i,()=>{lead.topic='ПМ бровей';ask('ПМ бровей у Евгении — от 8 000 ₽, около 1 ч 20 мин. Коррекция — от 5 500 ₽.')}],
 [/губ/i,()=>{lead.topic='ПМ губ';ask('ПМ губ — от 8 000 ₽, губы 3D — 15 000 ₽. Бьютификация губ — 12 600 ₽.')}],
 [/шрам|рубц|витилиг/i,()=>{lead.topic='Рубцы и шрамы';ask('Камуфляж: рубцы и шрамы — от 5 000 ₽, витилиго — от 5 000 ₽. Перед процедурой — консультация.')}],
 [/ареол/i,()=>{lead.topic='Ареолы';ask('Восстановление ареолы — от 15 500 ₽, около 1 ч 50 мин.')}],
 [/лазер|эпиляц/i,()=>{lead.topic='Лазерная эпиляция';ask('Лазерная эпиляция — от 990 ₽ (подмышки). Акция: бикини + подмышки + ноги полностью — 3 000 ₽.')}],
 [/чистк|косметол|пилинг|лиц/i,()=>{lead.topic='Косметология';ask('Чистка лица — от 4 000 ₽, пилинги — от 2 000 ₽. Полный список — в <a href="prices.html">прайсе</a>.')}],
 [/удал|ремув|тату/i,()=>{lead.topic='Удаление';ask('Удаление ремувером — от 2 000 ₽, удаление тату — от 3 500 ₽.')}],
 [/цен|стоим|сколько|прайс/i,()=>say('Курсы — от 35 000 ₽. Процедуры: ПМ бровей и губ — от 8 000 ₽, межресничка — от 5 500 ₽, шрамы — от 5 000 ₽, ареолы — от 15 500 ₽. Весь прайс с поиском — <a href="prices.html">здесь</a>.',['Хочу учиться','Процедура'])],
 [/адрес|где|наход|карт|доех/i,()=>say(`Студия Beauty Home: ${C.addr}, ${C.addr2}. <a href="${C.ya}" target="_blank" rel="noopener">Открыть карту</a>`,['Режим работы','Хочу учиться'])],
 [/режим|час|время|работает|открыт/i,()=>say('Открываемся в 09:00, работаем по предварительной записи. Онлайн-запись в DIKIDI — круглосуточно.',['Процедура','Адрес'])],
 [/оплат|предоплат|возврат|рассроч|договор/i,()=>say('Место подтверждается 100% предоплатой картой или через СБП. Для обучения можно оплатить по договору до начала занятий. Предоплата возвращается при отмене не позднее чем за 24 часа.',['Хочу учиться'])],
 [/телефон|позвон|whats|ватс|телеграм|telegram/i,()=>say(`Телефон: <a href="${C.telh}">${C.tel}</a>. <a href="${C.wa}" target="_blank" rel="noopener">WhatsApp</a> · <a href="${C.tg}" target="_blank" rel="noopener">Telegram</a>`,MAIN)],
 [/евгени|гаев|преподав|мастер|опыт/i,()=>say('Евгения Гаевая — мастер-тренер, 12+ лет в перманентном макияже, амбассадор A.Sivak, участник и судья профессиональных чемпионатов, автор обучающих программ.',['Хочу учиться','Процедура'])],
 [/привет|здрав|добр/i,()=>say('Здравствуйте! Чем помочь?',MAIN)]
];
function ask(t){say(t+'<br><br>Оставьте имя — администратор свяжется и всё подтвердит. Как вас зовут?');lead.stage=1;quick([])}
function user(t){add(t.replace(/</g,'&lt;'),'me');qb.innerHTML='';
 if(lead.stage===1){lead.name=t;lead.stage=2;return say(`${t.split(' ')[0]}, оставьте телефон для связи:`)}
 if(lead.stage===2){if((t.match(/\d/g)||[]).length<10)return say('Кажется, в номере не хватает цифр. Пример: +7 900 000-00-00');lead.stage=0;
   const ty=add('отправляем заявку<span>…</span>','bot','typing');return setTimeout(()=>{ty.remove();add(`✓ Заявка ушла в Telegram-бот студии (демо)<br><span class="mono" style="opacity:.6;font-size:10px">${lead.topic||'Вопрос'} · ${lead.name}</span>`,'bot','done');setTimeout(()=>say('Администратор свяжется с вами в рабочее время. Что-нибудь ещё?',MAIN),700)},1100)}
 if(/режим работы/i.test(t))return KB.find(k=>k[0].source.startsWith('режим'))[1]();
 const hit=KB.find(([re])=>re.test(t));
 if(hit)hit[1]();else say('Уточню у Евгении и вернусь с ответом. Могу записать ваш вопрос — или выберите тему:',MAIN);
}
const openAI=o=>{ai.classList.toggle('open',o);if(o&&!aiStarted){aiStarted=true;say('Здравствуйте! Я ИИ-администратор школы Евгении Гаевой. Помогу выбрать курс, процедуру или сертификат.',MAIN)}if(o)setTimeout(()=>aiIn.focus(),300)};
$('.ai-fab').onclick=()=>openAI(!ai.classList.contains('open'));$('.ai .x').onclick=()=>openAI(false);
$('.ai-f').onsubmit=e=>{e.preventDefault();const v=aiIn.value.trim();if(v){aiIn.value='';user(v)}};
$$('[data-ai]').forEach(b=>b.addEventListener('click',e=>{e.preventDefault();openAI(true)}));

/* ---------- hero: билеты курсов ---------- */
const tix=$('#tix');
if(tix){let cur=0,tm;
 tix.innerHTML=`<div class="tix-top"><span class="live"><i class="dot"></i>НАБОР ОТКРЫТ</span><span>КУРСЫ / 03</span></div>
 <div class="tix-tabs">${COURSES.map((c,i)=>`<button type="button" data-i="${i}"><small>${c.n}</small><b>${c.short}</b><i class="pb"></i></button>`).join('')}</div>
 <div class="ticket" id="tk"></div><a class="btn btn-white" id="tixbtn" href="#apply">Записаться на курс <span class="arr">→</span></a><div class="tix-note">ДАТЫ И ПРОГРАММА — ПО ЗАПРОСУ</div>`;
 const show=i=>{cur=i;const c=COURSES[i];$$('.tix-tabs button',tix).forEach((b,j)=>{b.classList.remove('on');void b.offsetWidth;b.classList.toggle('on',j===i)});
  $('#tk').innerHTML=`<div class="tmain swap"><span class="mono" style="color:var(--blue)">МОДУЛЬ ${c.n} · ${c.id==='base'?'С НУЛЯ':'PRO'}</span><h3>${c.name}</h3><p class="desc">${c.desc}</p><div class="chips">${c.tags.map(t=>`<span class="tag">${t}</span>`).join('')}</div><div class="price"><small>от </small>${rub(c.price)}</div></div>
  <div class="tstub swap">${img(c.img,c.name)}<span class="mono" style="font-size:10px">GA-${c.n}<br>SARATOV</span><a class="mono" href="${c.page}" style="color:var(--blue);font-size:10px">ПОДРОБНЕЕ →</a></div>`;
  $('#tixbtn').dataset.c=c.id;clearTimeout(tm);tm=setTimeout(()=>show((cur+1)%3),6000)};
 $$('.tix-tabs button',tix).forEach(b=>b.onclick=()=>show(+b.dataset.i));
 $('#tixbtn').onclick=()=>{const s=$('#apply select');if(s)s.value=COURSES[cur].name};
 tix.addEventListener('mouseenter',()=>clearTimeout(tm));tix.addEventListener('mouseleave',()=>{tm=setTimeout(()=>show((cur+1)%3),3000)});
 show(0);}

/* ---------- досье ---------- */
$$('[data-dossier]').forEach(el=>{el.innerHTML=`<div class="dos">
 <div class="dos-photo">${img('ev-studio','Евгения Гаевая в студии, стена дипломов','',false)}<div class="cap"><span class="mono" style="opacity:.75">ПРЕПОДАВАТЕЛЬ</span><b>Евгения Гаевая</b><span style="font-size:14px">мастер-тренер, основатель Beauty Home</span></div></div>
 <div class="dos-body">
  <div class="dos-id"><div><span>ИМЯ</span>Евгения Гаевая</div><div><span>РОЛЬ</span>мастер-тренер PMU</div><div><span>ГОРОД</span>Саратов</div><div><span>БРЕНД</span>A.Sivak</div></div>
  <div class="facts">${REGALIA.map((r,i)=>`<div class="fact rv-in"><span class="n">F/0${i+1}</span><b>${r}</b></div>`).join('')}</div>
  <div class="mats">
   <a class="mat" href="${PH('school-manual')}" data-lbsingle="Методичка базового курса">${img('school-manual','Методичка «Перманентный макияж. Базовый курс»')}<div><span class="mono" style="color:var(--blue)">МАТЕРИАЛ_01</span><b>Методичка «Перманентный макияж. Базовый курс»</b><p>Авторская методичка базового курса</p></div></a>
   <a class="mat" href="${PH('press-magazine')}" data-lbsingle="Статья о Евгении в журнале">${img('press-magazine','Статья с Евгенией Гаевой в журнале')}<div><span class="mono" style="color:var(--blue)">МАТЕРИАЛ_02</span><b>Публикация в журнале</b><p>Статья о Евгении и её работе</p></div></a>
  </div>
 </div></div>`});

/* ---------- маршрут ---------- */
const route=$('#route');
if(route){const S=[['Заявка','Оставляете заявку на сайте, в мессенджере или через ИИ-администратора.'],['Консультация','Обсуждаем ваш опыт и цели, отвечаем на вопросы о формате.'],['Выбор курса','Базовый PMU, Magnum Lips или Камуфляж шрамов — под вашу задачу.'],['Обучение','Теория и разбор техники с мастером-тренером в студии Beauty Home.'],['Практика на моделях','Отработка на моделях под контролем преподавателя.'],['Старт в профессии','Выходите на первых клиенток с понятной системой работы.']];
 route.innerHTML=`<i class="fill"></i>`+S.map((s,i)=>`<div class="step"><span class="k">0${i+1}</span><div><h3>${s[0]}</h3><p>${s[1]}</p></div></div>`).join('');
 const upd=()=>{const r=route.getBoundingClientRect(),vh=innerHeight;let p=(vh*.75-r.top)/(r.height+vh*.1);p=Math.max(0,Math.min(1,p));route.style.setProperty('--p',p*100+'%');$$('.step',route).forEach((s,i)=>s.classList.toggle('on',p>=i/6+.02))};
 addEventListener('scroll',upd,{passive:true});upd();}

/* ---------- калькулятор окупаемости ---------- */
const calc=$('#calc');
if(calc){let course=0;
 calc.innerHTML=`<div class="calc-in">
  <div class="fld"><div class="lbl">01 · Курс</div><div class="seg" id="cseg">${COURSES.map((c,i)=>`<button type="button" class="${i?'':'on'}" data-i="${i}">${c.short}</button>`).join('')}</div></div>
  <div class="fld"><label for="cc">02 · Стоимость обучения</label><div class="money"><input id="cc" inputmode="numeric" value="45 000"><span>₽</span></div></div>
  <div class="fld"><label for="cp">03 · Цена вашей процедуры <span style="text-transform:none">у Евгении ПМ бровей — от 8 000 ₽</span></label><div class="money"><input id="cp" inputmode="numeric" value="8 000"><span>₽</span></div></div>
  <div class="fld" style="margin:0"><label for="cn">04 · Клиенток в месяц <output id="cno">4</output></label><input type="range" id="cn" min="1" max="30" value="4"><div class="ticks"><span>1</span><span>10</span><span>20</span><span>30</span></div></div>
 </div>
 <div class="calc-out"><div><span class="mono" style="opacity:.6">ОКУПАЕМОСТЬ ОБУЧЕНИЯ</span><div class="big" id="cm" style="margin-top:18px">0,9<small>мес.</small></div></div>
  <div><div class="bars" id="cb">${'<i></i>'.repeat(12)}</div><div class="ticks" style="color:rgba(255,255,255,.5)"><span>1 мес</span><span>6</span><span>12 мес</span></div></div>
  <div><div class="calc-row"><span>Доход в месяц</span><b id="r1"></b></div><div class="calc-row"><span>Процедур до окупаемости</span><b id="r2"></b></div><div class="calc-row"><span>За 12 месяцев</span><b id="r3"></b></div></div>
  <p class="note">Расчёт ориентировочный: без учёта материалов, аренды и налогов. Это не гарантия дохода — реальный результат зависит от практики и потока клиенток.</p></div>`;
 const num=v=>+String(v).replace(/\D/g,'')||0, nf=n=>n.toLocaleString('ru-RU');
 const run=()=>{const cost=num($('#cc').value),pr=num($('#cp').value),n=+$('#cn').value,inc=pr*n;
  $('#cno').textContent=n;$('#cn').style.setProperty('--v',(n-1)/29*100+'%');
  const m=inc?cost/inc:0;$('#cm').innerHTML=(inc?Math.max(.1,Math.round(m*10)/10).toString().replace('.',','):'—')+'<small>мес.</small>';
  $('#r1').textContent=rub(inc);$('#r2').textContent=pr?Math.ceil(cost/pr):'—';$('#r3').textContent=rub(inc*12);
  const max=Math.max(inc*12,cost);$$('#cb i').forEach((b,i)=>{const cum=inc*(i+1);b.style.height=Math.max(4,cum/max*100)+'%';b.className=cum<cost?'pay':'prof'})};
 $$('#cseg button').forEach(b=>b.onclick=()=>{course=+b.dataset.i;$$('#cseg button').forEach(x=>x.classList.toggle('on',x===b));$('#cc').value=nf(COURSES[course].price);run()});
 ['cc','cp'].forEach(id=>$('#'+id).addEventListener('input',e=>{const v=num(e.target.value);e.target.value=v?nf(v):'';run()}));
 $('#cn').oninput=run;run();}

/* ---------- квиз ---------- */
const quiz=$('#quiz');
if(quiz){const QS=[
  {q:'С чего вы начинаете?',k:'exp',o:[['zero','С нуля','Хочу новую профессию'],['beauty','Работаю в бьюти','Брови, ресницы, визаж'],['pm','Уже мастер ПМ','Хочу расти и повышать чек'],['tattoo','Тату-мастер','Хочу работать с кожей']]},
  {q:'Какая зона вам ближе?',k:'zone',o:[['all','Всё сразу','Брови, губы, межресничка'],['lips','Губы','Цвет и объём'],['skin','Кожа и шрамы','Камуфляж, восстановление'],['unsure','Пока не знаю','Помогите выбрать']]},
  {q:'Какая цель обучения?',k:'goal',o:[['job','Новая профессия','Выйти на первых клиенток'],['check','Поднять средний чек','Добавить дорогую услугу'],['niche','Узкая ниша','Стать специалистом по сложным случаям'],['self','Для себя','Разобраться в теме']]}
 ];const A={};let st=0;
 quiz.innerHTML=`<div class="quiz-side"><div class="qwrap"><span class="mono" style="opacity:.7">ПОДБОР КУРСА</span><div class="st" id="qst">1<small>/4</small></div></div><div class="qwrap" style="width:100%"><div class="qprog"><i id="qpr"></i></div><p class="mono" style="opacity:.7;margin-top:10px;font-size:10px">30 СЕКУНД · БЕЗ РЕГИСТРАЦИИ</p></div></div>
 <div class="quiz-stage">${QS.map((s,i)=>`<div class="scene ${i?'':'on'}" data-s="${i}"><span class="mono" style="color:var(--blue)">ВОПРОС 0${i+1}</span><h3>${s.q}</h3><div class="opts">${s.o.map((o,j)=>`<button type="button" class="opt" data-k="${s.k}" data-v="${o[0]}"><span class="mono">0${j+1}</span><b>${o[1]}</b><span>${o[2]}</span></button>`).join('')}</div><div class="qnav">${i?'<button type="button" class="btn btn-line qback">← Назад</button>':''}</div></div>`).join('')}
 <div class="scene" data-s="3"><span class="mono" style="color:var(--blue)">РЕЗУЛЬТАТ</span><h3>Ваш курс готов</h3><div class="qres"><div class="card" id="qcard"></div>
  <form class="form" id="qform"><input class="inp" required placeholder="Имя" aria-label="Имя"><input class="inp" required type="tel" placeholder="Телефон" aria-label="Телефон"><button class="btn btn-ink">Получить программу курса →</button><div class="ok"><span class="mono">● ДЕМО</span><b>Заявка ушла в Telegram-бот студии</b><span>Программу и даты пришлют в мессенджер. Ничего не отправлено — это демо.</span></div></form></div>
  <div class="qnav"><button type="button" class="btn btn-line qback">← Назад</button><button type="button" class="btn btn-line" id="qagain">Пройти заново</button></div></div></div>`;
 const go=n=>{$$('.scene',quiz).forEach((s,i)=>{s.classList.toggle('on',i===n);s.classList.toggle('out',i<n)});st=n;$('#qst').innerHTML=`${n+1}<small>/4</small>`;$('#qpr').style.width=(n+1)*25+'%'};
 $$('.opt',quiz).forEach(b=>b.onclick=()=>{A[b.dataset.k]=b.dataset.v;$$(`.opt[data-k=${b.dataset.k}]`,quiz).forEach(x=>x.classList.toggle('on',x===b));
  if(st===2){const c=(A.exp==='zero'||A.exp==='beauty'||A.zone==='all'||A.zone==='unsure')?COURSES[0]:A.zone==='lips'?COURSES[1]:COURSES[2];
   const note=(c.id==='base'&&(A.zone==='lips'||A.zone==='skin'))?`<p style="margin-top:10px;font-size:14px;opacity:.8">После базы логичный следующий шаг — ${A.zone==='lips'?'Magnum Lips':'Камуфляж шрамов'}.</p>`:'';
   $('#qcard').innerHTML=`<span class="mono" style="opacity:.7">МОДУЛЬ ${c.n}</span><h4>${c.name}</h4><p style="opacity:.85">${c.desc}</p><p style="font-size:30px;font-weight:800;letter-spacing:-.05em;margin-top:14px">от ${rub(c.price)}</p>${note}<a class="mono" href="${c.page}" style="display:inline-block;margin-top:12px;border-bottom:1px solid">ПОДРОБНЕЕ О КУРСЕ →</a>`}
  setTimeout(()=>go(st+1),280)});
 $$('.qback',quiz).forEach(b=>b.onclick=()=>go(st-1));$('#qagain').onclick=()=>{$$('.opt',quiz).forEach(x=>x.classList.remove('on'));$('#qform .ok').classList.remove('show');go(0)};
 $('#qform').onsubmit=e=>{e.preventDefault();$('#qform .ok').classList.add('show')};}

/* ---------- работы + лайтбокс ---------- */
document.body.insertAdjacentHTML('beforeend',`<div class="lb" role="dialog" aria-label="Просмотр фото"><button class="x" aria-label="Закрыть">✕</button><button class="pv" aria-label="Назад">←</button><img alt=""><button class="nx" aria-label="Вперёд">→</button><div class="lcap"></div></div>`);
const lb=$('.lb');let lbList=[],lbI=0;
const lbShow=i=>{lbI=(i+lbList.length)%lbList.length;const [src,cap]=lbList[lbI];const im=$('img',lb);im.src=src;im.alt=cap;$('.lcap',lb).textContent=cap+(lbList.length>1?` · ${lbI+1}/${lbList.length}`:'');$('.pv',lb).style.display=$('.nx',lb).style.display=lbList.length>1?'':'none';lb.classList.add('open')};
$('.x',lb).onclick=()=>lb.classList.remove('open');lb.onclick=e=>{if(e.target===lb)lb.classList.remove('open')};$('.pv',lb).onclick=()=>lbShow(lbI-1);$('.nx',lb).onclick=()=>lbShow(lbI+1);
addEventListener('keydown',e=>{if(!lb.classList.contains('open'))return;if(e.key==='Escape')lb.classList.remove('open');if(e.key==='ArrowLeft')lbShow(lbI-1);if(e.key==='ArrowRight')lbShow(lbI+1)});
document.addEventListener('click',e=>{const a=e.target.closest('[data-lbsingle]');if(a){e.preventDefault();lbList=[[a.getAttribute('href'),a.dataset.lbsingle]];lbShow(0)}});
$$('[data-works]').forEach(el=>{const lim=+el.dataset.works||99,list=WORKS.slice(0,lim);
 const cats=[['all','Все'],['brows','Брови'],['lips','Губы'],['skin','Кожа'],['studio','Студия']];
 el.innerHTML=`<div class="filters">${cats.map(([k,t],i)=>`<button type="button" class="${i?'':'on'}" data-f="${k}">${t}<sup>${k==='all'?list.length:list.filter(w=>w[1].includes(k)).length}</sup></button>`).join('')}</div>
 <div class="wgrid">${list.map((w,i)=>`<figure class="${w[3]?'tall':''}" data-c="${w[1]}" data-i="${i}">${img(w[0],w[2])}<figcaption>${w[2]}</figcaption></figure>`).join('')}</div>`;
 const vis=()=>$$('figure',el).filter(f=>!f.classList.contains('hide'));
 $$('.filters button',el).forEach(b=>b.onclick=()=>{$$('.filters button',el).forEach(x=>x.classList.toggle('on',x===b));const f=b.dataset.f;$$('figure',el).forEach(fg=>fg.classList.toggle('hide',f!=='all'&&!fg.dataset.c.includes(f)))});
 el.addEventListener('click',e=>{const fg=e.target.closest('figure');if(!fg)return;const v=vis();lbList=v.map(x=>{const w=list[+x.dataset.i];return[PH(w[0]),w[2]]});lbShow(v.indexOf(fg))});});

/* ---------- отзывы ---------- */
$$('[data-reviews]').forEach(el=>{const lim=+el.dataset.reviews||99;
 el.innerHTML=`<div class="rv-head"><div class="rv-score">5.0</div><div><div class="stars">★★★★★</div><span class="mono">18 оценок · 11 отзывов · DIKIDI</span></div><a class="btn btn-line" style="margin-left:auto" href="${C.dikidi}" target="_blank" rel="noopener">Все отзывы в DIKIDI ↗</a></div>
 <div class="rv">${REVIEWS.slice(0,lim).map(r=>`<article class="rcard rv-in"><div class="top"><span class="stars">★★★★★</span><span class="tag" style="color:var(--blue)">${r[2]}</span></div><p>«${r[3]}»</p><div class="who"><span class="av">${r[0][0]}</span><div><b>${r[0]}</b><span>${r[1]} · DIKIDI</span></div></div></article>`).join('')}</div>`});

/* ---------- FAQ ---------- */
$$('[data-faq]').forEach(el=>{el.className='faq';el.innerHTML=FAQ.map((f,i)=>`<details${i?'':' open'}><summary><span class="mono">Q/0${i+1}</span>${f[0]}<i>+</i></summary><div class="a">${f[1]}</div></details>`).join('')});

/* ---------- школа: список курсов / страница курса ---------- */
const courseBlock=c=>`<article class="course rv-in" id="${c.id}">
 <div class="cno">МОДУЛЬ<b>${c.n}</b></div>
 <div class="cmain"><div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:16px">${c.tags.map(t=>`<span class="tag" style="color:var(--blue)">${t}</span>`).join('')}</div><h2>${c.name}</h2><p class="lead">${c.lead}</p>
  <div class="cols"><div class="box"><h4>Кому подходит</h4><ul>${c.forWho.map(x=>`<li>${x}</li>`).join('')}</ul></div><div class="box"><h4>Что получите</h4><ul>${c.get.map(x=>`<li>${x}</li>`).join('')}</ul></div>
  <div class="box"><h4>Формат оплаты</h4><ul><li>100% предоплата картой или через СБП</li><li>Или по договору до начала занятий — наличными или безналичным способом</li></ul></div><div class="box"><h4>Программа</h4><ul><li>Подробную программу, длительность и даты потока пришлём по запросу в Telegram или WhatsApp</li></ul></div></div></div>
 <div class="cside">${img(c.img,c.name)}<div class="pricecard"><span class="mono" style="opacity:.75">СТОИМОСТЬ</span><div class="p">от ${rub(c.price)}</div><div class="meter">${c.meter.map(m=>`<span>${m[0]}<em style="font-style:normal">●</em></span><i style="--w:${m[1]}%"></i>`).join('')}</div><a class="btn btn-white" href="index.html#apply" data-course="${c.name}">Записаться →</a></div>${c.page&&page==='school'?`<a class="btn btn-line" href="${c.page}">Страница курса →</a>`:''}</div>
</article>`;
const sl=$('#school-list');if(sl)sl.innerHTML=COURSES.map(courseBlock).join('');
const cp=$('#course-page');if(cp){const c=COURSES.find(x=>x.id===cp.dataset.c);cp.innerHTML=courseBlock(c);
 const others=$('#other-courses');if(others)others.innerHTML=COURSES.filter(x=>x!==c).map(x=>`<a class="mat" href="${x.page}">${img(x.img,x.name)}<div><span class="mono" style="color:var(--blue)">МОДУЛЬ ${x.n}</span><b>${x.name}</b><p>от ${rub(x.price)}</p></div></a>`).join('');}
$$('[data-course]').forEach(a=>a.addEventListener('click',()=>sessionStorage.setItem('gcourse',a.dataset.course)));

/* ---------- процедуры (компактно на главной) ---------- */
const proc=$('#proc-list');
if(proc){const P=[['ПМ бровей','Перманентный макияж',8000],['ПМ губ','Перманентный макияж',8000],['Межресничка','Перманентный макияж',5500],['Рубцы и шрамы','Камуфляж',5000],['Восстановление ареолы','Эстетическая реконструкция',15500],['Удаление ремувером','Брови / губы',2000],['Чистка лица','Косметология',4000],['Лазерная эпиляция','Аппаратная эпиляция',990],['Плазменное омоложение','Веки, овал, шея',2500]];
 proc.innerHTML=P.map((p,i)=>`<a class="prow" href="prices.html"><span class="mono">${String(i+1).padStart(2,'0')}</span><b>${p[0]}<small>${p[1]}</small></b><span class="pr">от ${rub(p[2])}</span></a>`).join('')+`<div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:24px"><a class="btn btn-blue" href="prices.html">Весь прайс с поиском →</a><a class="btn btn-line" href="${C.dikidi}" target="_blank" rel="noopener">Записаться в DIKIDI ↗</a></div>`;}

/* ---------- прайс с поиском ---------- */
const pl=$('#price-list');
if(pl){const cats=$('#pcats'),q=$('#pq'),cnt=$('#pcnt');let cat='all';
 cats.innerHTML=`<button type="button" class="on" data-c="all">Все</button>`+PRICES.map(g=>`<button type="button" data-c="${g.id}">${g.t}</button>`).join('');
 pl.innerHTML=PRICES.map((g,gi)=>`<section class="pgroup" data-g="${g.id}"><h2><span class="mono">${String(gi+1).padStart(2,'0')}</span>${g.t}<small>${g.items.length} позиций</small></h2>${g.items.map(it=>`<div class="pitem" data-t="${it[0].toLowerCase()} ${g.t.toLowerCase()}"><span class="t">${it[0]}</span><span class="d">${it[1]}</span><span class="v ${it[2]==null?'q':''}">${it[2]==null?'уточняйте у администратора':(it[3]?'от ':'')+rub(it[2])}</span></div>`).join('')}</section>`).join('')+`<p class="empty" id="pempty">Ничего не нашли. Спросите <a href="#" data-ai style="color:var(--blue);text-decoration:underline">ИИ-администратора</a> или позвоните: ${C.tel}</p>`;
 $$('[data-ai]',pl).forEach(b=>b.addEventListener('click',e=>{e.preventDefault();openAI(true)}));
 const run=()=>{const s=q.value.trim().toLowerCase();let n=0;
  $$('.pgroup',pl).forEach(g=>{let gv=0;const okc=cat==='all'||g.dataset.g===cat;
   $$('.pitem',g).forEach(it=>{const t=$('.t',it),raw=t.dataset.raw||(t.dataset.raw=t.textContent);const ok=okc&&(!s||it.dataset.t.includes(s));it.classList.toggle('hide',!ok);
    t.innerHTML=s&&ok?raw.replace(new RegExp('('+s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+')','ig'),'<mark>$1</mark>'):raw;if(ok){gv++;n++}});
   g.classList.toggle('hide',!gv)});cnt.textContent=`${n} УСЛУГ`;$('#pempty').style.display=n?'none':'block'};
 q.addEventListener('input',run);$$('button',cats).forEach(b=>b.onclick=()=>{cat=b.dataset.c;$$('button',cats).forEach(x=>x.classList.toggle('on',x===b));run()});
 const hq=new URLSearchParams(location.search).get('q');if(hq){q.value=hq}run();}

/* ---------- формы заявок (демо) ---------- */
$$('form[data-demo]').forEach(f=>{const sel=$('select',f),gc=sessionStorage.getItem('gcourse');if(sel&&gc){sel.value=gc;sessionStorage.removeItem('gcourse')}
 f.onsubmit=e=>{e.preventDefault();const b=$('button',f);b.textContent='Отправляем…';setTimeout(()=>{$('.ok',f).classList.add('show');b.textContent='Заявка принята ✓'},800)}});

/* ---------- reveal + неразрывные пробелы ---------- */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('vis');io.unobserve(e.target)}}),{threshold:.12});
$$('.rv-in').forEach(el=>io.observe(el));
const tw=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,{acceptNode:n=>/SCRIPT|STYLE|TEXTAREA/.test(n.parentNode.nodeName)?2:1});
const re=/(^|[\s(«])(в|и|с|к|у|о|а|на|по|за|до|от|не|из|для|без|при|или|что|как|его|её)\s/gi;let n;while((n=tw.nextNode()))if(re.test(n.nodeValue)){re.lastIndex=0;n.nodeValue=n.nodeValue.replace(re,'$1$2\u00a0').replace(re,'$1$2\u00a0')}

/* ---------- сертификат ---------- */
const gift=$('#gift');
if(gift){const G={type:'Сумма',val:'10 000 ₽',occ:'День рождения',d:'blue',to:'',from:'',wish:'',del:'Telegram / WhatsApp',date:''};
 const no='GA-'+String(Math.floor(100000+Math.random()*899999));
 const tk=$('#tk3'),stage=$('.g-stage');
 const set=(k,v)=>{G[k]=v;const el=$(`[data-p=${k}]`,tk);if(el){el.textContent=v||el.dataset.ph;el.classList.remove('stamp');void el.offsetWidth;el.classList.add('stamp')}};
 // QR
 let seed=+no.slice(3);const rnd=()=>(seed=(seed*9301+49297)%233280)/233280;
 $('.qr',tk).innerHTML=Array.from({length:121},(_,i)=>{const x=i%11,y=Math.floor(i/11),f=(a,b)=>x>=a&&x<a+3&&y>=b&&y<b+3;const fin=f(0,0)||f(8,0)||f(0,8);return `<i class="${fin?(x%8===1&&y%8===1?'o':''):(rnd()>.5?'':'o')}"></i>`}).join('');
 $('.no',tk).textContent=no;$('#gno').textContent=no;
 // values
 const VALS={'Сумма':['3 000 ₽','5 000 ₽','8 000 ₽','10 000 ₽','15 000 ₽','20 000 ₽'],'Процедура':['ПМ бровей','ПМ губ','Межресничка','Чистка лица','Лазерная эпиляция','Восстановление ареолы'],'Курс':['Базовый курс PMU','Magnum Lips','Камуфляж шрамов']};
 const PR={'ПМ бровей':'от 8 000 ₽','ПМ губ':'от 8 000 ₽','Межресничка':'от 5 500 ₽','Чистка лица':'от 4 000 ₽','Лазерная эпиляция':'от 990 ₽','Восстановление ареолы':'от 15 500 ₽','Базовый курс PMU':'от 45 000 ₽','Magnum Lips':'от 35 000 ₽','Камуфляж шрамов':'от 45 000 ₽'};
 const vals=$('#gvals');
 const drawVals=()=>{vals.innerHTML=VALS[G.type].map((v,i)=>`<button type="button" class="${i===(G.type==='Сумма'?3:0)?'on':''}">${v}</button>`).join('');set('val',$('.on',vals).textContent);set('kind',G.type==='Сумма'?'НОМИНАЛ':G.type==='Курс'?'ОБУЧЕНИЕ':'ПРОЦЕДУРА');
  $$('button',vals).forEach(b=>b.onclick=()=>{$$('button',vals).forEach(x=>x.classList.toggle('on',x===b));set('val',b.textContent)})};
 $$('.gchips[data-k]').forEach(g=>$$('button',g).forEach(b=>b.onclick=()=>{$$('button',g).forEach(x=>x.classList.toggle('on',x===b));const k=g.dataset.k;if(k==='type'){G.type=b.textContent;drawVals()}else set(k,b.textContent)}));
 drawVals();
 $$('.designs button').forEach(b=>b.onclick=()=>{$$('.designs button').forEach(x=>x.classList.toggle('on',x===b));G.d=b.dataset.v;tk.dataset.d=G.d;stage.dataset.d=G.d});
 $$('[data-in]').forEach(i=>i.addEventListener('input',()=>set(i.dataset.in,i.value.trim())));
 const dt=$('#gdate');const today=new Date();dt.min=today.toISOString().slice(0,10);dt.addEventListener('change',()=>set('date',dt.value?dt.value.split('-').reverse().join('.'):''));
 // scenes
 const sc=$$('.gs'),prog=$('.g-prog');prog.innerHTML=sc.map(()=>'<i></i>').join('');let cur=0;
 const go=n=>{if(n<0||n>=sc.length)return;sc.forEach((s,i)=>{s.classList.toggle('on',i===n);s.classList.toggle('out',i<n)});$$('i',prog).forEach((p,i)=>p.classList.toggle('on',i<=n));cur=n;
  if(n===4){const val=G.type==='Сумма'?G.val:`${G.val} · ${PR[G.val]||''}`;$('#gsum').innerHTML=[['Повод',G.occ],['Сертификат',G.type],['Номинал / услуга',val],['Кому',G.to||'—'],['От кого',G.from||'—'],['Доставка',G.del+(G.date?' · '+G.date:'')],['К оплате',G.type==='Сумма'?G.val:(PR[G.val]||'').replace('от ','')+' *']].map(r=>`<div><span>${r[0]}</span><b>${r[1]}</b></div>`).join('')}
  if(innerWidth<980)scrollTo({top:0,behavior:'smooth'})};
 $$('[data-next]').forEach(b=>b.onclick=()=>go(cur+1));$$('[data-prev]').forEach(b=>b.onclick=()=>go(cur-1));
 $('#gpay').onclick=function(){this.textContent='Проводим оплату (демо)…';this.disabled=true;setTimeout(()=>{go(5);tk.classList.add('torn');$('.g-done').classList.add('show');this.textContent='Оплатить онлайн (демо)';this.disabled=false},1300)};
 $('#gagain').onclick=()=>{tk.classList.remove('torn');$('.g-done').classList.remove('show');go(0)};
 // tilt
 const view=$('.g-view');let idle=true,t0=0;
 view.addEventListener('pointermove',e=>{idle=false;const r=view.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;tilt(x,y)});
 view.addEventListener('pointerleave',()=>idle=true);
 const tilt=(x,y)=>{tk.style.setProperty('--ry',x*34+'deg');tk.style.setProperty('--rx',-y*26+'deg');tk.style.setProperty('--hx',50+x*120+'%');tk.style.setProperty('--hy',50+y*120+'%');tk.style.setProperty('--gx',50+x*90+'%');tk.style.setProperty('--gy',50+y*90+'%')};
 addEventListener('deviceorientation',e=>{if(e.gamma==null)return;idle=false;tilt(Math.max(-.5,Math.min(.5,e.gamma/50)),Math.max(-.5,Math.min(.5,(e.beta-45)/60)))});
 (function loop(t){if(idle){t0+=.012;tilt(Math.sin(t0)*.32,Math.cos(t0*.8)*.18)}requestAnimationFrame(loop)})();
}
})();
