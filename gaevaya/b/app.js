(function(){
var page=document.body.dataset.page||'';
var TEL='+7 (927) 118-00-03',TELH='tel:+79271180003',WA='https://wa.me/79271180003',TG='https://t.me/+79271180003',DK='https://dikidi.net/1615054';
var IG='https://www.instagram.com/evgenia_gaevaya',VK='https://vk.ru/evgeniagaevaya';
var ADDR='Саратов, ЖК «Лазурный», ул.&nbsp;Пугачёва, 51Б';
var ico={
 tel:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2"/></svg>',
 wa:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M3.5 20.5l1.3-4.2A8.5 8.5 0 1 1 8 19.4z"/><path d="M9 8.5c0 3.5 3 6.5 6.5 6.5l1-1.8-2-1-1 .9c-1-.4-2.2-1.6-2.6-2.6l.9-1-1-2z"/></svg>',
 tg:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M21 4L2.8 11.2l5.6 2 2.1 6.3 3.2-3.8 4.8 3.5z"/><path d="M8.4 13.2L18 7l-7.5 8"/></svg>',
 dk:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><rect x="3.5" y="5" width="17" height="15.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/></svg>'
};
/* header */
var nav=[['index.html#contents','Содержание','—'],['school.html','Школа','II'],['prices.html','Цены','III'],['index.html#works','Работы','IV'],['gift.html','Сертификат','✉'],['index.html#footer','Контакты','64']];
var cur={school:'school.html',prices:'prices.html',gift:'gift.html'}[page];
var h=document.getElementById('hdr');
if(h){h.innerHTML='<div class="strip"><div class="wrap"><a href="../">← все варианты</a><span class="hide-m">Школа PMU · Студия Beauty Home · Саратов</span><a href="'+TELH+'">'+TEL+'</a></div></div>'+
 '<nav class="nav"><div class="wrap"><a class="logo" href="index.html">GAEVAYA<small>PMU School · Beauty Home</small></a><div class="menu">'+
 nav.map(function(n){return '<a href="'+n[0]+'"'+(n[0]===cur?' class="on"':'')+'>'+n[1]+'</a>'}).join('')+
 '</div><a class="btn fill sm" href="'+DK+'" target="_blank" rel="noopener">Записаться</a><button class="burger" aria-label="Меню"><i></i><i></i></button></div></nav>'+
 '<div class="drawer">'+nav.map(function(n){return '<a href="'+n[0]+'">'+n[1]+'<span>'+n[2]+'</span></a>'}).join('')+'<a href="'+DK+'" target="_blank" rel="noopener">Записаться онлайн<span>DIKIDI</span></a></div>';
 h.querySelector('.burger').onclick=function(){document.body.classList.toggle('open')};
 h.querySelectorAll('.drawer a').forEach(function(a){a.onclick=function(){document.body.classList.remove('open')}});
}
/* footer */
var f=document.getElementById('ftr');
if(f){f.outerHTML='<footer class="last" id="footer"><div class="wrap"><div class="last-top"><div><span class="kicker">Последняя страница · стр. 64</span><h2>До&nbsp;встречи <em>в&nbsp;студии</em></h2>'+
 '<p class="lead" style="margin-top:22px">'+ADDR+'.<br>С&nbsp;09:00, по&nbsp;предварительной записи.</p>'+
 '<div class="rounds"><a class="round" href="'+TELH+'" aria-label="Позвонить">'+ico.tel+'</a><a class="round" href="'+WA+'" target="_blank" rel="noopener" aria-label="WhatsApp">'+ico.wa+'</a><a class="round" href="'+TG+'" target="_blank" rel="noopener" aria-label="Telegram">'+ico.tg+'</a><a class="round" href="'+DK+'" target="_blank" rel="noopener" aria-label="Запись DIKIDI">'+ico.dk+'</a></div>'+
 '<div class="pills"><a class="pill" href="'+IG+'" target="_blank" rel="noopener">Instagram</a><a class="pill" href="'+VK+'" target="_blank" rel="noopener">VK</a><a class="pill" href="'+DK+'" target="_blank" rel="noopener">DIKIDI</a><a class="pill" href="https://yandex.ru/maps/org/beauty_home/12686292951/" target="_blank" rel="noopener">Яндекс Карты</a><a class="pill" href="https://2gis.ru/saratov/geo/70000001055308323" target="_blank" rel="noopener">2ГИС</a></div></div>'+
 '<div class="map"><iframe src="https://yandex.ru/map-widget/v1/?ll=46.002941%2C51.528873&mode=search&oid=12686292951&ol=biz&z=16" loading="lazy" title="Beauty Home на карте"></iframe></div></div>'+
 '<div class="imprint"><div><h6>Издатель</h6><p>ИП Гаевая Евгения Алексеевна<br>ИНН 645207249299</p></div><div><h6>Редакция</h6><p>Студия Beauty Home<br>'+ADDR+'<br>Фрунзенский район</p></div><div><h6>Связь</h6><p><a href="'+TELH+'">'+TEL+'</a><br><a href="'+WA+'" target="_blank" rel="noopener">WhatsApp</a> · <a href="'+TG+'" target="_blank" rel="noopener">Telegram</a></p></div><div><h6>Разделы</h6><p><a href="school.html">Школа PMU</a><br><a href="prices.html">Процедуры и&nbsp;цены</a><br><a href="gift.html">Подарочный сертификат</a></p></div></div>'+
 '<div class="colophon"><div class="barcode"><span class="bars"></span><small>Выпуск № 12 · 2026<br>Тираж: 1 экземпляр — ваш</small></div><small>Оплата: 100% предоплата картой или СБП · Возврат при отмене не&nbsp;менее чем за&nbsp;24&nbsp;ч<br>© 2026 GAEVAYA · Демо-версия сайта</small></div></div></footer>';}
var b=document.createElement('div');b.className='badge';b.innerHTML='<span>Демо</span><a href="../">← все варианты</a>';document.body.appendChild(b);

/* reveal */
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12,rootMargin:'0px 0px -6% 0px'});
document.querySelectorAll('.rv').forEach(function(el){el.innerHTML='<span class="rvi">'+el.innerHTML+'</span>'});document.querySelectorAll('.rv').forEach(function(el){el.innerHTML='<span class="rvi">'+el.innerHTML+'</span>'});document.querySelectorAll('.rv,.up').forEach(function(el){io.observe(el)});
window.addEventListener('load',function(){document.body.classList.add('loaded')});
setTimeout(function(){document.body.classList.add('loaded')},300);

