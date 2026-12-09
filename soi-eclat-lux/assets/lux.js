/* Soi Éclat · Люкс — движение и интерактив */
(function(){
'use strict';
var $=function(s,c){return (c||document).querySelector(s)},$$=function(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s))};
var reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
var fine=window.matchMedia('(hover:hover) and (pointer:fine)').matches;
var hasG=!!(window.gsap&&window.ScrollTrigger);
var mobile=function(){return window.innerWidth<=820};
var AR='<svg><use href="#ar"/></svg>',PLUS='<svg><use href="#plus"/></svg>';
function esc(s){return String(s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function rub(n){return n.toLocaleString('ru-RU').replace(/ /g,' ')+' ₽'}

/* ---------- data ---------- */
var P={
  cons:['Консультации','Консультация врача-косметолога','Осмотр, план и смета · 30–40 минут',1500,''],
  cons2:['Консультации','Повторная консультация','Контроль результата',1000,''],
  bio:['Инъекции','Биоревитализация, лицо','1 процедура',6500,'от '],
  bio_eye:['Инъекции','Биоревитализация, зона вокруг глаз','1 процедура',5000,'от '],
  bio_neck:['Инъекции','Биоревитализация, шея и декольте','1 процедура',8500,'от '],
  botox:['Инъекции','Ботулинотерапия, 1 зона','Препарат и доза — после консультации',4500,'от '],
  stim:['Инъекции','Биостимуляторы','1 процедура',12000,'от '],
  glow:['Аппараты','Аппаратный уход «Сияние»','Очищение, тонус, свечение',4000,'от '],
  rf:['Аппараты','RF-лифтинг','Плотность и овал',5500,'от '],
  us:['Аппараты','Ультразвуковая чистка','Бережное очищение пор',3000,'от '],
  fit:['Уход','Skin Fitness 25+','Профилактическая программа',3500,'от '],
  peel1:['Уход','Пилинг поверхностный','1 процедура',2800,'от '],
  peel2:['Уход','Пилинг срединный','1 процедура · в сезон низкого солнца',5500,'от '],
  acne:['Лечение','Программа лечения акне','Визит по плану врача',3000,'от '],
  barrier:['Лечение','Восстановление барьера кожи','Визит по плану врача',3200,'от ']
};
var C={
  dull:['Тусклый тон','Свет и свежесть','Вернуть коже ровный тон и <em>свечение</em>',['bio','peel1','glow']],
  lines:['Первые морщины','Мягко, без «маски»','Смягчить морщины и <em>сохранить мимику</em>',['botox','stim','bio']],
  acne:['Акне и постакне','Работаем с причиной','Чистая кожа — это <em>лечение</em>, а не тональный крем',['acne','peel2','barrier']],
  dry:['Сухость','Увлажнение изнутри','Вернуть коже <em>влагу</em> и комфорт',['bio','barrier','fit']],
  pig:['Пигментация','Ровный тон','Выровнять тон <em>без агрессии</em>',['peel2','glow','fit']],
  prev:['Профилактика 25+','Предупреждать, а не исправлять','Сохранить молодость кожи <em>дольше</em>',['fit','peel1','bio']],
  forehead:['Лоб и межбровье','Мимические морщины','Расслабить <em>складку</em> между бровей',['botox','bio','fit']],
  eyes:['Зона вокруг глаз','Отёки, тонкая кожа, «гусиные лапки»','Отдохнувший <em>взгляд</em>',['bio_eye','botox','glow']],
  cheeks:['Щёки и скулы','Поры, тон, постакне','Гладкая кожа <em>без пор</em> на первом плане',['peel1','us','acne']],
  naso:['Носогубная зона','Складки и потеря объёма','Мягко вернуть <em>опору</em> тканям',['stim','bio','rf']],
  oval:['Овал лица','Чёткость контура','Подтянутый <em>контур</em> без операции',['stim','rf','botox']],
  neck:['Шея и декольте','Кольца, сухость, тон','Шея, которая <em>не выдаёт</em> возраст',['bio_neck','stim','rf']]
};
var plan=[];try{plan=JSON.parse(localStorage.getItem('sel_plan')||'[]').filter(function(k){return P[k]})}catch(e){}

/* ---------- smooth scroll ---------- */
var lenis=null;
if(hasG){gsap.registerPlugin(ScrollTrigger)}
if(hasG&&window.Lenis&&!reduce){
  lenis=new Lenis({duration:1.15,easing:function(t){return Math.min(1,1.001-Math.pow(2,-10*t))},smoothWheel:true});
  lenis.on('scroll',ScrollTrigger.update);
  gsap.ticker.add(function(t){lenis.raf(t*1000)});gsap.ticker.lagSmoothing(0);
}
function goTo(target){var el=typeof target==='string'?$(target):target;if(!el)return;
  if(lenis)lenis.scrollTo(el,{offset:-60,duration:1.4});else el.scrollIntoView({behavior:reduce?'auto':'smooth'})}
document.addEventListener('click',function(e){var a=e.target.closest('a[href^="#"]');if(!a||a.hasAttribute('data-book'))return;var h=a.getAttribute('href');if(h.length<2)return;
  var el=$(h);if(!el)return;e.preventDefault();closeMenu();goTo(h==='#top'?document.body:el)});

/* ---------- header & menu ---------- */
var hd=$('#hd'),hero=$('.hero'),lastY=0;
function onScroll(){var y=window.scrollY,hh=hero.offsetHeight;
  hd.classList.toggle('is-solid',y>hh-90);
  hd.classList.toggle('on-dark',y<=hh-90);
  if(!document.documentElement.classList.contains('menu-open'))hd.classList.toggle('is-hidden',y>lastY&&y>hh*.6);
  lastY=y}
window.addEventListener('scroll',onScroll,{passive:true});onScroll();
var burger=$('.burger');
function closeMenu(){document.documentElement.classList.remove('menu-open');burger.setAttribute('aria-expanded','false');burger.setAttribute('aria-label','Открыть меню');if(lenis)lenis.start()}
burger.onclick=function(){var o=document.documentElement.classList.toggle('menu-open');burger.setAttribute('aria-expanded',o);burger.setAttribute('aria-label',o?'Закрыть меню':'Открыть меню');if(lenis){o?lenis.stop():lenis.start()}};

/* ---------- split text into lines ---------- */
function splitLines(el){
  var html=el.innerHTML.trim(),tmp=document.createElement('div');tmp.innerHTML=html;
  var words=[];
  (function walk(node,wrap){Array.prototype.forEach.call(node.childNodes,function(n){
    if(n.nodeType===3){n.textContent.split(/(\s+)/).forEach(function(w){if(!w)return;if(/^\s+$/.test(w)){words.push({sp:true});return}words.push({t:w,wrap:wrap})})}
    else if(n.nodeType===1){walk(n,n.tagName.toLowerCase())}
  })})(tmp,null);
  el.innerHTML=words.map(function(w){if(w.sp)return ' ';var t=esc(w.t);return '<span class="wd" style="display:inline-block">'+(w.wrap?'<'+w.wrap+'>'+t+'</'+w.wrap+'>':t)+'</span>'}).join('');
  var lines=[],cur=null,top=null;
  $$('.wd',el).forEach(function(s){var y=s.offsetTop;if(top===null||Math.abs(y-top)>4){cur=[];lines.push(cur);top=y}cur.push(s.innerHTML)});
  el.innerHTML=lines.map(function(l){return '<span class="ln"><span>'+l.join(' ')+'</span></span>'}).join('');
  return $$('.ln>span',el);
}

/* ---------- manifesto words ---------- */
var mf=$('[data-words]');
if(mf){mf.innerHTML=mf.textContent.trim().split(/\s+/).map(function(w){var g=w.indexOf('*')>=0;return '<span class="w'+(g?' g':'')+'">'+esc(w.replace(/\*/g,''))+'</span>'}).join(' ')}

/* ---------- preloader + intro ---------- */
var pre=$('.pre'),short=document.documentElement.classList.contains('pre-short');
function intro(){
  var h1=$('.hero h1');
  if(!hasG||reduce){pre&&pre.remove();return}
  var lines=splitLines(h1);
  var tl=gsap.timeline();
  if(pre){
    var ring=$('.ring',pre),mono=$$('.mono',pre),n=$('.pre__n',pre),o={v:0};
    tl.to(ring,{strokeDashoffset:0,duration:short?.5:1.3,ease:'power2.inOut'},0)
      .to(mono,{opacity:1,duration:.6,stagger:.15,ease:'power1.out'},short?.1:.35)
      .to(o,{v:100,duration:short?.5:1.3,ease:'power2.inOut',onUpdate:function(){n.textContent=String(Math.round(o.v)).padStart(3,'0')}},0)
      .to(pre,{clipPath:'inset(0 0 100% 0)',duration:1,ease:'expo.inOut'},short?.7:1.6)
      .set(pre,{display:'none'});
    try{sessionStorage.setItem('se_pre','1')}catch(e){}
  }
  var at=pre?(short?1.1:2.0):0;
  tl.fromTo('.hero__media img',{scale:1.22},{scale:1,duration:2.4,ease:'expo.out'},at-.5)
    .from(lines,{yPercent:115,duration:1.3,ease:'expo.out',stagger:.09},at-.15)
    .from('.h-in',{y:24,opacity:0,duration:1,ease:'expo.out',stagger:.08},at+.15)
    .from('.badge',{opacity:0,scale:.9,duration:1,ease:'expo.out'},at+.4)
    .from('.hd__in>*',{y:-14,opacity:0,duration:.8,ease:'expo.out',stagger:.06},at);
}

/* ---------- scroll animations ---------- */
function scrollFx(){
  if(!hasG||reduce)return;
  // headings
  $$('[data-split]').forEach(function(el){if(el.closest('.hero'))return;var l=splitLines(el);
    gsap.from(l,{yPercent:115,duration:1.25,ease:'expo.out',stagger:.08,scrollTrigger:{trigger:el,start:'top 86%',once:true}})});
  // image reveals
  $$('[data-reveal]').forEach(function(el){var img=$('img',el);
    gsap.fromTo(el,{clipPath:'inset(18% 0% 18% 0%)'},{clipPath:'inset(0% 0% 0% 0%)',duration:1.5,ease:'expo.out',scrollTrigger:{trigger:el,start:'top 88%',once:true}});
    if(img)gsap.fromTo(img,{scale:1.25},{scale:1,duration:1.8,ease:'expo.out',scrollTrigger:{trigger:el,start:'top 88%',once:true}})});
  // soft rise for small blocks
  $$('[data-up]').forEach(function(el,i){gsap.from(el,{y:30,opacity:0,duration:1.1,ease:'expo.out',delay:(i%3)*.08,scrollTrigger:{trigger:el,start:'top 92%',once:true}})});
  // hero scroll
  gsap.to('.hero__media',{yPercent:18,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:true}});
  gsap.to('.hero__c',{yPercent:-12,opacity:.2,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:true}});
  // manifesto words
  if(mf){var ws=$$('.w',mf);gsap.to(ws,{opacity:1,stagger:.05,ease:'none',scrollTrigger:{trigger:mf,start:'top 78%',end:'bottom 45%',scrub:.6}})}
  // marquee by scroll velocity
  var mq=$('.mq__t');if(mq){mq.innerHTML+=mq.innerHTML;var x=0,dir=-1,w=0;
    function mw(){w=mq.scrollWidth/2}mw();window.addEventListener('resize',mw);
    ScrollTrigger.create({onUpdate:function(s){dir=s.direction===1?-1:1;boost=Math.min(Math.abs(s.getVelocity())/180,9)}});
    var boost=0;gsap.ticker.add(function(){x+=dir*(.55+boost);boost*=.92;if(x<-w)x+=w;if(x>0)x-=w;mq.style.transform='translate3d('+x+'px,0,0)'})}
  // stacking cards
  var cards=mobile()?[]:$$('.dir');cards.forEach(function(c,i){var next=cards[i+1];if(!next)return;var dim=$('.dir__dim',c);
    gsap.to(c,{scale:.93,ease:'none',scrollTrigger:{trigger:next,start:'top bottom',end:'top '+(mobile()?96:120),scrub:true}});
    if(dim)gsap.to(dim,{opacity:.45,ease:'none',scrollTrigger:{trigger:next,start:'top bottom',end:'top '+(mobile()?96:120),scrub:true}})});
  // horizontal path
  ScrollTrigger.matchMedia({
    '(min-width:821px)':function(){
      var track=$('.path__track'),pin=$('.path__pin');
      var dist=function(){return Math.max(0,track.scrollWidth-window.innerWidth)};
      gsap.to(track,{x:function(){return -dist()},ease:'none',scrollTrigger:{trigger:pin,start:'center center',end:function(){return '+='+dist()},pin:true,scrub:.8,invalidateOnRefresh:true}});
      gsap.to('.path__bar i',{scaleX:1,ease:'none',scrollTrigger:{trigger:pin,start:'center center',end:function(){return '+='+dist()},scrub:.8,invalidateOnRefresh:true}});
    }
  });
  // layered parallax (collage, doctor)
  $$('[data-par]').forEach(function(el){var v=+el.dataset.par;gsap.fromTo(el,{yPercent:-v},{yPercent:v,ease:'none',scrollTrigger:{trigger:el,start:'top bottom',end:'bottom top',scrub:true}})});
  // quick tiles rise
  gsap.from('.qt',{y:40,opacity:0,duration:1.1,ease:'expo.out',stagger:.08,scrollTrigger:{trigger:'.quick',start:'top 90%',once:true}});
  // closing parallax
  gsap.fromTo('.close__bg',{yPercent:-6},{yPercent:6,ease:'none',scrollTrigger:{trigger:'.close',start:'top bottom',end:'bottom top',scrub:true}});
  // gentle parallax on tall clinic photo
  gsap.fromTo('.cl__b img',{yPercent:-6,scale:1.12},{yPercent:6,scale:1.12,ease:'none',scrollTrigger:{trigger:'.cl__b',start:'top bottom',end:'bottom top',scrub:true}});
}

