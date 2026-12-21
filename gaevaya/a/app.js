(() => {
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const page = document.body.dataset.page || 'home';
const C = {
  tel: '+7 (927) 118-00-03', telh: 'tel:+79271180003', dk: 'https://dikidi.net/1615054',
  wa: 'https://wa.me/79271180003', tg: 'https://t.me/+79271180003',
  ig: 'https://www.instagram.com/evgenia_gaevaya', vk: 'https://vk.ru/evgeniagaevaya',
  ya: 'https://yandex.ru/maps/org/beauty_home/12686292951/', gis: 'https://2gis.ru/saratov/geo/70000001055308323'
};
const arr = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';

/* svg defs: liquid chrome */
document.body.insertAdjacentHTML('afterbegin', `<svg class="defs" aria-hidden="true"><defs>
<filter id="liq" x="-20%" y="-20%" width="140%" height="140%"><feTurbulence type="fractalNoise" baseFrequency="0.006 0.011" numOctaves="2" seed="7" result="n"><animate attributeName="baseFrequency" dur="22s" values="0.006 0.011;0.011 0.006;0.006 0.011" repeatCount="indefinite"/></feTurbulence><feDisplacementMap in="SourceGraphic" in2="n" scale="34" xChannelSelector="R" yChannelSelector="G"/></filter>
<linearGradient id="chr" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset=".18" stop-color="#8b8b90"/><stop offset=".32" stop-color="#f7f7f7"/><stop offset=".46" stop-color="#3a3a3e"/><stop offset=".58" stop-color="#e6e6e9"/><stop offset=".72" stop-color="#77777c"/><stop offset=".86" stop-color="#fbfbfb"/><stop offset="1" stop-color="#a3a3a8"/><animateTransform attributeName="gradientTransform" type="rotate" values="0 .5 .5;360 .5 .5" dur="16s" repeatCount="indefinite"/></linearGradient>
<filter id="soft"><feGaussianBlur stdDeviation="3"/></filter></defs></svg>`);

/* header */
const nav = [['about.html', 'Об&nbsp;Евгении', 'about'], ['school.html', 'Школа', 'school'], ['prices.html', 'Процедуры и&nbsp;цены', 'prices'], ['works.html', 'Работы', 'works'], ['gift.html', 'Сертификат', 'gift'], ['contacts.html', 'Контакты', 'contacts']];
const act = page.startsWith('course') ? 'school' : page;
const navH = nav.map(n => `<a href="${n[0]}"${n[2] === act ? ' class="on" aria-current="page"' : ''}>${n[1]}</a>`).join('');
const mnavH = nav.map((n, i) => `<a href="${n[0]}"${n[2] === act ? ' class="on" aria-current="page"' : ''}><small>0${i + 1}</small>${n[1]}</a>`).join('');
document.body.insertAdjacentHTML('afterbegin', `<header class="hdr"><div class="wrap">
<a class="logo" href="index.html" aria-label="На главную"><span>EVGENIA<br>GAEVAYA<small>PMU SCHOOL · SARATOV</small></span></a>
<nav class="nav">${navH}</nav>
<div class="hdr-r"><a class="tel" href="${C.telh}">${C.tel}</a><a class="btn btn-lime btn-sm" href="${C.dk}" target="_blank" rel="noopener">Записаться<span class="ar">${arr}</span></a><button class="burger" aria-label="Меню" aria-expanded="false"><i></i><i></i></button></div>
</div></header><nav class="mnav">${mnavH}<a class="btn btn-lime" href="${C.dk}" target="_blank" rel="noopener">Онлайн-запись<span class="ar">${arr}</span></a><a href="${C.telh}" style="font-size:18px;border:0">${C.tel}</a></nav>
<div class="demo"><span>Демо</span><a href="../">← все варианты</a></div>`);
$('.burger').onclick = () => { const o = document.body.classList.toggle('menu-open'); $('.burger').setAttribute('aria-expanded', o) };
$$('.mnav a').forEach(a => a.onclick = () => document.body.classList.remove('menu-open'));

/* footer */
const ic = {
  tel: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/></svg>',
  wa: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.4.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3z"/></svg>',
  tg: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M21.4 3.6 2.9 10.7c-1.3.5-1.2 1.2-.2 1.5l4.7 1.5 1.8 5.6c.2.6.4.8.9.8.4 0 .6-.2.9-.4l2.3-2.2 4.7 3.5c.9.5 1.5.2 1.7-.8l3.1-14.6c.3-1.3-.5-1.9-1.4-1.5zM8.6 13.3l9.6-6c.5-.3.9-.1.5.2l-7.9 7.2-.3 3.3-1.9-4.7z"/></svg>',
  dk: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4"/></svg>'
};
document.body.insertAdjacentHTML('beforeend', `<footer class="ftr" id="contacts"><div class="wrap">
<div class="ftr-g"><div>
<div class="logo ftr-logo"><span>EVGENIA<br>GAEVAYA<small>BEAUTY HOME · PMU SCHOOL · SARATOV</small></span></div>
<span class="eyebrow" style="margin-top:24px">Контакты</span><h2 class="h2" style="margin-top:16px">Студия <span class="it" style="color:var(--lime)">Beauty&nbsp;Home</span><br>и школа PMU</h2>
<div class="addr"><b>ул. Пугачёва, 51Б</b>ЖК «Лазурный», Фрунзенский район, Саратов<br>С 09:00, по&nbsp;предварительной записи<br><a href="${C.telh}" style="color:var(--cream);font-weight:700">${C.tel}</a></div>
<div class="rounds"><a class="round" href="${C.telh}" aria-label="Позвонить">${ic.tel}</a><a class="round" href="${C.wa}" target="_blank" rel="noopener" aria-label="WhatsApp">${ic.wa}</a><a class="round" href="${C.tg}" target="_blank" rel="noopener" aria-label="Telegram">${ic.tg}</a><a class="round" href="${C.dk}" target="_blank" rel="noopener" aria-label="Онлайн-запись DIKIDI">${ic.dk}</a></div>
<div class="pills"><a href="${C.ig}" target="_blank" rel="noopener">Instagram*</a><a href="${C.vk}" target="_blank" rel="noopener">ВКонтакте</a><a href="${C.dk}" target="_blank" rel="noopener">DIKIDI · 5,0</a><a href="${C.ya}" target="_blank" rel="noopener">Яндекс Карты</a><a href="${C.gis}" target="_blank" rel="noopener">2ГИС · 5,0</a></div>
</div>
${page === 'contacts' ? '' : `<div class="map"><iframe loading="lazy" title="Карта: Beauty Home, Пугачёва 51Б" src="https://yandex.ru/map-widget/v1/?ll=46.002941%2C51.528873&mode=search&oid=12686292951&ol=biz&z=16"></iframe></div>`}</div>
<div class="giant" aria-hidden="true">EVGENIA GAEVAYA</div>
<div class="ftr-b"><span>ИП Гаевая Евгения Алексеевна · ИНН 645207249299</span><span>${nav.map(n => `<a href="${n[0]}">${n[1]}</a>`).join(' · ')}</span><span>*Instagram принадлежит Meta, признанной экстремистской в&nbsp;РФ</span></div>
</div></footer><div class="lb" role="dialog" aria-modal="true"><button class="x" aria-label="Закрыть">✕</button><button class="pv" aria-label="Назад">←</button><img alt=""><p></p><button class="nx" aria-label="Вперёд">→</button></div>`);

/* reuse messenger rounds & pills on pages */
$$('[data-rounds]').forEach(e => e.innerHTML = $('.ftr .rounds').innerHTML);
$$('[data-pills]').forEach(e => e.innerHTML = $('.ftr .pills').innerHTML);

/* reveal */
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('vis'); io.unobserve(e.target) } }), { threshold: .12 });
$$('.rv-in').forEach(el => io.observe(el));

