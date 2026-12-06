(() => {
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const page = document.body.dataset.page || 'home';
const TEL = '+7 (927) 118-00-03', TELH = 'tel:+79271180003';
const DIKIDI = 'https://dikidi.net/1615054';
const WA = 'https://wa.me/79271180003', TG = 'https://t.me/+79271180003';
const IG = 'https://www.instagram.com/evgenia_gaevaya', VK = 'https://vk.ru/evgeniagaevaya';
const YA = 'https://yandex.ru/maps/org/beauty_home/12686292951/', GIS = 'https://2gis.ru/saratov/geo/70000001055308323';

/* mesh background */
document.body.insertAdjacentHTML('afterbegin', '<div class="mesh" aria-hidden="true"><i></i><i></i><i></i><i></i></div>');

/* header */
const nav = [['school.html','Школа','school'],['prices.html','Цены','prices'],['index.html#works','Работы','works'],['gift.html','Сертификат','gift'],['#contacts','Контакты','c']];
const hdr = $('#hdr');
if (hdr) {
  hdr.className = 'hdr wrap';
  hdr.innerHTML = `<div class="bar">
    <a class="logo" href="index.html"><b>EG</b><span>Евгения Гаевая<small>PMU School · Beauty Home</small></span></a>
    <nav class="nav">${nav.map(n => `<a href="${n[0]}"${n[2] === page ? ' class="on"' : ''}>${n[1]}</a>`).join('')}</nav>
    <a class="btn btn-c" href="${DIKIDI}" target="_blank" rel="noopener">Записаться <span class="ar">↗</span></a>
    <button class="burger" aria-label="Меню"><span></span></button>
  </div>
  <nav class="mnav">${nav.map(n => `<a href="${n[0]}">${n[1]}</a>`).join('')}<a href="${DIKIDI}" target="_blank" rel="noopener" style="background:var(--coral);color:#fff">Записаться онлайн</a></nav>`;
  $('.burger', hdr).onclick = () => $('.mnav', hdr).classList.toggle('on');
  $$('.mnav a', hdr).forEach(a => a.onclick = () => $('.mnav', hdr).classList.remove('on'));
}

/* footer */
const ico = {
  tg: '<svg viewBox="0 0 24 24"><path d="M21.4 4.2 2.9 11.3c-1.3.5-1.2 1.2-.2 1.5l4.7 1.5 1.8 5.6c.2.6.4.8.9.8.4 0 .6-.2.9-.5l2.3-2.2 4.7 3.5c.9.5 1.5.2 1.7-.8l3.1-14.6c.3-1.3-.5-1.9-1.4-1.5ZM9.5 14.6l-.4 4 -1.4-4.6L18 7.6l-8.5 7Z"/></svg>',
  wa: '<svg viewBox="0 0 24 24"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2c-1.5 0-3-.4-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.4.1-.7.3-.2.3-.9.9-.9 2.2s.9 2.5 1 2.7c.1.2 1.8 2.8 4.4 3.9 1.6.7 2.3.8 3.1.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3Z"/></svg>',
  ph: '<svg viewBox="0 0 24 24"><path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1l-2.3 2.2Z"/></svg>',
  vk: '<svg viewBox="0 0 24 24"><path d="M12.8 17.5C6.6 17.5 3.1 13.3 3 6.3h3.1c.1 5.1 2.4 7.3 4.2 7.7V6.3h2.9v4.4c1.8-.2 3.7-2.2 4.3-4.4h2.9a8.6 8.6 0 0 1-3.9 5.6 9 9 0 0 1 4.6 5.6h-3.2a5.6 5.6 0 0 0-4.7-4v4h-.4Z"/></svg>'
};
const ftr = $('#ftr');
if (ftr) {
  ftr.className = 'ftr wrap'; ftr.id = 'contacts';
  const feed = ['work-lips-3','work-brows-2','model-1','work-lips-1','model-3','work-brows-lips','model-4','work-lips-4','model-5','work-brows-1','camo-scalp','model-2'];
  const f2 = feed.concat(feed).map(n => `<img src="../ph/${n}-s.webp" alt="" loading="lazy" width="120" height="120">`).join('');
  ftr.innerHTML = `<div class="fbox">
    <div>
      <span class="eyebrow">Контакты</span>
      <h2>Приходите учиться и&nbsp;за&nbsp;<em>красотой</em></h2>
      <p style="opacity:.75">Студия Beauty Home · Саратов, ЖК «Лазурный», ул.&nbsp;Пугачёва,&nbsp;51Б, Фрунзенский район</p>
      <a class="ph-big" href="${TELH}">${TEL}</a>
      <div class="rounds">
        <a href="${TG}" target="_blank" rel="noopener" aria-label="Telegram" title="Telegram">${ico.tg}</a>
        <a href="${WA}" target="_blank" rel="noopener" aria-label="WhatsApp" title="WhatsApp">${ico.wa}</a>
        <a href="${TELH}" aria-label="Позвонить" title="Позвонить">${ico.ph}</a>
        <a href="${VK}" target="_blank" rel="noopener" aria-label="ВКонтакте" title="ВКонтакте">${ico.vk}</a>
      </div>
      <div class="socp">
        <a href="${IG}" target="_blank" rel="noopener">Instagram · 8,7&nbsp;тыс.</a>
        <a href="${VK}" target="_blank" rel="noopener">ВКонтакте</a>
        <a href="${DIKIDI}" target="_blank" rel="noopener">DIKIDI · 5,0</a>
        <a href="${YA}" target="_blank" rel="noopener">Яндекс Карты</a>
        <a href="${GIS}" target="_blank" rel="noopener">2ГИС · 5,0</a>
      </div>
    </div>
    <div class="fmap">
      <iframe data-src="https://yandex.ru/map-widget/v1/?ll=46.002941%2C51.528873&mode=search&oid=12686292951&ol=biz&z=16" title="Карта: Beauty Home" loading="lazy"></iframe>
      <div class="addr"><b>ул. Пугачёва, 51Б</b>С&nbsp;09:00, по&nbsp;предварительной записи</div>
    </div>
    <div class="ph-col">
      <div class="phone"><div class="screen"><div class="igh"><i></i>evgenia_gaevaya</div><div class="feed">${f2}</div></div></div>
    </div>
  </div>
  <div class="fbot"><span>© Евгения Гаевая · PMU School &amp; Beauty Home · ИП Гаевая Е.&nbsp;А., ИНН 645207249299</span><span><a href="../">← все варианты</a></span></div>`;
  const ifr = $('iframe', ftr);
  new IntersectionObserver((e, o) => { if (e[0].isIntersecting) { ifr.src = ifr.dataset.src; o.disconnect(); } }, { rootMargin: '400px' }).observe(ifr);
}
document.body.insertAdjacentHTML('beforeend', '<div class="demo"><span>Демо · C</span><a href="../">← все варианты</a></div>');

/* reveal */
const ro = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); ro.unobserve(e.target); } }), { threshold: .12 });
$$('.reveal').forEach(el => ro.observe(el));