/* ---------- magnetic buttons + cursor ---------- */
if(fine&&hasG&&!reduce){
  $$('[data-mag]').forEach(function(b){var qx=gsap.quickTo(b,'x',{duration:.5,ease:'power3.out'}),qy=gsap.quickTo(b,'y',{duration:.5,ease:'power3.out'});
    b.addEventListener('pointermove',function(e){var r=b.getBoundingClientRect();qx((e.clientX-r.left-r.width/2)*.18);qy((e.clientY-r.top-r.height/2)*.28)});
    b.addEventListener('pointerleave',function(){qx(0);qy(0)})});
  var cur=$('.cur'),cl=$('span',cur),cx=gsap.quickTo(cur,'x',{duration:.35,ease:'power3.out'}),cy=gsap.quickTo(cur,'y',{duration:.35,ease:'power3.out'});
  window.addEventListener('pointermove',function(e){cur.classList.add('on');cx(e.clientX);cy(e.clientY);
    var t=e.target.closest&&e.target.closest('[data-cursor]');if(t){cl.textContent=t.dataset.cursor;cur.classList.add('big')}else cur.classList.remove('big');
    cur.classList.toggle('light',!!(e.target.closest&&e.target.closest('.dark,.hero,.ft,.mm')))});
  document.addEventListener('pointerleave',function(){cur.classList.remove('on')});
}