/* lightbox */
const lb = $('.lb'), all = $$('.gal button'); let li = 0, items = all;
const show = i => { li = (i + items.length) % items.length; const b = items[li]; $('img', lb).src = b.dataset.full; $('p', lb).textContent = b.dataset.c; $('img',lb).alt=b.dataset.c;
  if(!lb.classList.contains('on')){
    returnFocus=document.activeElement;
    lb.setAttribute('aria-label','Работы студии');
    lb.classList.add('on');
    $('.x',lb).focus({preventScroll:true});
  }
};
all.forEach(b => b.onclick = () => { items = all.filter(x => !x.hidden); show(items.indexOf(b)) });
$$('.flt').forEach(f => $$('button', f).forEach(btn => btn.onclick = () => {
  $$('button', f).forEach(x => { x.classList.toggle('sel', x === btn); x.setAttribute('aria-pressed', x === btn) });
  const c = btn.dataset.f; all.forEach(b => b.hidden = c !== 'all' && !(b.dataset.cat || '').split(' ').includes(c));
  const n = $('.flt-n'); if (n) n.textContent = all.filter(b => !b.hidden).length;
}));
if (location.hash === '#areola') $('.flt [data-f="areola"]')?.click();
let returnFocus;
const closeLightbox=()=>{
  lb.classList.remove('on');
  if(returnFocus?.isConnected)returnFocus.focus({preventScroll:true});
};
$('.x', lb).onclick = closeLightbox;
$('.pv', lb).onclick = () => show(li - 1); $('.nx', lb).onclick = () => show(li + 1);
lb.onclick = e => { if (e.target === lb) closeLightbox() };
let swipe=null;
lb.addEventListener('pointerdown',e=>{
  swipe=e.isPrimary && e.pointerType!=='mouse' && !e.target.closest('button,a') ? [e.clientX,e.clientY] : null;
});
lb.addEventListener('pointercancel',()=>{swipe=null});
lb.addEventListener('pointerup',e=>{
  if(!swipe)return;
  const dx=e.clientX-swipe[0],dy=e.clientY-swipe[1];
  swipe=null;
  if(Math.abs(dx)>42 && Math.abs(dx)>Math.abs(dy)*1.4)show(li+(dx<0?1:-1));
});
document.addEventListener('keydown', e => {
  if (!lb.classList.contains('on'))return;
  if (e.key === 'Escape')closeLightbox();
  if (e.key === 'ArrowLeft')show(li - 1);
  if (e.key === 'ArrowRight')show(li + 1);
  if (e.key === 'Tab'){
    const list=$$('button,a',lb);
    const i=list.indexOf(document.activeElement);
    if(i<0 || (e.shiftKey?i===0:i===list.length-1)){
      e.preventDefault();list[e.shiftKey?list.length-1:0].focus();
    }
  }
});


