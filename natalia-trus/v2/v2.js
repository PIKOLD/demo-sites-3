/* ==========================================================================
   Natalia Trus Studio V2 — Noir Silk 3D Motion Engine
   Preloader, Spotlight 3D, Scroll Statement, Interactive Price + Basket,
   5s Offer -> TG + Bot, AI Admin 24/7, Lightbox
   ========================================================================== */
(() => {
  'use strict';
  const D = window.NT;
  if (!D) return;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const page = document.body.dataset.page || 'home';
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const rub = n => new Intl.NumberFormat('ru-RU').format(Math.round(n)) + '\u00a0₽';
  const tgLink = text => `https://t.me/${D.tgUser}?text=${encodeURIComponent(text)}`;
  const LOTUS = '<svg width="22" height="14" viewBox="0 0 36 22" fill="none" stroke="currentColor" stroke-width="1.35" aria-hidden="true"><path d="M18 2C14 8 14 14 18 20C22 14 22 8 18 2Z"/><path d="M18 20C11 17 7 12 6 6C11 8 15 12 18 20Z"/><path d="M18 20C25 17 29 12 30 6C25 8 21 12 18 20Z"/><path d="M18 20C9 19 3 16 1 12C6 12 12 15 18 20Z"/><path d="M18 20C27 19 33 16 35 12C30 12 24 15 18 20Z"/></svg>';

  /* ---------- Preloader (once per session, skipped with ?nopopup) ---------- */
  if (page === 'home' && !location.search.includes('nopopup')) {
    let seen = false;
    try { seen = sessionStorage.getItem('nt_v2_pre') === '1'; } catch {}
    if (!seen) {
      document.body.insertAdjacentHTML('afterbegin', `<div class="pre" id="ntPre">${LOTUS}<b>NATALIA TRUS</b><div class="pre-bar"><i id="ntPreBar"></i></div></div>`);
      const pre = $('#ntPre'), bar = $('#ntPreBar');
      setTimeout(() => { if (bar) bar.style.width = '100%'; }, 40);
      setTimeout(() => { pre && pre.classList.add('done'); try { sessionStorage.setItem('nt_v2_pre', '1'); } catch {} }, 850);
    }
  }

  /* ---------- Header ---------- */
  const NAV = [
    ['prices.html', 'Прайс', 'prices'],
    ['laser.html', 'Аппараты', 'laser'],
    ['gift.html', 'Сертификаты 3D', 'gift'],
    ['school.html', 'Обучение', 'school'],
    ['about.html', 'О студии', 'about'],
    ['contacts.html', 'Контакты', 'contacts']
  ];
  document.body.insertAdjacentHTML('afterbegin', `
  <header class="hdr">
    <div class="wrap">
      <a class="logo" href="index.html">
        <span class="logo-lotus">${LOTUS}</span>
        <span class="logo-t"><b>Natalia Trus</b><small>Studio · Долгопрудный</small></span>
      </a>
      <nav class="nav">${NAV.map(([h, l, id]) => `<a href="${h}"${page === id ? ' class="on"' : ''}>${l}</a>`).join('')}</nav>
      <div class="hdr-r">
        <a class="hdr-tel" href="${D.telHref}">${D.phone}</a>
        <a class="btn btn-silk btn-sm" href="${D.yclients}" target="_blank" rel="noopener">Записаться</a>
        <button class="burger" type="button" aria-label="Меню"><i></i><i></i></button>
      </div>
    </div>
  </header>
  <nav class="mnav">${NAV.map(([h, l], i) => `<a href="${h}"><small>0${i + 1}</small>${l}</a>`).join('')}<div style="margin-top:20px;display:grid;gap:10px"><a class="btn btn-silk" href="${D.yclients}" target="_blank" rel="noopener">Записаться в YCLIENTS</a><a class="btn btn-glass" href="${D.tgChat}" target="_blank" rel="noopener">Написать в Telegram</a></div></nav>`);

  const burger = $('.burger');
  if (burger) burger.onclick = () => document.body.classList.toggle('menu-open');
  $$('.mnav a').forEach(a => a.onclick = () => document.body.classList.remove('menu-open'));

  /* ---------- Footer & Demo Controls ---------- */
  document.body.insertAdjacentHTML('beforeend', `
  <footer class="ftr">
    <div class="wrap">
      <div class="ftr-cols">
        <div>
          <a class="logo" href="index.html" style="margin-bottom:18px">
            <span class="logo-lotus">${LOTUS}</span>
            <span class="logo-t"><b>Natalia Trus</b><small>Studio · Долгопрудный</small></span>
          </a>
          <p style="font-size:14px;color:var(--mut);max-width:36ch">Лазер ENIGMA&nbsp;2000W (метод «5&nbsp;сеансов» и&nbsp;классика), RF-лифтинг Morpheus&nbsp;8, полимерная депиляция от&nbsp;Чемпиона Мира, удаление тату и&nbsp;косметология.</p>
          <p style="margin-top:16px;font:700 20px var(--f-sans)"><a href="${D.telHref}">${D.phone}</a></p>
          <div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:16px">
            <a class="btn btn-glass btn-sm" href="${D.yclients}" target="_blank" rel="noopener">YCLIENTS</a>
            <a class="btn btn-glass btn-sm" href="${D.tgChat}" target="_blank" rel="noopener">Telegram</a>
            <a class="btn btn-glass btn-sm" href="${D.tgChannel}" target="_blank" rel="noopener">Канал</a>
            <a class="btn btn-glass btn-sm" href="${D.vk}" target="_blank" rel="noopener">ВК</a>
          </div>
        </div>
        <div>
          <span class="ftr-col-h">Навигация</span>
          <ul class="ftr-nav">
            <li><a href="prices.html">Полный прайс (11&nbsp;категорий)</a></li>
            <li><a href="laser.html">ENIGMA&nbsp;2000W · Morpheus&nbsp;8 · LASTIK</a></li>
            <li><a href="gift.html">3D-конструктор сертификатов</a></li>
            <li><a href="school.html">Обучение у&nbsp;Натальи Трус</a></li>
            <li><a href="about.html">О&nbsp;студии и&nbsp;стерилизации</a></li>
            <li><a href="contacts.html">Контакты и&nbsp;маршрут</a></li>
          </ul>
        </div>
        <div>
          <span class="ftr-col-h">Локация</span>
          <div class="ftr-loc">
            <img src="../ph/studio-cups-s.webp" loading="lazy" alt="Кабинет Natalia Trus Studio">
            <div class="ftr-loc-b">
              <b style="font:600 18px var(--f-serif)">Первомайская ул., 17</b>
              <span style="font-size:12.5px;color:var(--mut)">Долгопрудный · Старый Город<br>${D.hoursFull}</span>
              <span style="font-size:12.5px;color:var(--champ);font-weight:700">★ 5,0 · 56&nbsp;отзывов · Хорошее место 2026</span>
              <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:6px">
                <a class="btn btn-silk btn-sm" style="min-height:34px;padding:0 14px;font-size:11px" href="${D.yaRoute}" target="_blank" rel="noopener">Маршрут</a>
                <a class="btn btn-glass btn-sm" style="min-height:34px;padding:0 14px;font-size:11px" href="${D.yaUrl}" target="_blank" rel="noopener">Отзывы</a>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="ftr-brand" aria-hidden="true">NATALIA TRUS</div>
      <div class="med-warn">Имеются противопоказания. Необходима консультация специалиста.</div>
      <div class="ftr-bot">
        <span>© 2026 Natalia Trus Studio · Долгопрудный, Первомайская ул., 17</span>
        <span>Парковка · Wi-Fi · Оплата наличными · Предварительная запись</span>
        <span>Демо-версия V2 Noir Silk 3D</span>
      </div>
    </div>
  </footer>

  <div class="demo-bar">
    <span class="ver-switch">
      <a href="../index.html">V1 Шёлк</a>
      <a href="index.html" class="on">V2 Noir 3D</a>
    </span>
    <button class="offer-fab" type="button" data-open-offer><i></i>Спецпредложение −50%</button>
  </div>

  <div class="mdock">
    <a href="${D.telHref}">Позвонить</a>
    <a href="${D.tgChat}" target="_blank" rel="noopener">Telegram</a>
    <a class="main" href="${D.yclients}" target="_blank" rel="noopener">Записаться</a>
  </div>

  <div class="lb" id="ntLb" role="dialog" aria-modal="true"><button class="x" type="button">×</button><button class="pv" type="button">←</button><img alt=""><p></p><button class="nx" type="button">→</button></div>`);

  /* ---------- Spotlight Hover & Scroll Statement & Reveal ---------- */
  $$('.spot').forEach(el => {
    el.addEventListener('pointermove', e => {
      const r = el.getBoundingClientRect();
      el.style.setProperty('--sx', (e.clientX - r.left) + 'px');
      el.style.setProperty('--sy', (e.clientY - r.top) + 'px');
    });
  });

  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('vis'); io.unobserve(e.target); } }), { threshold: 0.08 });
  $$('.rv').forEach(el => io.observe(el));

  const stmt = $('#ntStmt');
  if (stmt) {
    const words = $$('.w', stmt);
    const onScroll = () => {
      const r = stmt.getBoundingClientRect();
      const prog = Math.max(0, Math.min(1, (innerHeight * 0.78 - r.top) / (r.height + innerHeight * 0.25)));
      const lit = Math.floor(prog * (words.length + 1));
      words.forEach((w, i) => w.classList.toggle('on', i < lit));
    };
    addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* ---------- Lightbox ---------- */
  const lb = $('#ntLb');
  const gbtns = $$('[data-full]');
  let li = 0;
  const showLb = i => {
    if (!gbtns.length) return;
    li = (i + gbtns.length) % gbtns.length;
    $('img', lb).src = gbtns[li].dataset.full;
    $('p', lb).textContent = gbtns[li].dataset.cap || '';
    lb.classList.add('on');
  };
  gbtns.forEach((b, i) => b.onclick = () => showLb(i));
  $('.x', lb).onclick = () => lb.classList.remove('on');
  $('.pv', lb).onclick = () => showLb(li - 1);
  $('.nx', lb).onclick = () => showLb(li + 1);
  lb.onclick = e => { if (e.target === lb) lb.classList.remove('on'); };

  /* ---------- 5s Special Offer Modal ---------- */
  const BONUSES = [
    { id: 'l5', title: 'Лазер «5 сеансов» — первый визит', val: '−50%' },
    { id: 'm8', title: 'RF-лифтинг Morpheus 8 — первый визит', val: '−20%' },
    { id: 'tz', title: 'Бесплатная тест-зона 10×10 + консультация', val: '0 ₽' },
    { id: 'am', title: 'Утренние часы до 12:00 на любую услугу', val: '−10%' }
  ];
  let selB = BONUSES[0];
  document.body.insertAdjacentHTML('beforeend', `
  <div class="ov" id="ntOffer" aria-hidden="true">
    <div class="ov-bg" data-close-offer></div>
    <div class="ov-dlg" role="dialog" aria-modal="true">
      <button class="ov-x" type="button" data-close-offer>×</button>
      <div class="ov-vis">
        <div>
          <span class="eyebrow">Спецпредложение</span>
          <div class="ov-card" style="margin-top:16px">
            <div style="display:flex;justify-content:space-between;font:700 9px var(--f-sans);letter-spacing:.18em;opacity:.7"><span>NATALIA TRUS</span><span>PRIVILEGE</span></div>
            <div><div id="ovVal" style="font:500 38px/1 var(--f-serif);color:var(--champ)">−50%</div><div id="ovSub" style="font-size:12.5px;color:#CFCAC2;margin-top:6px">Лазер «5 сеансов» — первый визит</div></div>
            <div style="display:flex;justify-content:space-between;font:600 9.5px var(--f-sans);opacity:.65"><span>ENIGMA 2000W</span><span>ПЕРВОМАЙСКАЯ, 17</span></div>
          </div>
        </div>
        <p style="font-size:12px;color:var(--mut);line-height:1.5">После заполнения откроется готовое сообщение администратору в Telegram, а в рабочей версии отчёт сразу улетает в админ-бот.</p>
      </div>
      <div class="ov-body">
        <span class="eyebrow">Новым гостям</span>
        <h3 class="h3">Выберите <em>привилегию</em></h3>
        <form id="ovForm" style="display:grid;gap:10px">
          <div style="display:grid;gap:8px" id="ovList">${BONUSES.map((b, i) => `<button type="button" class="ov-bonus${i === 0 ? ' on' : ''}" data-b="${b.id}"><span>${b.title}</span><b>${b.val}</b></button>`).join('')}</div>
          <div class="gf-2">
            <div class="fld"><label>Имя</label><input id="ovName" required placeholder="Анна"></div>
            <div class="fld"><label>Телефон</label><input id="ovPhone" type="tel" required placeholder="+7 (999) 000-00-00"></div>
          </div>
          <button class="btn btn-silk" type="submit" style="width:100%">Получить спецпредложение</button>
        </form>
        <div id="ovDone" hidden style="display:grid;gap:12px">
          <p style="font-size:13.5px;color:var(--mut)">Код закреплён: <b id="ovCode" style="color:var(--champ)"></b></p>
          <a class="btn ov-tg-btn" id="ovTg" href="${D.tgChat}" target="_blank" rel="noopener" style="width:100%">Перейти в Telegram с готовым сообщением</a>
          <a class="btn btn-glass" href="${D.yclients}" target="_blank" rel="noopener" style="width:100%">Выбрать время в YCLIENTS</a>
        </div>
      </div>
    </div>
  </div>`);

  const ov = $('#ntOffer');
  const openOffer = () => { ov.classList.add('on'); ov.setAttribute('aria-hidden', 'false'); };
  const closeOffer = () => { ov.classList.remove('on'); ov.setAttribute('aria-hidden', 'true'); try { sessionStorage.setItem('nt_v2_ov', '1'); } catch {} };
  $$('[data-open-offer]').forEach(b => b.onclick = openOffer);
  $$('[data-close-offer]').forEach(b => b.onclick = closeOffer);
  $$('#ovList .ov-bonus').forEach(b => b.onclick = () => {
    $$('#ovList .ov-bonus').forEach(x => x.classList.remove('on'));
    b.classList.add('on');
    selB = BONUSES.find(x => x.id === b.dataset.b) || BONUSES[0];
    $('#ovVal').textContent = selB.val;
    $('#ovSub').textContent = selB.title;
  });
  $('#ovForm').onsubmit = e => {
    e.preventDefault();
    const nm = ($('#ovName').value || '').trim(), ph = ($('#ovPhone').value || '').trim();
    if (nm.length < 2 || ph.replace(/\D/g, '').length < 10) return;
    const code = 'NT-2026-' + String(Math.floor(1000 + Math.random() * 9000));
    const msg = `Здравствуйте! Спецпредложение с сайта Natalia Trus Studio:\n— Бонус: ${selB.title} (${selB.val})\n— Код: ${code}\n— Имя: ${nm}\n— Телефон: ${ph}`;
    $('#ovForm').hidden = true;
    $('#ovDone').hidden = false;
    $('#ovCode').textContent = code;
    $('#ovTg').href = tgLink(msg);
  };
  if (page !== 'gift' && !location.search.includes('nopopup')) {
    let seen = false; try { seen = sessionStorage.getItem('nt_v2_ov') === '1'; } catch {}
    if (!seen) setTimeout(() => { if (!ov.classList.contains('on')) openOffer(); }, 5000);
  }

  /* ---------- Full Price List WITH Sticky Basket (v2/prices.html) ---------- */
  const pRoot = $('#v2Prices');
  if (pRoot) {
    let mode = 'base', q = '';
    const bag = new Map();
    const sideNav = $('#v2SideNav');
    sideNav.innerHTML = D.categories.map((c, i) => `<a href="#c-${c.id}"${i === 0 ? ' class="on"' : ''}>${esc(c.short)}</a>`).join('');

    function priceOf(cat, it) {
      if (!it.p) return { base: 0, fin: 0, disc: 0, label: it.label || 'Бесплатно' };
      let base = it.p;
      if (mode === 'men' && cat.menPlus) base = Math.round(base * (1 + cat.menPlus));
      let disc = 0;
      if (mode === 'first' && cat.promoFirst) disc = cat.promoFirst;
      else if (mode === 'morning' && cat.id !== 'school') disc = 0.10;
      return { base, fin: Math.round(base * (1 - disc)), disc };
    }

    function paintBag() {
      const list = $('#v2BagItems');
      if (!bag.size) {
        list.innerHTML = '<li style="border:0;color:var(--mut)">Нажимайте «+» напротив нужных услуг — соберём ваш визит и посчитаем скидку.</li>';
        $('#v2BagSum').textContent = '0 ₽';
        $('#v2BagSave').textContent = 'Скидки до 50% на первый визит';
        $('#v2BagTg').href = tgLink('Здравствуйте! Хочу записаться на процедуры в Natalia Trus Studio.');
        return;
      }
      let sb = 0, sf = 0;
      const lines = [];
      list.innerHTML = [...bag.values()].map(({ cat, it }) => {
        const pr = priceOf(cat, it);
        sb += pr.base; sf += pr.fin;
        lines.push(`• ${cat.short}: ${it.n} — ${pr.fin ? pr.fin.toLocaleString('ru-RU') + ' ₽' : pr.label}`);
        return `<li><span>${esc(it.n)}</span><b>${pr.fin ? rub(pr.fin) : esc(pr.label)}</b></li>`;
      }).join('');
      const sv = sb - sf;
      $('#v2BagSum').textContent = rub(sf);
      $('#v2BagSave').textContent = sv > 0 ? `Экономия: ${rub(sv)}` : 'Точный курс подберёт мастер';
      $('#v2BagTg').href = tgLink(`Здравствуйте! Выбрала услуги на сайте Natalia Trus Studio:\n${lines.join('\n')}\nИтого ориентировочно: ${sf.toLocaleString('ru-RU')} ₽.\nПодскажите свободные окна.`);
    }

    function render() {
      const ql = q.trim().toLowerCase();
      pRoot.innerHTML = D.categories.map(cat => {
        const rows = cat.items.filter(it => !ql || it.n.toLowerCase().includes(ql) || cat.title.toLowerCase().includes(ql));
        if (!rows.length) return '';
        return `<section class="p-sec" id="c-${cat.id}">
          <div class="p-sec-top">
            <div>
              <span class="eyebrow">${esc(cat.short)}</span>
              <h2 class="h3" style="margin:8px 0">${esc(cat.title)}</h2>
              <p style="font-size:13.5px;color:var(--mut)">${esc(cat.desc)}</p>
              <span class="tag" style="margin-top:10px">${esc(cat.note)}</span>
            </div>
            <img src="../${cat.img}" loading="lazy" alt="${esc(cat.alt)}">
          </div>
          <ul class="p-list">
            ${rows.map(it => {
              const origIdx = cat.items.indexOf(it);
              const key = `${cat.id}:${origIdx}`;
              const pr = priceOf(cat, it);
              const on = bag.has(key);
              const pHtml = !it.p ? esc(it.label || 'По записи') : (pr.disc > 0 ? `<span class="p-old">${rub(pr.base)}</span>${rub(pr.fin)}` : rub(pr.fin));
              return `<li class="p-row">
                <span class="p-name">${esc(it.n)}</span>
                <span class="p-dur">${esc(it.d || '')}</span>
                <span class="p-val">${pHtml}</span>
                <button type="button" class="p-add${on ? ' on' : ''}" data-bk="${key}">${on ? '✓ В расчёте' : '+ Выбрать'}</button>
              </li>`;
            }).join('')}
          </ul>
        </section>`;
      }).join('') || '<p style="color:var(--mut);padding:40px 0">Ничего не найдено.</p>';

      $$('.p-add', pRoot).forEach(b => b.onclick = () => {
        const k = b.dataset.bk;
        if (bag.has(k)) bag.delete(k);
        else {
          const [cid, idx] = k.split(':');
          const cat = D.categories.find(x => x.id === cid);
          bag.set(k, { cat, it: cat.items[+idx] });
        }
        render(); paintBag();
      });
    }

    $$('a', sideNav).forEach(a => a.onclick = () => {
      $$('a', sideNav).forEach(x => x.classList.toggle('on', x === a));
    });
    $('#v2Search').oninput = e => { q = e.target.value; render(); };
    $$('[data-v2m]').forEach(b => b.onclick = () => {
      mode = b.dataset.v2m;
      $$('[data-v2m]').forEach(x => x.classList.toggle('on', x === b));
      render(); paintBag();
    });
    $('#v2BagClear').onclick = () => { bag.clear(); render(); paintBag(); };
    render(); paintBag();
  }

  /* ---------- Preparation .ics reminder (v2/laser.html) ---------- */
  const icsBtn = $('#dlPrepIcs');
  if (icsBtn) {
    icsBtn.onclick = () => {
      const dt = ($('#prepDate') || {}).value;
      if (!dt) { $('#prepMsg').textContent = 'Выберите дату процедуры выше'; return; }
      const d = new Date(dt + 'T10:00:00');
      const prev = new Date(d.getTime() - 24 * 3600 * 1000);
      const fmt = x => x.toISOString().replace(/[-:]/g, '').slice(0, 15) + 'Z';
      const ics = [
        'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Natalia Trus Studio//RU',
        'BEGIN:VEVENT', 'DTSTART:' + fmt(prev), 'DTEND:' + fmt(new Date(prev.getTime() + 1800000)),
        'SUMMARY:Подготовка к лазерной эпиляции — Natalia Trus Studio',
        'DESCRIPTION:За 24 часа сбрить зону бритвой, не наносить кремы и дезодорант. Первомайская ул., 17, Долгопрудный. +7 (967) 125-25-08',
        'END:VEVENT', 'END:VCALENDAR'
      ].join('\r\n');
      const a = document.createElement('a');
      a.href = URL.createObjectURL(new Blob([ics], { type: 'text/calendar;charset=utf-8' }));
      a.download = 'natalia-trus-laser-prep.ics';
      a.click();
      $('#prepMsg').textContent = 'Напоминание скачано — добавьте файл в календарь телефона.';
    };
  }

  /* ---------- School form (v2/school.html) ---------- */
  const schForm = $('#schoolForm');
  if (schForm) {
    schForm.onsubmit = e => {
      e.preventDefault();
      const name = ($('#scName').value || '').trim();
      const phone = ($('#scPhone').value || '').trim();
      const course = $('#scCourse').value;
      const text = `Здравствуйте! Интересует обучение в Natalia Trus Studio:\n— Программа: ${course}\n— Имя: ${name}\n— Телефон: ${phone}\nПодскажите, пожалуйста, ближайшие даты.`;
      $('#scDone').hidden = false;
      $('#scTg').href = tgLink(text);
    };
  }

  /* ---------- AI Admin Widget ---------- */
  document.body.insertAdjacentHTML('beforeend', `
  <button class="ai-fab" type="button" id="aiFab" aria-label="ИИ-администратор">
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M4 5h16v11H9l-5 4z"/><path d="M9 10h.01M12 10h.01M15 10h.01"/></svg><i></i>
  </button>
  <section class="ai-win" id="aiWin">
    <header><img src="../ph/natalia-hero-s.webp" alt=""><div><b>ИИ-администратор</b><small>Natalia Trus Studio · 24/7</small></div><button type="button" id="aiX">×</button></header>
    <div class="ai-log" id="aiLog"></div><div class="ai-qr" id="aiQr"></div>
    <form class="ai-in" id="aiF"><input id="aiI" placeholder="Спросите про 5 сеансов, Morpheus 8…"><button type="submit">→</button></form>
  </section>`);
  const aiFab = $('#aiFab'), aiWin = $('#aiWin'), aiLog = $('#aiLog'), aiQr = $('#aiQr'), aiI = $('#aiI');
  let aiReady = false;
  const QR = ['Метод 5 сеансов', 'Тест-зона бесплатно', 'Morpheus 8', 'Скидки', 'Сертификат 3D', 'Записаться'];
  const say = (h, q) => { aiQr.innerHTML = ''; setTimeout(() => { const d = document.createElement('div'); d.className = 'ai-m bot'; d.innerHTML = h; aiLog.appendChild(d); aiLog.scrollTop = 1e6; if (q) { aiQr.innerHTML = q.map(x => `<button type="button">${x}</button>`).join(''); $$('button', aiQr).forEach(b => b.onclick = () => ask(b.textContent)); } }, 280); };
  const ask = t => {
    const m = document.createElement('div'); m.className = 'ai-m me'; m.textContent = t; aiLog.appendChild(m); aiLog.scrollTop = 1e6;
    const s = t.toLowerCase();
    if (/5 сеанс|метод/.test(s)) return say('<b>Метод «5 сеансов»</b> на европейском ENIGMA 2000W: после 1-й процедуры уходит 70–90% волос, после 5 процедур эффект держится 2–3 года. На первый визит скидка <b>−50%</b>!', ['Тест-зона бесплатно', 'Записаться']);
    if (/тест/.test(s)) return say('<b>Тестовая зона 10×10 см — бесплатно</b> (15 мин + консультация). Оцените охлаждение ENIGMA 2000W на себе!', ['Записаться', 'Метод 5 сеансов']);
    if (/morpheus|морфеус|rf/.test(s)) return say('<b>Morpheus 8:</b> лицо + веки — 22 000 ₽, лицо + веки + шея + декольте — 35 000 ₽. Эффект до 3–4 лет. На первый визит <b>−20%</b>!', ['Записаться', 'Скидки']);
    if (/сертиф/.test(s)) return say('Соберите 3D-сертификат за 5 шагов в нашем <a href="gift.html">конструкторе</a> — в Telegram или в фирменном чёрном конверте.', ['Записаться']);
    if (/скидк|акц/.test(s)) return say('— <b>−50%</b> на 1-й сеанс «5 сеансов»<br>— <b>−20%</b> на 1-й сеанс Morpheus 8<br>— <b>−10%</b> до 12:00 на все услуги<br>— <b>Бесплатная тест-зона 10×10</b>', ['Записаться']);
    if (/запис/.test(s)) return say(`Онлайн-запись 24/7 в <a href="${D.yclients}" target="_blank" rel="noopener">YCLIENTS</a> или напишите в <a href="${D.tgChat}" target="_blank" rel="noopener">Telegram @${D.tgUser}</a>.`, QR);
    return say('Подскажу цены (11 категорий), разницу лазера «5 сеансов» и классики, Morpheus 8, удаление тату и обучение у Натальи Трус. <a href="prices.html">Открыть прайс</a>.', QR);
  };
  aiFab.onclick = () => { aiWin.classList.add('on'); aiFab.classList.add('hide'); if (!aiReady) { aiReady = true; say('Здравствуйте! Я ИИ-администратор <b>Natalia Trus Studio</b> (Долгопрудный). Чем помочь?', QR); } };
  $('#aiX').onclick = () => { aiWin.classList.remove('on'); aiFab.classList.remove('hide'); };
  $$('[data-open-ai]').forEach(b => b.onclick = () => aiFab.click());
  $('#aiF').onsubmit = e => { e.preventDefault(); const v = aiI.value.trim(); if (!v) return; aiI.value = ''; ask(v); };
})();
