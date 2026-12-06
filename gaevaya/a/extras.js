/* ============================================================
   Beauty Home — demo booking, journal, reel, social proof
   Loaded after app.js on every A page.
   ============================================================ */
(() => {
  if (window.__bhExtras) return;
  window.__bhExtras = true;

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const page = document.body.dataset.page || 'home';
  const isGift = page === 'gift' || /gift\.html$/.test(location.pathname);
  const C = {
    dk: 'https://dikidi.net/1615054',
    tg: 'https://t.me/+79271180003',
    tel: '+7 (927) 118-00-03',
    telh: 'tel:+79271180003'
  };
  const arrow = '<span class="ar"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span>';

  /* ---------- demo data ---------- */
  const SERVICES = [
    { id: 'brows', label: 'ПМ бровей', price: 8000, dur: '1 ч 20', note: 'перманент бровей' },
    { id: 'lips', label: 'ПМ губ', price: 8000, dur: '1 ч 20', note: 'перманент губ' },
    { id: 'lips3d', label: 'Губы 3D', price: 15000, dur: '1 ч 45', note: 'объёмные губы' },
    { id: 'lashline', label: 'Межресничка', price: 5500, dur: '1 ч 20', note: 'перманент' },
    { id: 'camo', label: 'Камуфляж', price: 5000, dur: '45 мин', note: 'рубцы · шрамы' },
    { id: 'clean', label: 'Чистка лица', price: 4000, dur: '1 ч', note: 'косметология' },
    { id: 'laser', label: 'Лазер', price: 990, dur: '30 мин', note: 'по зонам' },
    { id: 'consult', label: 'Консультация', price: 1000, dur: '20 мин', note: 'подбор процедуры' }
  ];
  const MASTERS = [
    { id: 'master', label: 'Мастер студии', note: 'брови · губы · кожа' },
    { id: 'top', label: 'Ведущий мастер', note: 'сложные техники' },
    { id: 'evgenia', label: 'Евгения Гаевая', note: 'авторская работа' }
  ];
  const DAYS = (() => {
    const names = ['вс', 'пн', 'вт', 'ср', 'чт', 'пт', 'сб'];
    const months = ['янв', 'фев', 'мар', 'апр', 'мая', 'июн', 'июл', 'авг', 'сен', 'окт', 'ноя', 'дек'];
    const out = [];
    for (let i = 0; i < 4; i++) {
      const d = new Date(); d.setDate(d.getDate() + i);
      out.push({ i, label: i === 0 ? 'Сегодня' : i === 1 ? 'Завтра' : names[d.getDay()], sub: d.getDate() + ' ' + months[d.getMonth()] });
    }
    return out;
  })();
  const TIMES = ['10:00', '12:30', '15:00', '18:30'];

  /* ---------- generic modal factory ---------- */
  const shell = (id, inner, cls = '') => `
  <div class="xpm" id="${id}" aria-hidden="true">
    <div class="xpm-bg" data-xpm-close></div>
    <div class="xpm-dialog ${cls}" role="dialog" aria-modal="true">
      <button class="xpm-x" type="button" data-xpm-close aria-label="Закрыть">×</button>
      ${inner}
    </div>
  </div>`;
  const bookingInner = `
  <div class="xpb">
    <div class="xpb-side">
      <div>
        <span class="eyebrow">Запись · Beauty Home</span>
        <h3>Ваше <span class="it">время</span></h3>
        <p>Выберите услугу, уровень мастера и удобное окно. Это демо-расписание — в рабочей версии подтянем реальные слоты из DIKIDI.</p>
      </div>
      <div class="xpb-summary">
        <div><span>Услуга</span><b id="xpbSumService">ПМ бровей</b></div>
        <div><span>Мастер</span><b id="xpbSumMaster">Мастер студии</b></div>
        <div><span>Когда</span><b id="xpbSumWhen">Сегодня · 12:30</b></div>
        <div><span>Стоимость</span><b id="xpbSumPrice">от 8 000 ₽</b></div>
      </div>
    </div>
    <div class="xpb-main">
      <div class="xpb-live" id="xpbLive">
        <div class="xpb-field"><span class="xpb-label">Услуга</span><div class="xpb-chips" id="xpbServices"></div></div>
        <div class="xpb-field"><span class="xpb-label">Уровень мастера</span><div class="xpb-chips" id="xpbMasters"></div></div>
        <div class="xpb-field"><span class="xpb-label">Дата</span><div class="xpb-dates" id="xpbDates"></div></div>
        <div class="xpb-field"><span class="xpb-label">Свободное время</span><div class="xpb-times" id="xpbTimes"></div></div>
        <div class="xpb-field"><span class="xpb-label">Контакты</span><div class="xpb-inputs"><input id="xpbName" placeholder="Имя" autocomplete="name"><input id="xpbPhone" type="tel" placeholder="+7" autocomplete="tel"></div></div>
        <p class="xpb-error" id="xpbErr"></p>
        <button class="btn btn-lime xpb-submit" type="button" id="xpbSubmit">Записаться ${arrow}</button>
        <p class="xpb-note">Демо: заявка никуда не отправляется. В рабочей версии подтверждение придёт в WhatsApp или Telegram. Уровни и цены — демо-примеры.</p>
      </div>
      <div class="xpb-done" id="xpbDone">
        <span class="xpb-done-ic">✓</span>
        <h4>Заявка создана</h4>
        <p id="xpbDoneText">Записали вас в демо-расписание. Администратор свяжется для подтверждения.</p>
        <div class="xpb-code"><span>Код записи</span><b id="xpbCode">BH-0000</b></div>
        <a class="btn btn-lime" href="${C.dk}" target="_blank" rel="noopener">Открыть DIKIDI ${arrow}</a>
        <a class="xpm-link" href="${C.tg}" target="_blank" rel="noopener">Написать администратору →</a>
      </div>
    </div>
  </div>`;
  const articleInner = `
  <div class="xpa">
    <div class="xpa-hero"><img id="xpaImg" src="../ph/work-brows-2-s.webp" alt=""></div>
    <div class="xpa-body"><small id="xpaTag">Журнал</small><h3 id="xpaTitle">Статья</h3><div id="xpaContent"></div>
      <div class="xpa-cta"><button class="btn btn-lime" type="button" data-book>Записаться ${arrow}</button><button class="btn btn-ghost" type="button" data-ai>Задать вопрос</button></div>
    </div>
  </div>`;
  const reelInner = `<div class="xpr"><video id="xprVideo" src="../ph/studio-reel.mp4" poster="../ph/studio-cabinet-s.webp" controls playsinline loop muted preload="metadata"></video><div class="xpr-cap"><b>Beauty Home</b>15 секунд атмосферы студии · Саратов, Пугачёва 51Б</div></div>`;

  if (!isGift) document.body.insertAdjacentHTML('beforeend', shell('xpmBook', bookingInner, 'xpb-dialog') + shell('xpmArticle', articleInner, 'xpa') + shell('xpmReel', reelInner, 'xpr'));

  const modal = id => $('#' + id);
  const openModal = m => { if (!m) return; m.classList.add('on'); m.setAttribute('aria-hidden', 'false'); document.body.classList.add('xpm-open'); const v = $('video', m); if (v) { v.currentTime = 0; v.play().catch(() => {}) } };
  const closeModal = m => { if (!m) return; m.classList.remove('on'); m.setAttribute('aria-hidden', 'true'); if (!document.querySelector('.xpm.on')) document.body.classList.remove('xpm-open'); const v = $('video', m); if (v) v.pause() };
  $$('[data-xpm-close]').forEach(b => b.onclick = () => closeModal(b.closest('.xpm')));
  $$('.xpm').forEach(m => m.addEventListener('click', e => { if (e.target === m) closeModal(m) }));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') $$('.xpm.on').forEach(closeModal) });

  /* ---------- booking ---------- */
  const svc = $('#xpbServices'), mst = $('#xpbMasters'), dates = $('#xpbDates'), times = $('#xpbTimes');
  const bstate = { service: 'brows', master: 'master', date: 0, time: '12:30' };
  const findS = id => SERVICES.find(s => s.id === id) || SERVICES[0];
  const findM = id => MASTERS.find(m => m.id === id) || MASTERS[0];
  const priceLbl = s => 'от ' + new Intl.NumberFormat('ru-RU').format(s.price) + ' ₽';
  const dayLbl = i => DAYS[i].label === 'Сегодня' || DAYS[i].label === 'Завтра' ? DAYS[i].label : DAYS[i].label + ', ' + DAYS[i].sub;

  function buildBooking() {
    if (!svc) return;
    svc.innerHTML = SERVICES.map(s => `<button type="button" class="xpb-chip${s.id === bstate.service ? ' on' : ''}" data-service="${s.id}">${s.label}</button>`).join('');
    mst.innerHTML = MASTERS.map(m => `<button type="button" class="xpb-chip${m.id === bstate.master ? ' on' : ''}" data-master="${m.id}">${m.label}</button>`).join('');
    dates.innerHTML = DAYS.map((d, i) => `<button type="button" class="xpb-date${i === bstate.date ? ' on' : ''}" data-date="${i}">${d.label}<span>${d.sub}</span></button>`).join('');
    times.innerHTML = TIMES.map((t, i) => `<button type="button" class="xpb-time${t === bstate.time ? ' on' : ''}" data-time="${t}"${i === 3 && bstate.date === 0 ? ' disabled' : ''}>${t}</button>`).join('');
    $$('[data-service]', svc).forEach(b => b.onclick = () => { bstate.service = b.dataset.service; paintBooking(); });
    $$('[data-master]', mst).forEach(b => b.onclick = () => { bstate.master = b.dataset.master; paintBooking(); });
    $$('[data-date]', dates).forEach(b => b.onclick = () => { bstate.date = +b.dataset.date; if (bstate.date === 0 && bstate.time === '18:30') bstate.time = '12:30'; paintBooking(); });
    $$('[data-time]', times).forEach(b => b.onclick = () => { bstate.time = b.dataset.time; paintBooking(); });
  }
  function paintBooking() {
    buildBooking();
    const s = findS(bstate.service), m = findM(bstate.master);
    $('#xpbSumService').textContent = s.label + ' · ' + s.dur;
    $('#xpbSumMaster').textContent = m.label;
    $('#xpbSumWhen').textContent = dayLbl(bstate.date) + ' · ' + bstate.time;
    $('#xpbSumPrice').textContent = priceLbl(s);
  }
  function openBooking(opts = {}) {
    const m = modal('xpmBook'); if (!m) return;
    if (opts.service) bstate.service = SERVICES.find(s => s.id === opts.service || s.label === opts.service)?.id || bstate.service;
    if (opts.master) bstate.master = MASTERS.find(x => x.id === opts.master || x.label === opts.master)?.id || bstate.master;
    if (opts.date != null) bstate.date = +opts.date;
    if (opts.time) bstate.time = opts.time;
    $('#xpbLive').style.display = ''; $('#xpbDone').classList.remove('on'); $('#xpbErr').classList.remove('on');
    paintBooking(); openModal(m);
    setTimeout(() => $('#xpbName')?.focus({ preventScroll: true }), 300);
  }
  const submitBook = () => {
    const name = ($('#xpbName').value || '').trim(), phone = ($('#xpbPhone').value || '').replace(/\D/g, '');
    const err = $('#xpbErr');
    $('#xpbName').classList.remove('err'); $('#xpbPhone').classList.remove('err');
    if (name.length < 2) { err.textContent = 'Напишите, как вас зовут'; err.classList.add('on'); $('#xpbName').focus(); return; }
    if (phone.length < 10) { err.textContent = 'Проверьте номер телефона'; err.classList.add('on'); $('#xpbPhone').focus(); return; }
    const s = findS(bstate.service), m = findM(bstate.master);
    $('#xpbDoneText').textContent = name + ', вы записаны: ' + s.label + ' · ' + m.label + ' · ' + dayLbl(bstate.date) + ' в ' + bstate.time + '. Это демо — заявка не отправлена.';
    $('#xpbCode').textContent = 'BH-' + new Date().getFullYear() + '-' + String(Math.floor(1000 + Math.random() * 9000));
    $('#xpbLive').style.display = 'none'; $('#xpbDone').classList.add('on');
    err.classList.remove('on');
  };
  const bsub = $('#xpbSubmit'); if (bsub) bsub.onclick = submitBook;
  if (!isGift) {
    buildBooking();
    document.addEventListener('click', e => {
      const a = e.target.closest('a[href*="dikidi.net"],[data-book]');
      if (!a || a.closest('.xpb-done') || a.hasAttribute('data-no-book') || a.closest('.xpm')) return;
      e.preventDefault();
      openBooking({ service: a.dataset.service, master: a.dataset.master, date: a.dataset.date, time: a.dataset.time });
    });
  }
  window.bhOpenBooking = openBooking;

  /* ---------- journal ---------- */
  const ARTICLES = {
    prep: {
      tag: 'Подготовка', time: '4 мин', img: '../ph/work-brows-2-s.webp', title: 'Как подготовиться к перманентному макияжу',
      body: `<p>Перманентный макияж — это не только техника мастера, но и подготовка кожи. За 2–3 дня до процедуры откажитесь от алкоголя, кофе и кроворазжижающих препаратов, если их не назначил врач.</p><h4>За 24 часа</h4><ul><li>Не пейте алкоголь и много кофе.</li><li>Не делайте пилинги, чистки и скрабы в зоне процедуры.</li><li>Предупредите мастера об аллергиях и герпесе.</li></ul><h4>В день процедуры</h4><p>Приходите без макияжа в зоне работы, по возможности — с чистой кожей. Если вы принимаете лекарства, скажите об этом заранее. Мастер проведёт консультацию и подберёт пигмент.</p><p>Не переживайте, если кожа после процедуры будет ярче — это нормально: цвет стабилизируется через 7–10 дней.</p>`
    },
    after: {
      tag: 'Уход', time: '5 мин', img: '../ph/skin-ba-1-s.webp', title: 'Первые 7 дней после ПМ: что можно и нельзя',
      body: `<p>В первые дни кожа заживает, и от вашего ухода зависит, как ляжет пигмент. Главное — чистота, увлажнение и защита.</p><h4>Можно</h4><ul><li>Аккуратно промокать зону сухой салфеткой.</li><li>Наносить тонкий слой заживляющего средства, которое порекомендовал мастер.</li><li>Спать на чистой наволочке, лучше на спине.</li></ul><h4>Нельзя</h4><ul><li>Мочить зону в первые 24 часа и распаривать её.</li><li>Снимать корочки и чесать кожу.</li><li>Ходить в баню, сауну и бассейн, загорать.</li><li>Наносить декоративную косметику на зону заживления.</li></ul><p>Если появилось сильное покраснение, отёк или боль — напишите администратору, мы поможем.</p>`
    },
    choice: {
      tag: 'Выбор мастера', time: '4 мин', img: '../ph/team-1-s.webp', title: 'Как выбрать мастера перманентного макияжа',
      body: `<p>Хороший мастер — это не только красивый портфолио, но и безопасность, и предсказуемый результат. Вот на что смотреть.</p><h4>1. Живые работы</h4><p>Смотрите не только «после», но и «до», и фото через месяц — так видно, как пигмент заживает и держится.</p><h4>2. Диалог</h4><p>На консультации мастер должен спросить о ваших ожиданиях, здоровье и предыдущих процедурах. Если вам не задают вопросов — это повод насторожиться.</p><h4>3. Уровень и цена</h4><p>Уровни мастеров отличаются опытом и сложностью техник. Выбирайте не самую низкую цену, а комфорт и доверие. Начать можно с консультации — она ни к чему не обязывает.</p>`
    }
  };
  function openArticle(key) {
    const a = ARTICLES[key]; const m = modal('xpmArticle'); if (!a || !m) return;
    $('#xpaImg').src = a.img; $('#xpaImg').alt = a.title;
    $('#xpaTag').textContent = a.tag + ' · ' + a.time;
    $('#xpaTitle').textContent = a.title;
    $('#xpaContent').innerHTML = a.body;
    openModal(m);
    $('.xpm-dialog', m).scrollTop = 0;
  }
  window.bhOpenArticle = openArticle;
  if (!isGift) {
    document.addEventListener('click', e => {
      const card = e.target.closest('[data-article]');
      if (card) openArticle(card.dataset.article);
      const ai = e.target.closest('[data-ai]');
      if (ai) { e.preventDefault(); const m = ai.closest('.xpm'); if (m) closeModal(m); document.querySelector('.ai-fab')?.click(); }
    });
  }

  /* ---------- reel ---------- */
  const openReel = () => { const m = modal('xpmReel'); if (m) openModal(m); };
  window.bhOpenReel = openReel;

  /* ---------- page sections ---------- */
  const strip = `
  <section class="xp-strip"><div class="wrap">
    <div class="xp-strip-t"><b>Beauty Home · Саратов</b>студия и школа PMU<br>Пугачёва, 51Б</div>
    <div class="xp-stat"><b>12+</b><span>лет практики</span></div>
    <div class="xp-stat"><b>200+</b><span>обучений</span></div>
    <div class="xp-stat"><b>5,0</b><span>рейтинг DIKIDI</span></div>
    <div class="xp-stat"><b>8 753</b><span>подписчика</span></div>
  </div></section>`;
  const reel = `
  <section class="xp-reel"><div class="wrap">
    <div class="xp-reel-photo">
      <img src="../ph/studio-cabinet-s.webp" width="576" height="1024" loading="lazy" alt="Атмосфера студии Beauty Home">
      <button class="xp-play" type="button" data-reel aria-label="Смотреть видео студии"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg></button>
      <span class="xp-reel-tag"><i></i>15 секунд · атмосфера</span>
    </div>
    <div class="xp-reel-copy">
      <span class="eyebrow">Видео-визитка</span>
      <h2>Сначала <span class="it">атмосфера</span>, потом решение</h2>
      <p>Небольшое видео о студии: свет, кабинеты, руки мастера и спокойный ритм. Посмотрите 15 секунд — и станет понятнее, хотите ли вы сюда.</p>
      <div class="xp-reel-facts"><span>кабинет ПМ</span><span>косметология</span><span>школа PMU</span></div>
      <button class="btn" type="button" data-reel>Смотреть видео ${arrow}</button>
    </div>
  </div></section>`;
  const book = `
  <section class="xp-book"><div class="wrap">
    <div>
      <span class="eyebrow" style="color:#c9bcae">Онлайн-запись</span>
      <h2>Ближайшие <span class="it">свободные</span> окна</h2>
      <p>Выберите готовое окно или соберите своё — покажем демо-расписание, как это будет работать с реальной записью.</p>
      <button class="btn" type="button" data-book>Выбрать другое время ${arrow}</button>
      <p class="xp-book-note">Демо-расписание. Реальные слоты подтянем из DIKIDI при подключении.</p>
    </div>
    <div class="xp-slots">
      <button class="xp-slot" type="button" data-book data-service="brows" data-time="12:30"><b>Сегодня · 12:30</b><span>ПМ бровей · мастер студии</span><em>2 окна</em></button>
      <button class="xp-slot" type="button" data-book data-service="lips3d" data-time="15:00"><b>Сегодня · 15:00</b><span>Губы 3D · ведущий мастер</span><em>1 окно</em></button>
      <button class="xp-slot" type="button" data-book data-service="clean" data-date="1" data-time="18:30"><b>Завтра · 18:30</b><span>Чистка лица · косметолог</span><em>свободно</em></button>
    </div>
  </div></section>`;
  const journal = `
  <section class="xp-journal" id="journal"><div class="wrap">
    <div class="xp-sec-head"><div><span class="eyebrow">Журнал Beauty Home</span><h2>Полезное <span class="it">до и после</span></h2></div><p>Короткие статьи, которые помогают решиться, подготовиться и сохранить результат.</p></div>
    <div class="xp-jgrid">
      <button class="xp-jcard" type="button" data-article="prep"><div class="xp-jimg"><img src="../ph/work-brows-2-s.webp" alt="Подготовка к перманентному макияжу"><span>Подготовка</span></div><div class="xp-jbody"><small>4 мин чтения</small><h3>Как подготовиться к перманентному макияжу</h3><p>Что сделать за 2–3 дня и в день процедуры, чтобы результат радовал.</p><span class="xp-jmore">Читать →</span></div></button>
      <button class="xp-jcard" type="button" data-article="after"><div class="xp-jimg"><img src="../ph/skin-ba-1-s.webp" alt="Уход после перманентного макияжа"><span>Уход</span></div><div class="xp-jbody"><small>5 мин чтения</small><h3>Первые 7 дней после ПМ: что можно и нельзя</h3><p>Простое правило, которое сохраняет цвет и ускоряет заживление.</p><span class="xp-jmore">Читать →</span></div></button>
      <button class="xp-jcard" type="button" data-article="choice"><div class="xp-jimg"><img src="../ph/team-1-s.webp" alt="Как выбрать мастера перманентного макияжа"><span>Выбор мастера</span></div><div class="xp-jbody"><small>4 мин чтения</small><h3>Как выбрать мастера и не пожалеть</h3><p>Три вещи, которые важнее низкой цены и красивой аватарки.</p><span class="xp-jmore">Читать →</span></div></button>
    </div>
  </div></section>`;
  const levels = `
  <section class="xp-levels"><div class="wrap">
    <div class="xp-levels-h"><div><span class="eyebrow">Уровни мастеров</span><h2>Один результат — <span class="it">разный опыт</span></h2></div><p>Демо-пример, как можно показать уровни. Точные цены и состав мастеров уточним у Евгении.</p></div>
    <div class="xp-lgrid">
      <div class="xp-lcard"><span class="xp-ltag">Уровень 01</span><h3>Мастер студии</h3><p>Брови, губы, межресничка. Аккуратная база и понятный результат.</p><b>от 8 000 ₽</b><button type="button" data-book data-master="master">Записаться →</button></div>
      <div class="xp-lcard"><span class="xp-ltag">Уровень 02</span><h3>Ведущий мастер</h3><p>Сложные техники, коррекции, камуфляж и работа с плотной кожей.</p><b>от 12 000 ₽</b><button type="button" data-book data-master="top">Записаться →</button></div>
      <div class="xp-lcard"><span class="xp-ltag">Уровень 03</span><h3>Евгения Гаевая</h3><p>Авторская работа, сложные запросы и обучение. Личная запись.</p><b>от 15 000 ₽</b><button type="button" data-book data-master="evgenia">Записаться →</button></div>
    </div>
  </div></section>`;

  if (page === 'home') {
    const hero = $('.hero'); if (hero) hero.insertAdjacentHTML('afterend', strip + reel);
    const reviews = $('#reviews'); if (reviews) reviews.insertAdjacentHTML('beforebegin', journal + book);
  }
  if (page === 'prices') {
    const ph = $('.phero'); if (ph) ph.insertAdjacentHTML('afterend', levels);
  }
  // bind new section buttons
  $$('[data-reel]').forEach(b => b.onclick = openReel);
  $$('[data-book]').forEach(b => {
    if (b.closest('.xpm')) return;
    b.addEventListener('click', e => {
      if (b.tagName === 'A') e.preventDefault();
      openBooking({ service: b.dataset.service, master: b.dataset.master, date: b.dataset.date, time: b.dataset.time });
    });
  });
  // add journal link in footer
  const pills = $('.ftr .pills');
  if (pills) {
    const a = document.createElement('a'); a.href = page === 'home' ? '#journal' : 'index.html#journal'; a.textContent = 'Журнал';
    if (page === 'home') a.onclick = e => { e.preventDefault(); $('.xp-journal')?.scrollIntoView({ behavior: 'smooth', block: 'start' }) };
    pills.appendChild(a);
  }
})();