/* lightbox */
var LB=[],li=0,lb=document.createElement('div');lb.className='lb';
lb.innerHTML='<button class="x" aria-label="Закрыть">×</button><button class="pv" aria-label="Назад">←</button><img alt=""><button class="nx" aria-label="Вперёд">→</button><p></p>';
document.body.appendChild(lb);
function show(i){li=(i+LB.length)%LB.length;var o=LB[li];lb.querySelector('img').src='../ph/'+o.n+'.webp';lb.querySelector('p').innerHTML=o.c+' · '+(li+1)+' / '+LB.length;lb.classList.add('on')}
lb.querySelector('.x').onclick=function(){lb.classList.remove('on')};
lb.querySelector('.pv').onclick=function(){show(li-1)};lb.querySelector('.nx').onclick=function(){show(li+1)};
lb.onclick=function(e){if(e.target===lb)lb.classList.remove('on')};
document.addEventListener('keydown',function(e){if(!lb.classList.contains('on'))return;if(e.key==='Escape')lb.classList.remove('on');if(e.key==='ArrowRight')show(li+1);if(e.key==='ArrowLeft')show(li-1)});
function bindLB(){LB=[];document.querySelectorAll('[data-lb]').forEach(function(el,i){LB.push({n:el.dataset.lb,c:el.dataset.cap||''});el.onclick=function(){if(el.closest('.spread')&&el.closest('.spread').dataset.moved==='1')return;show(i)}})}