/* ---------- match ---------- */
var res=$('#res');
function renderRes(key,instant){var d=C[key];if(!d)return;
  var html='<h3>'+d[2]+'</h3><p class="res__s">'+d[0]+' · '+d[1]+'</p><ul>'+d[3].map(function(k){var p=P[k],on=plan.indexOf(k)>=0;
    return '<li><b>'+p[1]+'</b><span>'+p[4]+rub(p[3])+'</span><button class="add" data-k="'+k+'" aria-pressed="'+on+'" aria-label="'+(on?'Убрать из плана: ':'Добавить в план: ')+p[1]+'">'+PLUS+'</button></li>'}).join('')+
    '</ul><p class="res__note">Подбор ориентировочный и не заменяет осмотр. Процедуры назначает только врач после консультации.</p>'+
    '<a class="btn btn--light" href="#" data-book="'+esc(d[0])+'"><span class="t"><i>Обсудить с врачом</i><i>Обсудить с врачом</i></span><span class="ic">'+AR+'</span></a>';
  if(instant||reduce){res.innerHTML=html;return}
  res.classList.add('swap');setTimeout(function(){res.innerHTML=html;res.classList.remove('swap')},220)}
$$('.chip').forEach(function(b){b.onclick=function(){$$('.chip,.spot').forEach(function(x){x.setAttribute('aria-pressed','false')});b.setAttribute('aria-pressed','true');renderRes(b.dataset.c)}});
$$('.spot').forEach(function(b){b.onclick=function(){$$('.chip,.spot').forEach(function(x){x.setAttribute('aria-pressed','false')});b.setAttribute('aria-pressed','true');renderRes(b.dataset.z)}});
renderRes('dull',true);

