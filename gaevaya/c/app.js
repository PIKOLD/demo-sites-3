(() => {
'use strict';
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
const P = n => `../ph/${n}`;
const DIKIDI = 'https://dikidi.net/1615054';
const esc = s => String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

/* ---------------- stories data ---------------- */
// v: vertical full-bleed photo; sq: square photo card on blurred bg; no photo: gradient text slide
const HERO = [
  {v:'ev-studio', t:'Евгения Гаевая', p:'Мастер-тренер перманентного макияжа · 12+ лет. Школа PMU и студия Beauty Home, Саратов.', st:['Учиться у Евгении','school.html']},
  {sq:'ev-black', t:'Дорого!', p:'Амбассадор A.Sivak · участник и судья профессиональных чемпионатов · автор обучающих программ.', st:['О Евгении','about.html']},
  {sq:'school-manual', t:'БАЗА · от 45 000 ₽', p:'Базовый курс PMU: брови, губы, межресничка. Обучение с нуля и PRO.', st:['Курсы','school.html']},
  {v:'work-lips-3', t:'Magnum Lips', p:'Авторская техника: естественные и объёмные губы. Курс от 35 000 ₽.', st:['Подробнее','school.html#lips']},
  {sq:'model-1', t:'Брови и губы', p:'ПМ бровей и губ — от 8 000 ₽ · 1 ч 20 мин. Онлайн-запись в DIKIDI.', st:['Записаться', DIKIDI]},
  {sq:'press-magazine', t:'О ней пишут', p:'Статья с Евгенией Гаевой в журнале.', st:['Читать о Евгении','about.html']},
  {sq:'work-brows-2', t:'Лента работ', p:'Брови, губы, камуфляж — без фильтров.', st:['Смотреть работы','works.html']},
  {v:'entrance', t:'Пугачёва, 51Б', p:'ЖК Лазурный · студия Beauty Home. С 09:00, по предварительной записи.', st:['Маршрут','https://yandex.ru/maps/org/beauty_home/12686292951/']},
];
const HL = {
  baza:[
    {sq:'school-manual', t:'БАЗА', p:'Базовый курс PMU — брови • губы • межресничка. Полный старт в профессии.', st:['Курс подробно','school.html#base']},
    {big:'от 45 000 ₽', t:'Как попасть', list:[['Программа и даты','по запросу'],['Оплата','100% картой / СБП'],['Или','по договору']], st:['Запросить программу','#dm:Хочу учиться']},
  ],
  camo:[
    {sq:'camo-scalp', t:'Здоровая кожа и камуфляж', p:'Камуфляж рубцов и шрамов, работа с витилиго.', st:['Цены','prices.html#camo']},
    {t:'Процедуры', list:[['Рубцы и шрамы','от 5 000 ₽'],['Витилиго','от 5 000 ₽'],['Курс камуфляжа','от 45 000 ₽']], st:['Записаться', DIKIDI]},
    {sq:'skin-ba-1', t:'Здоровая кожа', p:'Косметология в студии: чистки, пилинги, уход — чистка лица от 4 000 ₽.', st:['Прайс','prices.html#cos']},
  ],
  areola:[
    {big:'Ареолы', t:'Эстетическая реконструкция', p:'Восстановление и цветокоррекция ареолы груди.', list:[['Восстановление ареолы','от 15 500 ₽'],['Длительность','1 ч 50 мин']], st:['Записаться', DIKIDI]},
    {sq:'studio-cabinet', t:'Деликатно', p:'Кабинет перманента в студии Beauty Home. Вопросы можно задать в Директ.', st:['Написать','#dm:Процедура']},
  ],
  remove:[
    {sq:'work-brows-1', t:'Удаление', p:'Удаление старого перманента и тату ремувером.', st:['Прайс','prices.html#rm']},
    {t:'Цены DIKIDI', list:[['Ремувер: брови, губы','от 2 000 ₽'],['Удаление тату','от 3 500 ₽'],['Тату (стрелки)','5 000 ₽']], st:['Записаться', DIKIDI]},
  ],
  reviews:[
    {big:'5,0', t:'DIKIDI · 18 оценок', quotes:[['Шикарный мастер! Работает со знанием своего дела на отлично! Таких сейчас трудно найти.','Bocharova Darya · ПМ губ']], st:['Все отзывы','works.html#reviews']},
    {t:'Отзывы', quotes:[['Евгения, спасибо большое. Вы волшебница. Бровки просто огонь.','Виктория · ПМ бровей'],['Женечка, как мастер, просто супер! Безболезненно, быстро, красиво и качественно все сделала!','Марина · коррекция и окрашивание']], st:['Все отзывы','works.html#reviews']},
  ],
  dorogo:[
    {sq:'ev-black', t:'Дорого!', p:'12+ лет практики. Амбассадор бренда A.Sivak.', st:['О Евгении','about.html']},
    {t:'Регалии', list:[['Судья','проф. чемпионатов'],['Автор','обучающих программ'],['Опыт','международный'],['Обучений','200+']], st:['Учиться','school.html']},
  ],
  insight:[
    {sq:'press-magazine', t:'ИНСАЙТ', p:'Совместный «Практикум по татуажу» с @asivak_insait — пост от 04.11.2026.', st:['Instagram','https://www.instagram.com/evgenia_gaevaya']},
  ],
};

function slideHTML(s){
  let h = '';
  if (s.v) h += `<img class="bgfill" src="${P(s.v)}.webp" alt="" draggable="false">`;
  if (s.sq) h += `<div class="blur" style="background-image:url(${P(s.sq)}-s.webp)"></div><div class="sq"><img src="${P(s.sq)}-s.webp" alt="" draggable="false"></div>`;
  h += '<div class="shade"></div><div class="txt">';
  if (s.big) h += `<div class="big gtx">${s.big}</div>`;
  if (s.t) h += `<div class="h">${s.t}</div>`;
  if (s.p) h += `<p>${s.p}</p>`;
  if (s.list) h += '<ul class="mini">' + s.list.map(([a,b]) => `<li><span>${a}</span><b>${b}</b></li>`).join('') + '</ul>';
  if (s.quotes) h += s.quotes.map(([q,w]) => `<div class="quote">«${q}»<small>${w}</small></div>`).join('');
  if (s.st){ const [l,href] = s.st; const ext = /^https?:/.test(href);
    h += href.startsWith('#dm:') ? `<button class="sticker" data-dm data-dm-say="${href.slice(4)}">${l}</button>` : `<a class="sticker" href="${href}"${ext?' target="_blank" rel="noopener"':''}>${l}</a>`; }
  h += '</div>';
  return `<div class="slide${(!s.v && !s.sq) ? ' textonly' : ''}">${h}</div>`;
}

class Story {
  constructor(el, slides, {loop = true, onEnd, label = 'evgenia_gaevaya', sub = '', close} = {}){
    this.el = el; this.n = slides.length; this.i = 0; this.loop = loop; this.onEnd = onEnd; this.dur = 5200; this.t = 0; this.paused = false;
    el.innerHTML = `<div class="sp-bars">${'<i><b></b></i>'.repeat(this.n)}</div><div class="sp-head"><span class="av"></span>${label} <small>${sub}</small><span class="sp-pause">пауза</span>${close ? '<button class="x" aria-label="Закрыть">×</button>' : ''}</div>${slides.map(slideHTML).join('')}<div class="tapzone l"></div><div class="tapzone r"></div>`;
    this.bars = $$('.sp-bars i', el); this.sl = $$('.slide', el);
    if (close) $('.sp-head .x', el).onclick = close;
    const tl = $('.tapzone.l', el), tr = $('.tapzone.r', el);
    let down = 0, held = false;
    const start = () => { down = Date.now(); held = false; this.hold = setTimeout(() => { held = true; this.pause(true); }, 220); };
    const end = dir => { clearTimeout(this.hold); if (held) { this.pause(false); return; } dir < 0 ? this.go(this.i - 1) : this.go(this.i + 1); };
    [[tl,-1],[tr,1]].forEach(([z,d]) => {
      z.addEventListener('pointerdown', start);
      z.addEventListener('pointerup', () => end(d));
      z.addEventListener('pointerleave', () => { clearTimeout(this.hold); if (held) { held = false; this.pause(false); } });
      z.addEventListener('contextmenu', e => e.preventDefault());
    });
    this.show(0);
    this.raf = this.raf.bind(this); this.last = performance.now(); requestAnimationFrame(this.raf);
    if (!loop) document.addEventListener('keydown', this.key = e => { if (e.key === 'ArrowRight') this.go(this.i+1); if (e.key === 'ArrowLeft') this.go(this.i-1); });
  }
  show(i){
    this.i = i; this.t = 0;
    this.sl.forEach((s,k) => s.classList.toggle('on', k === i));
    this.bars.forEach((b,k) => { b.classList.toggle('done', k < i); b.firstChild.style.width = k < i ? '100%' : '0'; });
  }
  go(i){
    if (i < 0) i = 0;
    if (i >= this.n){ if (this.loop) i = 0; else { this.onEnd && this.onEnd(); return; } }
    this.show(i);
  }
  pause(p){ this.paused = p; this.el.classList.toggle('paused', p); }
  raf(now){
    if (this.dead) return;
    const dt = now - this.last; this.last = now;
    if (!this.paused && !this.hidden){
      this.t += dt;
      const b = this.bars[this.i]; if (b) b.firstChild.style.width = Math.min(100, this.t / this.dur * 100) + '%';
      if (this.t >= this.dur) this.go(this.i + 1);
    }
    requestAnimationFrame(this.raf);
  }
  destroy(){ this.dead = true; if (this.key) document.removeEventListener('keydown', this.key); }
}

const hero = $('#hero-story');
if (hero){
  const s = new Story(hero, HERO, {sub:'· сторис'});
  if (RM) s.pause(true);
  new IntersectionObserver(([e]) => { s.hidden = !e.isIntersecting; }).observe(hero);
  document.addEventListener('visibilitychange', () => { s.hidden = document.hidden; });
}

/* highlight viewer */
const viewer = $('#viewer'); let vs = null;
const LBL = {baza:'БАЗА',camo:'Здоровая кожа и камуфляж',areola:'Ареолы',remove:'Удаление',reviews:'Отзывы',dorogo:'Дорого!',insight:'ИНСАЙТ'};
function closeViewer(){ if (vs) vs.destroy(); vs = null; viewer.classList.remove('open'); viewer.innerHTML = ''; document.body.style.overflow = ''; }
$$('[data-hl]').forEach(b => b.addEventListener('click', () => {
  const k = b.dataset.hl; if (!HL[k]) return;
  b.classList.add('seen');
  viewer.innerHTML = '<div class="phone"></div>'; viewer.classList.add('open'); document.body.style.overflow = 'hidden';
  vs = new Story($('.phone', viewer), HL[k], {loop:false, sub:'· ' + LBL[k], close: closeViewer, onEnd: () => {
    const keys = Object.keys(HL); const nx = $$('[data-hl]').find(x => x.dataset.hl === keys[keys.indexOf(k)+1]);
    closeViewer(); if (nx) nx.click(); }});
}));
viewer && viewer.addEventListener('click', e => { if (e.target === viewer) closeViewer(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape'){ closeViewer(); closeLb(); toggleDm(false); menu(false); } });

/* ---------------- posts: lightbox + double tap ---------------- */
const lb = $('#lb'); let lbList = [], lbI = 0;
function openLb(list, i){ lbList = list; lbI = i; renderLb(); lb.classList.add('open'); document.body.style.overflow = 'hidden'; }
function renderLb(){ const f = lbList[lbI]; const im = $('img', lb); im.src = f.dataset.full; im.alt = f.dataset.cap || ''; im.width = f.dataset.w; im.height = f.dataset.h; lb.style.setProperty('--mw', f.dataset.w + 'px'); $('figcaption', lb).textContent = f.dataset.cap || ''; }
function closeLb(){ if (lb) { lb.classList.remove('open'); if (!$('.viewer.open')) document.body.style.overflow = ''; } }
if (lb){
  $('.x', lb).onclick = closeLb;
  $('.nv.p', lb).onclick = () => { lbI = (lbI - 1 + lbList.length) % lbList.length; renderLb(); };
  $('.nv.n', lb).onclick = () => { lbI = (lbI + 1) % lbList.length; renderLb(); };
  lb.addEventListener('click', e => { if (e.target === lb) closeLb(); });
}
$$('.post[data-full]').forEach(p => {
  let tm = null;
  p.addEventListener('click', () => {
    if (tm){ clearTimeout(tm); tm = null; p.classList.remove('liked'); void p.offsetWidth; p.classList.add('liked','has-like'); return; }
    tm = setTimeout(() => { tm = null; const list = $$('.post[data-full]', p.parentElement).filter(x => x.style.display !== 'none'); openLb(list, list.indexOf(p)); }, 260);
  });
});

/* works filter */
$$('#wfilter [data-f]').forEach(b => b.addEventListener('click', () => {
  $$('#wfilter .hl').forEach(x => x.classList.toggle('seen', x !== b));
  const f = b.dataset.f;
  $$('#wgrid .post').forEach(p => { p.style.display = (f === 'all' || p.dataset.cat.split(' ').includes(f)) ? '' : 'none'; });
}));

/* ---------------- carousel ---------------- */
const car = $('#car');
if (car){
  $$('[data-car]').forEach(b => b.onclick = () => car.scrollBy({left: +b.dataset.car * (car.firstElementChild.offsetWidth + 18), behavior: RM ? 'auto' : 'smooth'}));
  let sx = 0, sl = 0, drag = false;
  car.addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse') return; drag = true; sx = e.clientX; sl = car.scrollLeft; car.style.scrollSnapType = 'none'; });
  addEventListener('pointermove', e => { if (drag) car.scrollLeft = sl - (e.clientX - sx); });
  addEventListener('pointerup', () => { if (drag){ drag = false; car.style.scrollSnapType = ''; } });
}

/* ---------------- quiz ---------------- */
const qz = $('#qz');
if (qz){
  const data = {}; const bars = $$('.sp-bars i', qz);
  const order = {'1':0,'2a':1,'2b':1,'3a':2,'3b':2,'4':3,'5':4};
  const go = id => {
    const cur = $('.qs.on', qz), nx = $(`.qs[data-s="${id}"]`, qz);
    if (cur){ cur.classList.remove('on'); cur.classList.add('out'); setTimeout(() => cur.classList.remove('out'), 500); }
    nx.classList.add('on');
    bars.forEach((b,k) => b.firstChild.style.width = k < order[id] ? '100%' : (k === order[id] ? '35%' : '0'));
    if (id === '1'){ for (const k in data) delete data[k]; $$('.chip').forEach(c => { c.classList.remove('set'); $('span', c).textContent = {goal:'Цель',pick:'Выбор',det:'Детали',ok:'Контакт'}[c.dataset.c]; }); }
  };
  $$('.poll button', qz).forEach(b => b.onclick = () => {
    if (b.dataset.href){ location.href = b.dataset.href; return; }
    data[b.dataset.k] = b.dataset.v;
    const c = $(`.chip[data-c="${b.dataset.k}"]`); if (c){ c.classList.add('set'); $('span', c).textContent = b.dataset.v; }
    go(b.dataset.go);
  });
  $$('[data-go]', qz).forEach(b => { if (!b.closest('.poll')) b.onclick = () => go(b.dataset.go); });
  $('#qzf').addEventListener('submit', e => {
    e.preventDefault(); const n = e.target.n.value.trim();
    const c = $('.chip[data-c="ok"]'); if (c){ c.classList.add('set'); $('span', c).textContent = n; }
    $('#qzsum').textContent = [data.goal, data.pick, data.det].filter(Boolean).join(' · ') + ' — ' + n;
    e.target.reset(); go('5'); bars.forEach(b => b.firstChild.style.width = '100%');
  });
}

/* ---------------- FAQ ---------------- */
$$('.qa-q').forEach(q => { const t = () => q.parentElement.classList.toggle('open'); q.onclick = t; q.onkeydown = e => { if (e.key === 'Enter' || e.key === ' '){ e.preventDefault(); t(); } }; });

/* ---------------- demo forms ---------------- */
$$('[data-demo-form]').forEach(f => f.addEventListener('submit', e => { e.preventDefault(); f.style.display = 'none'; f.nextElementSibling.classList.add('on'); }));

/* ---------------- menu ---------------- */
const mm = $('#mmenu');
function menu(o){ if (!mm) return; mm.classList.toggle('open', o); mm.setAttribute('aria-hidden', !o); document.body.style.overflow = o ? 'hidden' : ''; $$('nav a', mm).forEach((a,i) => a.style.transitionDelay = o ? (60 + i * 45) + 'ms' : '0ms'); }
$$('[data-menu]').forEach(b => b.onclick = () => menu(true));
$$('[data-menu-close]').forEach(b => b.onclick = () => menu(false));
mm && $$('a', mm).forEach(a => a.addEventListener('click', () => menu(false)));

/* ---------------- reveal ---------------- */
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); } }), {rootMargin:'0px 0px -8% 0px'});
$$('.rv').forEach(el => io.observe(el));

