/* ==========================================================================
   Natalia Trus Studio — Interactive Engine (Header, Footer, 5s Offer -> TG + Bot,
   AI Admin 24/7, Calculator, Dynamic Price List, 3D Gift Certificates, Lightbox)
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

  /* ---------- Live Moscow studio status ---------- */
  function studioStatus() {
    try {
      const now = new Date(new Date().toLocaleString('en-US', { timeZone: 'Europe/Moscow' }));
      const day = now.getDay(); // 0 Sun .. 6 Sat
      const h = now.getHours();
      if (day >= 1 && day <= 5 && h >= 9 && h < 22) return { open: true, text: 'Открыто сейчас · до 22:00' };
      if (day === 0 || day === 6) return { open: false, text: 'Выходные · онлайн-запись 24/7' };
      return { open: false, text: 'Откроется в 09:00 · запись 24/7' };
    } catch {
      return { open: true, text: 'Пн–Пт 09:00–22:00 · запись 24/7' };
    }
  }

  /* ---------- Dual-contour Lead Reporter (TG message + Admin Bot API) ---------- */
  function reportLead(kind, payload) {
    if (!D.apiUrl) return Promise.resolve({ ok: true, demo: true });
    return fetch(D.apiUrl.replace(/\/$/, '') + '/api/lead', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      keepalive: true,
      body: JSON.stringify({ kind, page, ...payload })
    }).then(r => r.json()).catch(() => ({ ok: false }));
  }
  function markChannel(id, k, channel) {
    if (!D.apiUrl || !id) return;
    fetch(D.apiUrl.replace(/\/$/, '') + '/api/lead/mark', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      keepalive: true,
      body: JSON.stringify({ id, k, channel })
    }).catch(() => {});
  }
  function tgLink(text) {
    return `https://t.me/${D.tgUser}?text=${encodeURIComponent(text)}`;
  }

  /* ---------- Header & Mobile Nav ---------- */
  const NAV = [
    ['prices.html', 'Прайс', 'prices'],
    ['laser.html', 'Лазер и аппараты', 'laser'],
    ['gift.html', 'Сертификаты', 'gift'],
    ['school.html', 'Обучение', 'school'],
    ['about.html', 'О студии', 'about'],
    ['contacts.html', 'Контакты', 'contacts']
  ];
  const navHtml = NAV.map(([href, label, id]) => `<a href="${href}"${page === id ? ' class="on" aria-current="page"' : ''}>${label}</a>`).join('');
  const mnavHtml = NAV.map(([href, label, id], i) => `<a href="${href}"${page === id ? ' class="on"' : ''}><small>0${i + 1}</small>${label}</a>`).join('');

  document.body.insertAdjacentHTML('afterbegin', `
  <header class="hdr">
    <div class="wrap">
      <a class="logo" href="index.html" aria-label="Natalia Trus Studio — на главную">
        <span class="logo-mark">NT</span>
        <span class="logo-t"><b>Natalia Trus</b><small>Studio · Долгопрудный</small></span>
      </a>
      <nav class="nav" aria-label="Основное меню">${navHtml}</nav>
      <div class="hdr-r">
        <a class="hdr-tel" href="${D.telHref}">${D.phone}</a>
        <a class="btn btn-dark btn-sm" href="${D.yclients}" target="_blank" rel="noopener">Записаться</a>
        <button class="burger" type="button" aria-label="Открыть меню" aria-expanded="false"><i></i><i></i></button>
      </div>
    </div>
  </header>
  <nav class="mnav" aria-label="Мобильное меню">
    ${mnavHtml}
    <div class="mnav-cta">
      <a class="btn btn-champ" href="${D.yclients}" target="_blank" rel="noopener">Онлайн-запись в YCLIENTS</a>
      <a class="btn btn-ghost" href="${D.tgChat}" target="_blank" rel="noopener">Написать в Telegram</a>
      <a class="btn btn-ghost" href="${D.telHref}">${D.phone}</a>
    </div>
  </nav>`);

  const burger = $('.burger');
  if (burger) {
    burger.onclick = () => {
      const open = document.body.classList.toggle('menu-open');
      burger.setAttribute('aria-expanded', String(open));
    };
  }
  $$('.mnav a').forEach(a => a.onclick = () => document.body.classList.remove('menu-open'));

  /* ---------- Footer & Mobile Dock & Demo Bar ---------- */
  document.body.insertAdjacentHTML('beforeend', `
  <footer class="ftr" id="footer">
    <div class="wrap">
      <div class="ftr-clean">
        <div>
          <div class="logo" style="margin-bottom:16px">
            <span class="logo-mark" style="background:var(--obs2);border:1px solid rgba(228,215,200,.28)">NT</span>
            <span class="logo-t"><b style="color:#fff">Natalia Trus</b><small style="color:var(--champ)">Studio · Долгопрудный</small></span>
          </div>
          <p style="font-size:14px;color:#B9B3AA;max-width:34ch;line-height:1.6">Студия гладкости и&nbsp;аппаратной эстетики: ENIGMA&nbsp;2000W («5&nbsp;сеансов»), Morpheus&nbsp;8, депиляция от&nbsp;Чемпиона Мира, удаление тату и&nbsp;обучение.</p>
          <p style="margin-top:16px;font:700 20px/1.2 var(--f-sans)"><a href="${D.telHref}">${D.phone}</a></p>
        </div>

        <div>
          <h4>Навигация</h4>
          <ul>
            <li><a href="prices.html">Полный прайс (11&nbsp;разделов)</a></li>
            <li><a href="laser.html">Лазер ENIGMA&nbsp;2000W</a></li>
            <li><a href="gift.html">3D-конструктор сертификатов</a></li>
            <li><a href="school.html">Обучение у&nbsp;Натальи Трус</a></li>
            <li><a href="about.html">О&nbsp;студии и&nbsp;команде</a></li>
            <li><a href="contacts.html">Контакты и&nbsp;маршрут</a></li>
          </ul>
        </div>

        <div>
          <h4>Услуги</h4>
          <ul>
            <li><a href="prices.html#cat-laser5">Лазер «5&nbsp;сеансов» (−50%)</a></li>
            <li><a href="prices.html#cat-morpheus">RF-лифтинг Morpheus&nbsp;8 (−20%)</a></li>
            <li><a href="prices.html#cat-wax-w">Полимерная депиляция</a></li>
            <li><a href="prices.html#cat-tattoo">Удаление тату LASTIK M-PRO</a></li>
            <li><a href="prices.html#cat-cosmo">Косметология EVASION / ISOV</a></li>
          </ul>
        </div>

        <div>
          <h4>Студия</h4>
          <p style="font-size:14px;color:#E5E0D8;line-height:1.55">г.&nbsp;Долгопрудный,<br>Первомайская ул., 17</p>
          <p style="font-size:12.5px;color:#9F9990;margin-top:4px;line-height:1.5">249&nbsp;м от&nbsp;ост.&nbsp;«Нарсуд»<br>${D.hoursFull}</p>
          <p style="margin-top:10px;font-size:12.5px;color:var(--champ-l);font-weight:700">★ ${D.rating} · ${D.reviewsCount}&nbsp;отзывов · Хорошее место 2026</p>
          <div class="ftr-links">
            <a href="${D.yclients}" target="_blank" rel="noopener">YCLIENTS</a>
            <a href="${D.tgChat}" target="_blank" rel="noopener">Telegram</a>
            <a href="${D.yaRoute}" target="_blank" rel="noopener">Маршрут</a>
            <a href="${D.vk}" target="_blank" rel="noopener">ВК</a>
          </div>
        </div>
      </div>

      <div class="ftr-brand" aria-hidden="true">NATALIA TRUS</div>
      <div class="med-warn">Имеются противопоказания. Необходима консультация специалиста.</div>
      <div class="ftr-bot">
        <span>© 2026 Natalia Trus Studio · Долгопрудный, Первомайская ул., 17</span>
        <span>Парковка · Wi-Fi · Оплата наличными · Предварительная запись</span>
        <span>Демо-концепт по&nbsp;данным YCLIENTS, Яндекс Карт, Telegram и&nbsp;ВК</span>
      </div>
    </div>
  </footer>

  <div class="demo-bar">
    <span class="ver-switch" aria-label="Выбор версии дизайна">
      <a href="index.html" class="on">V1 Шёлк</a>
      <a href="v2/index.html">V2 Noir 3D</a>
    </span>
    <button class="offer-fab" type="button" data-open-offer><i></i>Спецпредложение −50%</button>
  </div>

  <div class="mdock" aria-label="Быстрые действия">
    <a href="${D.telHref}">Позвонить</a>
    <a href="${D.tgChat}" target="_blank" rel="noopener">Telegram</a>
    <a class="main" href="${D.yclients}" target="_blank" rel="noopener">Записаться</a>
  </div>

  <div class="lb" id="ntLb" role="dialog" aria-modal="true" aria-label="Просмотр фото">
    <button class="x" type="button" aria-label="Закрыть">×</button>
    <button class="pv" type="button" aria-label="Назад">←</button>
    <img alt=""><p></p>
    <button class="nx" type="button" aria-label="Вперёд">→</button>
  </div>`);

  /* Live status placeholders */
  const st = studioStatus();
  $$('[data-studio-status]').forEach(el => {
    el.innerHTML = `<i></i>${st.text}`;
    if (!st.open) el.classList.add('closed');
  });

  /* Duplicate ticker smoothly */
  $$('.ticker-t').forEach(t => { t.innerHTML += t.innerHTML; });

  /* Reveal on scroll (progressive enhancement) */
  document.documentElement.classList.add('js-rv');
  const rvEls = $$('.rv');
  const io = new IntersectionObserver(es => {
    es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('vis'); io.unobserve(e.target); } });
  }, { threshold: 0.01, rootMargin: '0px 0px 80px 0px' });
  rvEls.forEach(el => {
    if (el.getBoundingClientRect().top < innerHeight + 80) el.classList.add('vis');
    else io.observe(el);
  });

  /* ---------- Lightbox & Gallery Filter ---------- */
  const lb = $('#ntLb');
  let lbItems = [], lbIdx = 0;
  function bindGallery() {
    const btns = $$('[data-full]');
    const show = i => {
      lbItems = btns.filter(b => !b.hidden);
      if (!lbItems.length) return;
      lbIdx = (i + lbItems.length) % lbItems.length;
      const b = lbItems[lbIdx];
      $('img', lb).src = b.dataset.full;
      $('p', lb).textContent = b.dataset.cap || '';
      lb.classList.add('on');
    };
    btns.forEach(b => b.onclick = () => {
      lbItems = btns.filter(x => !x.hidden);
      show(lbItems.indexOf(b));
    });
    $('.x', lb).onclick = () => lb.classList.remove('on');
    $('.pv', lb).onclick = () => show(lbIdx - 1);
    $('.nx', lb).onclick = () => show(lbIdx + 1);
    lb.onclick = e => { if (e.target === lb) lb.classList.remove('on'); };
    document.addEventListener('keydown', e => {
      if (!lb.classList.contains('on')) return;
      if (e.key === 'Escape') lb.classList.remove('on');
      if (e.key === 'ArrowLeft') show(lbIdx - 1);
      if (e.key === 'ArrowRight') show(lbIdx + 1);
    });
  }
  bindGallery();

  $$('.gal-flt').forEach(wrap => {
    const btns = $$('button', wrap);
    const items = $$('.gal-grid [data-cat]');
    btns.forEach(btn => btn.onclick = () => {
      btns.forEach(x => x.classList.toggle('on', x === btn));
      const f = btn.dataset.f;
      items.forEach(it => { it.hidden = f !== 'all' && !(it.dataset.cat || '').split(' ').includes(f); });
    });
  });

  /* ---------- 5-Second Special Offer Modal (Client -> TG + Report Bot) ---------- */
  const OFFER_KEY = 'nt_offer_v1';
  const OFFER_SEEN = 'nt_offer_seen';
  const BONUSES = [
    { id: 'laser5', title: 'Лазер «5 сеансов» — первый визит', val: '−50%' },
    { id: 'morpheus', title: 'RF-лифтинг Morpheus 8 — первый визит', val: '−20%' },
    { id: 'test', title: 'Тестовая зона лазера 10×10 см + консультация', val: 'Бесплатно' },
    { id: 'morning', title: 'Утренние часы до 12:00 на любую услугу', val: '−10%' }
  ];
  let selBonus = BONUSES[0];
  let offerState = (() => { try { return JSON.parse(localStorage.getItem(OFFER_KEY) || 'null'); } catch { return null; } })();

  document.body.insertAdjacentHTML('beforeend', `
  <div class="ov" id="ntOffer" aria-hidden="true">
    <div class="ov-bg" data-close-offer></div>
    <div class="ov-dlg" role="dialog" aria-modal="true" aria-labelledby="ovTitle">
      <button class="ov-x" type="button" data-close-offer aria-label="Закрыть">×</button>
      <div class="ov-vis">
        <div>
          <span class="eyebrow">Спецпредложение студии</span>
          <div class="ov-card" style="margin-top:18px">
            <div style="display:flex;justify-content:space-between;font:700 9px/1 var(--f-sans);letter-spacing:.18em;opacity:.75"><span>NATALIA TRUS STUDIO</span><span>PRIVILEGE</span></div>
            <div>
              <div class="ov-card-val" id="ovCardVal">−50%</div>
              <div style="font-size:12.5px;color:#CFC9C0;margin-top:6px" id="ovCardSub">на первый сеанс «5 сеансов»</div>
            </div>
            <div style="display:flex;justify-content:space-between;font:600 10px/1 var(--f-sans);opacity:.7"><span>ДОЛГОПРУДНЫЙ · ПЕРВОМАЙСКАЯ, 17</span><span>ENIGMA 2000W</span></div>
          </div>
        </div>
        <p style="font-size:12.5px;color:#B8B2A9;line-height:1.5">После заполнения откроется готовое сообщение администратору в Telegram, а в рабочем режиме отчёт о заявке мгновенно придёт владельцу в отдельный Telegram-бот.</p>
      </div>
      <div class="ov-body">
        <span class="eyebrow">Для новых гостей</span>
        <h3 id="ovTitle">Выберите <em>привилегию</em> на&nbsp;первый визит</h3>
        <form id="ovForm" style="display:grid;gap:12px" novalidate>
          <div class="ov-bonuses" id="ovBonuses">
            ${BONUSES.map((b, i) => `<button type="button" class="ov-bonus${i === 0 ? ' on' : ''}" data-b="${b.id}"><span>${b.title}</span><b>${b.val}</b></button>`).join('')}
          </div>
          <div class="gf-2">
            <div class="fld"><label for="ovName">Ваше имя</label><input id="ovName" required autocomplete="name" placeholder="Анна"></div>
            <div class="fld"><label for="ovPhone">Телефон</label><input id="ovPhone" type="tel" required autocomplete="tel" placeholder="+7 (999) 000-00-00"></div>
          </div>
          <p id="ovErr" style="color:#B42318;font-size:12.5px;display:none"></p>
          <button class="btn btn-dark" type="submit" style="width:100%">Получить спецпредложение</button>
          <p style="font-size:11.5px;color:var(--mut)">Нажимая кнопку, вы соглашаетесь на обработку контактных данных. Не суммируется с другими акциями.</p>
        </form>
        <div class="ov-done" id="ovDone">
          <p style="font-size:14px;color:var(--mut)">Привилегия закреплена. Нажмите кнопку ниже — откроется Telegram с готовым сообщением администратору:</p>
          <div class="ov-code-box">
            <div><span style="display:block;font-size:11px;color:var(--mut);text-transform:uppercase;letter-spacing:.1em">Ваш код</span><b id="ovCode">NT-2026-0000</b></div>
            <button class="btn btn-silk btn-sm" type="button" id="ovCopy">Скопировать</button>
          </div>
          <a class="btn ov-tg-btn" id="ovTgGo" href="${D.tgChat}" target="_blank" rel="noopener" style="width:100%">Перейти в Telegram с готовым сообщением</a>
          <a class="btn btn-silk" href="${D.yclients}" target="_blank" rel="noopener" style="width:100%">Или выбрать время в YCLIENTS</a>
          <p id="ovBotNote" style="font-size:11.5px;color:var(--ok);font-weight:600">✓ Отчёт о заявке готов к отправке в Telegram-бот администратора (в боевой версии уходит автоматически)</p>
        </div>
      </div>
    </div>
  </div>`);

  const ov = $('#ntOffer');
  let lastLeadMeta = null;
  function paintOfferDone(stObj) {
    $('#ovForm').style.display = 'none';
    $('#ovDone').classList.add('on');
    $('#ovCode').textContent = stObj.code;
    const msg = `Здравствуйте! Хочу воспользоваться спецпредложением с сайта Natalia Trus Studio:\n— Бонус: ${stObj.bonus}\n— Код: ${stObj.code}\n— Имя: ${stObj.name}\n— Телефон: ${stObj.phone}`;
    const go = $('#ovTgGo');
    go.href = tgLink(msg);
    go.onclick = () => {
      try { navigator.clipboard.writeText(msg); } catch {}
      if (lastLeadMeta && lastLeadMeta.id) markChannel(lastLeadMeta.id, lastLeadMeta.k, 'telegram');
    };
    $('#ovCopy').onclick = () => {
      try { navigator.clipboard.writeText(stObj.code); $('#ovCopy').textContent = 'Скопировано'; } catch {}
    };
  }
  function openOffer(manual) {
    if (!ov) return;
    ov.classList.add('on');
    ov.setAttribute('aria-hidden', 'false');
    if (offerState && offerState.code) paintOfferDone(offerState);
    if (!manual) try { sessionStorage.setItem(OFFER_SEEN, '1'); } catch {}
  }
  function closeOffer() {
    if (!ov) return;
    ov.classList.remove('on');
    ov.setAttribute('aria-hidden', 'true');
    try { sessionStorage.setItem(OFFER_SEEN, '1'); } catch {}
  }
  $$('[data-open-offer]').forEach(b => b.onclick = () => openOffer(true));
  $$('[data-close-offer]').forEach(b => b.onclick = closeOffer);
  $$('#ovBonuses .ov-bonus').forEach(btn => btn.onclick = () => {
    $$('#ovBonuses .ov-bonus').forEach(x => x.classList.remove('on'));
    btn.classList.add('on');
    selBonus = BONUSES.find(x => x.id === btn.dataset.b) || BONUSES[0];
    $('#ovCardVal').textContent = selBonus.val;
    $('#ovCardSub').textContent = selBonus.title;
  });
  $('#ovForm').onsubmit = e => {
    e.preventDefault();
    const name = ($('#ovName').value || '').trim();
    const phone = ($('#ovPhone').value || '').trim();
    const err = $('#ovErr');
    if (name.length < 2) { err.textContent = 'Пожалуйста, укажите имя'; err.style.display = 'block'; return; }
    if (phone.replace(/\D/g, '').length < 10) { err.textContent = 'Проверьте номер телефона'; err.style.display = 'block'; return; }
    err.style.display = 'none';
    const code = 'NT-2026-' + String(Math.floor(1000 + Math.random() * 9000));
    offerState = { code, name, phone, bonus: `${selBonus.title} (${selBonus.val})` };
    try { localStorage.setItem(OFFER_KEY, JSON.stringify(offerState)); } catch {}
    reportLead('offer', offerState).then(r => { lastLeadMeta = r; });
    paintOfferDone(offerState);
  };
  // Trigger automatically after 5 seconds (once per session, except on gift.html)
  if (page !== 'gift' && !location.search.includes('nopopup')) {
    let seen = false;
    try { seen = sessionStorage.getItem(OFFER_SEEN) === '1'; } catch {}
    if (!seen) setTimeout(() => { if (!ov.classList.contains('on')) openOffer(false); }, 5000);
  }
  window.ntOpenOffer = () => openOffer(true);

  /* ---------- Interactive Price Calculator (index.html) ---------- */
  const calcEl = $('#ntCalc');
  if (calcEl) {
    const CALC_CATS = ['laser5', 'laser-classic', 'morpheus', 'wax-w', 'wax-m'];
    let curCat = 'laser5';
    let isFirst = true, isMorning = false, isMen = false;
    const picked = new Map();

    const tabsWrap = $('#calcTabs'), zonesWrap = $('#calcZones'), itemsWrap = $('#calcItems');
    tabsWrap.innerHTML = CALC_CATS.map(id => {
      const c = D.categories.find(x => x.id === id);
      return `<button type="button" class="calc-tab${id === curCat ? ' on' : ''}" data-cid="${id}">${c.short}</button>`;
    }).join('');

    function calcItemPrice(cat, item) {
      if (!item.p) return { base: 0, final: 0, label: item.label || 'Бесплатно' };
      let base = item.p;
      if (isMen && cat.menPlus) base = Math.round(base * (1 + cat.menPlus));
      let disc = 0;
      if (isFirst && cat.promoFirst) disc = cat.promoFirst;
      else if (isMorning) disc = 0.10;
      const final = Math.round(base * (1 - disc));
      return { base, final, disc };
    }

    function renderCalc() {
      const cat = D.categories.find(x => x.id === curCat);
      $('#modMen').style.display = cat.menPlus ? '' : 'none';
      if (!cat.menPlus) isMen = false;
      $('#modMen').classList.toggle('on', isMen);
      $('#modFirst').style.display = cat.promoFirst ? '' : 'none';
      $('#modFirst').textContent = cat.id === 'laser5' ? 'Первый визит (−50%)' : 'Первый визит Morpheus 8 (−20%)';
      $('#modFirst').classList.toggle('on', isFirst && !!cat.promoFirst);
      $('#modMorning').classList.toggle('on', isMorning);

      zonesWrap.innerHTML = cat.items.filter(it => it.p > 0).map((it, idx) => {
        const key = `${cat.id}:${idx}`;
        const pr = calcItemPrice(cat, it);
        const on = picked.has(key);
        return `<button type="button" class="zbtn${on ? ' on' : ''}" data-key="${key}">
          <span>${esc(it.n)}${it.d ? `<small>${esc(it.d)}</small>` : ''}</span>
          <b>${rub(pr.final)}</b>
        </button>`;
      }).join('');

      $$('.zbtn', zonesWrap).forEach(b => b.onclick = () => {
        const k = b.dataset.key;
        if (picked.has(k)) picked.delete(k);
        else {
          const [cid, i] = k.split(':');
          const cObj = D.categories.find(x => x.id === cid);
          picked.set(k, { cat: cObj, item: cObj.items[+i] });
        }
        renderCalc();
      });

      // Summary
      if (!picked.size) {
        itemsWrap.innerHTML = '<li class="calc-empty" style="border:0">Отметьте нужные зоны слева — калькулятор сразу покажет сумму и вашу скидку.</li>';
        $('#calcOld').textContent = '';
        $('#calcSum').textContent = '0 ₽';
        $('#calcSave').textContent = 'Скидки до 50% на первый визит и −10% до 12:00';
        $('#calcTgBtn').href = tgLink('Здравствуйте! Хочу подобрать процедуры и записаться в Natalia Trus Studio.');
        return;
      }
      let sumBase = 0, sumFinal = 0;
      const lines = [];
      itemsWrap.innerHTML = [...picked.values()].map(({ cat: cObj, item }) => {
        const pr = calcItemPrice(cObj, item);
        sumBase += pr.base;
        sumFinal += pr.final;
        lines.push(`• ${cObj.short}: ${item.n} — ${pr.final.toLocaleString('ru-RU')} ₽`);
        return `<li><span>${esc(item.n)} <small style="color:#9E988E">(${esc(cObj.short)})</small></span><b>${rub(pr.final)}</b></li>`;
      }).join('');
      const saved = sumBase - sumFinal;
      $('#calcOld').textContent = saved > 0 ? rub(sumBase) : '';
      $('#calcSum').textContent = rub(sumFinal);
      $('#calcSave').textContent = saved > 0 ? `Ваша экономия: ${rub(saved)}` : 'Точную стоимость и курс подтвердит мастер';
      const msg = `Здравствуйте! Собрала расчёт на сайте Natalia Trus Studio:\n${lines.join('\n')}\nИтого ориентировочно: ${sumFinal.toLocaleString('ru-RU')} ₽.\nПодскажите, пожалуйста, свободные окна для записи.`;
      $('#calcTgBtn').href = tgLink(msg);
      $('#calcTgBtn').onclick = () => {
        reportLead('calc', { total: sumFinal, items: lines.join('; ') });
      };
    }

    $$('.calc-tab', tabsWrap).forEach(b => b.onclick = () => {
      curCat = b.dataset.cid;
      $$('.calc-tab', tabsWrap).forEach(x => x.classList.toggle('on', x === b));
      renderCalc();
    });
    $('#modFirst').onclick = () => { isFirst = !isFirst; if (isFirst) isMorning = false; renderCalc(); };
    $('#modMorning').onclick = () => { isMorning = !isMorning; if (isMorning) isFirst = false; renderCalc(); };
    $('#modMen').onclick = () => { isMen = !isMen; renderCalc(); };
    $('#calcClear').onclick = () => { picked.clear(); renderCalc(); };
    renderCalc();
  }

  /* ---------- Full Price List Page WITH Interactive Basket (prices.html) ---------- */
  const priceRoot = $('#ntPrices');
  if (priceRoot) {
    let mode = 'base'; // base | first | morning | men
    let q = '';
    const bag = new Map();
    const tabsEl = $('#pTabs');
    const sideEl = $('#pSideNav');
    const linksHtml = D.categories.map((c, i) => `<a href="#cat-${c.id}"${i === 0 ? ' class="on"' : ''}>${esc(c.short)}</a>`).join('');
    if (tabsEl) tabsEl.innerHTML = linksHtml;
    if (sideEl) sideEl.innerHTML = linksHtml;

    function calcOne(cat, v) {
      let base = v;
      if (mode === 'men' && cat.menPlus) base = Math.round(base * (1 + cat.menPlus));
      let disc = 0;
      if (mode === 'first' && cat.promoFirst) disc = cat.promoFirst;
      else if (mode === 'morning' && cat.id !== 'school') disc = 0.10;
      return { base, fin: Math.round(base * (1 - disc)), disc };
    }

    function fmtPrice(cat, it) {
      if (!it.p) return `<span class="pp">${esc(it.label || 'По записи')}</span>`;
      const a = calcOne(cat, it.p);
      if (it.max) {
        const b = calcOne(cat, it.max);
        return `<span class="pp">${a.disc > 0 ? `<span class="pold">${rub(a.base)}</span>` : ''}${rub(a.fin)} – ${rub(b.fin)}</span>`;
      }
      return `<span class="pp">${a.disc > 0 ? `<span class="pold">${rub(a.base)}</span>` : ''}${rub(a.fin)}</span>`;
    }

    function paintBag() {
      const list = $('#p1BagItems');
      if (!list) return;
      if (!bag.size) {
        list.innerHTML = '<li style="border:0;color:#9E988E">Нажимайте «+ Выбрать» рядом с нужными услугами — сразу посчитаем итог и скидку.</li>';
        $('#p1BagSum').textContent = '0 ₽';
        $('#p1BagSave').textContent = 'Скидки −50% / −20% на первый визит';
        $('#p1BagTg').href = tgLink('Здравствуйте! Хочу записаться на процедуры в Natalia Trus Studio.');
        return;
      }
      let sb = 0, sf = 0;
      const lines = [];
      list.innerHTML = [...bag.values()].map(({ cat, it }) => {
        const pr = it.p ? calcOne(cat, it.p) : { base: 0, fin: 0 };
        sb += pr.base; sf += pr.fin;
        lines.push(`• ${cat.short}: ${it.n} — ${pr.fin ? pr.fin.toLocaleString('ru-RU') + ' ₽' : (it.label || 'Бесплатно')}`);
        return `<li><span>${esc(it.n)}</span><b>${pr.fin ? rub(pr.fin) : esc(it.label || '0 ₽')}</b></li>`;
      }).join('');
      const sv = sb - sf;
      $('#p1BagSum').textContent = rub(sf);
      $('#p1BagSave').textContent = sv > 0 ? `Ваша экономия: ${rub(sv)}` : 'Точный курс подберёт мастер';
      $('#p1BagTg').href = tgLink(`Здравствуйте! Выбрала услуги в прайсе Natalia Trus Studio:\n${lines.join('\n')}\nИтого ориентировочно: ${sf.toLocaleString('ru-RU')} ₽.\nПодскажите свободные окна.`);
    }

    function renderPrices() {
      const ql = q.trim().toLowerCase();
      const html = D.categories.map(cat => {
        const rows = cat.items.filter(it => !ql || it.n.toLowerCase().includes(ql) || cat.title.toLowerCase().includes(ql));
        if (!rows.length) return '';
        return `
        <section class="pgroup" id="cat-${cat.id}">
          <div class="pgroup-head">
            <div>
              <span class="eyebrow">${esc(cat.short)}</span>
              <h2 class="h3" style="margin:8px 0">${esc(cat.title)}</h2>
              <p style="font-size:13.5px;color:var(--mut);line-height:1.55">${esc(cat.desc)}</p>
              <span class="pgroup-note">${esc(cat.note)}</span>
            </div>
            <img src="${cat.img}" loading="lazy" alt="${esc(cat.alt)}">
          </div>
          <ul class="plist">
            ${rows.map(it => {
              const origIdx = cat.items.indexOf(it);
              const key = `${cat.id}:${origIdx}`;
              const on = bag.has(key);
              return `<li>
                <span class="pn">${esc(it.n)}</span>
                <span class="pd">${esc(it.d || '')}</span>
                ${fmtPrice(cat, it)}
                <button type="button" class="pgo${on ? ' on' : ''}" data-bk="${key}">${on ? '✓ В расчёте' : '+ Выбрать'}</button>
              </li>`;
            }).join('')}
          </ul>
        </section>`;
      }).join('');
      priceRoot.innerHTML = html || '<p style="padding:48px 0;color:var(--mut)">По вашему запросу ничего не найдено — попробуйте другое слово или напишите ИИ-администратору.</p>';

      $$('.pgo', priceRoot).forEach(b => b.onclick = () => {
        const k = b.dataset.bk;
        if (bag.has(k)) bag.delete(k);
        else {
          const [cid, idx] = k.split(':');
          const cat = D.categories.find(x => x.id === cid);
          bag.set(k, { cat, it: cat.items[+idx] });
        }
        renderPrices();
        paintBag();
      });
    }

    if (sideEl) {
      $$('a', sideEl).forEach(a => a.onclick = () => {
        $$('a', sideEl).forEach(x => x.classList.toggle('on', x === a));
      });
    }
    $('#pSearch').oninput = e => { q = e.target.value; renderPrices(); };
    $$('[data-pmode]').forEach(btn => btn.onclick = () => {
      mode = btn.dataset.pmode;
      $$('[data-pmode]').forEach(x => x.classList.toggle('on', x === btn));
      renderPrices();
      paintBag();
    });
    const clr = $('#p1BagClear');
    if (clr) clr.onclick = () => { bag.clear(); renderPrices(); paintBag(); };
    renderPrices();
    paintBag();
  }

  /* ---------- 3D Gift Certificate Constructor (gift.html) ---------- */
  const giftEl = $('#ntGift');
  if (giftEl) {
    const G = {
      type: 'sum',
      amount: '10 000 ₽',
      service: 'Номинал на любые услуги',
      design: 'obs',
      to: '',
      from: '',
      msg: '',
      delivery: 'В Telegram (электронный)'
    };
    const card = $('#c3Card'), tilt = $('#c3Tilt'), wrap = $('#c3Wrap');
    const sync = () => {
      card.className = 'c3-card d-' + G.design + (card.classList.contains('flip') ? ' flip' : '');
      $$('.g-am').forEach(e => e.textContent = G.amount);
      $$('.g-sv').forEach(e => e.textContent = G.service);
      $$('.g-to').forEach(e => e.textContent = G.to || 'Для вас');
      $$('.g-fr').forEach(e => e.textContent = G.from ? 'от ' + G.from : '');
      $$('.g-ms').forEach(e => e.textContent = G.msg);
      $$('.g-dl').forEach(e => e.textContent = G.delivery);
    };

    $$('[data-gtab]').forEach(b => b.onclick = () => {
      $$('[data-gtab]').forEach(x => x.classList.toggle('on', x === b));
      G.type = b.dataset.gtab;
      $('#gPaneSum').hidden = G.type !== 'sum';
      $('#gPaneSrv').hidden = G.type !== 'srv';
    });
    $$('[data-gam]').forEach(b => b.onclick = () => {
      $$('[data-gam]').forEach(x => x.classList.remove('on'));
      b.classList.add('on');
      G.amount = b.dataset.gam;
      G.service = b.dataset.gsv;
      sync();
    });
    $$('[data-gdes]').forEach(b => b.onclick = () => {
      $$('[data-gdes]').forEach(x => x.classList.remove('on'));
      b.classList.add('on');
      G.design = b.dataset.gdes;
      sync();
    });
    $$('[data-gdl]').forEach(b => b.onclick = () => {
      $$('[data-gdl]').forEach(x => x.classList.remove('on'));
      b.classList.add('on');
      G.delivery = b.textContent.trim();
      sync();
    });
    $$('[data-gmsg]').forEach(b => b.onclick = () => {
      $('#gMsg').value = b.textContent.trim();
      G.msg = $('#gMsg').value;
      sync();
    });
    $('#gTo').oninput = e => { G.to = e.target.value.trim(); sync(); };
    $('#gFrom').oninput = e => { G.from = e.target.value.trim(); sync(); };
    $('#gMsg').oninput = e => { G.msg = e.target.value.trim(); sync(); };
    $('#gFlip').onclick = () => card.classList.toggle('flip');

    wrap.addEventListener('pointermove', e => {
      const r = wrap.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      tilt.style.transform = `rotateX(${(.5 - y) * 18}deg) rotateY(${(x - .5) * 24}deg)`;
      $$('.c3-glare', card).forEach(g => { g.style.setProperty('--mx', (x * 100) + '%'); g.style.setProperty('--my', (y * 100) + '%'); });
    });
    wrap.addEventListener('pointerleave', () => { tilt.style.transform = ''; });

    function drawQr() {
      const n = 21; let h = '';
      const f = (x, y) => { h += `<rect x="${x}" y="${y}" width="7" height="7"/><rect x="${x+1}" y="${y+1}" width="5" height="5" fill="#fff"/><rect x="${x+2}" y="${y+2}" width="3" height="3"/>`; };
      for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
        const inF = (x < 8 && y < 8) || (x > 12 && y < 8) || (x < 8 && y > 12);
        if (!inF && ((x * 17 + y * 31) % 7 < 3)) h += `<rect x="${x}" y="${y}" width="1" height="1"/>`;
      }
      f(0, 0); f(14, 0); f(0, 14);
      $('#c3Qr').innerHTML = `<g fill="#141416">${h}</g>`;
    }
    drawQr();

    $('#gOrderForm').onsubmit = e => {
      e.preventDefault();
      const phone = ($('#gPhone').value || '').trim();
      const code = 'NT-GIFT-' + String(Math.floor(1000 + Math.random() * 9000));
      $('#c3Code').textContent = code;
      card.classList.add('flip');
      const desNames = { obs: 'Обсидиан (чёрный)', silk: 'Жемчужный шёлк', champ: 'Шампань', graph: 'Графит' };
      const text = `Здравствуйте! Хочу оформить подарочный сертификат в Natalia Trus Studio:\n— Подарок: ${G.service} (${G.amount})\n— Дизайн: ${desNames[G.design]}\n— Кому: ${G.to || 'без имени'}${G.from ? ' (от ' + G.from + ')' : ''}${G.msg ? '\n— Пожелание: ' + G.msg : ''}\n— Доставка: ${G.delivery}\n— Код: ${code}${phone ? '\n— Телефон: ' + phone : ''}`;
      reportLead('cert', { code, amount: G.amount, service: G.service, to: G.to, phone });
      const res = $('#gDone');
      res.hidden = false;
      $('#gDoneCode').textContent = code;
      $('#gTgSend').href = tgLink(text);
      res.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    };
    sync();
  }

  /* ---------- Preparation .ics reminder (laser.html) ---------- */
  const icsBtn = $('#dlPrepIcs');
  if (icsBtn) {
    icsBtn.onclick = () => {
      const dt = $('#prepDate').value;
      if (!dt) { $('#prepMsg').textContent = 'Выберите дату процедуры выше'; return; }
      const d = new Date(dt + 'T10:00:00');
      const prev = new Date(d.getTime() - 24 * 3600 * 1000);
      const fmt = x => x.toISOString().replace(/[-:]/g, '').slice(0, 15) + 'Z';
      const ics = [
        'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Natalia Trus Studio//RU',
        'BEGIN:VEVENT',
        'DTSTART:' + fmt(prev),
        'DTEND:' + fmt(new Date(prev.getTime() + 1800000)),
        'SUMMARY:Подготовка к лазерной эпиляции — Natalia Trus Studio',
        'DESCRIPTION:За 24 часа сбрить зону бритвой, не наносить кремы/масла/дезодорант. Первомайская ул., 17, Долгопрудный. +7 (967) 125-25-08',
        'END:VEVENT', 'END:VCALENDAR'
      ].join('\r\n');
      const a = document.createElement('a');
      a.href = URL.createObjectURL(new Blob([ics], { type: 'text/calendar;charset=utf-8' }));
      a.download = 'natalia-trus-laser-prep.ics';
      a.click();
      $('#prepMsg').textContent = 'Напоминание скачано — откройте файл, чтобы добавить в календарь телефона.';
    };
  }

  /* ---------- School inquiry form (school.html) ---------- */
  const schForm = $('#schoolForm');
  if (schForm) {
    schForm.onsubmit = e => {
      e.preventDefault();
      const name = ($('#scName').value || '').trim();
      const phone = ($('#scPhone').value || '').trim();
      const course = $('#scCourse').value;
      const text = `Здравствуйте! Интересует обучение в Natalia Trus Studio:\n— Программа: ${course}\n— Имя: ${name}\n— Телефон: ${phone}\nПодскажите, пожалуйста, ближайшие даты.`;
      reportLead('school', { name, phone, course });
      $('#scDone').hidden = false;
      $('#scTg').href = tgLink(text);
    };
  }

  /* ---------- AI Admin Widget (24/7 Demo trained on real studio facts) ---------- */
  document.body.insertAdjacentHTML('beforeend', `
  <button class="ai-fab" type="button" id="aiFab" aria-label="Открыть чат с ИИ-администратором">
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M4 5h16v11H9l-5 4z"/><path d="M9 10h.01M12 10h.01M15 10h.01"/></svg>
    <i></i>
  </button>
  <section class="ai-win" id="aiWin" aria-label="ИИ-администратор Natalia Trus Studio">
    <header>
      <img src="ph/natalia-hero-s.webp" alt="Natalia Trus Studio">
      <div><b>ИИ-администратор</b><small>Natalia Trus Studio · 24/7 онлайн</small></div>
      <button type="button" id="aiClose" aria-label="Закрыть">×</button>
    </header>
    <div class="ai-log" id="aiLog"></div>
    <div class="ai-qr" id="aiQr"></div>
    <form class="ai-in" id="aiForm">
      <input id="aiInp" placeholder="Спросите про лазер, Morpheus 8, цены…" aria-label="Ваш вопрос">
      <button type="submit" aria-label="Отправить">→</button>
    </form>
  </section>`);

  const aiFab = $('#aiFab'), aiWin = $('#aiWin'), aiLog = $('#aiLog'), aiQr = $('#aiQr'), aiInp = $('#aiInp');
  let aiInit = false;
  const MAIN_QR = ['Лазер 5 сеансов', 'Тест-зона бесплатно', 'Morpheus 8', 'Скидки и акции', 'Записаться', 'Адрес'];

  function aiAdd(html, who) {
    const d = document.createElement('div');
    d.className = 'ai-m ' + who;
    d.innerHTML = html;
    aiLog.appendChild(d);
    aiLog.scrollTop = 1e6;
  }
  function aiSay(html, qrs) {
    aiQr.innerHTML = '';
    setTimeout(() => {
      aiAdd(html, 'bot');
      if (qrs) {
        aiQr.innerHTML = qrs.map(t => `<button type="button">${esc(t)}</button>`).join('');
        $$('button', aiQr).forEach(b => b.onclick = () => aiUser(b.textContent));
      }
    }, 340);
  }
  function aiReply(raw) {
    const t = raw.toLowerCase().replace(/ё/g, 'е');
    if (/5 сеанс|пять сеанс|метод/.test(t)) return aiSay('<b>Метод «5 сеансов»</b> на европейском лазере <b>ENIGMA 2000W</b> (единственная студия в Долгопрудном): после 1-го сеанса уходит 70–90% волос, после 5 сеансов эффект держится 2–3 года.<br>Подмышки — 5 000 ₽, голень — 8 000 ₽, глубокое бикини — 15 000 ₽.<br><b>На первый сеанс действует скидка −50%!</b>', ['Тест-зона бесплатно', 'Записаться', 'Прайс классики']);
    if (/тест|пробн/.test(t)) return aiSay('<b>Тестовая зона 10×10 см — бесплатно</b> (15 мин + консультация). Вы попробуете лазер ENIGMA 2000W на себе, оцените охлаждение и результат через 2 недели. Записать вас?', ['Записаться', 'Лазер 5 сеансов']);
    if (/классик/.test(t)) return aiSay('<b>Лазер классика (ENIGMA 2000W):</b> подмышки — 2 000 ₽, глубокое бикини — 4 000 ₽, голень — 3 000 ₽, ноги полностью — 6 400 ₽. До 12:00 скидка −10%. <a href="prices.html#cat-laser-classic">Весь прайс</a>.', ['Лазер 5 сеансов', 'Записаться']);
    if (/morpheus|морфеус|rf|лифтинг|омолож/.test(t)) return aiSay('<b>Микроигольчатый RF-лифтинг Morpheus 8:</b> лицо + веки — 22 000 ₽, лицо + веки + шея + декольте — 35 000 ₽, шея или декольте — 13 000 ₽. Эффект до 3–4 лет.<br><b>На первую процедуру скидка −20%!</b>', ['Записаться', 'Скидки и акции']);
    if (/тату|перманент|удален|ластик|lastik/.test(t)) return aiSay('Удаляем тату и ПМ неодимовым Q-Switch лазером <b>PERMANENT LASTIK M-PRO</b> в режиме моноимпульс (без ожогов и рубцов) и ремувером. ПМ бровей — 3 000 ₽, пробное удаление тату 1×1 см — 1 500 ₽. <a href="prices.html#cat-tattoo">Все размеры</a>.', ['Записаться', 'Скидки и акции']);
    if (/депил|воск|полимер|мужск/.test(t)) return aiSay('Полимерный воск (жен.): подмышки — 800 ₽, глубокое бикини — 2 500 ₽, голень — 1 900 ₽, ноги полностью — 4 000 ₽. Есть мужская депиляция (спина 3 500 ₽, окантовка бороды 1 500–2 000 ₽). <a href="prices.html#cat-wax-w">Открыть прайс</a>.', ['Записаться', 'Лазер 5 сеансов']);
    if (/космет|чистк|пилинг|фотоомол|мезо|фигур|вакуум/.test(t)) return aiSay('Эстетическая косметология: 8-этапная УЗ-чистка — 4 500 ₽, чистка EVASION — 5 500 ₽, пилинги-биоревитализанты с экзосомами — 6 000 ₽, фотоомоложение лица — 7 000 ₽ (абонемент 3 сеанса — 18 000 ₽). <a href="prices.html#cat-cosmo">Все процедуры</a>.', ['Morpheus 8', 'Записаться']);
    if (/обуч|курс|модел|учит/.test(t)) return aiSay('Обучение у Чемпиона Мира Натальи Трус: базовый «WAX-микс» — 25 000 ₽, скоростные техники полимером ложкой — 17 000–25 000 ₽, «Идеальное бикини за 15 минут» — 8 000 ₽. Также приглашаем моделей (1 000 ₽). <a href="school.html">Подробнее об обучении</a>.', ['Записаться', 'Адрес']);
    if (/сертиф|подар/.test(t)) return aiSay('Подарочный сертификат можно собрать в 3D-конструкторе за минуту — на сумму от 3 000 ₽ или конкретную процедуру (в электронном виде или в фирменном чёрном конверте в студии). <a href="gift.html">Открыть конструктор</a>.', ['Записаться', 'Скидки и акции']);
    if (/скидк|акци|спец|бонус|утром|12/.test(t)) return aiSay('Актуальные привилегии студии:<br>— <b>−50%</b> на первый сеанс лазера «5 сеансов»<br>— <b>−20%</b> на первый сеанс Morpheus 8<br>— <b>−10%</b> на все услуги до 12:00<br>— <b>Бесплатная тест-зона 10×10 см</b>', ['Забрать спецпредложение', 'Записаться']);
    if (/забрать спец/.test(t)) { aiWin.classList.remove('on'); aiFab.classList.remove('hide'); openOffer(true); return; }
    if (/оплат|налич|карт/.test(t)) return aiSay('В студии действует оплата <b>наличными</b>. Есть парковка и Wi-Fi. Подарочные сертификаты можно оформить через администратора.', ['Адрес', 'Записаться']);
    if (/адрес|где|график|час|телефон|контакт/.test(t)) return aiSay(`<b>${D.address}</b> (${D.district}).<br>${D.hoursFull}.<br>Тел.: <a href="${D.telHref}">${D.phone}</a> · <a href="${D.tgChat}" target="_blank" rel="noopener">Telegram @${D.tgUser}</a> · <a href="${D.yaRoute}" target="_blank" rel="noopener">Маршрут на карте</a>`, ['Записаться', 'Скидки и акции']);
    if (/запис|окн|свобод/.test(t)) return aiSay(`Свободные окна и моментальная запись — в <a href="${D.yclients}" target="_blank" rel="noopener">YCLIENTS</a>. Или напишите напрямую администратору в <a href="${D.tgChat}" target="_blank" rel="noopener">Telegram @${D.tgUser}</a>.`, ['Лазер 5 сеансов', 'Тест-зона бесплатно', 'Адрес']);
    return aiSay('Подскажу по лазеру ENIGMA 2000W («5 сеансов» и классика), Morpheus 8, депиляции, удалению тату, косметологии, обучению и сертификатам. Что вас интересует?', MAIN_QR);
  }
  function aiUser(text) {
    aiAdd(esc(text), 'me');
    aiReply(text);
  }
  function openAi() {
    aiWin.classList.add('on');
    aiFab.classList.add('hide');
    if (!aiInit) {
      aiInit = true;
      aiSay('Здравствуйте! Я ИИ-администратор <b>Natalia Trus Studio</b> (Долгопрудный). Отвечу на любые вопросы 24/7, рассчитаю скидку и помогу записаться в YCLIENTS.', MAIN_QR);
    }
    setTimeout(() => aiInp.focus(), 200);
  }
  aiFab.onclick = openAi;
  $('#aiClose').onclick = () => { aiWin.classList.remove('on'); aiFab.classList.remove('hide'); };
  $$('[data-open-ai]').forEach(b => b.onclick = e => { e.preventDefault(); openAi(); });
  $('#aiForm').onsubmit = e => {
    e.preventDefault();
    const v = aiInp.value.trim();
    if (!v) return;
    aiInp.value = '';
    aiUser(v);
  };
})();