/* ---------- prices + plan ---------- */
var pl=$('#pl'),q=$('#q'),cats=$('.cats'),cat='Все';
var CATS=['Все'];Object.keys(P).forEach(function(k){if(CATS.indexOf(P[k][0])<0)CATS.push(P[k][0])});
cats.innerHTML=CATS.map(function(c,i){return '<button aria-pressed="'+(i===0)+'">'+c+'</button>'}).join('');
cats.onclick=function(e){var b=e.target.closest('button');if(!b)return;cat=b.textContent;$$('button',cats).forEach(function(x){x.setAttribute('aria-pressed',x===b)});renderPL()};
function renderPL(){var s=q.value.trim().toLowerCase(),html='',last='';
  Object.keys(P).forEach(function(k){var p=P[k];if(cat!=='Все'&&p[0]!==cat)return;if(s&&(p[1]+' '+p[2]).toLowerCase().indexOf(s)<0)return;
    if(p[0]!==last){html+='<p class="pl__g">'+p[0]+'</p>';last=p[0]}
    var on=plan.indexOf(k)>=0;
    html+='<div class="row"><div><b>'+p[1]+'</b><small>'+p[2]+'</small></div><span class="p">'+p[4]+rub(p[3])+'</span><button class="add" data-k="'+k+'" aria-pressed="'+on+'" aria-label="'+(on?'Убрать из плана: ':'Добавить в план: ')+p[1]+'">'+PLUS+'</button></div>'});
  pl.innerHTML=html||'<p class="pl__empty">Ничего не нашли — спросите администратора в чате.</p>'}