/* Work strip: the speed and manual movement share one continuous offset. */
$$('.mq').forEach(root => {
  const track = $('.mq-t', root);
  const cards = $$('figure', track);
  if (!cards.length) return;
  root.setAttribute('role','region');
  root.setAttribute('aria-roledescription','карусель');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const original = [...track.children];
  cards.forEach((card,i) => {
    const img = $('img',card);
    img.draggable = false;
    card.dataset.index = String(i);
    card.dataset.full = img.getAttribute('src').replace(/-s\.webp$/,'.webp');
    card.dataset.c = img.alt;
    card.setAttribute('role','button');
    card.setAttribute('aria-label','Открыть фото · '+img.alt);
    card.tabIndex = 0;
  });
  root.insertAdjacentHTML('beforeend', '<div class="mq-bar wrap"><span>Листайте и открывайте фото</span><div class="mq-controls"><button type="button" aria-label="Предыдущее фото"></button><button type="button"></button><button type="button" aria-label="Следующее фото"></button></div></div>');
  const [prev,pause,next] = $$('.mq-controls button',root);
  const icon = path => '<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="'+path+'"/></svg>';
  prev.innerHTML=icon('M20 12H4m7-7-7 7 7 7');
  next.innerHTML=icon('M4 12h16m-7-7 7 7-7 7');
  let pos=0, period=0, centers=[], delay=0, target=null, drag=null, blocked=false;
  let paused=reduced.matches, visible=false, hovered=false, frame=0, last=0;
  const mod=(x,n)=>((x%n)+n)%n;
  const paint=()=>{
    if(period) track.style.transform='translate3d('+(-mod(pos,period))+'px,0,0)';
  };
  function layout(){
    const first=original[0].getBoundingClientRect().left;
    const end=original[original.length-1].getBoundingClientRect().right;
    const w=end-first+parseFloat(getComputedStyle(track).columnGap);
    if(!(w>0))return;
    const copies=Math.ceil(root.clientWidth/w)+1;
    while(track.children.length<original.length*copies){
      original.forEach(el=>{
        const copy=el.cloneNode(true);
        copy.setAttribute('aria-hidden','true');
        if(copy.hasAttribute('tabindex'))copy.tabIndex=-1;
        track.append(copy);
      });
    }
    if(period && Math.abs(period-w)>.1){
      pos=pos*w/period;
      target=null;
    }
    period=w;
    centers=cards.map(card=>{
      const r=card.getBoundingClientRect();
      return r.left-first+r.width/2-root.clientWidth/2;
    });
    paint();
  }
  let activeUntil=0;
  const markActive=()=>{activeUntil=performance.now()+5000};
  root.addEventListener('pointerdown',markActive);
  root.addEventListener('keydown',markActive);
  root.addEventListener('wheel',markActive,{passive:true});
  root.busyViewing=()=>!!drag || performance.now()<activeUntil;
  function animate(now){
    frame=0;
    if(!visible || document.hidden)return;
    const dt=Math.max(0,Math.min(50,now-last));
    last=now;
    if(!drag && !lb.classList.contains('on')){
      if(target!==null){
        pos+=(target-pos)*(1-Math.exp(-dt/74));
        if(Math.abs(target-pos)<.4){pos=target;target=null}
      }else if(!paused && !hovered && now>=delay && !track.querySelector('figure:focus-visible')){
        pos+=dt*period/60000;
      }
      paint();
    }
    if(!paused || target!==null) frame=requestAnimationFrame(animate);
  }
  function start(){
    if(!frame && visible && !document.hidden){last=performance.now();frame=requestAnimationFrame(animate)}
  }
  function updatePause(){
    const label=paused?'Включить автопрокрутку':'Остановить автопрокрутку';
    pause.setAttribute('aria-label',label);
    pause.title=label;
    pause.innerHTML=icon(paused?'M7 4l12 8-12 8z':'M8 5v14M16 5v14');
    if(!paused){delay=0;start()}
  }
  const hold=()=>{delay=performance.now()+4500};
  function move(dir){
    if(!period)return;
    const base=target??pos;
    let step=period;
    for(const center of centers){
      const diff=mod(dir*(center-base),period);
      if(diff>6)step=Math.min(step,diff);
    }
    target=base+dir*step;
    if(reduced.matches){pos=target;target=null;paint()}
    hold();start();
  }
  pause.onclick=()=>{paused=!paused;updatePause()};
  prev.onclick=()=>move(-1);
  next.onclick=()=>move(1);
  reduced.addEventListener('change',()=>{paused=reduced.matches;updatePause()});
  track.addEventListener('pointerenter',e=>{hovered=e.pointerType==='mouse'});
  track.addEventListener('pointerleave',()=>{hovered=false});
  track.addEventListener('pointerdown',e=>{
    if(!e.isPrimary || e.button!==0 || drag)return;
    target=null;blocked=false;
    drag={id:e.pointerId,x:e.clientX,y:e.clientY,start:pos};
  });
  track.addEventListener('pointermove',e=>{
    if(!drag || e.pointerId!==drag.id)return;
    const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
    if(!blocked){
      if(Math.max(Math.abs(dx),Math.abs(dy))<6)return;
      if(Math.abs(dy)>Math.abs(dx)){drag=null;blocked=true;return}
      blocked=true;
      track.setPointerCapture(e.pointerId);
      track.classList.add('mq-drag');
    }
    pos=drag.start-dx;paint();
  });
  function finish(e){
    if(e.type==='lostpointercapture' && e.target!==track)return;
    if(!drag || drag.id!==e.pointerId)return;
    drag=null;hold();
    track.classList.remove('mq-drag');
  }
  for(const ev of ['pointerup','pointercancel','lostpointercapture'])window.addEventListener(ev,finish);
  window.addEventListener('blur',()=>{drag=null;hovered=false;track.classList.remove('mq-drag')});
  root.addEventListener('wheel',e=>{
    const dx=e.shiftKey && !e.deltaX ? e.deltaY : e.deltaX;
    if(!dx || (!e.shiftKey && Math.abs(dx)<=Math.abs(e.deltaY)) || e.ctrlKey)return;
    e.preventDefault();target=null;pos+=dx*(e.deltaMode===1?16:1);hold();paint();
  },{passive:false});
  track.addEventListener('mousedown',e=>e.preventDefault());
  function open(card){
    hold();
    items=cards;
    show(Number(card.dataset.index));
  }
  track.addEventListener('click',e=>{
    const card=e.target.closest('figure');
    if(card && (!blocked || !e.detail))open(card);
  });
  track.addEventListener('focusin',e=>{
    if(!e.target.matches('figure:focus-visible'))return;
    root.scrollLeft=0;
    target=null;pos=Math.max(0,centers[Number(e.target.dataset.index)]);paint();
  });
  root.addEventListener('keydown',e=>{
    if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
      e.preventDefault();
      const dir=e.key==='ArrowRight'?1:-1;
      if(e.target.matches('figure'))cards[mod(Number(e.target.dataset.index)+dir,cards.length)].focus({preventScroll:true});
      else move(dir);
    }else if((e.key==='Enter'||e.key===' ') && e.target.matches('figure')){
      e.preventDefault();open(e.target);
    }
  });
  layout();updatePause();
  const resize=new ResizeObserver(layout);
  resize.observe(root);resize.observe(track);
  new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;if(visible)start()}).observe(root);
  document.addEventListener('visibilitychange',start);
});


/* simple forms */
$$('form.form').forEach(f => f.onsubmit = e => e.preventDefault());

/* generic chips (single select within group) */
$$('.chips').forEach(g => $$('.chip', g).forEach(c => c.onclick = () => { $$('.chip', g).forEach(x => x.classList.remove('sel')); c.classList.add('sel'); g.dataset.v = c.textContent }));

/* ===== QUIZ: course picker ===== */
const qz = $('#quiz');
if (qz) {
  const sc = $$('.scene', qz), n = sc.length, ans = {};
  let cur = 0;
  const go = i => {
    cur = i; sc.forEach((s, k) => s.classList.toggle('on', k === i));
    $('.q-bar i', qz).style.width = ((i + 1) / n * 100) + '%';
    $('.q-step', qz).textContent = i < n - 1 ? `Шаг ${i + 1} / ${n - 1}` : 'Готово';
    $('.back', qz).style.visibility = i > 0 && i < n - 1 ? 'visible' : 'hidden';
  };
  const recommend = () => {
    const t = ans.t || '', e = ans.e || '';
    if (t.includes('Магнум')) return ['Губы в технике Магнум','от 25 000 ₽','Выбор игл, постановка руки и мягкий контур'];
    if (t.includes('ареолы')) return ['Камуфляж шрамов и цветокоррекция ареолы','75 000 ₽','Четыре онлайн-урока и четыре дня очно'];
    if (t.includes('шрам') || t.includes('кож')) return ['Камуфляж шрамов', 'от 45 000 ₽', 'Эстетическое восстановление кожи, работа с разными типами шрамов'];
    if (t.includes('Губы') && !e.includes('нуля')) return ['Губы в 3D-технике', 'от 35 000 ₽', 'Авторская техника: естественные и объёмные губы'];
    return ['Базовый курс PMU', 'от 155 000 ₽', 'Брови • губы • межресничка — полный старт в профессии'];
  };
  $$('.opt', qz).forEach(o => o.onclick = () => {
    const s = o.closest('.scene'), k = s.dataset.k;
    $$('.opt', s).forEach(x => x.classList.remove('sel')); o.classList.add('sel');
    ans[k] = $('b', o).textContent;
    const row = $(`.pl li[data-k="${k}"]`, qz);
    if (row) { row.classList.add('ok'); $('em', row).textContent = ans[k] }
    if (Object.keys(ans).length >= 3) { const r = recommend(), rec = $('.rec', qz); $('b', rec).textContent = r[0]; $('.price', rec).textContent = r[1]; $('.rd', rec).textContent = r[2]; rec.classList.add('on') }
    setTimeout(() => go(Math.min(cur + 1, n - 1)), 380);
  });
  $('.back', qz).onclick = () => go(Math.max(0, cur - 1));
  const qf = $('.qform', qz);
  if (qf) qf.onsubmit = e => e.preventDefault();
  if (qf) qf.addEventListener('gv-request-saved', () => {
    const r = $(`.pl li[data-k="c"]`, qz); r.classList.add('ok'); $('em', r).textContent = (qf.nm.value || 'Заявка') + ' · ' + ($('.chips', qf).dataset.v || 'звонок');
    go(n - 1); $('.done-c', qz).textContent = recommend()[0];
  });
  go(0);
}