/* works spread */
var W=[['work-brows-lips',700,700,'Брови и губы','сразу после процедуры'],['work-lips-3',394,700,'Губы','яркий оттенок'],['model-1',697,700,'Брови и губы','портрет'],['work-brows-2',700,700,'Брови','крупный план'],['work-lips-4',394,700,'Губы','натуральный розовый'],['model-4',697,700,'Губы','портрет'],['work-brows-1',700,700,'Брови','после процедуры'],['work-lips-2',394,700,'Губы','во время процедуры'],['model-2',700,523,'Брови и губы','портрет'],['model-3',697,700,'Брови и губы','портрет'],['skin-ba-1',696,700,'Кожа','до / после'],['lash-tint-ba',700,467,'Ресницы','окрашивание до / после'],['skin-ba-2',698,700,'Кожа','до / после'],['studio-cabinet',394,700,'Студия','кабинет ПМ']];
var sp=document.getElementById('spread');
if(sp){sp.innerHTML=W.map(function(w,i){return '<figure><button data-lb="'+w[0]+'" data-cap="'+w[3]+' — '+w[4]+'"><img src="../ph/'+w[0]+'-s.webp" width="'+w[1]+'" height="'+w[2]+'" alt="'+w[3]+': '+w[4]+'" loading="lazy" draggable="false"></button><figcaption><b>'+String(i+1).padStart(2,'0')+'</b>&nbsp;'+w[3]+' — '+w[4]+'</figcaption></figure>'}).join('');
 var pr=document.getElementById('prog');
 function upd(){var m=sp.scrollWidth-sp.clientWidth;var r=m>0?sp.scrollLeft/m:0;pr.style.width=(10+r*90)+'%'}
 sp.addEventListener('scroll',upd,{passive:true});
 document.querySelectorAll('.arrows button').forEach(function(bt){bt.onclick=function(){sp.scrollBy({left:+bt.dataset.dir*sp.clientWidth*.7,behavior:'smooth'})}});
 var down=false,sx=0,sl=0;
 sp.addEventListener('pointerdown',function(e){if(e.pointerType!=='mouse')return;down=true;sx=e.clientX;sl=sp.scrollLeft;sp.dataset.moved='0'});
 window.addEventListener('pointermove',function(e){if(!down)return;var d=e.clientX-sx;if(Math.abs(d)>5){sp.dataset.moved='1';sp.classList.add('drag')}sp.scrollLeft=sl-d});
 window.addEventListener('pointerup',function(){if(!down)return;down=false;sp.classList.remove('drag');setTimeout(function(){sp.dataset.moved='0'},50)});
}
bindLB();

/* chips + demo forms */
document.addEventListener('click',function(e){var c=e.target.closest('.chip');if(c){c.parentNode.querySelectorAll('.chip').forEach(function(x){x.classList.remove('sel')});c.classList.add('sel')}});
function bindForms(root){(root||document).querySelectorAll('form.form').forEach(function(fm){fm.onsubmit=function(e){e.preventDefault();var t=fm.querySelector('[name=phone]');if(t&&t.value.replace(/\D/g,'').length<10){t.focus();t.style.borderColor='#c0392b';return}fm.parentNode.classList.add('sent')}})}
bindForms();
function formHTML(ttl){return '<form class="form" novalidate><label>Имя</label><input name="name" required placeholder="Как к вам обращаться"><label>Телефон</label><input name="phone" type="tel" inputmode="tel" placeholder="+7 (___) ___-__-__"><label>Куда ответить</label><div class="chips"><button type="button" class="chip sel">Telegram</button><button type="button" class="chip">WhatsApp</button><button type="button" class="chip">Звонок</button></div><button class="btn fill" style="margin-top:10px">'+(ttl||'Отправить заявку')+'</button><p class="note" style="opacity:.7">Демо: заявка уходит в&nbsp;Telegram-бот студии&nbsp;— здесь ничего не&nbsp;отправляется.</p></form><div class="ok"><b>Заявка принята</b>Она ушла в&nbsp;Telegram-бот студии (демо). Евгения свяжется с&nbsp;вами в&nbsp;ближайшее время.</div>'}
document.querySelectorAll('[data-form]').forEach(function(el){el.innerHTML=formHTML(el.dataset.form);bindForms(el)});