/* tabs */
$$('[data-tabs]').forEach(t => {
  const box = $(t.dataset.tabs);
  $$('button', t).forEach((b, i) => b.onclick = () => {
    $$('button', t).forEach(x => x.classList.toggle('on', x === b));
    $$(':scope > .course', box).forEach((c, j) => c.classList.toggle('on', i === j));
  });
});

/* before / after (top/bottom composites) */
const ba = $('.ba');
if (ba) {
  const set = (src, w, h) => {
    ba.style.aspectRatio = `${w} / ${h / 2}`;
    $$('.l', ba).forEach(l => l.style.backgroundImage = `url(${src})`);
  };
  const inp = $('input', ba);
  inp.oninput = () => ba.style.setProperty('--x', inp.value + '%');
  $$('.ba-pick button').forEach(b => b.onclick = () => {
    $$('.ba-pick button').forEach(x => x.classList.toggle('on', x === b));
    set(b.dataset.src, +b.dataset.w, +b.dataset.h);
    inp.value = 50; ba.style.setProperty('--x', '50%');
  });
  const f = $('.ba-pick button.on'); if (f) set(f.dataset.src, +f.dataset.w, +f.dataset.h);
}

/* lightbox */
const items = $$('.works button');
if (items.length) {
  document.body.insertAdjacentHTML('beforeend', '<div class="lb-x" role="dialog"><button class="x" aria-label="Закрыть">×</button><button class="nv pv" aria-label="Назад">‹</button><div><img alt=""><p></p></div><button class="nv nx" aria-label="Вперёд">›</button></div>');
  const lb = $('.lb-x'); let k = 0;
  const show = i => { k = (i + items.length) % items.length; const b = items[k]; $('img', lb).src = b.dataset.full; $('p', lb).textContent = b.dataset.cap || ''; lb.classList.add('on'); };
  items.forEach((b, i) => b.onclick = () => show(i));
  $('.x', lb).onclick = () => lb.classList.remove('on');
  lb.onclick = e => { if (e.target === lb) lb.classList.remove('on'); };
  $('.pv', lb).onclick = () => show(k - 1); $('.nx', lb).onclick = () => show(k + 1);
  addEventListener('keydown', e => { if (!lb.classList.contains('on')) return; if (e.key === 'Escape') lb.classList.remove('on'); if (e.key === 'ArrowLeft') show(k - 1); if (e.key === 'ArrowRight') show(k + 1); });
}