/* ===== GIFT DEPARTMENT ===== */
const gx = $('#gx');
if (gx) {
  const sc = $$('.gs', gx), steps = $$('.gp li', gx), card = $('.c3', gx), tilt = $('.tilt', gx), zone = $('.czone', gx);
  const prev = $('.gx-nav .back', gx), next = $('.gx-nav .next', gx);
  const st = { am: '10\u00a0000\u00a0₽', sv: 'Номинал', to: '', dl: 'Telegram', occ: 'День рождения' };
  let cur = 0;
  const fly = (sel, t) => $$(sel, gx).forEach(e => { e.textContent = t; if (card.contains(e)) { e.classList.remove('land'); void e.offsetWidth; e.classList.add('land') } });
  const go = i => {
    cur = i;
    sc.forEach((s, k) => { s.classList.toggle('on', k === i); s.classList.toggle('past', k < i) });
    steps.forEach((s, k) => { s.classList.toggle('on', k === i); s.classList.toggle('ok', k < i) });
    prev.style.visibility = i > 0 && i < 5 ? 'visible' : 'hidden';
    next.style.display = i >= 4 ? 'none' : '';
    card.classList.remove('flip');
    if (innerWidth < 860 && i) gx.scrollIntoView({ behavior: 'smooth' });
  };
  // step 1
  const occChips = $$('[data-occ] .chip', gx);
  const setOcc = t => { st.occ = t; fly('.f-occ,.s-occ', t) };
  occChips.forEach(c => c.addEventListener('click', () => { occChips.forEach(x => x.classList.toggle('sel', x === c)); setOcc(c.textContent) }));
  $$('.seg button', gx).forEach(b => b.onclick = () => { $$('.seg button', gx).forEach(x => x.classList.toggle('sel', x === b)); $$('[data-pane]', gx).forEach(p => p.hidden = p.dataset.pane !== b.dataset.tab); const pane = $('[data-pane]:not([hidden])', gx); if (pane && !$('.tl.sel', pane)) $('.tl', pane).click() });
  $$('.tl', gx).forEach(t => t.onclick = () => { $$('.tl', gx).forEach(x => x.classList.remove('sel')); t.classList.add('sel'); st.am = t.dataset.am; st.sv = t.dataset.sv; fly('.f-am,.s-am', st.am); fly('.f-sv,.s-sv', st.sv) });
  // step 2
  $$('.dz button', gx).forEach(d => d.onclick = () => { $$('.dz button', gx).forEach(x => x.classList.remove('sel')); d.classList.add('sel'); card.classList.remove('d-chrome', 'd-esp', 'd-lime', 'd-pearl'); card.classList.add('d-' + d.dataset.d); const f = $('.front .fc', gx); f.classList.remove('land'); void f.offsetWidth; f.classList.add('land') });
  // step 3
  const to = $('#g-to'), fr = $('#g-fr'), ms = $('#g-ms');
  to.oninput = () => { st.to = to.value; $$('.f-to,.s-to', gx).forEach(e => e.textContent = to.value || 'Для вас') };
  to.onchange = () => fly('.f-to', to.value || 'Для вас');
  fr.onchange = fr.oninput = () => $$('.f-fr', gx).forEach(e => e.textContent = fr.value ? 'от ' + fr.value : '');
  fr.addEventListener('change', () => fly('.f-fr', fr.value ? 'от ' + fr.value : ''));
  ms.oninput = () => $$('.f-ms', gx).forEach(e => e.textContent = ms.value);
  ms.onchange = () => fly('.f-ms', ms.value);
  const msgChips = $$('[data-msg] .chip', gx);
  msgChips.forEach(c => c.addEventListener('click', () => { msgChips.forEach(x => x.classList.toggle('sel', x === c)); ms.value = c.textContent; fly('.f-ms', ms.value) }));
  // step 4
  const dlChips = $$('[data-dl] .chip', gx);
  dlChips.forEach(c => c.addEventListener('click', () => { dlChips.forEach(x => x.classList.toggle('sel', x === c)); st.dl = c.textContent; fly('.s-dl', st.dl) }));
  const dw = $('#g-dwrap'), dd = $('#g-date');
  const whenChips = $$('[data-when] .chip', gx);
  whenChips.forEach((c, k) => c.addEventListener('click', () => { whenChips.forEach(x => x.classList.toggle('sel', x === c)); dw.hidden = !k; fly('.f-dt', k ? (dd.value ? 'вручить ' + dd.value.split('-').reverse().join('.') : '') : '') }));
  dd.onchange = () => fly('.f-dt', 'вручить ' + dd.value.split('-').reverse().join('.'));
  // initial selected states
  if (occChips[0]) setOcc(occChips[0].textContent);
  if (dlChips[0]) st.dl = dlChips[0].textContent;
  if (whenChips[0]) whenChips[0].classList.add('sel');
  // nav
  next.onclick = () => {
    if (cur >= 4) return;
    if (cur === 3) {
      if (!dw.hidden && !dd.value) { dd.required = true; dd.reportValidity(); return }
      const phone = $('#g-ph');
      phone.required = true;
      phone.pattern = '(?:[^0-9]*[0-9]){10,15}[^0-9]*';
      if (!phone.reportValidity()) return;
    }
    go(cur + 1);
  };
  prev.onclick = () => go(Math.max(0, cur - 1));
  gx.addEventListener('gv-request-saved', () => go(5));
  $('.turn', gx).onclick = () => card.classList.toggle('flip');
  // 3D tilt
  const setT = (rx, ry, mx, my) => { tilt.style.transform = `rotateX(${rx}deg) rotateY(${ry}deg)`; $$('.glare', gx).forEach(g => { g.style.setProperty('--mx', mx + '%'); g.style.setProperty('--my', my + '%') }) };
  zone.addEventListener('pointermove', e => { const r = zone.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height; setT((.5 - y) * 22, (x - .5) * 28, x * 100, y * 100) });
  zone.addEventListener('pointerleave', () => setT(0, 0, 30, 20));
  addEventListener('deviceorientation', e => { if (e.gamma == null) return; const ry = Math.max(-20, Math.min(20, e.gamma)), rx = Math.max(-16, Math.min(16, (e.beta || 45) - 45)); setT(-rx * .8, ry, 50 + ry * 2, 50 + rx * 2) });
  go(0);
}