/* ANKETA */
var R={
 base:{t:'Базовый курс PMU',k:'Школа · с нуля',p:'от 45 000 ₽',d:'Брови, губы и межресничка — полный старт в профессии по авторской методичке. Программу и даты пришлём по запросу.',u:'school.html#base'},
 lips:{t:'Magnum Lips',k:'Школа · авторская техника',p:'от 35 000 ₽',d:'Естественные и объёмные губы. Курс для мастеров, которые хотят усилить работу по губам.',u:'school.html#lips'},
 camoC:{t:'Камуфляж шрамов',k:'Школа · сложная работа',p:'от 45 000 ₽',d:'Эстетическое восстановление кожи и работа с разными типами шрамов.',u:'school.html#camo'},
 brows:{t:'ПМ бровей',k:'Процедура',p:'от 8 000 ₽',d:'Перманентный макияж бровей, 1 ч 20 мин. Коррекция — от 5 500 ₽.',u:'prices.html'},
 lipsP:{t:'ПМ губ',k:'Процедура',p:'от 8 000 ₽',d:'Перманентный макияж губ, 1 ч 20 мин. Объёмные губы 3D — 15 000 ₽.',u:'prices.html'},
 eyes:{t:'Межресничка',k:'Процедура',p:'от 5 500 ₽',d:'Межресничный перманент, 1 ч 20 мин. Стрелка с растушёвкой — 10 000 ₽.',u:'prices.html'},
 scar:{t:'Камуфляж рубцов',k:'Процедура',p:'от 5 000 ₽',d:'Камуфляж рубцов и шрамов, от 45 минут. Начнём с консультации — 1 000 ₽.',u:'prices.html'},
 areola:{t:'Восстановление ареолы',k:'Процедура',p:'от 15 500 ₽',d:'Эстетическая реконструкция и цветокоррекция ареол, около 1 ч 50 мин.',u:'prices.html'},
 remove:{t:'Удаление старого ПМ',k:'Процедура',p:'от 2 000 ₽',d:'Ремувер для бровей и губ — от 2 000 ₽, удаление тату — от 3 500 ₽. Сложные перекрытия — после консультации.',u:'prices.html'}
};
var S={
 s1:{n:'Вопрос 01',q:'Зачем вы открыли этот номер?',o:[['learn','Хочу учиться','Освоить профессию или новую технику'],['proc','Хочу процедуру','Для себя: перманент, камуфляж, удаление']]},
 learn:{n:'Вопрос 02',q:'Какой у вас опыт в перманенте?',o:[['zero','С нуля','Никогда не работала'],['pro','Уже мастер','Хочу расти и брать сложные работы']]},
 zero:{n:'Вопрос 03',q:'Что для вас важнее на старте?',o:[['r:base','Всё сразу','Брови, губы и межресничка'],['r:base','Уверенная база','Методичка и понятная система']]},
 pro:{n:'Вопрос 03',q:'Куда хотите расти?',o:[['r:lips','Губы','Естественные и объёмные'],['r:camoC','Камуфляж шрамов','Эстетическое восстановление кожи'],['r:base','Освежить базу','Брови, губы, межресничка']]},
 proc:{n:'Вопрос 02',q:'Какая зона вас интересует?',o:[['face','Лицо','Брови, губы, глаза'],['skin','Кожа','Рубцы, шрамы, ареолы'],['r:remove','Убрать старый ПМ','Удаление и перекрытия']]},
 face:{n:'Вопрос 03',q:'Что именно хотите подчеркнуть?',o:[['r:brows','Брови','Форма и густота'],['r:lipsP','Губы','Цвет и контур'],['r:eyes','Глаза','Межресничка или стрелка']]},
 skin:{n:'Вопрос 03',q:'С чем хотите поработать?',o:[['r:scar','Рубцы и шрамы','Камуфляж'],['r:areola','Ареолы','Реконструкция и цвет'],['r:scar','Витилиго','Камуфляж, от 5 000 ₽']]}
};
var sc=document.getElementById('scenes');
if(sc){var hist=[],steps=document.querySelectorAll('#qsteps li');
 function mark(n){steps.forEach(function(l,i){l.classList.toggle('on',i===n);l.classList.toggle('done',i<n)})}
 function go(id){var old=sc.querySelector('.scene.on');if(old){old.classList.remove('on');old.classList.add('out');setTimeout(function(){old.remove()},600)}
  var el=document.createElement('div');el.className='scene';
  if(id.indexOf('r:')===0){var r=R[id.slice(2)];mark(3);
   el.innerHTML='<div class="result"><div class="clip"><span class="cap">Вырезка · ваша персональная рекомендация</span><h4>'+r.t+'</h4><p>'+r.d+'</p><div class="row"><span class="cap" style="color:var(--ink)">'+r.k+'</span><b>'+r.p+'</b></div><p style="margin-top:14px"><a href="'+r.u+'" style="border-bottom:1px solid var(--wine);color:var(--wine)">Подробнее →</a></p></div><div>'+formHTML('Хочу так')+'</div></div><button class="back">← Пройти заново</button>';
   el.querySelector('.back').onclick=function(){hist=[];go('s1')};
  }else{var s=S[id];mark(hist.length);
   el.innerHTML='<span class="qn">'+s.n+'</span><h3>'+s.q.replace(/ (в|с|и|к|на|по|за) /g,' $1&nbsp;')+'</h3><div class="opts">'+s.o.map(function(o){return '<button class="opt" data-go="'+o[0]+'"><b>'+o[1]+'</b><small>'+o[2]+'</small></button>'}).join('')+'</div>'+(hist.length?'<button class="back">← Назад</button>':'');
   el.querySelectorAll('.opt').forEach(function(bt){bt.onclick=function(){bt.classList.add('sel');hist.push(id);setTimeout(function(){go(bt.dataset.go)},250)}});
   var bk=el.querySelector('.back');if(bk)bk.onclick=function(){go(hist.pop())};
  }
  sc.appendChild(el);bindForms(el);requestAnimationFrame(function(){requestAnimationFrame(function(){el.classList.add('on')})});
 }
 go('s1');
}