/* reviews nav */
const rv = $('.revs');
if (rv) $$('.rv-nav button').forEach(b => b.onclick = () => rv.scrollBy({ left: (+b.dataset.d) * 380, behavior: 'smooth' }));

/* ===== AI chat ===== */
const KB = [
  [/бров/, 'ПМ бровей — от 8&nbsp;000&nbsp;₽, около 1&nbsp;ч 20&nbsp;мин. Коррекция — от 5&nbsp;500&nbsp;₽, рефреш через год — 12&nbsp;000&nbsp;₽.'],
  [/губ/, 'ПМ губ — от 8&nbsp;000&nbsp;₽, губы 3D — 15&nbsp;000&nbsp;₽, бьютификация губ — 12&nbsp;600&nbsp;₽. А&nbsp;если хотите учиться — авторская техника Magnum Lips, от 35&nbsp;000&nbsp;₽.'],
  [/межрес|стрел|век|глаз/, 'Межресничка — от 5&nbsp;500&nbsp;₽, стрелка с&nbsp;растушёвкой — 10&nbsp;000&nbsp;₽, коррекция межреснички — от 4&nbsp;500&nbsp;₽.'],
  [/камуф|шрам|рубц|рубец|витилиго/, 'Камуфляж рубцов и&nbsp;шрамов — от 5&nbsp;000&nbsp;₽, витилиго — от 5&nbsp;000&nbsp;₽. Обучение камуфляжу — от 45&nbsp;000&nbsp;₽.'],
  [/ареол|груд/, 'Эстетическое восстановление ареолы — от 15&nbsp;500&nbsp;₽, около 1&nbsp;ч 50&nbsp;мин. Евгения бережно подбирает цвет и&nbsp;форму.'],
  [/удал|ремув|тату|перекр/, 'Удаление ремувером (брови/губы) — от 2&nbsp;000&nbsp;₽, удаление тату — от 3&nbsp;500&nbsp;₽. Сложные перекрытия старого ПМ — после консультации (1&nbsp;000&nbsp;₽).'],
  [/обуч|курс|школ|учит|учеб|научит|ученик/, 'В школе три программы: Базовый курс PMU (брови, губы, межресничка) — от 45&nbsp;000&nbsp;₽, Magnum Lips — от 35&nbsp;000&nbsp;₽, Камуфляж шрамов — от 45&nbsp;000&nbsp;₽. Обучение с&nbsp;нуля и&nbsp;PRO.'],
  [/сертиф|подар|подруг|маме/, 'Подарочный сертификат собирается за 4&nbsp;шага: номинал или услуга → дизайн → кому → оплата онлайн. <a href="gift.html" style="color:var(--coral);font-weight:600">Открыть конструктор →</a>'],
  [/оплат|предоплат|возврат|договор|рассроч/, 'Место подтверждается 100% предоплатой картой или по СБП; для обучения можно по договору до начала занятий. Предоплата возвращается при отмене не позднее чем за 24&nbsp;часа.'],
  [/лазер|эпиляц|волос/, 'Лазерная эпиляция — от 990&nbsp;₽ (подмышки). Акция: бикини + подмышки + ноги полностью — 3&nbsp;000&nbsp;₽.'],
  [/космет|чистк|пилинг|кож|лиц/, 'Косметология: чистка лица — от 4&nbsp;500&nbsp;₽, пилинги — от 2&nbsp;000&nbsp;₽, уходы — от 2&nbsp;500&nbsp;₽. Ведёт косметик-эстетист с&nbsp;медицинским образованием.'],
  [/плазм|омолож|морщ/, 'Плазменное омоложение: верхние или нижние веки — 13&nbsp;500&nbsp;₽, носогубные — 9&nbsp;000&nbsp;₽, растяжки и&nbsp;шрамы — от 2&nbsp;500&nbsp;₽.'],
  [/адрес|где|наход|доех|добрат|карт|парков/, 'Мы в&nbsp;Саратове: ЖК «Лазурный», ул.&nbsp;Пугачёва, 51Б (Фрунзенский район). Работаем с&nbsp;09:00, по&nbsp;предварительной записи.'],
  [/врем|час|режим|когда|выходн|график/, 'Студия работает с&nbsp;09:00, по&nbsp;предварительной записи. Свободные окна — в&nbsp;онлайн-записи DIKIDI.'],
  [/цен|стоим|сколько|прайс|руб|₽/, 'Ориентиры: брови и&nbsp;губы — от 8&nbsp;000&nbsp;₽, межресничка — от 5&nbsp;500&nbsp;₽, камуфляж — от 5&nbsp;000&nbsp;₽, ареолы — от 15&nbsp;500&nbsp;₽. <a href="prices.html" style="color:var(--coral);font-weight:600">Весь прайс →</a>'],
  [/телеф|позвон|связ|номер|whats|ватс|телег/, `Телефон студии: <a href="${TELH}" style="color:var(--coral);font-weight:600">${TEL}</a>, также пишите в&nbsp;WhatsApp или Telegram.`],
  [/больн|боль|анестез/, 'Процедуры проходят с&nbsp;анестезией — отзывы клиенток: «Безболезненно, быстро, красиво». Детали Евгения расскажет на&nbsp;консультации.'],
  [/привет|здравств|добрый/, 'Здравствуйте! Чем могу помочь?']
];
function mountChat(root) {
  root.innerHTML = `<div class="chat glass">
    <div class="chat-top"><div class="ava">AI</div><div><b>Ассистент Евгении</b><span>ИИ-администратор · отвечает сразу</span></div><button class="rst" type="button">Заново</button></div>
    <div class="msgs" aria-live="polite"></div>
    <form class="chat-in"><input placeholder="Напишите вопрос…" aria-label="Сообщение"><button aria-label="Отправить">➤</button></form>
  </div>`;
  const box = $('.msgs', root), form = $('form', root), inp = $('input', form);
  let q = Promise.resolve(), D = {}, expect = null, cur = null, gen = 0;
  const scroll = () => box.scrollTop = box.scrollHeight;
  const add = (cls, html) => { const d = document.createElement('div'); d.className = 'm ' + cls; d.innerHTML = html; box.append(d); scroll(); return d; };
  const bot = (...msgs) => { const g = gen; msgs.forEach(t => { q = q.then(() => new Promise(r => {
    if (g !== gen) return r();
    const ty = add('bot typing', '<i></i><i></i><i></i>');
    setTimeout(() => { ty.remove(); if (g === gen) add('bot', t); r(); }, 500 + Math.min(t.length * 9, 900));
  })); }); return q; };
  const clearOpts = () => $$('.opts', box).forEach(o => o.remove());
  const ask = (opts, fn) => { cur = { opts, fn }; const g = gen; q = q.then(() => { if (g !== gen) return; clearOpts();
    const w = document.createElement('div'); w.className = 'opts';
    opts.forEach((o, i) => { const b = document.createElement('button'); b.type = 'button'; b.style.animationDelay = i * 60 + 'ms';
      b.innerHTML = o[0] + (o[1] ? `<small>${o[1]}</small>` : '');
      b.onclick = () => { clearOpts(); cur = null; add('me', o[0]); fn(o); }; w.append(b); });
    box.append(w); scroll(); }); };
  const input = (kind, ph) => { q = q.then(() => { expect = kind; inp.placeholder = ph; inp.focus({ preventScroll: true }); }); };

  const start = () => {
    gen++; box.innerHTML = ''; D = {}; expect = null; cur = null; q = Promise.resolve(); inp.placeholder = 'Напишите вопрос…';
    bot('Здравствуйте! Я ИИ-администратор школы и&nbsp;студии Евгении Гаевой.', 'Помогу выбрать курс или процедуру и&nbsp;соберу заявку за минуту. Жмите кнопки — или просто напишите свой вопрос.');
    goal();
  };
  const goal = () => ask([['Хочу учиться'], ['Хочу на процедуру'], ['Сертификат в подарок']], o => {
    if (o[0] === 'Хочу учиться') { D.goal = 'Обучение'; course(); }
    else if (o[0] === 'Хочу на процедуру') { D.goal = 'Процедура'; zone(); }
    else { D.goal = 'Сертификат'; D.item = 'Подарочный сертификат'; bot('Отличная идея! Сертификат можно собрать самой в&nbsp;конструкторе — с&nbsp;дизайном и&nbsp;оплатой онлайн. <a href="gift.html" style="color:var(--coral);font-weight:600">Открыть конструктор →</a>', 'Или оставьте контакты — администратор поможет подобрать номинал.'); contact(); }
  });
  const course = () => { bot('Какой курс вам интересен?');
    ask([['Базовый курс PMU', 'от 45 000 ₽'], ['Magnum Lips', 'от 35 000 ₽'], ['Камуфляж шрамов', 'от 45 000 ₽'], ['Помогите выбрать']], o => {
      D.item = o[0];
      const r = { 'Базовый курс PMU': 'Базовый курс — брови, губы и&nbsp;межресничка: полный старт в&nbsp;профессии, к&nbsp;курсу есть авторская методичка.', 'Magnum Lips': 'Magnum Lips — авторская техника Евгении: естественные и&nbsp;объёмные губы.', 'Камуфляж шрамов': 'Камуфляж — эстетическое восстановление кожи и&nbsp;работа с&nbsp;разными типами шрамов.', 'Помогите выбрать': 'Без проблем — Евгения подберёт программу под ваш опыт и&nbsp;цели.' }[o[0]];
      bot(r, 'Какой у&nbsp;вас опыт в&nbsp;перманенте?');
      ask([['С нуля'], ['Уже работаю — хочу PRO']], e => { D.exp = e[0]; bot('Понятно! Подробную программу пришлём в&nbsp;мессенджер.'); contact(); });
    });
  };
  const zone = () => { bot('Какая зона или процедура?');
    ask([['Брови', 'от 8 000 ₽'], ['Губы', 'от 8 000 ₽'], ['Межресничка', 'от 5 500 ₽'], ['Камуфляж шрамов', 'от 5 000 ₽'], ['Ареолы', 'от 15 500 ₽'], ['Удаление', 'от 2 000 ₽'], ['Косметология / лазер']], o => {
      D.item = o[0];
      bot('Делали перманент в&nbsp;этой зоне раньше?');
      ask([['Впервые'], ['Нужна коррекция'], ['Перекрыть старую работу']], e => { D.exp = e[0]; bot(e[0] === 'Перекрыть старую работу' ? 'Сложные перекрытия — одно из&nbsp;направлений Евгении. Начнём с&nbsp;консультации.' : 'Отлично, подберём удобное время.'); contact(); });
    });
  };
  const contact = () => { bot('Как вам удобнее получить ответ?');
    ask([['Telegram'], ['WhatsApp'], ['Звонок']], o => { D.via = o[0]; bot('Как к&nbsp;вам обращаться?'); input('name', 'Ваше имя'); });
  };
  const ticket = () => {
    const t = document.createElement('div'); t.className = 'ticket';
    t.innerHTML = `<h4>Заявка готова <span>→ Telegram-бот студии</span></h4><dl>
      <dt>Цель</dt><dd>${D.goal || '—'}</dd><dt>Выбор</dt><dd>${D.item || '—'}</dd>${D.exp ? `<dt>Детали</dt><dd>${D.exp}</dd>` : ''}
      <dt>Связь</dt><dd>${D.via || '—'}</dd><dt>Имя</dt><dd>${esc(D.name)}</dd><dt>Телефон</dt><dd>${esc(D.phone)}</dd></dl>
      <button class="btn btn-c" type="button">Отправить заявку</button>`;
    q = q.then(() => { box.append(t); scroll();
      $('button', t).onclick = () => { $('button', t).remove(); $('h4 span', t).textContent = '✓ отправлено (демо)';
        bot(`${esc(D.name)}, спасибо! Заявка ушла администратору в&nbsp;Telegram-бот студии — свяжемся через ${D.via === 'Звонок' ? 'звонок' : D.via} в&nbsp;ближайшее время.`, '<span style="color:var(--muted);font-size:13px">Демо-режим: на самом деле ничего не отправлено.</span>');
        ask([['Начать заново']], () => start()); };
    });
  };
  const esc = s => String(s || '').replace(/[<>&"]/g, c => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', '"': '&quot;' }[c]));
  form.onsubmit = e => {
    e.preventDefault(); const v = inp.value.trim(); if (!v) return; inp.value = '';
    add('me', esc(v));
    if (expect === 'name') { D.name = v.slice(0, 40); expect = null; bot(`Приятно познакомиться, ${esc(D.name)}! Оставьте номер телефона — по&nbsp;нему найдём вас в&nbsp;${D.via === 'Звонок' ? 'звонке' : D.via}.`); input('phone', '+7 (___) ___-__-__'); return; }
    if (expect === 'phone') {
      if (v.replace(/\D/g, '').length < 10) { bot('Кажется, в&nbsp;номере не&nbsp;хватает цифр. Попробуйте ещё раз, например +7 927 000-00-00.'); return; }
      D.phone = v.slice(0, 24); expect = null; inp.placeholder = 'Напишите вопрос…'; bot('Спасибо! Проверьте заявку:'); ticket(); return;
    }
    const low = v.toLowerCase(); const hit = KB.filter(k => k[0].test(low)).slice(0, 2);
    const pend = cur; clearOpts();
    if (hit.length) { bot(...hit.map(h => h[1])); if (pend) { bot('Продолжим?'); ask(pend.opts, pend.fn); } else if (!D.phone) { ask([['Записаться'], ['Хочу учиться']], o => { D.goal = o[0] === 'Записаться' ? 'Процедура' : 'Обучение'; o[0] === 'Записаться' ? zone() : course(); }); } }
    else { D.goal = D.goal || 'Вопрос'; D.item = D.item || v.slice(0, 80);
      bot('Хороший вопрос — передам его Евгении лично. Оставьте телефон, и&nbsp;она ответит.');
      ask([['Оставить телефон'], ...(pend ? [['Вернуться к выбору']] : [])], o => { if (o[0] === 'Оставить телефон') contact(); else ask(pend.opts, pend.fn); });
    }
  };
  $('.rst', root).onclick = start;
  let started = false;
  return { start: () => { if (!started) { started = true; start(); } } };
}
const inline = $('#chat-inline');
if (inline) { const c = mountChat(inline); new IntersectionObserver((e, o) => { if (e[0].isIntersecting) { c.start(); o.disconnect(); } }, { threshold: .3 }).observe(inline); }
/* floating chat on every page */
document.body.insertAdjacentHTML('beforeend', `<div class="cpanel" id="cpanel"></div><button class="fab" aria-label="Открыть чат с ИИ-администратором"><svg viewBox="0 0 24 24"><path d="M12 3C6.5 3 2 6.9 2 11.7c0 2.4 1.1 4.6 3 6.2L4.3 21l3.6-1.6c1.3.4 2.7.7 4.1.7 5.5 0 10-3.9 10-8.7S17.5 3 12 3Zm-4 10a1.3 1.3 0 1 1 0-2.6A1.3 1.3 0 0 1 8 13Zm4 0a1.3 1.3 0 1 1 0-2.6 1.3 1.3 0 0 1 0 2.6Zm4 0a1.3 1.3 0 1 1 0-2.6 1.3 1.3 0 0 1 0 2.6Z"/></svg><span class="bd">AI</span></button>`);
const panel = $('#cpanel'), fab = $('.fab'), fc = mountChat(panel);
fab.onclick = () => { const on = panel.classList.toggle('on'); if (on) { fc.start(); $('.fab-tip')?.remove(); } };
setTimeout(() => { if (!panel.classList.contains('on') && innerWidth > 520) { document.body.insertAdjacentHTML('beforeend', '<div class="fab-tip">Подсказать курс или процедуру? Спросите меня</div>'); setTimeout(() => $('.fab-tip')?.remove(), 7000); } }, 6000);

/* ===== gift studio ===== */
const st = $('#stage');
if (st) {
  const c3 = $('#c3'), tilt = $('#tilt'), scenes = $$('.scene'), prog = $$('#gprog div');
  const S = { occ: 'Просто так', kind: 'sum', val: 5000, label: '5 000 ₽', design: 'nude', finish: 'gloss', to: '', from: '', msg: '', via: 'Telegram', date: '', pay: 'Банковская карта' };
  const fmt = n => n.toLocaleString('ru-RU').replace(/\s|,/g, ' ') + ' ₽';
  const glow = { nude: 'rgba(233,165,143,.7)', coral: 'rgba(226,114,91,.65)', plum: 'rgba(122,70,100,.6)', pearl: 'rgba(255,255,255,.9)', holo: 'rgba(205,200,246,.75)' };
  const fly = el => { el.classList.remove('fly'); void el.offsetWidth; el.classList.add('fly'); c3.classList.remove('pulse'); void c3.offsetWidth; c3.classList.add('pulse'); };
  const dfmt = v => { if (!v) return 'по готовности'; const [y, m, d] = v.split('-'); return `${d}.${m}.${y}`; };
  const set = (id, txt, anim = true) => { const el = $('#' + id); if (el.textContent === txt) return; el.textContent = txt; if (anim) fly(el); };
  const render = anim => {
    c3.className = 'c3 d-' + S.design + (S.finish === 'matte' ? ' matte' : '') + (c3.classList.contains('flip') ? ' flip' : '');
    st.style.setProperty('--glow', glow[S.design]);
    set('c-occ', S.occ, anim); set('c-amt', S.label, anim); $('#c-amt').classList.toggle('sm', S.kind === 'service');
    set('c-to', S.to || 'Имя', anim); set('c-from', S.from || '—', anim); set('c-msg', S.msg ? '«' + S.msg + '»' : '', anim);
    set('c-del', (S.via === 'В студии' ? 'В студии · ' : S.via === 'Мне' ? 'Вручение · ' : S.via + ' · ') + dfmt(S.date), anim);
    $('#s-what').textContent = S.label; $('#s-occ').textContent = S.occ; $('#s-to').textContent = S.to || '—'; $('#s-del').textContent = S.via + ', ' + dfmt(S.date); $('#s-sum').textContent = fmt(S.val);
  };
  let step = 0;
  const go = n => {
    step = Math.max(0, Math.min(5, n));
    scenes.forEach((s, i) => { s.classList.toggle('on', i === step); s.classList.toggle('past', i < step); });
    prog.forEach((p, i) => p.classList.toggle('on', i <= step));
    $('#g-back').style.visibility = step && step < 5 ? 'visible' : 'hidden';
    $('#gnav').style.display = step === 5 ? 'none' : '';
    $('#g-next').textContent = step === 4 ? 'Оплатить ' + fmt(S.val) : 'Далее →';
    $('#g-next').className = 'btn ' + (step === 4 ? 'btn-c' : 'btn-p');
  };
  const pick = (f, fn) => $$(`[data-f="${f}"] button`).forEach(b => b.onclick = () => { $$('button', b.parentNode).forEach(x => x.classList.toggle('on', x === b)); fn(b); render(true); });
  pick('occ', b => S.occ = b.textContent);
  pick('kind', b => { $$('[data-f="val"]').forEach(v => v.hidden = v.dataset.kind !== b.dataset.k); const g = `[data-f="val"][data-kind="${b.dataset.k}"]`; ($(g + ' button.on') || $(g + ' button')).click(); });
  $$('[data-f="val"]').forEach(g => $$('button', g).forEach(b => b.onclick = () => { $$('[data-f="val"] button').forEach(x => x.classList.toggle('on', x === b)); S.kind = g.dataset.kind; S.val = +b.dataset.v; S.label = S.kind === 'sum' ? fmt(S.val) : b.dataset.l; render(true); }));
  pick('design', b => S.design = b.dataset.d);
  pick('finish', b => S.finish = b.dataset.x);
  pick('via', b => S.via = b.firstChild.textContent.trim());
  pick('pay', b => S.pay = b.textContent);
  pick('msgq', b => { S.msg = b.textContent; $('#g-msg').value = S.msg; });
  [['to', 22], ['from', 22], ['msg', 60]].forEach(([k, m]) => $('#g-' + k).oninput = e => { S[k] = e.target.value.slice(0, m); render(false); });
  ['to', 'from', 'msg'].forEach(k => $('#g-' + k).onchange = () => fly($('#c-' + k)));
  const dt = $('#g-date'); dt.min = new Date().toISOString().slice(0, 10); dt.value = dt.min; S.date = dt.value;
  dt.onchange = () => { S.date = dt.value; render(true); };
  $('#g-back').onclick = () => go(step - 1);
  $('#g-next').onclick = () => {
    if (step < 4) return go(step + 1);
    const b = $('#g-next'); b.classList.add('paying'); b.textContent = 'Оплата… ';
    setTimeout(() => {
      b.classList.remove('paying');
      const N = 25, cells = []; let seed = S.val + S.to.length * 97 + S.design.length * 13 + Date.now() % 1000;
      const rnd = () => (seed = (seed * 9301 + 49297) % 233280) / 233280;
      const finder = (x, y) => { for (let i = 0; i < 7; i++) for (let j = 0; j < 7; j++) if (i % 6 === 0 || j % 6 === 0 || (i > 1 && i < 5 && j > 1 && j < 5)) cells.push([x + i, y + j]); };
      finder(0, 0); finder(N - 7, 0); finder(0, N - 7);
      for (let x = 0; x < N; x++) for (let y = 0; y < N; y++) { const inF = (x < 8 && y < 8) || (x > N - 9 && y < 8) || (x < 8 && y > N - 9); if (!inF && rnd() > .52) cells.push([x, y]); }
      $('#c-qr').innerHTML = `<svg viewBox="0 0 ${N} ${N}" shape-rendering="crispEdges">${cells.map(c => `<rect x="${c[0]}" y="${c[1]}" width="1" height="1" fill="#3B1F2E"/>`).join('')}</svg>`;
      $('#c-num').textContent = 'EG-' + Math.floor(rnd() * 900000 + 100000);
      const who = S.to ? ' для&nbsp;<b>' + S.to.replace(/[<>&]/g, '') + '</b>' : '';
      const where = S.via === 'В студии' ? 'будет ждать в&nbsp;студии' : S.via === 'Мне' ? 'отправлен вам' : 'уйдёт в&nbsp;' + S.via;
      $('#done-txt').innerHTML = `Сертификат на&nbsp;<b>${S.label}</b>${who} оплачен и&nbsp;${where} ${dfmt(S.date)}. Демо-режим: деньги не&nbsp;списаны, ничего не&nbsp;отправлено.`;
      c3.classList.add('flip'); $('#cap').textContent = 'Покажите QR администратору студии';
      const cf = document.createElement('div'); cf.className = 'confetti';
      for (let i = 0; i < 40; i++) cf.insertAdjacentHTML('beforeend', `<i style="left:${Math.random() * 100}%;background:${['#E2725B', '#3B1F2E', '#F6B9A6', '#fff'][i % 4]};--dx:${(Math.random() - .5) * 200}px;--r:${Math.random() * 720}deg;animation-delay:${Math.random() * .5}s"></i>`);
      st.append(cf); setTimeout(() => cf.replaceChildren(), 3200);
      go(5);
    }, 1300);
  };
  /* 3D tilt: cursor + gyroscope */
  let tx = 0, ty = 0;
  const apply = () => { tilt.style.transform = `rotateX(${ty}deg) rotateY(${tx}deg)`; };
  const glare = (x, y) => $$('.glare', c3).forEach(g => { g.style.setProperty('--gx', x + '%'); g.style.setProperty('--gy', y + '%'); });
  st.addEventListener('pointermove', e => { if (e.pointerType === 'touch') return; const r = st.getBoundingClientRect(); const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
    tx = (x - .5) * 30; ty = -(y - .5) * 22; apply(); glare(c3.classList.contains('flip') ? 100 - x * 100 : x * 100, y * 100); });
  st.addEventListener('pointerleave', () => { tx = 0; ty = 0; apply(); });
  addEventListener('deviceorientation', e => { if (e.gamma == null) return; tx = Math.max(-18, Math.min(18, e.gamma * .6)); ty = Math.max(-14, Math.min(14, (e.beta - 45) * -.4)); apply(); glare(50 + tx * 2.5, 50 - ty * 2.5); });
  render(false); go(0);
}
})();