/* ===== AI ADMIN WIDGET ===== */
const bot = document.createElement('div');
bot.innerHTML = `<button class="ai-fab" aria-label="ИИ-администратор"><span class="ai-orb chrome-fill"></span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 5h16v11H9l-5 4z"/><path d="M9 10h.01M12 10h.01M15 10h.01"/></svg><i class="ai-dot"></i></button>
<section class="ai-win" aria-label="Чат с ИИ-администратором"><header><span class="ai-av chrome-fill"></span><div><b>ИИ-администратор</b><small>студия Евгении Гаевой · онлайн</small></div><button class="ai-x" aria-label="Закрыть">✕</button></header>
<div class="ai-log"></div><div class="ai-qr"></div><form class="ai-in"><input placeholder="Напишите вопрос…" aria-label="Ваш вопрос"><button aria-label="Отправить">${arr}</button></form></section>`;
document.body.append(bot);
const fab = $('.ai-fab'), win = $('.ai-win'), log = $('.ai-log'), qr = $('.ai-qr'), inp = $('.ai-in input');
let started = false, stage = 'chat', lead = {}, unknown = 0;
const esc = s => s.replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));
const add = (t, who) => { const d = document.createElement('div'); d.className = 'ai-m ' + who; d.innerHTML = t; log.append(d); log.scrollTop = 1e6 };
const say = (t, q) => new Promise(r => {
  qr.innerHTML = ''; const ty = document.createElement('div'); ty.className = 'ai-m bot ty'; ty.innerHTML = '<i></i><i></i><i></i>'; log.append(ty); log.scrollTop = 1e6;
  setTimeout(() => { ty.remove(); add(t, 'bot'); if (q) quick(q); r() }, 480 + Math.min(t.length * 4, 900));
});
const MAIN = ['Записаться', 'Услуги и цены', 'Обучение', 'Сертификат', 'Карта привилегий', 'Адрес'];
const quick = q => { qr.innerHTML = q.map(x => `<button>${esc(x)}</button>`).join(''); $$('button', qr).forEach(b => b.onclick = () => user(b.textContent)) };
const closeChat = () => { win.classList.remove('on'); fab.classList.remove('hide') };
const launch = (kind, fn) => { closeChat(); setTimeout(() => fn && fn(kind), 220) };
const goGift = () => { closeChat(); setTimeout(() => location.href = 'gift.html', 200) };
const goContact = () => { closeChat(); setTimeout(() => window.open(C.tg, '_blank', 'noopener'), 200) };
const openBookingAI = () => launch('book', () => window.bhOpenBooking && window.bhOpenBooking());
const openPvl = () => launch('pvl', () => window.bhOpenPrivilege && window.bhOpenPrivilege());
const openArticleAI = key => launch('article', () => window.bhOpenArticle && window.bhOpenArticle(key));
const openReelAI = () => launch('reel', () => window.bhOpenReel && window.bhOpenReel());
const MAIN_LINKS = ['Записаться', 'Услуги и цены', 'Обучение', 'Сертификат', 'Карта привилегий', 'Адрес'];

const A = {
  hello: 'Здравствуйте! Я ИИ-администратор студии и школы <b>Beauty Home</b>. Помогу с записью, ценами, обучением, сертификатом и картой привилегий. С чего начнём?',
  learn: 'В школе пять программ:<br><a href="course-base.html"><b>01 · Базовый курс PMU</b></a> — от 155 000 ₽<br><a href="course-lips.html"><b>02 · Губы в 3D-технике</b></a> — от 35 000 ₽<br><a href="course-camo.html"><b>03 · Камуфляж шрамов</b></a> — от 45 000 ₽<br><a href="course-areola.html"><b>04 · Камуфляж шрамов и цветокоррекция ареолы</b></a> — 75 000 ₽<br><a href="course-magnum.html"><b>05 · Губы в технике Магнум</b></a> — от 25 000 ₽',
  learnPrice: 'База — 155 000 ₽, VIP — 185 000 ₽.<br>Губы 3D — от 35 000 ₽.<br>Камуфляж шрамов — 45 000 ₽ в группе, 65 000 ₽ индивидуально.<br>Шрамы и ареолы — 75 000 ₽.<br>Магнум — 25 000 ₽ без отработки, 35 000 ₽ с отработкой, 45 000 ₽ индивидуально.',
  gift: 'Подарочный сертификат собирается за минуту: номинал или процедура → дизайн → подпись → доставка. <a href="gift.html">Открыть конструктор</a>.',
  pvl: 'У нас есть <b>карта привилегий на 4 000 ₽</b> для новых гостей: на первый визит, приоритетная запись и подарок на день рождения. Демо-условия: 6 месяцев, на услуги от 5 000 ₽. Можете получить прямо сейчас.',
  where: 'Саратов, ул. Пугачёва, 51Б, ЖК «Лазурный», Фрунзенский район. Работаем с 09:00 по предварительной записи.<br><a href="' + C.telh + '">' + C.tel + '</a> · <a href="' + C.wa + '" target="_blank" rel="noopener">WhatsApp</a> · <a href="' + C.tg + '" target="_blank" rel="noopener">Telegram</a><br><a href="' + C.ya + '" target="_blank" rel="noopener">Маршрут в Яндекс Картах</a>',
  book: 'Записаться можно онлайн в <a href="' + C.dk + '" target="_blank" rel="noopener">DIKIDI</a> — там актуальное расписание студии. Или оставьте имя и телефон — администратор перезвонит.',
  price: 'Основные цены студии:<br>ПМ бровей — от 8 000 ₽<br>ПМ губ — от 8 000 ₽, губы 3D — 15 000 ₽<br>Межресничка — от 5 500 ₽<br>Камуфляж рубцов — от 5 000 ₽, растяжек — от 10 000 ₽<br>Ареолы — от 15 500 ₽<br>Удаление ремувером — от 2 000 ₽<br><a href="prices.html">Полный прайс</a>',
  levels: 'Демо-уровни мастеров:<br><b>Мастер студии</b> — от 8 000 ₽<br><b>Ведущий мастер</b> — от 12 000 ₽<br><b>Евгения Гаевая</b> — от 15 000 ₽<br>Точную цену и свободное окно подберём при записи.',
  brows: 'ПМ бровей — от 8 000 ₽ (1 ч 20 мин), коррекция — от 5 500 ₽, рефреш через год — 12 000 ₽. Записать вас?',
  lips: 'ПМ губ — от 8 000 ₽, губы 3D — 15 000 ₽, бьютификация губ — 12 600 ₽. А если хотите научиться — курс Губы в 3D-технике от 35 000 ₽. Записать?',
  camo: 'Камуфляж рубцов и шрамов — от 5 000 ₽, камуфляж растяжек — от 10 000 ₽, восстановление ареолы — от 15 500 ₽. Обучение камуфляжу шрамов — от 45 000 ₽. Записать на консультацию?',
  areola: 'Восстановление ареолы — от 15 500 ₽ (около 1 ч 50 мин). Это деликатная работа — Евгения сначала проконсультирует. Записать вас?',
  cosmet: 'Косметология: чистка лица — от 4 000 ₽, пилинги — от 2 000 ₽, уходы — от 2 500 ₽. Мастер — косметик-эстетист с медицинским образованием. Записать?',
  laser: 'Лазерная эпиляция — по зонам от 990 ₽. Акция «бикини + подмышки + ноги» — 3 000 ₽. Есть противопоказания, лучше начать с консультации. Записать?',
  prep: 'Коротко о подготовке: за 2–3 дня — без алкоголя и кофе, за 24 часа — без пилингов и скрабов в зоне, в день процедуры — без макияжа. Если есть герпес или аллергия — предупредите мастера. Подробнее — в статье журнала.',
  after: 'После ПМ первые 24 часа не мочим зону, не снимаем корочки, не ходим в баню и бассейн, не наносим декоративную косметику. Увлажняем средством, которое порекомендовал мастер. Полная памятка — в журнале.',
  pain: 'Перманент делается с анестезией — чаще всего это терпимо, но чувствительность у всех разная. Если вы принимаете лекарства, беременны или есть герпес — обязательно скажите на консультации.',
  pay: 'Для обучения сначала согласуйте с Евгенией дату и формат. Место подтверждается полной предоплатой или по договору. Условия рассрочки и возврата уточните до оплаты.',
  masters: 'В студии работают мастер перманентного макияжа, косметик-эстетист с медицинским образованием и Евгения Гаевая — мастер-тренер с опытом 12+ лет, амбассадор A.Sivak. Можно выбрать уровень мастера при записи.',
  birthday: 'Если оставите дату рождения в карте привилегий, мы поздравим и подарим подарок. Это демо-механика — в рабочей версии можно настроить автоматические поздравления.',
  article: 'В журнале есть три статьи: подготовка к ПМ, уход после и как выбрать мастера. Что открыть?',
  reel: 'Могу показать фото студии — кабинеты и атмосферу. Открываю.',
  admin: 'Этот вопрос лучше уточнить у администратора — я передам его Евгении. Оставьте имя и телефон, и с вами свяжутся. Или напишите в Telegram/WhatsApp прямо сейчас.',
  thanks: 'Пожалуйста! Если появятся вопросы — я рядом. Могу помочь с записью или ценами.',
  bye: 'Спасибо, что заглянули! Если решите записаться — я или администратор на связи 09:00–21:00.'
};