/* ---------------- Direct (AI admin demo) ---------------- */
const dm = $('#dm'), dmb = $('#dmb'), dmq = $('#dmq');
let dmStarted = false, stage = null, lead = {};
const QUICK = ['Хочу учиться','Процедура','Сертификат','Цены','Адрес'];
const KB = [
  [/учи|курс|обуч|школ|база|баз/i, 'Курсы школы PMU:<br>• Базовый курс PMU — брови, губы, межресничка, с нуля — <b>от 45 000 ₽</b><br>• Magnum Lips — авторская техника губ — <b>от 35 000 ₽</b><br>• Камуфляж шрамов — <b>от 45 000 ₽</b><br>Программу и даты пришлём по запросу. Оставить заявку?', 'lead'],
  [/magnum|губ/i, 'ПМ губ — от 8 000 ₽ (1 ч 20 мин), губы 3D — 15 000 ₽. Для мастеров — курс Magnum Lips от 35 000 ₽. Записать вас?', 'lead'],
  [/бров/i, 'ПМ бровей — от 8 000 ₽, 1 ч 20 мин. Коррекция — от 5 500 ₽, рефреш через год — 12 000 ₽. Записать?', 'lead'],
  [/шрам|рубц|камуф|витил/i, 'Камуфляж: рубцы и шрамы — от 5 000 ₽ (45 мин), витилиго — от 5 000 ₽. Курс камуфляжа для мастеров — от 45 000 ₽.', 'lead'],
  [/ареол|груд/i, 'Эстетическая реконструкция и цветокоррекция ареолы — от 15 500 ₽, около 1 ч 50 мин. Можно сначала на консультацию (1 000 ₽).', 'lead'],
  [/удал|ремув|тату/i, 'Удаление ремувером (брови, губы) — от 2 000 ₽, удаление тату — от 3 500 ₽, стрелки — 5 000 ₽.', 'lead'],
  [/процед|запис|услуг/i, 'Что интересует? Перманент (брови/губы от 8 000 ₽, межресничка от 5 500 ₽), рубцы и шрамы от 5 000 ₽, ареолы от 15 500 ₽, удаление от 2 000 ₽, косметология, лазер. Можно записаться самим в <a href="'+DIKIDI+'" target="_blank" rel="noopener">DIKIDI</a> или оставить заявку здесь.', 'lead'],
  [/сертиф|подар/i, 'Сертификат можно собрать на номинал, процедуру или курс — <a href="gift.html">в конструкторе</a>: упаковка, бирка, доставка. Или оставьте заявку — поможем выбрать.', 'lead'],
  [/цен|сколько|стоим|прайс/i, 'Коротко: ПМ бровей и губ — от 8 000 ₽, межресничка — от 5 500 ₽, рубцы и шрамы — от 5 000 ₽, ареола — от 15 500 ₽, чистка лица — от 4 000 ₽, лазер — от 990 ₽. Полный прайс — <a href="prices.html">здесь</a>.'],
  [/адрес|где|наход|как добр|карт|маршрут/i, 'Саратов, ул. Пугачёва, 51Б, ЖК Лазурный — студия Beauty Home. <a href="https://yandex.ru/maps/org/beauty_home/12686292951/" target="_blank" rel="noopener">Маршрут в Яндекс Картах</a>.'],
  [/врем|час|график|работ|открыв/i, 'Открываемся в 09:00, работаем по предварительной записи. Точное время подберём под вас.'],
  [/оплат|предоп|сбп|договор/i, 'Запись подтверждается 100% предоплатой — картой или СБП. Обучение можно оплатить и по договору до начала занятий.'],
  [/возврат|отмен/i, 'Предоплата возвращается при отмене не менее чем за 24 часа. Подробно — на странице <a href="contacts.html">«Контакты»</a>.'],
  [/лазер|эпил/i, 'Лазерная эпиляция — от 990 ₽ (подмышки). Акция: бикини + подмышки + ноги полностью — 3 000 ₽.'],
  [/чистк|косметол|пилинг|лиц/i, 'Косметология у косметика-эстетиста с медицинским образованием: чистка лица — от 4 000 ₽, пилинги — от 2 000 ₽.'],
  [/плазм|век|омолож/i, 'Плазменное омоложение: блефаропластика век — 13 500 ₽, растяжки и шрамы — от 2 500 ₽.'],
  [/евгени|кто|опыт|регали|sivak|сивак/i, 'Евгения Гаевая — мастер-тренер с опытом 12+ лет, амбассадор A.Sivak, участник и судья профессиональных чемпионатов, автор обучающих программ.'],
  [/привет|здрав|добр/i, 'Здравствуйте! Чем помочь — учёба, процедура или сертификат?'],
];
function bubble(html, who = 'bot'){ const d = document.createElement('div'); d.className = 'msg ' + who; d.innerHTML = html; dmb.appendChild(d); dmb.scrollTop = dmb.scrollHeight; return d; }
function botSay(html, then){
  const t = bubble('<span class="typing"><i></i><i></i><i></i></span>'); t.style.padding = '0';
  setTimeout(() => { t.remove(); bubble(html); then && then(); }, RM ? 100 : 700 + Math.min(900, html.length * 6));
}
function quick(list){ dmq.innerHTML = list.map(q => `<button type="button">${q}</button>`).join(''); $$('button', dmq).forEach(b => b.onclick = () => user(b.textContent)); }
function startLead(topic){ lead = {topic}; stage = 'name'; botSay('Как к вам обращаться?'); quick([]); }
function user(txt){
  txt = txt.trim(); if (!txt) return;
  bubble(esc(txt), 'me');
  if (stage === 'name'){ lead.name = txt; stage = 'phone'; botSay(`Приятно познакомиться, ${esc(txt)}! Оставьте телефон — администратор свяжется в мессенджере.`); return; }
  if (stage === 'phone'){
    if ((txt.match(/\d/g) || []).length < 10){ botSay('Похоже, в номере не хватает цифр. Напишите, пожалуйста, полностью — например, +7 900 000-00-00.'); return; }
    stage = null; lead.phone = txt;
    botSay(`Готово ✓ Заявка ушла в Telegram-бот студии (демо).<br><small style="opacity:.7">${esc(lead.topic || 'Вопрос')} · ${esc(lead.name)} · ${esc(txt)}</small><br>На самом деле ничего не отправлено — это демонстрация.`, () => quick(QUICK)); return;
  }
  if (/^да|давай|хочу|оставить|запиш/i.test(txt) && lead.pending){ startLead(lead.pending); return; }
  const hit = KB.find(([re]) => re.test(txt));
  if (hit){
    botSay(hit[1], () => { if (hit[2]){ lead.pending = txt; quick(['Да, оставить заявку','Цены','Адрес']); } else quick(QUICK); });
  } else botSay('Передам вопрос Евгении. Пока могу рассказать про курсы, процедуры, цены, адрес и сертификаты — или оставьте заявку.', () => { lead.pending = txt; quick(['Да, оставить заявку', ...QUICK.slice(0,3)]); });
}
function toggleDm(o, say){
  if (!dm) return;
  o = o ?? !dm.classList.contains('open');
  dm.classList.toggle('open', o);
  const dot = $('.dm-fab .dot'); if (dot) dot.remove();
  if (o && !dmStarted){ dmStarted = true; botSay('Привет! Я онлайн-администратор Евгении Гаевой. Помогу с курсами, записью на процедуру, сертификатом и ценами.', () => { quick(QUICK); if (say) user(say); }); }
  else if (o && say) user(say);
  if (o && matchMedia('(min-width:721px)').matches) setTimeout(() => $('#dmi').focus(), 350);
}
document.addEventListener('click', e => {
  const b = e.target.closest('[data-dm]'); if (b){ e.preventDefault(); if (vs) closeViewer(); toggleDm(b.classList.contains('dm-fab') ? undefined : true, b.dataset.dmSay); }
  if (e.target.closest('[data-dm-close]')) toggleDm(false);
});
$('#dmf') && $('#dmf').addEventListener('submit', e => { e.preventDefault(); const i = $('#dmi'); user(i.value); i.value = ''; });
// quick reply "Да, оставить заявку"
const _user = user;
user = function(t){ if (/^Да, оставить заявку$/.test(t)){ bubble(esc(t),'me'); startLead(lead.pending || 'Заявка'); return; } _user(t); };