q.addEventListener('input',renderPL);
var planEl=$('#plan');
function syncPlan(){try{localStorage.setItem('sel_plan',JSON.stringify(plan))}catch(e){}
  var n=plan.length,sum=plan.reduce(function(a,k){return a+P[k][3]},0);
  $('.plan__t',planEl).innerHTML='<span class="plan__n">'+n+'</span>План визита · <b>от '+rub(sum)+'</b>';
  planEl.classList.toggle('on',n>0);
  $$('.add').forEach(function(b){var on=plan.indexOf(b.dataset.k)>=0;b.setAttribute('aria-pressed',on);b.setAttribute('aria-label',(on?'Убрать из плана: ':'Добавить в план: ')+P[b.dataset.k][1])})}
document.addEventListener('click',function(e){var b=e.target.closest('.add');if(!b)return;var k=b.dataset.k,i=plan.indexOf(k);i>=0?plan.splice(i,1):plan.push(k);syncPlan()});
$('#psend').onclick=function(e){e.preventDefault();openChat('План: '+plan.map(function(k){return P[k][1]}).join(', '))};
renderPL();syncPlan();

/* ---------- gift ---------- */
var gv=10000,gname=$('#gname'),cert=$('#cert');
$$('.opts button').forEach(function(b){b.onclick=function(){$$('.opts button').forEach(function(x){x.setAttribute('aria-pressed','false')});b.setAttribute('aria-pressed','true');gv=+b.dataset.v;
  var o={v:+$('#csum').textContent.replace(/\D/g,'')};
  if(hasG&&!reduce)gsap.to(o,{v:gv,duration:.6,ease:'power3.out',onUpdate:function(){$('#csum').textContent=rub(Math.round(o.v/100)*100)}});else $('#csum').textContent=rub(gv)}});
gname.addEventListener('input',function(){var v=gname.value.trim();$('#cfor').textContent=v?(/^для\s/i.test(v)?v:'для '+v):'для самого близкого человека'});
if(fine)cert.parentNode.addEventListener('pointermove',function(e){var r=cert.getBoundingClientRect();cert.style.setProperty('--mx',(e.clientX-r.left)+'px');cert.style.setProperty('--my',(e.clientY-r.top)+'px')});
$('#gbuy').onclick=function(e){e.preventDefault();var q='?sum='+gv+(gname.value.trim()?'&to='+encodeURIComponent(gname.value.trim().slice(0,24)):'');location.href='gift.html'+q};