const KNOWN = {
  'Записаться': () => { say('Открываю онлайн-запись в DIKIDI — там актуальное расписание студии: выберите услугу, мастера и время.').then(() => setTimeout(() => window.open(C.dk, '_blank', 'noopener'), 300)); },
  'Услуги и цены': () => say(A.price, ['Записаться', 'Уровни мастеров', 'Другой вопрос']),
  'Обучение': () => say(A.learn, ['Оставить заявку на обучение', 'Цены обучения', 'Другой вопрос']),
  'Сертификат': () => say(A.gift, ['Открыть конструктор', 'Другой вопрос']),
  'Карта привилегий': () => { say('Открываю карту привилегий — 4 000 ₽ на первый визит.').then(openPvl); },
  'Получить карту': () => { say('Открываю карту привилегий — заполните имя и телефон.').then(openPvl); },
  'Адрес': () => say(A.where, ['Записаться', 'Другой вопрос']),
  'Уровни мастеров': () => say(A.levels, ['Записаться', 'Другой вопрос']),
  'Оставить заявку на обучение': () => askLead(),
  'Оставить заявку': () => askLead(),
  'Цены обучения': () => say(A.learnPrice, ['Оставить заявку на обучение', 'Другой вопрос']),
  'Открыть конструктор': () => { say('Открываю конструктор сертификата.').then(goGift); },
  'Другой вопрос': () => say('Конечно. Что подсказать?', MAIN_LINKS),
  'Подготовка': () => openArticleAI('prep'),
  'Уход после': () => openArticleAI('after'),
  'Как выбрать мастера': () => openArticleAI('choice'),
  'Смотреть фото студии': () => openReelAI(),
  'Написать администратору': () => { say('Открываю Telegram администратора.').then(goContact); }
};

const askLead = () => { stage = 'name'; return say('Отлично! ' + A.admin + '<br>Как вас зовут?') };