/* GIFT DEPARTMENT */
var gx=document.getElementById('gx');
if(gx){var G={occ:'',amt:'5 000 ₽',svc:'на любые услуги студии',col:'wine',emb:'gold',to:'',from:'',msg:'',deliv:'Telegram',date:'',phone:''},cur=0;
 var rig=document.getElementById('rig'),card=document.getElementById('ecard'),cam=document.getElementById('cam'),scenes=gx.querySelectorAll('.gs'),prog=document.querySelectorAll('#gxprog span'),bar=document.querySelector('#gxprog i'),stage=document.getElementById('gxstage');
 var sw=document.createElement('div');sw.className='sweep';document.getElementById('gxs').appendChild(sw);
 function imp(id,txt,ph){var e=document.getElementById(id);if(e.textContent===txt&&!e.classList.contains('ph'))return;e.textContent=txt;e.classList.toggle('ph',!!ph);e.classList.remove('go');void e.offsetWidth;e.classList.add('go')}
 function fmtDate(v){if(!v)return'';var d=new Date(v+'T12:00');return d.toLocaleDateString('ru-RU',{day:'numeric',month:'long'})}
 var tx=-14,ty=8;function tilt(){rig.style.transform='rotateX('+ty+'deg) rotateY('+tx+'deg)'}
 stage.addEventListener('pointermove',function(e){var r=stage.getBoundingClientRect();tx=((e.clientX-r.left)/r.width-.5)*36;ty=-((e.clientY-r.top)/r.height-.5)*22;tilt()});
 stage.addEventListener('pointerleave',function(){tx=-14;ty=8;tilt()});
 window.addEventListener('deviceorientation',function(e){if(e.gamma==null)return;tx=Math.max(-20,Math.min(20,e.gamma*.6));ty=Math.max(-14,Math.min(14,(e.beta-45)*.4));tilt()});
 function go(n){if(n===cur&&scenes[n].classList.contains('on'))return;var back=n<cur;
  scenes.forEach(function(s,i){s.classList.toggle('on',i===n);s.classList.toggle('past',i!==n&&(back?i>n:i<n))});
  prog.forEach(function(p,i){p.classList.toggle('on',i===n);p.classList.toggle('done',i<n)});bar.style.width=((n+1)/6*100)+'%';
  cam.className='cam z'+(n+1);sw.classList.remove('go');void sw.offsetWidth;if(cur!==n)sw.classList.add('go');
  rig.classList.toggle('closed',n===5);
  if(n===4)summary();
  if(n===5){document.getElementById('eaddr').textContent=G.to||'С любовью';tx=0;ty=4;tilt();
   document.getElementById('gfin').innerHTML='Карточка на&nbsp;'+G.amt+' вложена в&nbsp;конверт, печать поставлена. '+(G.deliv==='в студии'?'Сертификат будет ждать в&nbsp;студии.':'Сертификат отправлен в&nbsp;'+G.deliv+'.')}
  if(n===0&&cur===5){rig.classList.remove('closed')}
  cur=n;if(innerWidth<=820){var t=gx.getBoundingClientRect().top+scrollY-96;if(scrollY>t)scrollTo({top:t,behavior:'smooth'})}}
 function summary(){var rows=[['Повод',G.occ||'—'],['Сертификат',G.svc],['Конверт',{wine:'винный',ink:'чернильный',milk:'молочный'}[G.col]+', '+{gold:'золотое',wine:'винное',blind:'блинт'}[G.emb]+' тиснение'],['Кому',G.to||'—'],['Доставка',G.deliv+(G.date?', '+fmtDate(G.date):'')]];
  document.getElementById('gsum').innerHTML=rows.map(function(r){return '<div><dt>'+r[0]+'</dt><dd>'+r[1].replace(/</g,'&lt;')+'</dd></div>'}).join('')+'<div class="tot"><dt>К оплате</dt><dd>'+G.amt+'</dd></div>';
  document.getElementById('gpay').textContent='Оплатить '+G.amt}
 gx.querySelectorAll('[data-go]').forEach(function(b){b.onclick=function(){go(+b.dataset.go)}});
 gx.querySelectorAll('[data-k=occ] .chip').forEach(function(c){c.addEventListener('click',function(){G.occ=c.textContent;imp('k-occ',G.occ)})});
 gx.querySelectorAll('[data-k=amt] .choice').forEach(function(c){c.onclick=function(){c.parentNode.querySelectorAll('.choice').forEach(function(x){x.classList.remove('sel')});c.classList.add('sel');G.amt=c.dataset.a;G.svc=c.dataset.w;imp('k-amt',G.amt);imp('k-svc',G.svc)}});
 gx.querySelectorAll('[data-k=deliv] .choice').forEach(function(c){c.onclick=function(){c.parentNode.querySelectorAll('.choice').forEach(function(x){x.classList.remove('sel')});c.classList.add('sel');G.deliv=c.dataset.a}});
 gx.querySelectorAll('[data-k=col] .sw').forEach(function(c){c.onclick=function(){gx.querySelectorAll('[data-k=col] .sw').forEach(function(x){x.classList.remove('sel')});c.classList.add('sel');G.col=c.dataset.v;rig.classList.remove('wine','ink','milk');rig.classList.add(G.col)}});
 gx.querySelectorAll('[data-k=emb] .chip').forEach(function(c){c.addEventListener('click',function(){G.emb=c.dataset.v;card.className='e-card emb-'+G.emb;card.querySelectorAll('.imp:not(.ph)').forEach(function(e){e.classList.remove('go');void e.offsetWidth;e.classList.add('go')})})});
 var tm={};function deb(k,f){clearTimeout(tm[k]);tm[k]=setTimeout(f,380)}
 document.getElementById('g-to').oninput=function(){var v=this.value.trim();G.to=v;deb('to',function(){imp('k-to',v?'Кому · '+v:'Кому · — — —',!v)})};
 document.getElementById('g-from').oninput=function(){var v=this.value.trim();G.from=v;deb('from',function(){imp('k-from',v?'от: '+v:'от: — — —',!v)})};
 var gm=document.getElementById('g-msg');gm.oninput=function(){var v=gm.value.trim();G.msg=v;deb('msg',function(){imp('k-msg',v||'Здесь появится ваше пожелание',!v)})};
 document.querySelectorAll('#msgs .chip').forEach(function(c){c.addEventListener('click',function(){gm.value=c.textContent;gm.oninput()})});
 document.getElementById('g-date').onchange=function(){G.date=this.value;imp('k-date',G.date?'вручить '+fmtDate(G.date):'дата вручения',!G.date)};
 document.getElementById('g-phone').oninput=function(){G.phone=this.value};
 var pay=document.getElementById('gpay');pay.onclick=function(){pay.textContent='Обработка…';pay.disabled=true;setTimeout(function(){pay.disabled=false;go(5)},1200)};
 var t0=new Date();t0.setDate(t0.getDate()+1);document.getElementById('g-date').min=t0.toISOString().slice(0,10);
 go(0);
}