/* ---------- faq (smooth) ---------- */
$$('.qa details').forEach(function(d){var s=$('summary',d);
  s.addEventListener('click',function(e){e.preventDefault();
    if(d.open){d.classList.remove('op');setTimeout(function(){d.open=false},reduce?0:420)}
    else{d.open=true;requestAnimationFrame(function(){requestAnimationFrame(function(){d.classList.add('op')})})}})});

/* ---------- chat (demo AI admin) ---------- */
var fab=document.createElement('button');fab.className='fab';fab.innerHTML='<span class="av">É</span><span class="lbl">Записаться онлайн</span>';fab.setAttribute('aria-label','Открыть чат записи');
var ch=document.createElement('div');ch.className='chat';ch.setAttribute('role','dialog');ch.setAttribute('aria-label','Чат с администратором');ch.setAttribute('aria-hidden','true');
ch.innerHTML='<div class="chat__top"><span class="av">É</span><div><b>Администратор Soi Éclat</b><small>● отвечает сразу</small></div><button aria-label="Закрыть чат">×</button></div>'+
'<div class="chat__body" aria-live="polite" data-lenis-prevent></div><div class="chat__opts"></div>'+
'<form class="chat__in" hidden><input aria-label="Ваш ответ" maxlength="40"><button aria-label="Отправить">'+'<svg width="16" height="16"><use href="#ar"/></svg>'+'</button></form>'+
'<p class="chat__note">Пожалуйста, не пишите в чат сведения о здоровье — их обсудите с врачом лично.</p>';
document.body.appendChild(fab);document.body.appendChild(ch);
var body=$('.chat__body',ch),opts=$('.chat__opts',ch),form=$('.chat__in',ch),inp=$('input',form);
var st={},started=false,onInput=null;
function sc(){body.scrollTop=body.scrollHeight}
function me(t){var m=document.createElement('div');m.className='msg me';m.textContent=t;body.appendChild(m);sc()}
function bot(t,cb){var ty=document.createElement('div');ty.className='typing';ty.innerHTML='<i></i><i></i><i></i>';body.appendChild(ty);sc();
  setTimeout(function(){ty.remove();var m=document.createElement('div');m.className='msg bot';m.innerHTML=t;body.appendChild(m);sc();cb&&cb()},Math.min(1000,320+t.length*6))}
function choose(list,cb){opts.innerHTML='';form.hidden=true;list.forEach(function(o){var b=document.createElement('button');b.type='button';b.textContent=o;b.onclick=function(){opts.innerHTML='';me(o);cb(o)};opts.appendChild(b)})}
function ask(ph,type,cb){opts.innerHTML='';form.hidden=false;inp.value='';inp.placeholder=ph;inp.type=type;inp.autocomplete=type==='tel'?'tel':'given-name';onInput=cb;setTimeout(function(){inp.focus()},60)}
form.onsubmit=function(e){e.preventDefault();var v=inp.value.trim();if(!v)return;if(onInput)onInput(v)};
var CONC=['Тусклый тон','Первые морщины','Акне и постакне','Сухость','Пигментация','Профилактика 25+','Просто на консультацию'];
var FAQ={'Сколько стоит консультация?':'Консультация врача — 1 500 ₽ (цена для демо). На ней врач составит план и смету, дальше без сюрпризов.',
  'Это больно?':'Большинство процедур проходят комфортно, при необходимости — с местной анестезией. Врач заранее расскажет об ощущениях.',
  'Можно при беременности?':'Большинство инъекционных и аппаратных процедур при беременности и ГВ противопоказаны. Врач подберёт безопасный уход.',
  'Где вы находитесь?':'Саратов. Точный адрес и схему проезда пришлём при записи. Работаем Пн–Сб, 10:00–20:00.'};
function start(topic){if(started&&!topic)return;started=true;body.innerHTML='';st={};
  bot('Здравствуйте! Я администратор Soi Éclat.<br>Помогу записаться к врачу или отвечу на вопрос.',function(){
    if(topic){me(topic);st.topic=topic;return exp()}
    bot('Что хочется изменить в коже?',function(){choose(CONC.concat(['У меня вопрос']),function(o){if(o==='У меня вопрос')return faq();st.topic=o;exp()})})})}