const route = async t => {
  const raw = t.trim();
  const n = raw.toLowerCase().replace(/ё/g, 'е').replace(/[!?.,]/g, ' ').replace(/\s+/g, ' ').trim();
  // quick known buttons first
  if (KNOWN[raw]) return KNOWN[raw]();
  if (stage === 'name') { lead.n = raw; stage = 'phone'; return say('Спасибо, ' + esc(raw) + '! Ваш телефон для связи?'); }
  if (stage === 'phone') {
    if (raw.replace(/\D/g, '').length < 10) return say('Кажется, номер неполный — напишите, пожалуйста, ещё раз.');
    stage = 'chat';
    const code = 'BH-' + new Date().getFullYear() + '-' + String(Math.floor(1000 + Math.random() * 9000));
    return say('<b>Готово, ' + esc(lead.n || '') + '!</b> Заявка сохранена (демо). Код: <b>' + code + '</b>. Евгения или администратор свяжутся с вами.<br><span class="ai-tag">В демо ничего не отправлено</span>', MAIN);
  }
  if (/^(привет|здравств|добрый|хай|hello)/.test(n)) return say(A.hello, MAIN);
  if (/^(спасибо|благодар|спс|класс|супер)/.test(n)) return say(A.thanks, MAIN);
  if (/^(пока|до свидания|бай)/.test(n)) return say(A.bye, MAIN);
  if (/карта привилег|привилег|клубн|карту|карта гостя/.test(n) && !/подарочн.*сертиф/.test(n)) return say(A.pvl, ['Получить карту', 'Другой вопрос']);
  if (/сертиф|подарочн/.test(n)) return say(A.gift, ['Открыть конструктор', 'Другой вопрос']);
  if (/видео|атмосфер|визитк|ролик|посмотреть студи/.test(n)) return openReelAI();
  if (/журнал|стать|полезн|подготов|уход после|после процедур|зажив|корочк/.test(n) && !/бров|губ/.test(n)) {
    if (/уход|после|зажив|корочк/.test(n)) return openArticleAI('after');
    if (/выбрать мастера/.test(n)) return openArticleAI('choice');
    return say(A.article, ['Подготовка', 'Уход после', 'Как выбрать мастера']);
  }
  if (/магнум|magnum/.test(n)) return say('Губы в технике Магнум — 25 000 ₽ без отработки, 35 000 ₽ с отработкой или 45 000 ₽ индивидуально. <a href="course-magnum.html#apply"><u>Выбрать формат</u></a>', ['Цены обучения','Другой вопрос']);
  if (/запис|окн|слот|свобод|хочу прийти|когда можно|ближайш/.test(n)) return say(A.book, ['Записаться', 'Услуги и цены', 'Другой вопрос']);
  if (/обуч|курс|школ|учит|магнум|magnum/.test(n)) return say(A.learn, ['Оставить заявку на обучение', 'Цены обучения', 'Другой вопрос']);
  if (/уровн|ведущ|эксперт|кто делает|какой мастер/.test(n)) return say(A.levels, ['Записаться', 'Другой вопрос']);
  if (/подготов|до процедур|за день|что нельзя/.test(n)) return say(A.prep, ['Уход после', 'Записаться']);
  if (/больно|болезн|анестез|противопоказ|беремен|герпес|аллерг/.test(n)) return say(A.pain, ['Записаться', 'Другой вопрос']);
  if (/оплат|рассроч|сбп|предоплат|вернуть|картой/.test(n)) return say(A.pay, ['Записаться', 'Другой вопрос']);
  if (/мастер|евгени|основател|команд|тренер/.test(n)) return say(A.masters, ['Записаться', 'Другой вопрос']);
  if (/день рожд|др\b|подарок на/.test(n)) return say(A.birthday, ['Получить карту', 'Другой вопрос']);
  if (/бров/.test(n)) return say(A.brows, ['Записаться', 'Цены', 'Другой вопрос']);
  if (/губ|lips/.test(n)) return say(A.lips, ['Записаться', 'Услуги и цены', 'Другой вопрос']);
  if (/камуф|шрам|рубц|растяж/.test(n)) return say(A.camo, ['Записаться', 'Услуги и цены', 'Другой вопрос']);
  if (/ареол/.test(n)) return say(A.areola, ['Записаться', 'Другой вопрос']);
  if (/космет|чистк|пилинг|уход.*кож|лицо/.test(n)) return say(A.cosmet, ['Записаться', 'Услуги и цены', 'Другой вопрос']);
  if (/лазер|эпиляц/.test(n)) return say(A.laser, ['Записаться', 'Другой вопрос']);
  if (/цен|стоим|сколько|прайс/.test(n)) return say(A.price, ['Записаться', 'Уровни мастеров', 'Другой вопрос']);
  if (/адрес|где|наход|маршрут|как добра|яндекс|2гис/.test(n)) return say(A.where, ['Записаться', 'Другой вопрос']);
  if (/телефон|связ|позвон|ватсап|whatsapp|telegram|телеграм|тг/.test(n)) return say('Телефон: <a href="' + C.telh + '">' + C.tel + '</a><br>Telegram: <a href="' + C.tg + '" target="_blank" rel="noopener">написать администратору</a><br>WhatsApp: <a href="' + C.wa + '" target="_blank" rel="noopener">написать</a>', ['Записаться', 'Другой вопрос']);
  if (/кто ты|ты кто|бот|ии|искусствен/.test(n)) return say('Я ИИ-администратор студии Beauty Home. Отвечаю по базе знаний студии и помогаю записаться. В демо не заменяю живого администратора — сложные вопросы передаю Евгении.', MAIN);
  if (/^(да|давай|хочу|можно|конечно)$/.test(n)) return say(A.book, ['Записаться', 'Услуги и цены']);
  unknown++;
  if (unknown >= 2) { unknown = 0; return askLead(); }
  return say('Пока не уверен, что именно вы имеете в виду. Могу подсказать по услугам, ценам, обучению, карте привилегий или записать на процедуру.', ['Услуги и цены', 'Обучение', 'Записаться', 'Написать администратору']);
};

const user = async t => {
  add(esc(t), 'me');
  if (stage === 'chat') unknown = 0;
  try { await route(t) } catch (e) { say('Что-то пошло не так. Напишите администратору в Telegram — там точно помогут.', ['Написать администратору']) }
};

const open = () => {
  win.classList.add('on'); fab.classList.add('hide');
  if (!started) { started = true; say(A.hello, MAIN) }
  setTimeout(() => inp.focus({ preventScroll: true }), 300);
};
window.bhOpenAI = open;
fab.onclick = open; $('.ai-x').onclick = closeChat;
$$('[data-ai]').forEach(b => b.onclick = e => { e.preventDefault(); open() });
$('.ai-in').onsubmit = e => { e.preventDefault(); const v = inp.value.trim(); if (!v) return; inp.value = ''; user(v) };