/* ИИ-АДМИНИСТРАТОР */
var css=document.createElement('style');css.textContent=
'.ai-btn{position:fixed;right:16px;bottom:16px;z-index:150;width:66px;height:66px;border-radius:50%;background:var(--wine);color:var(--paper);display:grid;place-items:center;box-shadow:0 14px 30px -10px rgba(74,15,26,.6);font:400 italic 30px/1 var(--dido);transition:transform .3s}'+
'.ai-btn:hover{transform:scale(1.06) rotate(-6deg)}.ai-btn::after{content:"";position:absolute;inset:-6px;border:1px solid var(--wine);border-radius:50%;animation:ai 2.6s infinite}'+
'@keyframes ai{from{opacity:.8;transform:scale(.9)}to{opacity:0;transform:scale(1.3)}}'+
'.ai{position:fixed;right:16px;bottom:94px;z-index:151;width:min(380px,calc(100vw - 24px));height:min(560px,calc(100vh - 120px));background:var(--paper);border:1px solid var(--ink);box-shadow:0 30px 60px -20px rgba(20,16,18,.45);display:flex;flex-direction:column;transform:translateY(20px);opacity:0;pointer-events:none;transition:.35s}'+
'.ai.on{transform:none;opacity:1;pointer-events:auto}'+
'.ai-h{display:flex;align-items:center;gap:12px;padding:14px 16px;border-bottom:1px solid var(--ink);background:var(--paper2)}'+
'.ai-h .av{width:40px;height:40px;border-radius:50%;background:url(../ph/ev-white-s.webp) center 20%/cover;border:1px solid var(--wine)}'+
'.ai-h b{font:400 19px/1.1 var(--dido);display:block}.ai-h small{font:500 10px var(--cap);letter-spacing:.18em;text-transform:uppercase;color:var(--wine)}'+
'.ai-h .x{margin-left:auto;font:400 24px/1 var(--dido);width:34px;height:34px}'+
'.ai-m{flex:1;overflow:auto;padding:16px;display:flex;flex-direction:column;gap:10px}'+
'.ai-m .m{max-width:86%;padding:10px 13px;font-size:14px;line-height:1.45;animation:fin .35s}'+
'.ai-m .bot{background:#fff;border:1px solid var(--rule);align-self:flex-start}.ai-m .bot b{font-weight:500}'+
'.ai-m .me{background:var(--ink);color:var(--paper);align-self:flex-end}'+
'.ai-m .typing{font:400 italic 14px var(--dido);color:var(--mute)}'+
'.ai-q{display:flex;flex-wrap:wrap;gap:6px;padding:0 16px 10px}'+
'.ai-q button{border:1px solid var(--wine);color:var(--wine);border-radius:999px;padding:7px 12px;font:500 10px/1 var(--cap);letter-spacing:.14em;text-transform:uppercase}'+
'.ai-q button:hover{background:var(--wine);color:var(--paper)}'+
'.ai-f{display:flex;border-top:1px solid var(--ink)}.ai-f input{flex:1;border:0;background:transparent;padding:14px 16px;font:400 15px var(--sans);outline:none;min-width:0}'+
'.ai-f button{padding:0 18px;font:500 11px var(--cap);letter-spacing:.18em;text-transform:uppercase;color:var(--wine)}'+
'.badge{right:auto!important;left:12px}';
document.head.appendChild(css);
var ab=document.createElement('button');ab.className='ai-btn';ab.setAttribute('aria-label','ИИ-администратор');ab.textContent='G';
var ai=document.createElement('div');ai.className='ai';
ai.innerHTML='<div class="ai-h"><span class="av"></span><div><b>ИИ-администратор</b><small>Студия Beauty Home · онлайн</small></div><button class="x" aria-label="Закрыть">×</button></div><div class="ai-m"></div><div class="ai-q"></div><form class="ai-f"><input placeholder="Ваш вопрос…" aria-label="Ваш вопрос"><button>Отпр.</button></form>';
document.body.appendChild(ab);document.body.appendChild(ai);
var M=ai.querySelector('.ai-m'),Q=ai.querySelector('.ai-q'),inp=ai.querySelector('input'),mode='',lead={},started=false;
var QUICK=['Хочу учиться','Записаться на процедуру','Подарочный сертификат','Цены','Где вы находитесь'];
var A={
 learn:'В школе три курса:<br>• <b>Базовый курс PMU</b> — брови, губы, межресничка, старт с нуля — от 45 000 ₽<br>• <b>Magnum Lips</b> — авторская техника губ — от 35 000 ₽<br>• <b>Камуфляж шрамов</b> — от 45 000 ₽<br>Даты и программу пришлём по запросу. Оплата — 100% предоплата картой/СБП или по договору.',
 proc:'Запишу вас! Популярное: ПМ бровей — от 8 000 ₽, ПМ губ — от 8 000 ₽, межресничка — от 5 500 ₽, камуфляж рубцов — от 5 000 ₽, ареолы — от 15 500 ₽. Онлайн-запись — <a href="'+DK+'" target="_blank" rel="noopener" style="color:var(--wine)">DIKIDI</a>, или оставьте телефон здесь.',
 gift:'Сертификат можно собрать на сайте за 5 шагов — повод и номинал, цвет конверта, кому, доставка, оплата. <a href="gift.html" style="color:var(--wine)">Открыть конструктор →</a>',
 price:'Коротко по ценам: брови и губы — от 8 000 ₽, губы 3D — 15 000 ₽, межресничка — от 5 500 ₽, коррекция — от 5 500 ₽, удаление ремувером — от 2 000 ₽, чистка лица — от 4 500 ₽, лазер (акция бикини+подмышки+ноги) — 3 000 ₽. <a href="prices.html" style="color:var(--wine)">Весь прайс →</a>',
 addr:'Мы в Саратове: ЖК «Лазурный», ул. Пугачёва, 51Б (Фрунзенский р-н). Работаем с 09:00 по предварительной записи. Тел. <a href="'+TELH+'" style="color:var(--wine)">'+TEL+'</a>, <a href="'+WA+'" target="_blank" rel="noopener" style="color:var(--wine)">WhatsApp</a>, <a href="'+TG+'" target="_blank" rel="noopener" style="color:var(--wine)">Telegram</a>.',
 brows:'ПМ бровей — от 8 000 ₽ (1 ч 20 мин), коррекция — от 5 500 ₽, рефреш через год — 12 000 ₽.',
 lips:'ПМ губ — от 8 000 ₽, губы 3D — 15 000 ₽, бьютификация губ — 12 600 ₽. Для мастеров есть курс Magnum Lips — от 35 000 ₽.',
 camo:'Камуфляж рубцов — от 5 000 ₽, витилиго — от 5 000 ₽. Обучение камуфляжу шрамов — от 45 000 ₽.',
 areola:'Эстетическая реконструкция и цветокоррекция ареол — от 15 500 ₽, около 1 ч 50 мин. Лучше начать с консультации (1 000 ₽).',
 remove:'Удаление ремувером (брови/губы) — от 2 000 ₽, удаление тату — от 3 500 ₽. Сложные перекрытия старого ПМ Евгения оценит на консультации.',
 laser:'Лазерная эпиляция: подмышки — 990 ₽, голени — 2 000 ₽, глубокое бикини — 2 500 ₽, акция бикини+подмышки+ноги — 3 000 ₽.'
};
function add(t,who){var d=document.createElement('div');d.className='m '+who;d.innerHTML=t;M.appendChild(d);M.scrollTop=M.scrollHeight;return d}
function bot(t,then){var ty=add('печатает…','bot typing');setTimeout(function(){ty.remove();add(t,'bot');if(then)then()},700+Math.min(t.length*6,900))}
function quick(list){Q.innerHTML='';(list||QUICK).forEach(function(q){var bt=document.createElement('button');bt.type='button';bt.textContent=q;bt.onclick=function(){ask(q)};Q.appendChild(bt)})}
function askLead(){mode='name';Q.innerHTML='';bot('Оставьте, пожалуйста, имя — передам Евгении, и вам перезвонят.')}
function reply(k){bot(A[k],function(){quick(['Оставить заявку','Цены','Где вы находитесь'])})}
function ask(t){add(t.replace(/</g,'&lt;'),'me');var s=t.toLowerCase();
 if(mode==='name'){lead.name=t;mode='phone';return bot('Приятно познакомиться, '+t.replace(/</g,'&lt;')+'! Ваш телефон?')}
 if(mode==='phone'){if(s.replace(/\D/g,'').length<10)return bot('Кажется, в номере не хватает цифр. Напишите в формате +7…');mode='';lead.phone=t;return bot('Спасибо! <b>Заявка ушла в Telegram-бот студии (демо)</b> — здесь ничего не отправляется. Евгения свяжется с вами.',function(){quick()})}
 if(s==='оставить заявку')return askLead();
 if(/учи|обуч|курс|школ|magnum/.test(s))return reply('learn');
 if(/запис|процедур/.test(s))return bot(A.proc,function(){quick(['Оставить заявку','Цены'])});
 if(/сертиф|подар/.test(s))return reply('gift');
 if(/бров/.test(s))return reply('brows');
 if(/губ/.test(s))return reply('lips');
 if(/камуф|шрам|рубц|витилиго/.test(s))return reply('camo');
 if(/ареол/.test(s))return reply('areola');
 if(/удал|ремув|тату|перекр/.test(s))return reply('remove');
 if(/лазер|эпил/.test(s))return reply('laser');
 if(/цен|стои|прайс|сколько/.test(s))return reply('price');
 if(/адрес|где|наход|телефон|whats|ватс|телег|час|режим/.test(s))return reply('addr');
 bot('Хороший вопрос — передам его Евгении лично.',askLead);
}
ab.onclick=function(){ai.classList.toggle('on');if(!started){started=true;bot('Здравствуйте! Я ИИ-администратор студии Евгении Гаевой. Помогу выбрать курс или процедуру, подскажу цены и адрес. С чего начнём?',function(){quick()})}if(ai.classList.contains("on")&&innerWidth>820)setTimeout(function(){inp.focus({preventScroll:true})},350)};
ai.querySelector('.x').onclick=function(){ai.classList.remove('on')};
ai.querySelector('form').onsubmit=function(e){e.preventDefault();var v=inp.value.trim();if(!v)return;inp.value='';ask(v)};
})();