/* ---------------- GIFT STUDIO ---------------- */
const g = $('#gift');
if (g){
  const scenes = $$('.gc-scene', g), psteps = $$('.gc-pstep', g);
  const cube = $('#cube'), bw = $('#bw');
  const defaultState = () => ({
    occ:'День рождения', kind:'nominal', label:'Номинал 5 000 ₽', price:5000,
    to:'', from:'', wish:'', contact:'', dl:'Электронно', date:'', box:'Графит', rib:'Перламутр', pay:'Картой'
  });
  let st = defaultState();
  const fmt = n => n.toLocaleString('ru-RU').replace(/\u00A0/g, ' ') + ' ₽';
  const priceLbl = () => (st.kind === 'nominal' ? '' : 'от ') + fmt(st.price);
  const selLbl = () => st.label + (st.kind === 'nominal' ? '' : ' · ' + priceLbl());
  const paidLbl = () => priceLbl();
  const dateLbl = () => {
    const v = $('#gDate')?.value;
    if (!v) return '';
    const [y,m,d] = v.split('-');
    return [d,m,y].filter(Boolean).join('.');
  };
  const dlLbl = () => st.dl + (st.dl === 'Электронно' ? '' : ' · Пугачёва 51Б') + (dateLbl() ? ' · ' + dateLbl() : '');

  function upd(){
    const val = st.kind === 'nominal' ? fmt(st.price) : st.label;
    if ($('#cOcc')) $('#cOcc').textContent = st.occ;
    if ($('#cVal')) $('#cVal').textContent = val;
    if ($('#cTo')) $('#cTo').textContent = st.to ? 'Кому: ' + st.to : 'Для тебя';
    if ($('#cWish')) $('#cWish').textContent = st.wish ? '«' + st.wish + '»' : '';
    if ($('#tSel')) $('#tSel').textContent = selLbl();
    if ($('#tPrice')) $('#tPrice').textContent = paidLbl();
    if ($('#pVal')) $('#pVal').textContent = selLbl();
    if ($('#pOcc')) $('#pOcc').textContent = st.occ;
    if ($('#pTo')) $('#pTo').textContent = st.to || '—';
    if ($('#pDl')) $('#pDl').textContent = dlLbl();
    if ($('#pSum')) $('#pSum').textContent = paidLbl();
    if ($('#gcTo2')) $('#gcTo2').textContent = st.to || '—';
    if ($('#gcDl2')) $('#gcDl2').textContent = dlLbl();
    if ($('#gcNote0')) $('#gcNote0').innerHTML = 'Выбрано: <b>' + esc(st.occ) + '</b> · <b>' + esc(selLbl()) + '</b>';
    if ($('#gcNote1')) $('#gcNote1').innerHTML = 'Упаковка: <b>' + esc(st.box) + '</b> · лента <b>' + esc(st.rib) + '</b>';
    if ($('#gcPreviewPack')) $('#gcPreviewPack').textContent = 'Упаковка: ' + st.box + ' · лента ' + st.rib;
    $$('#gcTabs [data-tab]', g).forEach(t => t.classList.toggle('has-sel', t.dataset.tab === st.kind));
    const cnt = $('#gcWishCount'); if (cnt) cnt.textContent = (st.wish.length) + ' / 60';
  }

  /* occasion */
  $$('.gc-occ', g).forEach(b => b.onclick = () => {
    st.occ = b.dataset.occ;
    $$('.gc-occ', g).forEach(x => x.classList.toggle('on', x === b));
    bump(); upd();
  });

  /* type tabs */
  $$('#gcTabs [data-tab]', g).forEach(t => t.onclick = () => {
    $$('#gcTabs [data-tab]', g).forEach(x => { x.classList.toggle('on', x === t); x.setAttribute('aria-selected', String(x === t)); });
    $$('.gc-pane', g).forEach(p => p.classList.toggle('on', p.dataset.pane === t.dataset.tab));
  });

  /* certificate option */
  $$('.gc-opt', g).forEach(b => b.onclick = () => {
    st.kind = b.dataset.kind; st.label = b.dataset.label; st.price = +b.dataset.p;
    $$('.gc-opt', g).forEach(x => x.classList.toggle('on', x === b));
    bump(); upd();
  });

  /* box colour */
  $$('.gc-sw', g).forEach(b => b.onclick = () => {
    st.box = b.dataset.name;
    $$('.gc-sw', g).forEach(x => x.classList.toggle('on', x === b));
    cube.style.setProperty('--c1', b.dataset.c1);
    cube.style.setProperty('--c2', b.dataset.c2);
    const mono = $('.mono', cube);
    if (mono) mono.style.color = b.dataset.name === 'Жемчуг' ? 'rgba(23,18,28,.62)' : '';
    bump(); upd();
  });

  /* ribbon */
  $$('.gc-rib', g).forEach(b => b.onclick = () => {
    st.rib = b.dataset.name;
    $$('.gc-rib', g).forEach(x => x.classList.toggle('on', x === b));
    cube.style.setProperty('--rib', b.dataset.r);
    bump(); upd();
  });

  /* inputs */
  [['gTo','to'],['gFrom','from'],['gWish','wish'],['gContact','contact']].forEach(([id,k]) => {
    const el = $('#' + id);
    if (el) el.addEventListener('input', e => { st[k] = e.target.value.trim(); upd(); });
  });
  const gDate = $('#gDate'); if (gDate) gDate.addEventListener('change', upd);
  $$('.gc-quick [data-to]', g).forEach(b => b.onclick = () => {
    st.to = b.dataset.to;
    const el = $('#gTo'); if (el) el.value = st.to;
    upd();
  });

  /* delivery */
  $$('.gc-dlopt', g).forEach(b => b.onclick = () => {
    st.dl = b.dataset.dl;
    $$('.gc-dlopt', g).forEach(x => x.classList.toggle('on', x === b));
    upd();
  });

  /* payment */
  $$('.gc-pay', g).forEach(b => b.onclick = () => {
    st.pay = b.dataset.pay;
    $$('.gc-pay', g).forEach(x => x.classList.toggle('on', x === b));
  });

  /* steps */
  let cur = 0;
  function go(n){
    if (n < 0) n = 0; if (n > 5) n = 5;
    scenes.forEach((s,i) => s.classList.toggle('on', i === n));
    psteps.forEach((p,i) => {
      p.classList.toggle('on', i === n);
      p.classList.toggle('done', i < n);
      p.setAttribute('aria-current', i === n ? 'step' : 'false');
    });
    if (n === 5){
      bw.classList.add('done');
      finish();
    } else {
      bw.classList.remove('done');
    }
    cur = n;
    if (innerWidth < 1100) {
      const top = $('.gc-studio').getBoundingClientRect().top + scrollY - 76;
      scrollTo({ top, behavior: RM ? 'auto' : 'smooth' });
    }
  }
  $$('[data-gn]', g).forEach(b => b.onclick = () => go(+b.dataset.gn));
  $$('.gc-pstep', g).forEach(b => b.onclick = () => go(+b.dataset.goto));

  /* finish */
  function finish(){
    const no = 'GV-' + new Date().getFullYear() + '-' + String(Math.floor(1000 + Math.random() * 9000));
    if ($('#cNo')) $('#cNo').textContent = no;
    if ($('#gcNo2')) $('#gcNo2').textContent = no;
    qr(no);
    if (!RM) confetti();
  }
  function qr(seed){
    const s = $('#cQr'); if (!s) return;
    let h = ''; let r = [...(seed || 'GV-2026-0000')].reduce((a,c) => a * 31 + c.charCodeAt(0) >>> 0, 7);
    const rnd = () => (r = (r * 1103515245 + 12345) >>> 0) / 4294967296;
    const fin = (x,y) => `<rect x="${x}" y="${y}" width="7" height="7" fill="#17121C"/><rect x="${x+1}" y="${y+1}" width="5" height="5" fill="#fff"/><rect x="${x+2}" y="${y+2}" width="3" height="3" fill="#17121C"/>`;
    for (let y = 0; y < 21; y++) for (let x = 0; x < 21; x++){
      if ((x < 8 && y < 8) || (x > 12 && y < 8) || (x < 8 && y > 12)) continue;
      if (rnd() > .52) h += `<rect x="${x}" y="${y}" width="1" height="1" fill="#17121C"/>`;
    }
    s.innerHTML = h + fin(0,0) + fin(14,0) + fin(0,14);
  }
  qr('GV-2026-0000');

  function bump(){
    if (RM || !cube) return;
    cube.animate([{scale:1},{scale:1.05},{scale:1}], {duration:450, easing:'cubic-bezier(.2,.9,.3,1.4)', composite:'add'});
  }

  function confetti(){
    if (!bw) return;
    const c = document.createElement('div'); c.className = 'confetti'; bw.appendChild(c);
    const cols = ['#8E7CFF','#E0457B','#FFB38A','#F4F1F7'];
    for (let i = 0; i < 46; i++){
      const p = document.createElement('i'); const a = Math.random() * Math.PI * 2, d = 120 + Math.random() * 220;
      p.style.cssText = `position:absolute;left:50%;top:45%;width:${6 + Math.random()*6}px;height:${4 + Math.random()*4}px;border-radius:2px;background:${cols[i % 4]}`;
      c.appendChild(p);
      p.animate([{transform:'translate(0,0) rotate(0)', opacity:1},{transform:`translate(${Math.cos(a)*d}px,${Math.sin(a)*d - 80}px) rotate(${Math.random()*720}deg)`, opacity:0}], {duration:1600 + Math.random()*900, delay:900, easing:'cubic-bezier(.1,.7,.3,1)', fill:'forwards'});
    }
    setTimeout(() => c.remove(), 3800);
  }

  /* reset */
  $$('[data-reset]', g).forEach(b => b.onclick = () => {
    st = defaultState();
    const firstOpt = $$('.gc-opt', g)[0];
    $$('.gc-opt', g).forEach(x => x.classList.toggle('on', x === firstOpt));
    $$('.gc-occ', g).forEach((x,i) => x.classList.toggle('on', i === 0));
    $$('.gc-sw', g).forEach((x,i) => x.classList.toggle('on', i === 0));
    $$('.gc-rib', g).forEach((x,i) => x.classList.toggle('on', i === 0));
    $$('.gc-dlopt', g).forEach((x,i) => x.classList.toggle('on', i === 0));
    $$('.gc-pay', g).forEach((x,i) => x.classList.toggle('on', i === 0));
    ['gTo','gFrom','gWish','gContact','gDate'].forEach(id => { const el = $('#' + id); if (el) el.value = ''; });
    $$('#gcTabs [data-tab]', g).forEach((x,i) => { x.classList.toggle('on', i === 0); x.setAttribute('aria-selected', String(i === 0)); });
    $$('.gc-pane', g).forEach((x,i) => x.classList.toggle('on', i === 0));
    if ($('#cNo')) $('#cNo').textContent = 'GV-2026-XXXX';
    if ($('#gcNo2')) $('#gcNo2').textContent = '—';
    cube.style.setProperty('--c1', '#2a2133'); cube.style.setProperty('--c2', '#3a2d47'); cube.style.setProperty('--rib', 'linear-gradient(90deg,#8E7CFF,#E0457B,#FFB38A)');
    qr('GV-2026-0000'); upd(); go(0);
  });

  /* demo actions */
  $$('[data-act]', g).forEach(b => b.onclick = () => {
    const msg = b.dataset.act === 'send'
      ? 'Демо: сертификат никуда не отправлен — в рабочей версии придёт в Telegram или WhatsApp.'
      : 'Демо: скачивание появится в рабочей версии сайта.';
    toast(msg);
  });
  function toast(text){
    let el = $('.gc-toast');
    if (!el){ el = document.createElement('div'); el.className = 'gc-toast'; document.body.appendChild(el); }
    el.textContent = text; el.classList.add('on');
    clearTimeout(el._t); el._t = setTimeout(() => el.classList.remove('on'), 3400);
  }

  /* rotation */
  let rx = -18, ry = -32, tx = -18, ty = -32;
  addEventListener('pointermove', e => {
    if (!bw) return;
    const r = bw.getBoundingClientRect();
    const cx = (e.clientX - (r.left + r.width/2)) / innerWidth, cy = (e.clientY - (r.top + r.height/2)) / innerHeight;
    ty = -32 + cx * 60; tx = -18 - cy * 24;
  });
  addEventListener('deviceorientation', e => {
    if (e.gamma == null) return;
    ty = -32 + Math.max(-30, Math.min(30, e.gamma)) * 1.2;
    tx = -18 - Math.max(-20, Math.min(20, (e.beta || 45) - 45)) * .5;
  });
  if (!RM && cube) (function loop(){ rx += (tx - rx) * .06; ry += (ty - ry) * .06; cube.style.transform = `rotateX(${rx}deg) rotateY(${ry}deg)`; requestAnimationFrame(loop); })();

  upd();
}
})();