function faq(){bot('Конечно, выберите вопрос:',function(){choose(Object.keys(FAQ),function(k){bot(FAQ[k],function(){bot('Записать вас на консультацию?',function(){choose(['Да, записаться','Ещё вопрос'],function(o){o==='Ещё вопрос'?faq():(st.topic=st.topic||'Консультация',exp())})})})})})}
function exp(){bot('Поняла. Вы раньше были у косметолога?',function(){choose(['Да, бывала','Нет, впервые'],function(o){
  var t=o[0]==='Н'?'Тогда начнём с консультации: врач осмотрит кожу и расскажет о вариантах и противопоказаниях. 30–40 минут, без спешки.':'Хорошо. Врач учтёт прошлые процедуры и составит план с их учётом.';
  bot(t,function(){bot('Когда вам удобно прийти?',function(){choose(['Утром','Днём','Вечером','В субботу'],function(w){st.when=w;nm()})})})})})}
function nm(){bot('Как к вам обращаться?',function(){ask('Ваше имя','text',function(v){me(v);st.name=v;form.hidden=true;ph()})})}
function ph(){bot('Приятно познакомиться, '+esc(st.name)+'! Чтобы перезвонить, мне нужен ваш номер. Подтвердите <a href="docs.html#consent" target="_blank">согласие на обработку персональных данных</a> — имя и телефон, только для записи.',function(){choose(['Даю согласие','Не сейчас'],function(c){if(c==='Не сейчас')return bot('Хорошо! Тогда позвоните нам сами: Пн–Сб, 10:00–20:00. Будем рады.',function(){choose(['Начать заново'],function(){started=false;start()})});bot('Спасибо! Оставьте номер — перезвоню и подберу точное время.',function(){ask('+7 (___) ___-__-__','tel',function(v){if(v.replace(/\D/g,'').length<10){inp.value='';inp.placeholder='Нужно 10–11 цифр';return}me(v);form.hidden=true;done()})})})})}
function done(){bot('Готово, записала:<br>• '+esc(st.topic)+'<br>• '+esc(st.when.toLowerCase())+'<br>Перезвоним в рабочее время. До встречи в Soi Éclat!',function(){
  bot('<span style="color:var(--mut);font-size:13px">Это демо: заявка никуда не уходит. На рабочем сайте она сразу придёт администратору в Telegram, а ИИ-администратор сам предложит свободное время.</span>',function(){choose(['Начать заново'],function(){started=false;start()})})})}
var lastFocus=null;
function openChat(topic){lastFocus=document.activeElement;ch.classList.add('open');ch.setAttribute('aria-hidden','false');fab.classList.add('off');planEl.classList.add('chat-on');if(topic){started=false}start(topic);setTimeout(function(){$('.chat__top button',ch).focus()},50)}
function closeChat(){ch.classList.remove('open');setTimeout(fabHero,0);ch.setAttribute('aria-hidden','true');fab.classList.remove('off');if(lastFocus&&lastFocus.focus)lastFocus.focus()}
fab.onclick=function(){openChat()};$('.chat__top button',ch).onclick=closeChat;
document.addEventListener('keydown',function(e){if(e.key==='Escape'){closeChat();closeMenu()}});
document.addEventListener('click',function(e){var a=e.target.closest('[data-book]');if(!a)return;e.preventDefault();closeMenu();openChat(a.dataset.book||undefined)});

/* fab hidden over hero; footer word fits width */
function fabHero(){var h=window.scrollY<hero.offsetHeight*.55;fab.classList.toggle('in-hero',h&&!ch.classList.contains('open'));planEl.classList.toggle('in-hero',h);planEl.classList.toggle('chat-on',ch.classList.contains('open'))}
window.addEventListener('scroll',fabHero,{passive:true});fabHero();
var fw=$('.ft__word');function fitWord(){fw.style.fontSize='200px';var w=fw.parentNode.clientWidth,ww=fw.scrollWidth;fw.style.fontSize=(200*w/ww*0.995)+'px'}
window.addEventListener('resize',fitWord);
/* ---------- go ---------- */
function go(){fitWord();intro();scrollFx();if(hasG)ScrollTrigger.refresh()}
if(document.fonts&&document.fonts.ready){var done1=false;var f=function(){if(done1)return;done1=true;go()};document.fonts.ready.then(f);setTimeout(f,2500)}else go();
})();