/* ===== PRIVILEGE CARD OFFER ===== */
(() => {
  if (page === 'gift' || /gift\.html$/.test(location.pathname)) return;

  const KEY = 'bh_privilege_v1';
  const SEEN = 'bh_privilege_seen';
  const WEEK = 7 * 24 * 60 * 60 * 1000;
  const SESSION = 'bh_privilege_session';
  const shownThisSession = () => { try { return sessionStorage.getItem(SESSION) === '1' } catch { return false } };
  const markShown = () => { try { sessionStorage.setItem(SESSION, '1') } catch {} };
  let state = (() => {
    try { return JSON.parse(localStorage.getItem(KEY) || 'null') } catch { return null }
  })();
  const seen = (() => {
    try { return Number(localStorage.getItem(SEEN) || 0) } catch { return 0 }
  })();

  const html = `
  <div class="pvl" id="pvl" aria-hidden="true">
    <div class="pvl-bg" data-pvl-close></div>
    <div class="pvl-dialog" role="dialog" aria-modal="true" aria-labelledby="pvlTitle">
      <button class="pvl-x" type="button" data-pvl-close aria-label="Закрыть">×</button>
      <div class="pvl-visual">
        <span class="pvl-seal">BH</span>
        <div class="pvl-card">
          <div class="pvl-card-top"><span>BEAUTY HOME</span><span>PRIVILEGE CARD</span></div>
          <span class="pvl-chip"></span>
          <div class="pvl-card-mid">
            <div class="pvl-card-val">4 000 ₽</div>
            <div class="pvl-card-sub">на первый визит</div>
          </div>
          <div class="pvl-card-bot"><span>№ <b>2026 / 0001</b></span><span>EVGENIA GAEVAYA · SARATOV</span></div>
        </div>
        <p class="pvl-guarantee">Персональная карта гостя · <b>6 месяцев</b><br>на услуги студии от 5 000 ₽</p>
      </div>
      <div class="pvl-body">
        <span class="pvl-k">Подарок для новых гостей</span>
        <h3 class="pvl-title" id="pvlTitle">Ваша карта <span class="it">привилегий</span></h3>
        <p class="pvl-lead">Дарим <b>4 000 ₽</b> на первый визит и три привилегии, которые делают заботу о себе ещё приятнее.</p>
        <ul class="pvl-perks">
          <li><b>4 000 ₽</b><span>на услуги студии</span></li>
          <li><b>Приоритет</b><span>запись вне очереди</span></li>
          <li><b>Подарок</b><span>на день рождения</span></li>
        </ul>
        <form class="pvl-form" id="pvlForm" novalidate>
          <div class="pvl-fields">
            <label class="pvl-field"><span>Ваше имя</span><input id="pvlName" name="name" autocomplete="name" placeholder="Анна" required></label>
            <label class="pvl-field"><span>Телефон</span><input id="pvlPhone" name="phone" type="tel" autocomplete="tel" placeholder="+7" required></label>
            <label class="pvl-field pvl-birth"><span>Дата рождения <i>— подарим подарок</i></span><input id="pvlBirth" name="birth" type="date"></label>
          </div>
          <p class="pvl-error" id="pvlErr"></p>
          <button class="btn btn-lime" type="submit">Забрать карту <span class="ar">${arr}</span></button>
          <p class="pvl-note">Демо-условия: карта 4 000 ₽, действует 6 месяцев, списывается на услуги от 5 000 ₽, не суммируется с акциями. Оставляя номер, вы соглашаетесь на обработку данных.</p>
        </form>
        <div class="pvl-done" id="pvlDone" hidden>
          <span class="pvl-done-k">Карта закреплена за вами</span>
          <h4>Покажите код администратору</h4>
          <div class="pvl-code"><span>Ваш код</span><b id="pvlCode">BH-0000</b><button type="button" data-copy>Скопировать</button></div>
          <div class="pvl-balance"><div><span>Доступно</span><b>4 000 ₽</b></div><div><span>Действует до</span><b id="pvlUntil">—</b></div></div>
          <p class="pvl-birth-note" id="pvlBirthNote"></p>
          <a class="btn btn-lime" href="${C.dk}" target="_blank" rel="noopener">Записаться со скидкой <span class="ar">${arr}</span></a>
          <a class="pvl-link" href="gift.html">Или подарить сертификат →</a>
          <p>Код действует 6 месяцев. В демо-версии номер никуда не отправляется — карта уже «закреплена» за вами в этом браузере.</p>
        </div>
      </div>
    </div>
  </div>`;

  document.body.insertAdjacentHTML('beforeend', html);
  const root = $('#pvl'), dialog = $('.pvl-dialog', root), form = $('#pvlForm'), done = $('#pvlDone');
  const nameI = $('#pvlName'), phoneI = $('#pvlPhone'), birthI = $('#pvlBirth'), err = $('#pvlErr'), codeEl = $('#pvlCode');

  const setCode = code => { codeEl.textContent = code; };
  const showDone = (data, animate) => {
    form.hidden = true; done.hidden = false;
    setCode(data.code);
    const until = new Date(); until.setMonth(until.getMonth() + 6);
    $('#pvlUntil').textContent = until.toLocaleDateString('ru-RU', { day: 'numeric', month: 'long', year: 'numeric' });
    $('#pvlBirthNote').textContent = data.birth ? 'Дата рождения сохранена — подарим подарок в этом году.' : 'Можно добавить дату рождения позже — подарок всё равно будет.';
    if (animate) confetti();
  };
  const open = (manual) => {
    root.classList.add('on'); root.setAttribute('aria-hidden', 'false');
    document.body.classList.add('pvl-open');
    if (state && state.code) showDone(state, false);
    setTimeout(() => { if (!state) nameI.focus({ preventScroll: true }) }, 320);
    if (!manual) try { localStorage.setItem(SEEN, String(Date.now())) } catch {}
    markShown();
  };
  window.bhOpenPrivilege = () => open(true);
  const close = () => {
    root.classList.remove('on'); root.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('pvl-open');
    try { localStorage.setItem(SEEN, String(Date.now())) } catch {}
  };
  const confetti = () => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const cols = ['#D6F33B', '#F2EDE5', '#2A1C16', '#FFB38A'];
    for (let i = 0; i < 26; i++) {
      const p = document.createElement('i');
      const a = Math.random() * Math.PI * 2, d = 120 + Math.random() * 220;
      p.style.cssText = `left:50%;top:38%;background:${cols[i % 4]};transform:rotate(${Math.random()*180}deg)`;
      p.className = 'pvl-confetti-i';
      dialog.appendChild(p);
      p.animate([
        { transform: 'translate(0,0) rotate(0)', opacity: 1 },
        { transform: `translate(${Math.cos(a) * d}px,${Math.sin(a) * d - 60}px) rotate(${Math.random() * 720}deg)`, opacity: 0 }
      ], { duration: 1400 + Math.random() * 700, easing: 'cubic-bezier(.1,.7,.3,1)', fill: 'forwards' });
      setTimeout(() => p.remove(), 2300);
    }
  };

  $$('[data-pvl-close]', root).forEach(b => b.onclick = close);
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && root.classList.contains('on')) close() });
  form.addEventListener('submit', e => {
    e.preventDefault();
    const name = nameI.value.trim(), phone = phoneI.value.replace(/\D/g, '');
    nameI.classList.remove('err'); phoneI.classList.remove('err'); err.classList.remove('on');
    if (name.length < 2) { nameI.classList.add('err'); err.textContent = 'Напишите, как вас зовут'; err.classList.add('on'); nameI.focus(); return; }
    if (phone.length < 10) { phoneI.classList.add('err'); err.textContent = 'Проверьте номер телефона'; err.classList.add('on'); phoneI.focus(); return; }
    const data = { name, phone: phoneI.value.trim(), birth: birthI.value || '', code: 'BH-' + new Date().getFullYear() + '-' + String(Math.floor(1000 + Math.random() * 9000)), ts: Date.now() };
    try { localStorage.setItem(KEY, JSON.stringify(data)) } catch {}; state = data;
    showDone(data, true);
    const foot = $('[data-pvl-open]'); if (foot) foot.textContent = 'Моя карта';
  });
  $('[data-copy]', root).onclick = async (e) => {
    const btn = e.currentTarget;
    try { await navigator.clipboard.writeText(codeEl.textContent); btn.textContent = 'Скопировано ✓'; setTimeout(() => btn.textContent = 'Скопировать', 1800); }
    catch { btn.textContent = 'Выделите код'; }
  };

  // reopen link in footer
  const pills = $('.ftr .pills');
  if (pills) {
    const a = document.createElement('a');
    a.href = '#'; a.textContent = state && state.code ? 'Моя карта' : 'Карта привилегий'; a.dataset.pvlOpen = '';
    a.onclick = e => { e.preventDefault(); open(true) };
    pills.appendChild(a);
  }

  // always-visible entry point so the offer never gets lost
  const offerFab = document.createElement('button');
  offerFab.type = 'button';
  offerFab.className = 'pvl-fab';
  offerFab.setAttribute('aria-label', 'Спецпредложение — карта привилегий на 4 000 ₽');
  offerFab.innerHTML = '<span class="pvl-fab-ic">✦</span><span><b>' + (state && state.code ? 'Моя карта' : 'Спецпредложение') + '</b><small>' + (state && state.code ? '4 000 ₽ на визит' : 'карта на 4 000 ₽') + '</small></span>';
  offerFab.onclick = () => open(true);
  document.body.appendChild(offerFab);

  // auto show after 5 seconds, once per browser session (always reachable via the floating button)
  if (!shownThisSession()) {
    const offerWhenIdle=()=>{
      if(shownThisSession() || document.hidden || root.classList.contains('on'))return;
      if(lb.classList.contains('on') || $('.mq')?.busyViewing?.()){
        setTimeout(offerWhenIdle,2500);
        return;
      }
      open(false);
    };
    setTimeout(offerWhenIdle,5000);
  }
})();
})();
