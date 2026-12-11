/* ==========================================================================
   NATALIA TRUS STUDIO — Clinical Haute Couture Interactive Engine
   Zero dependencies · Verified data only · Dual-Audience UX · High-Conversion
   ========================================================================== */
(function () {
  'use strict';

  var NT = window.NT || {};
  var ROOT = document.body.getAttribute('data-root') || '';
  var PAGE = document.body.getAttribute('data-page') || 'home';
  var fmt = function (n) { return Math.round(n).toLocaleString('ru-RU') + '\u00a0₽'; };
  var tgHref = function (msg) {
    return 'https://t.me/' + (NT.tgUser || 'trusnatalya') + '?text=' + encodeURIComponent(msg);
  };

  function sendAdminHook(payload) {
    if (!NT.apiUrl) return;
    try {
      var body = JSON.stringify(Object.assign({
        page_url: location.href,
        timestamp: new Date().toISOString()
      }, payload));
      if (navigator.sendBeacon) {
        navigator.sendBeacon(NT.apiUrl, new Blob([body], { type: 'application/json' }));
      } else {
        fetch(NT.apiUrl, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: body, keepalive: true }).catch(function () {});
      }
    } catch (e) {}
  }

  /* ------------------------------------------------------------------------
     1. BRAND MARK SVG & SHARED SHELL (HEADER, MOBILE DRAWER, MBAR, FOOTER)
     ------------------------------------------------------------------------ */
  var BRAND_SVG =
    '<svg class="brand-mark" viewBox="0 0 36 36" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<path d="M18 4C14.5 10.5 14.5 18 18 25C21.5 18 21.5 10.5 18 4Z"/>' +
    '<path d="M18 25C11.5 22 7.5 16.5 6.5 10.5C11.5 12.5 15 17 18 25Z"/>' +
    '<path d="M18 25C24.5 22 28.5 16.5 29.5 10.5C24.5 12.5 21 17 18 25Z"/>' +
    '<path d="M6 29.5C11 27.5 25 27.5 30 29.5"/>' +
    '</svg>';

  function getMskStatus() {
    try {
      var now = new Date();
      var parts = new Intl.DateTimeFormat('en-GB', {
        timeZone: 'Europe/Moscow',
        weekday: 'short',
        hour: '2-digit',
        minute: '2-digit',
        hour12: false
      }).formatToParts(now);
      var map = {};
      parts.forEach(function (p) { map[p.type] = p.value; });
      var h = parseInt(map.hour, 10);
      var wd = map.weekday;
      var isWeekend = (wd === 'Sat' || wd === 'Sun');
      if (!isWeekend && h >= 9 && h < 22) {
        return { open: true, text: 'Открыто · до 22:00' };
      }
      if (isWeekend) {
        return { open: h >= 9 && h < 22, text: 'Выходные · по записи' };
      }
      if (wd === 'Fri' && h >= 22) {
        return { open: false, text: 'Выходные · по записи' };
      }
      return { open: false, text: 'Откроемся в 09:00' };
    } catch (e) {
      return { open: true, text: 'Пн–Пт 09:00–22:00' };
    }
  }

  var navItems = [
    { id: 'home',     label: 'Главная',     href: 'index.html' },
    { id: 'prices',   label: 'Прайс',       href: 'prices.html' },
    { id: 'laser',    label: 'Аппараты',    href: 'laser.html' },
    { id: 'gift',     label: 'Сертификаты', href: 'gift.html' },
    { id: 'school',   label: 'Школа',       href: 'school.html' },
    { id: 'contacts', label: 'Контакты',    href: 'contacts.html' }
  ];

  function injectShell() {
    var st = getMskStatus();
    var isNoir = document.documentElement.getAttribute('data-theme') === 'noir';
    var themeIcon = isNoir ? '☀' : '☾';
    var themeTitle = isNoir ? 'Переключить на светлый алебастр' : 'Переключить на тёмный бархат';

    var navHtml =
      '<button type="button" class="nav-trigger" id="megaTrigger" aria-expanded="false" aria-controls="megaMenu">Направления <span class="nav-caret" aria-hidden="true">▾</span></button>' +
      '<a href="' + (PAGE === 'home' ? '#enigma-lab' : 'laser.html') + '"' + (PAGE === 'laser' ? ' class="is-active"' : '') + '>Лазер&nbsp;5</a>' +
      '<a href="' + (PAGE === 'home' ? '#protocol-quiz' : 'index.html#protocol-quiz') + '">Подбор</a>' +
      '<a href="prices.html"' + (PAGE === 'prices' ? ' class="is-active"' : '') + '>Прайс</a>' +
      '<a href="gift.html"' + (PAGE === 'gift' ? ' class="is-active"' : '') + '>Сертификаты</a>' +
      '<a href="contacts.html"' + (PAGE === 'contacts' ? ' class="is-active"' : '') + '>Контакты</a>';

    var megaHtml =
      '<div class="mega-menu" id="megaMenu" aria-hidden="true">' +
        '<div class="mega-grid">' +
          '<div>' +
            '<span class="mega-col-title">Направления и&nbsp;актуальные цены</span>' +
            '<div class="mega-list">' +
              '<a class="mega-item" href="prices.html#cat-laser5" data-mp-img="' + ROOT + 'ph/laser-enigma.webp" data-mp-title="ENIGMA 2000W · 5 сеансов" data-mp-tag="−50% 1-й визит"><span><b>ENIGMA 2000W · «5&nbsp;сеансов»</b><small>Единственный в&nbsp;Долгопрудном · 70–90% после 1-го визита</small></span><span class="mega-item-r tnum">от&nbsp;2&nbsp;000&nbsp;₽<span class="mega-badge">−50%</span></span></a>' +
              '<a class="mega-item" href="prices.html#cat-laser-classic" data-mp-img="' + ROOT + 'ph/studio-mirror.webp" data-mp-title="Классическая ЛЭ ENIGMA" data-mp-tag="До 12:00 −10%"><span><b>Классическая ЛЭ ENIGMA</b><small>Мужской прайс +20% · утренние окна</small></span><span class="mega-item-r tnum">от&nbsp;2&nbsp;000&nbsp;₽<span class="mega-badge">−10%</span></span></a>' +
              '<a class="mega-item" href="prices.html#cat-morpheus" data-mp-img="' + ROOT + 'ph/cosmo-isov.webp" data-mp-title="RF-лифтинг Morpheus 8" data-mp-tag="Эффект 3–4 года"><span><b>Morpheus&nbsp;8 · RF-лифтинг</b><small>Шея/декольте от&nbsp;10&nbsp;400&nbsp;₽ · лицо + веки 17&nbsp;600&nbsp;₽</small></span><span class="mega-item-r tnum">от&nbsp;10&nbsp;400&nbsp;₽<span class="mega-badge">−20%</span></span></a>' +
              '<a class="mega-item" href="prices.html#cat-tattoo" data-mp-img="' + ROOT + 'ph/steril-zone.webp" data-mp-title="PERMANENT LASTIK M-PRO" data-mp-tag="Без рубцов"><span><b>PERMANENT LASTIK M-PRO</b><small>Удаление ПМ и&nbsp;тату в&nbsp;режиме моноимпульс</small></span><span class="mega-item-r tnum">от&nbsp;1&nbsp;500&nbsp;₽<span class="mega-badge">−20%</span></span></a>' +
              '<a class="mega-item" href="prices.html#cat-wax-w" data-mp-img="' + ROOT + 'ph/wax-stand.webp" data-mp-title="Полимерная депиляция" data-mp-tag="Чемпион Мира"><span><b>Полимерная депиляция</b><small>От&nbsp;Чемпиона Мира · жен. и&nbsp;муж. прайс</small></span><span class="mega-item-r tnum">от&nbsp;700&nbsp;₽<span class="mega-badge">−10%</span></span></a>' +
              '<a class="mega-item" href="prices.html#cat-cosmo" data-mp-img="' + ROOT + 'ph/proc-mask.webp" data-mp-title="Эстетическая косметология" data-mp-tag="EVASION · ISOV"><span><b>Эстетическая косметология</b><small>УЗ-чистка 8&nbsp;этапов · EVASION · экзосомы · фотоомоложение</small></span><span class="mega-item-r tnum">от&nbsp;4&nbsp;500&nbsp;₽</span></a>' +
              '<a class="mega-item" href="school.html" data-mp-img="' + ROOT + 'ph/studio-diplomas.webp" data-mp-title="Школа Натальи Трус" data-mp-tag="Модели 1 000 ₽"><span><b>Школа Натальи Трус</b><small>Курсы WAX-микс, бикини 15&nbsp;мин · модели 1&nbsp;000&nbsp;₽</small></span><span class="mega-item-r tnum">от&nbsp;8&nbsp;000&nbsp;₽</span></a>' +
            '</div>' +
          '</div>' +
          '<div class="mega-spot">' +
            '<span class="mega-col-title">Превью направления · Без&nbsp;риска</span>' +
            '<div class="mega-preview">' +
              '<img id="megaPreviewImg" src="' + ROOT + 'ph/laser-enigma.webp" style="object-position:78% 18%;transform:scale(1.22);transform-origin:82% 18%" alt="Аппарат ENIGMA 2000W в студии">' +
              '<div class="mega-preview-grad"></div>' +
              '<div class="mega-preview-cap"><b id="megaPreviewTitle">ENIGMA 2000W · 5 сеансов</b><span id="megaPreviewTag">−50% 1-й визит</span></div>' +
            '</div>' +
            '<button type="button" class="mega-card dark" data-open-book="new">' +
              '<b>Бесплатный тест 10×10&nbsp;см · 0&nbsp;₽</b>' +
              '<p>15&nbsp;минут на&nbsp;ENIGMA&nbsp;2000W + консультация специалиста. Проверьте ощущения на&nbsp;коже до&nbsp;курса.</p>' +
              '<span class="go">Записаться за 0 ₽ →</span>' +
            '</button>' +
            '<a class="mega-card" href="' + (PAGE === 'home' ? '#protocol-quiz' : 'index.html#protocol-quiz') + '">' +
              '<b>Подбор ухода за&nbsp;30&nbsp;секунд</b>' +
              '<p>3&nbsp;вопроса → точная процедура и&nbsp;личная скидка до&nbsp;−50%.</p>' +
              '<span class="go">Запустить подбор →</span>' +
            '</a>' +
          '</div>' +
          '<div class="mega-reg">' +
            '<span class="mega-col-title" style="margin-bottom:4px">Постоянным клиентам</span>' +
            '<a class="btn btn-primary btn-sm" href="' + NT.yclients + '" target="_blank" rel="noopener">Онлайн-запись YCLIENTS</a>' +
            '<div class="mega-reg-links">' +
              '<a href="prices.html"><span>Полный прайс-лист (100+ услуг)</span><span>→</span></a>' +
              '<a href="gift.html"><span>3D-ателье сертификатов</span><span>→</span></a>' +
              '<a href="' + NT.tgChat + '" target="_blank" rel="noopener"><span>Telegram @trusnatalya</span><span>→</span></a>' +
              '<a href="about.html"><span>Команда и&nbsp;стерилизация</span><span>→</span></a>' +
            '</div>' +
            '<div style="font-size:12px;color:var(--ink-muted);line-height:1.48">' +
              '<a class="tnum" href="' + NT.telHref + '" style="font-weight:600;color:var(--ink);display:block;margin-bottom:4px">' + NT.phone + '</a>' +
              'Первомайская&nbsp;ул.,&nbsp;17 · Пн–Пт 09:00–22:00<br>Оплата в&nbsp;студии — наличными' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</div>';

    var drawerNavHtml = navItems.map(function (n, idx) {
      return '<a href="' + n.href + '"><b>' + n.label + '</b><span>0' + (idx + 1) + '</span></a>';
    }).join('') + '<a href="about.html"><b>О студии и команде</b><span>07</span></a>';

    var headerHtml =
      '<a class="skip-link" href="#main">Перейти к содержанию</a>' +
      '<div class="mega-scrim" id="megaScrim" aria-hidden="true"></div>' +
      '<header class="site-header" id="siteHeader">' +
        '<div class="hdr-shell" data-specular>' +
          '<a class="brand" href="index.html" aria-label="Natalia Trus Studio — на главную">' +
            BRAND_SVG +
            '<span class="brand-text">' +
              '<span class="brand-name">Natalia Trus</span>' +
              '<span class="brand-sub">Studio <span class="brand-sub-city">· Долгопрудный</span></span>' +
            '</span>' +
          '</a>' +
          '<nav class="hdr-nav" aria-label="Основная навигация">' + navHtml + '</nav>' +
          '<div class="hdr-right">' +
            '<span class="live-status" title="Текущий статус по Москве"><i class="live-dot"' + (st.open ? '' : ' style="background:var(--accent)"') + '></i>' + st.text + '</span>' +
            '<a class="hdr-tel tnum" href="' + NT.telHref + '">' + NT.phone + '</a>' +
            '<button type="button" class="theme-pill" id="themeToggle" title="' + themeTitle + '" aria-label="' + themeTitle + '">' + themeIcon + '</button>' +
            '<button type="button" class="btn btn-primary hdr-cta" data-magnetic data-open-book="new">Записаться</button>' +
            '<button type="button" class="burger-btn" id="burgerBtn" aria-expanded="false" aria-controls="navDrawer" aria-label="Открыть меню"><span></span><span></span></button>' +
          '</div>' +
          '<div class="hdr-progress-wrap" aria-hidden="true"><span data-scroll-progress></span></div>' +
          megaHtml +
        '</div>' +
      '</header>' +
      '<div class="nav-drawer" id="navDrawer" aria-hidden="true">' +
        '<div class="nav-drawer-top">' +
          '<span class="brand">' + BRAND_SVG + '<span class="brand-text"><span class="brand-name">Natalia Trus</span><span class="brand-sub">Первомайская, 17 · 5,0 ★</span></span></span>' +
          '<button type="button" class="nav-drawer-close" id="drawerClose" aria-label="Закрыть меню">✕</button>' +
        '</div>' +
        '<nav class="nav-drawer-links" aria-label="Мобильное меню">' + drawerNavHtml + '</nav>' +
        '<div class="nav-drawer-foot">' +
          '<div class="micro" style="color:var(--ink-muted)">' + st.text + ' · Оплата наличными</div>' +
          '<div class="nav-drawer-actions">' +
            '<a class="btn btn-line btn-sm" href="' + NT.telHref + '">Позвонить</a>' +
            '<a class="btn btn-primary btn-sm" href="' + NT.yclients + '" target="_blank" rel="noopener">Запись YCLIENTS</a>' +
          '</div>' +
        '</div>' +
      '</div>';

    document.body.insertAdjacentHTML('afterbegin', headerHtml);

    var footerHtml =
      '<footer class="site-footer">' +
        '<div class="wrap">' +
          '<div class="footer-wordmark">Natalia Trus</div>' +
          '<div class="footer-cols">' +
            '<div class="footer-col">' +
              '<h4>Направления</h4>' +
              '<div class="footer-links">' +
                '<a href="laser.html">ENIGMA 2000W · Метод «5&nbsp;сеансов»</a>' +
                '<a href="prices.html#cat-morpheus">RF-лифтинг Morpheus&nbsp;8 (−20%)</a>' +
                '<a href="prices.html#cat-wax-w">Полимерная депиляция · Чемпион Мира</a>' +
                '<a href="prices.html#cat-tattoo">Удаление тату и&nbsp;ПМ · LASTIK M-PRO</a>' +
                '<a href="prices.html#cat-cosmo">Эстетическая косметология</a>' +
                '<a href="gift.html">3D-ателье подарочных сертификатов</a>' +
              '</div>' +
            '</div>' +
            '<div class="footer-col">' +
              '<h4>Студия в&nbsp;Долгопрудном</h4>' +
              '<div class="footer-links">' +
                '<span>г.&nbsp;Долгопрудный, Первомайская&nbsp;ул.,&nbsp;17</span>' +
                '<span>мкр.&nbsp;Старый Город · 249&nbsp;м от&nbsp;ост.&nbsp;«Нарсуд»</span>' +
                '<span>Пн–Пт 09:00–22:00 · выходные по&nbsp;записи в&nbsp;YCLIENTS</span>' +
                '<span>Парковка · Wi-Fi · Оплата наличными</span>' +
                '<a href="contacts.html" style="color:var(--accent);font-weight:500">Карта и&nbsp;как&nbsp;добраться →</a>' +
              '</div>' +
            '</div>' +
            '<div class="footer-col">' +
              '<h4>Связь и&nbsp;запись</h4>' +
              '<div class="footer-links">' +
                '<a class="tnum" href="' + NT.telHref + '" style="font-weight:500;color:var(--ink)">' + NT.phone + '</a>' +
                '<a href="' + NT.yclients + '" target="_blank" rel="noopener">Онлайн-запись YCLIENTS →</a>' +
                '<a href="' + NT.tgChat + '" target="_blank" rel="noopener">Telegram администратора @trusnatalya</a>' +
                '<a href="' + NT.tgChannel + '" target="_blank" rel="noopener">Telegram-канал студии</a>' +
                '<a href="' + NT.yaUrl + '" target="_blank" rel="noopener">Яндекс Карты · 5,0&nbsp;★ (56&nbsp;отзывов)</a>' +
                '<a href="' + NT.vk + '" target="_blank" rel="noopener">Сообщество ВКонтакте</a>' +
                '<a href="' + (isNoir ? '../index.html' : 'v2/index.html') + '" style="color:var(--accent)">' + (isNoir ? 'Открыть светлую тему (Алебастр) →' : 'Открыть тёмную тему (Нуар) →') + '</a>' +
              '</div>' +
            '</div>' +
          '</div>' +
          '<div class="med-bar">Имеются противопоказания. Необходима консультация специалиста.</div>' +
          '<div class="footer-bottom">' +
            '<span>© 2026 Natalia Trus Studio · Долгопрудный · Рейтинг 5,0 ★ (56 отзывов · «Хорошее место 2026»)</span>' +
            '<span><a href="about.html">О студии</a> · <a href="school.html">Школа</a> · <a href="prices.html">Полный прайс</a></span>' +
          '</div>' +
        '</div>' +
      '</footer>' +
      /* Mobile Sticky Bottom Action Bar (includes AI Concierge cleanly — zero floating overlap!) */
      '<nav class="m-bar" aria-label="Быстрые действия">' +
        '<div class="m-bar-grid">' +
          '<a class="m-bar-btn" href="' + (PAGE === 'home' ? '#visit-builder' : 'prices.html') + '">Прайс</a>' +
          '<button type="button" class="m-bar-btn" data-open-ai>Чат 24/7</button>' +
          '<button type="button" class="m-bar-btn main" data-open-book="new">Записаться</button>' +
        '</div>' +
      '</nav>';

    document.body.insertAdjacentHTML('beforeend', footerHtml);

    /* Global Overlays: Backdrop, Quick-Booking Drawer, 5s Offer Modal, 24/7 AI Admin, Lightbox */
    var overlaysHtml =
      '<div class="backdrop" id="ntBackdrop" aria-hidden="true"></div>' +

      /* Dual-Tab Quick Booking Slide-Over Drawer */
      '<aside class="book-drawer" id="bookDrawer" aria-hidden="true" aria-label="Быстрая запись">' +
        '<div class="drawer-hd">' +
          '<div><span class="micro">Natalia Trus Studio</span><h3 class="h3" style="margin-top:4px">Запись в&nbsp;студию</h3></div>' +
          '<button type="button" class="drawer-close" data-close-overlays aria-label="Закрыть">✕</button>' +
        '</div>' +
        '<div class="drawer-tabs" role="tablist">' +
          '<button type="button" class="drawer-tab on" data-btab="new" role="tab" aria-selected="true">Я впервые</button>' +
          '<button type="button" class="drawer-tab" data-btab="reg" role="tab" aria-selected="false">Я уже была у&nbsp;вас</button>' +
        '</div>' +
        '<div class="drawer-pane on" data-bpane="new">' +
          '<p style="font-size:13.5px;color:var(--ink-muted)">Выберите безрисковый формат знакомства — закрепим условие в&nbsp;Telegram без&nbsp;предоплаты:</p>' +
          '<button type="button" class="offer-opt on" data-boffer="test">' +
            '<span class="offer-opt-top"><b>Тест-зона ENIGMA 10×10&nbsp;см</b><span>0&nbsp;₽</span></span>' +
            '<small>15&nbsp;минут + консультация. Проверьте ощущения и&nbsp;мощность аппарата бесплатно.</small>' +
          '</button>' +
          '<button type="button" class="offer-opt" data-boffer="enigma50">' +
            '<span class="offer-opt-top"><b>ENIGMA «5&nbsp;сеансов» · 1-й визит</b><span>−50%</span></span>' +
            '<small>Подмышки 2&nbsp;500&nbsp;₽ · Лицо 3&nbsp;000&nbsp;₽ · Голень 4&nbsp;000&nbsp;₽ · Гл.&nbsp;бикини 7&nbsp;500&nbsp;₽.</small>' +
          '</button>' +
          '<button type="button" class="offer-opt" data-boffer="morpheus20">' +
            '<span class="offer-opt-top"><b>RF-лифтинг Morpheus&nbsp;8 · 1-й визит</b><span>−20%</span></span>' +
            '<small>Шея/декольте от&nbsp;10&nbsp;400&nbsp;₽ · Лицо + веки 17&nbsp;600&nbsp;₽ (вместо 22&nbsp;000&nbsp;₽).</small>' +
          '</button>' +
          '<button type="button" class="offer-opt" data-boffer="lastik20">' +
            '<span class="offer-opt-top"><b>Удаление ПМ / тату LASTIK M-PRO</b><span>−20%</span></span>' +
            '<small>ПМ бровей 2&nbsp;400&nbsp;₽ на&nbsp;1-й сеанс (вместо 3&nbsp;000&nbsp;₽) · проба тату 1×1&nbsp;см — 1&nbsp;500&nbsp;₽.</small>' +
          '</button>' +
          '<div class="field" style="margin-top:4px"><label for="bdName">Ваше имя (необязательно)</label><input class="nt-input" id="bdName" placeholder="Анна"></div>' +
          '<a class="btn btn-primary" id="bdTgBtn" href="' + NT.tgChat + '" target="_blank" rel="noopener">Закрепить в&nbsp;Telegram @trusnatalya</a>' +
          '<a class="btn btn-line" href="' + NT.yclients + '" target="_blank" rel="noopener">Выбрать время сразу в&nbsp;YCLIENTS</a>' +
          '<a class="tnum" style="text-align:center;font-size:13px;color:var(--ink-muted);padding:4px" href="' + NT.telHref + '">Или позвоните: <b style="color:var(--ink)">' + NT.phone + '</b></a>' +
        '</div>' +
        '<div class="drawer-pane" data-bpane="reg">' +
          '<p style="font-size:13.5px;color:var(--ink-muted)">Быстрый переход в&nbsp;онлайн-расписание студии или&nbsp;к&nbsp;вашему мастеру:</p>' +
          '<a class="btn btn-primary" href="' + NT.yclients + '" target="_blank" rel="noopener">Открыть расписание YCLIENTS</a>' +
          '<a class="offer-opt" href="' + NT.yclients + '" target="_blank" rel="noopener">' +
            '<span class="offer-opt-top"><b>Наталья Трус</b><span>41&nbsp;отзыв ★</span></span>' +
            '<small>Основатель · Чемпион Мира по&nbsp;депиляции · ENIGMA 2000W · Morpheus&nbsp;8</small>' +
          '</a>' +
          '<a class="offer-opt" href="' + NT.yclients + '" target="_blank" rel="noopener">' +
            '<span class="offer-opt-top"><b>Александра Трус</b><span>Косметик-эстетист</span></span>' +
            '<small>ENIGMA 2000W · Эстетическая косметология · Архитектура бровей</small>' +
          '</a>' +
          '<a class="btn btn-line" href="' + NT.tgChat + '" target="_blank" rel="noopener">Написать администратору @trusnatalya</a>' +
          '<a class="btn btn-line tnum" href="' + NT.telHref + '">Позвонить ' + NT.phone + '</a>' +
        '</div>' +
        '<div class="cash-notice" style="margin-top:auto">Пн–Пт 09:00–22:00 (выходные по&nbsp;записи) · Оплата наличными. Имеются противопоказания, необходима консультация специалиста.</div>' +
      '</aside>' +

      /* Smart 5-Second Special Offer Modal */
      '<div class="offer-modal" id="offerModal" role="dialog" aria-modal="true" aria-hidden="true" aria-labelledby="offerModalTitle">' +
        '<div class="drawer-hd" style="padding-bottom:12px">' +
          '<div><span class="micro">Спецпредложение 1-го визита</span><h3 class="h3" id="offerModalTitle" style="margin-top:4px">Начните без&nbsp;риска — выберите условие</h3></div>' +
          '<button type="button" class="drawer-close" data-close-overlays aria-label="Закрыть">✕</button>' +
        '</div>' +
        '<p style="font-size:13.5px;color:var(--ink-muted)">Закрепим скидку за&nbsp;вами в&nbsp;Telegram без&nbsp;предоплаты. Вы&nbsp;ничем не&nbsp;рискуете.</p>' +
        '<div style="display:grid;gap:8px" id="omChoices">' +
          '<button type="button" class="offer-opt on" data-om="test">' +
            '<span class="offer-opt-top"><b>Тестовая зона ENIGMA 10×10&nbsp;см</b><span>0&nbsp;₽</span></span>' +
            '<small>15&nbsp;минут + консультация · проверьте ощущения и&nbsp;охлаждение бесплатно</small>' +
          '</button>' +
          '<div class="offer-opt" data-om="enigma50" tabindex="0">' +
            '<span class="offer-opt-top"><b>ENIGMA «5&nbsp;сеансов» — скидка −50%</b><span>от&nbsp;2&nbsp;000&nbsp;₽</span></span>' +
            '<small>Выберите зону для&nbsp;расчёта первого визита:</small>' +
            '<div class="zone-chips" id="omEnigmaZones">' +
              '<button type="button" class="zone-chip on" data-z="Подмышки" data-p="2 500" data-r="5 000">Подмышки 2&nbsp;500&nbsp;₽</button>' +
              '<button type="button" class="zone-chip" data-z="Лицо полностью" data-p="3 000" data-r="6 000">Лицо 3&nbsp;000&nbsp;₽</button>' +
              '<button type="button" class="zone-chip" data-z="Голень" data-p="4 000" data-r="8 000">Голень 4&nbsp;000&nbsp;₽</button>' +
              '<button type="button" class="zone-chip" data-z="Руки полностью" data-p="6 500" data-r="13 000">Руки 6&nbsp;500&nbsp;₽</button>' +
              '<button type="button" class="zone-chip" data-z="Глубокое бикини" data-p="7 500" data-r="15 000">Бикини 7&nbsp;500&nbsp;₽</button>' +
            '</div>' +
          '</div>' +
          '<div class="offer-opt" data-om="morpheus20" tabindex="0">' +
            '<span class="offer-opt-top"><b>RF-лифтинг Morpheus&nbsp;8 — скидка −20%</b><span>от&nbsp;10&nbsp;400&nbsp;₽</span></span>' +
            '<div class="zone-chips" id="omMorphZones">' +
              '<button type="button" class="zone-chip on" data-z="Лицо + веки" data-p="17 600" data-r="22 000">Лицо + веки 17&nbsp;600&nbsp;₽</button>' +
              '<button type="button" class="zone-chip" data-z="Шея + декольте" data-p="17 600" data-r="22 000">Шея + декольте 17&nbsp;600&nbsp;₽</button>' +
              '<button type="button" class="zone-chip" data-z="Лицо + веки + шея + декольте" data-p="28 000" data-r="35 000">Комплекс 28&nbsp;000&nbsp;₽</button>' +
            '</div>' +
          '</div>' +
        '</div>' +
        '<div class="field"><label for="omName">Ваше имя (необязательно)</label><input class="nt-input" id="omName" placeholder="Екатерина"></div>' +
        '<div style="display:grid;gap:8px">' +
          '<a class="btn btn-primary" id="omSubmit" href="' + NT.tgChat + '" target="_blank" rel="noopener">Зафиксировать условие в&nbsp;Telegram</a>' +
          '<a style="text-align:center;font-size:13px;color:var(--ink-muted);padding:4px" href="' + NT.yclients + '" target="_blank" rel="noopener">Выбрать время в&nbsp;YCLIENTS →</a>' +
          '<a class="tnum" style="text-align:center;font-size:12.5px;color:var(--ink-muted)" href="' + NT.telHref + '">Или позвоните: <b style="color:var(--ink)">' + NT.phone + '</b></a>' +
        '</div>' +
        '<div style="font-size:11px;color:var(--ink-subtle);line-height:1.45">Оплата в&nbsp;студии — наличными. Имеются противопоказания. Необходима консультация специалиста.</div>' +
      '</div>' +

      /* 24/7 AI Admin Concierge */
      '<button type="button" class="ai-fab" id="aiFab" aria-expanded="false" aria-controls="aiPanel">' +
        '<i class="live-dot"></i><span>Администратор 24/7</span>' +
      '</button>' +
      '<section class="ai-panel" id="aiPanel" aria-hidden="true" aria-label="ИИ-администратор Natalia Trus Studio">' +
        '<div class="ai-hd">' +
          '<div><b style="font-size:14px">Администратор 24/7</b><div style="font-family:var(--font-mono);font-size:10px;color:var(--ink-subtle)">NATALIA TRUS STUDIO · ОНЛАЙН</div></div>' +
          '<button type="button" class="drawer-close" id="aiClose" style="width:34px;height:34px" aria-label="Свернуть чат">✕</button>' +
        '</div>' +
        '<div class="ai-log" id="aiLog"></div>' +
        '<div class="ai-quick" id="aiQuick">' +
          '<button type="button" class="ai-qbtn" data-q="Тест ENIGMA 10×10 за 0 ₽">Тест 10×10 за 0 ₽</button>' +
          '<button type="button" class="ai-qbtn" data-q="Больно ли и как готовиться?">Боль и подготовка</button>' +
          '<button type="button" class="ai-qbtn" data-q="Цены Morpheus 8 и акции">Morpheus 8</button>' +
          '<button type="button" class="ai-qbtn" data-q="Адрес, парковка и оплата">Адрес и оплата</button>' +
        '</div>' +
        '<form class="ai-form" id="aiForm">' +
          '<input id="aiInput" placeholder="Спросите про цены, лазер, подготовку..." autocomplete="off">' +
          '<button type="submit">→</button>' +
        '</form>' +
      '</section>' +

      /* Lightbox */
      '<div class="lb" id="ntLb" aria-hidden="true">' +
        '<button type="button" class="lb-close" id="ntLbClose" aria-label="Закрыть фото">✕</button>' +
        '<figure class="lb-fig"><img id="ntLbImg" src="data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'1\' height=\'1\'/%3E" alt=""><figcaption class="lb-cap" id="ntLbCap"></figcaption></figure>' +
      '</div>';

    document.body.insertAdjacentHTML('beforeend', overlaysHtml);
  }

  /* ------------------------------------------------------------------------
     2. OVERLAYS, THEME SWITCHER & MOBILE DRAWER LOGIC
     ------------------------------------------------------------------------ */
  var userEngaged = false;
  function markEngaged() { userEngaged = true; }

  function initShellBehavior() {
    var burger = document.getElementById('burgerBtn');
    var navDrawer = document.getElementById('navDrawer');
    var drawerClose = document.getElementById('drawerClose');
    var mainEl = document.getElementById('main');

    function setNavDrawer(open) {
      if (!navDrawer) return;
      navDrawer.classList.toggle('open', open);
      navDrawer.setAttribute('aria-hidden', String(!open));
      if (burger) burger.setAttribute('aria-expanded', String(open));
      document.body.style.overflow = open ? 'hidden' : '';
      if (mainEl) {
        if (open) mainEl.setAttribute('inert', '');
        else mainEl.removeAttribute('inert');
      }
    }
    if (burger) burger.addEventListener('click', function () { setNavDrawer(!navDrawer.classList.contains('open')); });
    if (drawerClose) drawerClose.addEventListener('click', function () { setNavDrawer(false); });
    if (navDrawer) {
      navDrawer.querySelectorAll('a').forEach(function (a) {
        a.addEventListener('click', function () { setNavDrawer(false); });
      });
    }

    /* Mega-Menu Hover + Click Intent + Scrim Backdrop */
    var megaTrg = document.getElementById('megaTrigger');
    var megaMenu = document.getElementById('megaMenu');
    var megaScrim = document.getElementById('megaScrim');
    var megaTimer = 0;
    function setMega(open) {
      if (!megaTrg || !megaMenu) return;
      clearTimeout(megaTimer);
      megaMenu.classList.toggle('open', open);
      megaMenu.setAttribute('aria-hidden', String(!open));
      megaTrg.setAttribute('aria-expanded', String(open));
      if (megaScrim) megaScrim.classList.toggle('open', open);
    }
    if (megaScrim) megaScrim.addEventListener('click', function () { setMega(false); });
    if (megaTrg && megaMenu) {
      var megaOpenedAt = 0;
      megaTrg.addEventListener('mouseenter', function () {
        if (window.innerWidth > 1040 && !megaMenu.classList.contains('open')) {
          megaOpenedAt = Date.now();
          setMega(true);
        }
      });
      megaTrg.addEventListener('click', function () {
        if (megaMenu.classList.contains('open') && Date.now() - megaOpenedAt < 500) return;
        setMega(!megaMenu.classList.contains('open'));
      });
      megaTrg.addEventListener('mouseleave', function () { megaTimer = setTimeout(function () { setMega(false); }, 220); });
      megaMenu.addEventListener('mouseenter', function () { clearTimeout(megaTimer); });
      megaMenu.addEventListener('mouseleave', function () { megaTimer = setTimeout(function () { setMega(false); }, 220); });
      megaMenu.querySelectorAll('a, button').forEach(function (el) {
        el.addEventListener('click', function () { setMega(false); });
      });
      var mpImg = document.getElementById('megaPreviewImg');
      var mpTitle = document.getElementById('megaPreviewTitle');
      var mpTag = document.getElementById('megaPreviewTag');
      megaMenu.querySelectorAll('.mega-item[data-mp-img]').forEach(function (item) {
        item.addEventListener('mouseenter', function () {
          var src = item.getAttribute('data-mp-img');
          if (mpImg && src) {
            mpImg.src = src;
            var isEnig = src.indexOf('laser-enigma') !== -1;
            mpImg.style.objectPosition = isEnig ? '78% 18%' : '50% 28%';
            mpImg.style.transform = isEnig ? 'scale(1.22)' : 'scale(1)';
            mpImg.style.transformOrigin = isEnig ? '82% 18%' : '50% 50%';
          }
          if (mpTitle) mpTitle.textContent = item.getAttribute('data-mp-title') || '';
          if (mpTag) mpTag.textContent = item.getAttribute('data-mp-tag') || '';
        });
      });
      document.addEventListener('click', function (e) {
        if (!e.target.closest('#megaMenu') && !e.target.closest('#megaTrigger')) setMega(false);
      });
    }

    /* Theme Toggle (syncs title & aria-label!) */
    var themeBtn = document.getElementById('themeToggle');
    if (themeBtn) {
      themeBtn.addEventListener('click', function () {
        var cur = document.documentElement.getAttribute('data-theme') === 'noir' ? 'noir' : 'alabaster';
        var next = cur === 'noir' ? 'alabaster' : 'noir';
        document.documentElement.setAttribute('data-theme', next);
        themeBtn.textContent = next === 'noir' ? '☀' : '☾';
        var lbl = next === 'noir' ? 'Переключить на светлый алебастр' : 'Переключить на тёмный бархат';
        themeBtn.title = lbl;
        themeBtn.setAttribute('aria-label', lbl);
        try { localStorage.setItem('nt_theme_pref', next); } catch (e) {}
      });
    }

    /* Backdrop, Quick-Booking Drawer & Special Offer Modal */
    var backdrop = document.getElementById('ntBackdrop');
    var bookDrawer = document.getElementById('bookDrawer');
    var offerModal = document.getElementById('offerModal');

    function closeAllOverlays() {
      if (backdrop) backdrop.classList.remove('open');
      if (bookDrawer) { bookDrawer.classList.remove('open'); bookDrawer.setAttribute('aria-hidden', 'true'); }
      if (offerModal) { offerModal.classList.remove('open'); offerModal.setAttribute('aria-hidden', 'true'); }
      var aiP = document.getElementById('aiPanel');
      var aiF = document.getElementById('aiFab');
      if (aiP) { aiP.classList.remove('open'); aiP.setAttribute('aria-hidden', 'true'); }
      if (aiF) aiF.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    }

    function openBookDrawer(tab) {
      markEngaged();
      closeAllOverlays();
      if (backdrop) backdrop.classList.add('open');
      if (bookDrawer) { bookDrawer.classList.add('open'); bookDrawer.setAttribute('aria-hidden', 'false'); }
      if (tab) switchBookTab(tab);
      document.body.style.overflow = 'hidden';
    }

    function openOfferModal() {
      closeAllOverlays();
      if (backdrop) backdrop.classList.add('open');
      if (offerModal) { offerModal.classList.add('open'); offerModal.setAttribute('aria-hidden', 'false'); }
      document.body.style.overflow = 'hidden';
      try { sessionStorage.setItem('nt_offer_seen', '1'); } catch (e) {}
    }

    document.addEventListener('click', function (e) {
      var openBook = e.target.closest('[data-open-book]');
      if (openBook) {
        e.preventDefault();
        openBookDrawer(openBook.getAttribute('data-open-book') || 'new');
        return;
      }
      var openOffer = e.target.closest('[data-open-offer]');
      if (openOffer) {
        e.preventDefault();
        openOfferModal();
        return;
      }
      if (e.target.closest('[data-close-overlays]') || e.target === backdrop) {
        closeAllOverlays();
      }
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        closeAllOverlays();
        setNavDrawer(false);
        var lb = document.getElementById('ntLb');
        if (lb) lb.classList.remove('open');
        var aiP = document.getElementById('aiPanel');
        if (aiP) aiP.classList.remove('open');
        setMega(false);
      }
    });

    /* Booking Drawer Tab + Offer State */
    var curBookOffer = 'test';
    function switchBookTab(tab) {
      document.querySelectorAll('[data-btab]').forEach(function (b) {
        var on = b.getAttribute('data-btab') === tab;
        b.classList.toggle('on', on);
        b.setAttribute('aria-selected', String(on));
      });
      document.querySelectorAll('[data-bpane]').forEach(function (p) {
        p.classList.toggle('on', p.getAttribute('data-bpane') === tab);
      });
    }
    document.querySelectorAll('[data-btab]').forEach(function (b) {
      b.addEventListener('click', function () { switchBookTab(b.getAttribute('data-btab')); });
    });

    function updateBookDrawerTg() {
      var name = (document.getElementById('bdName') && document.getElementById('bdName').value.trim()) || '';
      var suffix = name ? ' Меня зовут ' + name + '.' : '';
      var msg = 'Здравствуйте! Хочу записаться на бесплатную тестовую зону ENIGMA 2000W 10×10 см (0 ₽, 15 мин + консультация).' + suffix + ' Подскажите ближайшие окна.';
      if (curBookOffer === 'enigma50') {
        msg = 'Здравствуйте! Хочу записаться на 1-й визит ENIGMA 2000W «5 сеансов» со скидкой −50%.' + suffix + ' Подскажите свободное время.';
      } else if (curBookOffer === 'morpheus20') {
        msg = 'Здравствуйте! Хочу записаться на 1-й визит RF-лифтинга Morpheus 8 со скидкой −20%.' + suffix + ' Подскажите свободные окна.';
      } else if (curBookOffer === 'lastik20') {
        msg = 'Здравствуйте! Хочу записаться на удаление тату / ПМ на PERMANENT LASTIK M-PRO (−20% на 1-й сеанс / проба 1×1 см 1 500 ₽).' + suffix + ' Подскажите свободные окна.';
      }
      var btn = document.getElementById('bdTgBtn');
      if (btn) btn.href = tgHref(msg);
    }
    document.querySelectorAll('[data-boffer]').forEach(function (b) {
      b.addEventListener('click', function () {
        curBookOffer = b.getAttribute('data-boffer');
        document.querySelectorAll('[data-boffer]').forEach(function (x) { x.classList.toggle('on', x === b); });
        updateBookDrawerTg();
      });
    });
    var bdName = document.getElementById('bdName');
    if (bdName) bdName.addEventListener('input', updateBookDrawerTg);
    var bdTgBtn = document.getElementById('bdTgBtn');
    if (bdTgBtn) {
      bdTgBtn.addEventListener('click', function () {
        sendAdminHook({ event: 'drawer_booking_submit', offer_id: curBookOffer, client_name: bdName ? bdName.value.trim() : '' });
      });
    }
    updateBookDrawerTg();

    /* 5-Second Special Offer Modal Logic */
    var omState = {
      type: 'test',
      enigmaZone: 'Подмышки', enigmaP: '2 500', enigmaR: '5 000',
      morphZone: 'Лицо + веки', morphP: '17 600', morphR: '22 000'
    };

    function updateOfferModalLink() {
      var name = (document.getElementById('omName') && document.getElementById('omName').value.trim()) || '';
      var sfx = name ? ' Меня зовут ' + name + '.' : '';
      var text = '';
      if (omState.type === 'test') {
        text = 'Здравствуйте! Хочу записаться на бесплатную тестовую зону ENIGMA 2000W 10×10 см (0 ₽, 15 мин + консультация).' + sfx + ' Подскажите ближайшие окна.';
      } else if (omState.type === 'enigma50') {
        text = 'Здравствуйте! Хочу зафиксировать скидку −50% на 1-й визит ENIGMA 2000W «5 сеансов» — зона «' + omState.enigmaZone + '» (' + omState.enigmaP + ' ₽ вместо ' + omState.enigmaR + ' ₽).' + sfx + ' Подскажите свободное время.';
      } else {
        text = 'Здравствуйте! Хочу записаться на 1-й визит Morpheus 8 со скидкой −20% — «' + omState.morphZone + '» (' + omState.morphP + ' ₽ вместо ' + omState.morphR + ' ₽).' + sfx + ' Подскажите ближайшие окна.';
      }
      var btn = document.getElementById('omSubmit');
      if (btn) btn.href = tgHref(text);
    }

    document.querySelectorAll('#omChoices [data-om]').forEach(function (card) {
      var pick = function () {
        omState.type = card.getAttribute('data-om');
        document.querySelectorAll('#omChoices [data-om]').forEach(function (c) { c.classList.toggle('on', c === card); });
        updateOfferModalLink();
      };
      card.addEventListener('click', pick);
      card.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(); }
      });
    });
    document.querySelectorAll('#omEnigmaZones .zone-chip').forEach(function (ch) {
      ch.addEventListener('click', function (e) {
        e.stopPropagation();
        omState.type = 'enigma50';
        omState.enigmaZone = ch.getAttribute('data-z');
        omState.enigmaP = ch.getAttribute('data-p');
        omState.enigmaR = ch.getAttribute('data-r');
        document.querySelectorAll('#omChoices [data-om]').forEach(function (c) { c.classList.toggle('on', c.getAttribute('data-om') === 'enigma50'); });
        document.querySelectorAll('#omEnigmaZones .zone-chip').forEach(function (x) { x.classList.toggle('on', x === ch); });
        updateOfferModalLink();
      });
    });
    document.querySelectorAll('#omMorphZones .zone-chip').forEach(function (ch) {
      ch.addEventListener('click', function (e) {
        e.stopPropagation();
        omState.type = 'morpheus20';
        omState.morphZone = ch.getAttribute('data-z');
        omState.morphP = ch.getAttribute('data-p');
        omState.morphR = ch.getAttribute('data-r');
        document.querySelectorAll('#omChoices [data-om]').forEach(function (c) { c.classList.toggle('on', c.getAttribute('data-om') === 'morpheus20'); });
        document.querySelectorAll('#omMorphZones .zone-chip').forEach(function (x) { x.classList.toggle('on', x === ch); });
        updateOfferModalLink();
      });
    });
    var omName = document.getElementById('omName');
    if (omName) omName.addEventListener('input', updateOfferModalLink);
    var omSubmit = document.getElementById('omSubmit');
    if (omSubmit) {
      omSubmit.addEventListener('click', function () {
        sendAdminHook({
          event: 'offer_modal_submit',
          offer_id: omState.type,
          zone: omState.type === 'enigma50' ? omState.enigmaZone : (omState.type === 'morpheus20' ? omState.morphZone : '10x10'),
          client_name: omName ? omName.value.trim() : ''
        });
      });
    }
    updateOfferModalLink();

    /* Auto-trigger Smart Special Offer ONLY on homepage, when not ?nopopup=1, not seen, and user hasn't engaged */
    var noPopup = location.search.indexOf('nopopup=1') !== -1;
    var seen = false;
    try { seen = sessionStorage.getItem('nt_offer_seen') === '1'; } catch (e) {}
    if (PAGE === 'home' && !noPopup && !seen) {
      setTimeout(function () {
        if (!userEngaged && !document.querySelector('.book-drawer.open, .ai-panel.open, .nav-drawer.open, .mega-menu.open')) {
          openOfferModal();
        }
      }, 16000);
    }

    /* Lightbox */
    var lb = document.getElementById('ntLb');
    var lbImg = document.getElementById('ntLbImg');
    var lbCap = document.getElementById('ntLbCap');
    var lbClose = document.getElementById('ntLbClose');
    document.addEventListener('click', function (e) {
      var trg = e.target.closest('[data-full]');
      if (!trg || !lb || !lbImg) return;
      lbImg.src = trg.getAttribute('data-full');
      if (lbCap) lbCap.textContent = trg.getAttribute('data-cap') || '';
      lb.classList.add('open');
      lb.setAttribute('aria-hidden', 'false');
    });
    if (lbClose) lbClose.addEventListener('click', function () { lb.classList.remove('open'); lb.setAttribute('aria-hidden', 'true'); });
    if (lb) lb.addEventListener('click', function (e) { if (e.target === lb) { lb.classList.remove('open'); lb.setAttribute('aria-hidden', 'true'); } });
  }

  /* ------------------------------------------------------------------------
     3. 24/7 AI ADMIN CONCIERGE (VERIFIED RULE ENGINE)
     ------------------------------------------------------------------------ */
  function initAiAdmin() {
    var fab = document.getElementById('aiFab');
    var panel = document.getElementById('aiPanel');
    var closeBtn = document.getElementById('aiClose');
    var log = document.getElementById('aiLog');
    var form = document.getElementById('aiForm');
    var input = document.getElementById('aiInput');
    if (!fab || !panel || !log) return;

    function addMsg(role, text, actions) {
      var el = document.createElement('div');
      el.className = 'ai-msg ' + role;
      el.textContent = text;
      if (actions && actions.length) {
        var box = document.createElement('div');
        box.className = 'ai-msg-acts';
        actions.forEach(function (a) {
          var link = document.createElement(a.href ? 'a' : 'button');
          link.className = 'ai-msg-act';
          link.textContent = a.label;
          if (a.href) {
            link.href = a.href;
            if (a.ext) { link.target = '_blank'; link.rel = 'noopener'; }
          } else {
            link.type = 'button';
            if (a.attr) link.setAttribute(a.attr, a.val || '');
          }
          box.appendChild(link);
        });
        el.appendChild(box);
      }
      log.appendChild(el);
      log.scrollTop = log.scrollHeight;
    }

    function reply(raw) {
      var q = (raw || '').toLowerCase();
      var chunks = [];
      var acts = [];
      function pushAct(a) {
        if (!acts.some(function (x) { return x.label === a.label; })) acts.push(a);
      }

      if (/больно|боль|ощущ|охлажд|боюсь|страшн/.test(q)) {
        chunks.push('Манипула ENIGMA 2000W оснащена усиленным сапфировым охлаждением — во время вспышки чувствуется короткое тепло или лёгкое покалывание. Чтобы убедиться лично, начните с бесплатной тест-зоны 10×10 см (0 ₽, 15 мин + консультация).');
        pushAct({ label: 'Записаться на тест 10×10 см — 0 ₽', attr: 'data-open-book', val: 'new' });
      }
      if (/подгот|готов|брит|загар|воск перед/.test(q)) {
        chunks.push('Подготовка к лазеру: побрейте зону бритвой за 12–24 ч (без воска/эпилятора за 3–4 недели); в день визита кожа чистая, без крема и дезодоранта; исключите активный загар.');
        pushAct({ label: 'Напоминание в календарь', href: 'laser.html' });
      }
      if (/адрес|где|парков|график|часы|выходн|телефон|добрать/.test(q)) {
        chunks.push('Адрес: Долгопрудный, Первомайская ул., 17 (249 м от ост. «Нарсуд», есть парковка и Wi-Fi). График: Пн–Пт 09:00–22:00, выходные по записи в YCLIENTS. Тел.: +7 (967) 125-25-08.');
        pushAct({ label: 'Построить маршрут', href: NT.yaRoute, ext: true });
      }
      if (/оплат|карт|налич|перевод|сбп|терминал/.test(q)) {
        chunks.push('Оплата в студии принимается только наличными — точную сумму со скидками можно заранее посчитать в калькуляторе.');
        pushAct({ label: 'Калькулятор визита', href: PAGE === 'home' ? '#visit-builder' : 'prices.html' });
      }
      if (/morpheus|морфеус|рф|rf|лифтинг|веки|декольте/.test(q)) {
        chunks.push('Morpheus 8 (эффект 3–4 года, −20% на 1-й визит): шея или декольте от 10 400 ₽, лицо + веки — 17 600 ₽ (вместо 22 000 ₽), комплекс лицо + веки + шея + декольте — 28 000 ₽ (вместо 35 000 ₽).');
        pushAct({ label: 'Записаться на Morpheus 8', href: tgHref('Здравствуйте! Хочу записаться на Morpheus 8 со скидкой −20% на 1-й визит.'), ext: true });
      }
      if (/воск|полимер|депиляц|шугаринг|мужск|мужчин|бород/.test(q)) {
        chunks.push('Полимерная депиляция от Чемпиона Мира: жен. от 700 ₽ (подмышки 800 ₽, гл. бикини 2 500 ₽), муж. от 1 000 ₽ (борода от 3 000 ₽, спина 3 500 ₽). До 12:00 скидка −10%. Мужской лазер ENIGMA: +20% к базовому прайсу.');
        pushAct({ label: 'Прайс депиляции', href: 'prices.html#cat-wax-w' });
      }
      if (/косметолог|чистк|пилинг|экзосом|фотоомолож|evasion|isov|dermapen/.test(q)) {
        chunks.push('Эстетическая косметология (Александра Трус): 8-этапная УЗ-чистка 4 500 ₽, EVASION 5 500 ₽, пилинги с экзосомами 6 000 ₽, Dermapen + ISOV 5 000–8 000 ₽, фотоомоложение 3 сеанса — 18 000 ₽.');
        pushAct({ label: 'Все уходы', href: 'prices.html#cat-cosmo' });
      }
      if (/противопоказ|беремен|можно ли|родинк/.test(q)) {
        chunks.push('Основные противопоказания к лазеру и RF: беременность, лактация, свежий загар, онкология, обострения кожных заболеваний и приём фотосенсибилизаторов. Перед процедурой мастер обязательно проводит очную консультацию.');
        pushAct({ label: 'Уточнить у мастера', href: tgHref('Здравствуйте! Хочу уточнить по противопоказаниям перед процедурой.'), ext: true });
      }
      if (/сертификат|подарок|подарить/.test(q)) {
        chunks.push('Подарочный сертификат оформляется на любую сумму или услугу — в чёрном бархатном конверте на Первомайской, 17 или электронно в Telegram за 2 минуты.');
        pushAct({ label: 'Собрать в 3D-ателье', href: 'gift.html' });
      }
      if (/тату|пм|перманент|lastik|ластик|удален/.test(q)) {
        chunks.push('Удаление тату и ПМ на PERMANENT LASTIK M-PRO (моноимпульс, без рубцов): проба тату 1×1 см — 1 500 ₽, ПМ бровей — 2 400 ₽ на 1-й сеанс (−20%, вместо 3 000 ₽), ПМ губ — от 2 800 ₽ на 1-й сеанс.');
        pushAct({ label: 'Прайс удаления', href: 'prices.html#cat-tattoo' });
      }
      if (/школ|обучен|курс|модел/.test(q)) {
        chunks.push('Школа Натальи Трус: WAX-микс — 25 000 ₽, скоростной полимер ложкой — 17–25 тыс. ₽, бикини за 15 мин — 8 000 ₽, модели на отработку — 1 000 ₽.');
        pushAct({ label: 'Программы обучения', href: 'school.html' });
      }
      if (!chunks.length && /enigma|энигма|лазер|5 сеанс|тест|10х10|10×10|подмыш|бикини|голен|цен|прайс|акци|скидк/.test(q)) {
        chunks.push('ENIGMA 2000W (3-й в РФ, единственный в Долгопрудном): метод «5 сеансов» с −50% на 1-й визит — колено 2 000 ₽, подмышки 2 500 ₽, лицо 3 000 ₽, голень 4 000 ₽, гл. бикини 7 500 ₽. Тест-зона 10×10 см — 0 ₽. Классика от 2 000 ₽ (−10% до 12:00).');
        pushAct({ label: 'Записаться на тест 10×10 см — 0 ₽', attr: 'data-open-book', val: 'new' });
        pushAct({ label: 'Открыть прайс', href: 'prices.html' });
      }

      if (chunks.length) {
        if (acts.length < 2) pushAct({ label: 'Открыть YCLIENTS', href: NT.yclients, ext: true });
        return { text: chunks.join('\n\n'), acts: acts.slice(0, 3) };
      }
      return {
        text: 'Передам ваш вопрос напрямую администратору в Telegram @trusnatalya, чтобы ответить точно и без задержек. Или вы можете сразу выбрать окно в YCLIENTS.',
        acts: [
          { label: 'Написать @trusnatalya', href: tgHref('Здравствуйте! Вопрос с сайта: ' + raw), ext: true },
          { label: 'Открыть YCLIENTS', href: NT.yclients, ext: true }
        ]
      };
    }

    addMsg('bot', 'Здравствуйте! Я администратор Natalia Trus Studio. Подскажу цены, помогу выбрать между ENIGMA «5 сеансов», Morpheus 8, полимером или косметологией и запишу на удобное время.');

    function setAi(open) {
      markEngaged();
      panel.classList.toggle('open', open);
      panel.setAttribute('aria-hidden', String(!open));
      fab.setAttribute('aria-expanded', String(open));
      if (open && input) setTimeout(function () { input.focus(); }, 180);
    }

    fab.addEventListener('click', function () { setAi(!panel.classList.contains('open')); });
    document.querySelectorAll('[data-open-ai]').forEach(function (b) {
      b.addEventListener('click', function () { setAi(!panel.classList.contains('open')); });
    });
    if (closeBtn) closeBtn.addEventListener('click', function () { setAi(false); });

    document.querySelectorAll('#aiQuick .ai-qbtn').forEach(function (b) {
      b.addEventListener('click', function () {
        var q = b.getAttribute('data-q');
        addMsg('usr', q);
        var r = reply(q);
        setTimeout(function () { addMsg('bot', r.text, r.acts); }, 180);
      });
    });

    if (form && input) {
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var q = input.value.trim();
        if (!q) return;
        input.value = '';
        addMsg('usr', q);
        var r = reply(q);
        setTimeout(function () { addMsg('bot', r.text, r.acts); }, 200);
      });
    }
  }

  /* ------------------------------------------------------------------------
     4. HERO CHOREOGRAPHED 3-ACT SCROLL & DOCK CONTROLLER
     ------------------------------------------------------------------------ */
  function initHeroEntrance() {
    requestAnimationFrame(function () {
      requestAnimationFrame(function () {
        document.documentElement.classList.add('is-entered');
      });
    });

    var dockBtns = document.querySelectorAll('.hero-dock-btn');
    var slides = document.querySelectorAll('.hero-slide-img');
    var telLeft = document.getElementById('heroTelLeft');
    var telRight = document.getElementById('heroTelRight');
    var actTag = document.getElementById('heroActTag');
    var actDesc = document.getElementById('heroActDesc');
    var chipTop = document.getElementById('heroChipTop');
    var chipVal = document.getElementById('heroChipVal');
    var chipSub = document.getElementById('heroChipSub');
    var cinema = document.querySelector('.hero-cinema');

    var ACTS = [
      {
        telL: 'НАТАЛЬЯ ТРУС · ЧЕМПИОН МИРА',
        telR: '41 ОТЗЫВ В YCLIENTS',
        tag: '01 / 03 · ОСНОВАТЕЛЬ СТУДИИ',
        desc: 'Третий аппарат ENIGMA 2000W в России и единственный в Долгопрудном. До 70–90% волос уходят уже после первого визита, а гладкость держится 2–3 года.',
        cTop: '5,0 ★ · 41 отзыв у Натальи',
        cVal: '−50%',
        cSub: 'первый визит ENIGMA'
      },
      {
        telL: 'ENIGMA 2000W · 3-Й В РОССИИ',
        telR: '808 НМ · ОХЛАЖДЕНИЕ −10 °C',
        tag: '02 / 03 · ENIGMA 2000W · «5 СЕАНСОВ»',
        desc: 'Мощность 2000 Вт и сапфировое охлаждение закрывают курс за 5 визитов вместо 15 на слабых аппаратах. Первый визит — со скидкой −50% от 2 000 ₽.',
        cTop: '2000 Вт · сапфир −10 °C',
        cVal: '5 визитов',
        cSub: 'вместо 15 в обычном салоне'
      },
      {
        telL: 'ПЕРВОМАЙСКАЯ, 17 · ДОЛГОПРУДНЫЙ',
        telR: '«ХОРОШЕЕ МЕСТО 2026» · 5,0 ★',
        tag: '03 / 03 · СТУДИЯ 5,0 ★ · БЕЗ РИСКА',
        desc: '56 отзывов 5,0 ★ на Яндекс Картах, стерилизация по крафт-пакетам и бесплатный тест 10×10 см (15 мин + консультация = 0 ₽) до покупки курса.',
        cTop: '«Хорошее место 2026» · 5,0 ★',
        cVal: '0 ₽',
        cSub: 'тест-зона 10×10 см (15 мин)'
      }
    ];

    function setHeroAct(idx) {
      var a = ACTS[idx] || ACTS[0];
      dockBtns.forEach(function (b, i) {
        b.classList.toggle('on', i === idx);
        b.setAttribute('aria-selected', String(i === idx));
      });
      slides.forEach(function (s, i) { s.classList.toggle('on', i === idx); });
      if (telLeft) telLeft.textContent = a.telL;
      if (telRight) telRight.textContent = a.telR;
      if (actTag) actTag.textContent = a.tag;
      if (actDesc) actDesc.textContent = a.desc;
      if (chipTop) chipTop.textContent = a.cTop;
      if (chipVal) chipVal.textContent = a.cVal;
      if (chipSub) chipSub.textContent = a.cSub;
    }

    window.NT_SET_HERO_ACT = setHeroAct;

    if (dockBtns.length && slides.length) {
      dockBtns.forEach(function (btn, idx) {
        btn.addEventListener('click', function () {
          markEngaged();
          setHeroAct(idx);
          if (cinema && window.innerWidth > 1040 && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            var span = Math.max(1, cinema.offsetHeight - window.innerHeight);
            var stops = [0.02, 0.48, 0.88];
            var targetY = cinema.offsetTop + span * stops[idx];
            if (Math.abs(window.scrollY - targetY) > 60) {
              window.scrollTo({ top: targetY, behavior: 'smooth' });
            }
          }
        });
      });
    }
  }

  /* ------------------------------------------------------------------------
     5. SECTION 02: INTERACTIVE BODY-ZONE ENIGMA MAP + 5 VS 15 PROTOCOL LAB
     ------------------------------------------------------------------------ */
  function initEnigmaLab() {
    var mapStage = document.getElementById('bodyMapStage');
    if (!mapStage) return;

    var ZONES = [
      { id: 'face',      name: 'Лицо полностью',  first: 3000, full: 6000,  course: 27000, classicRef: 2400, dur: '25 мин',      x: 50, y: 12, benefit: '70–90% волос уходят после 1-го визита — 25 минут на ENIGMA 2000W вместо ежедневного раздражения.' },
      { id: 'underarms', name: 'Подмышки',        first: 2500, full: 5000,  course: 22500, classicRef: 2200, dur: '35 мин',      x: 34, y: 29, benefit: 'Идеальная зона для старта: гладкость на 2–3 года за 5 сеансов вместо 15 на слабых аппаратах.' },
      { id: 'arms',      name: 'Руки полностью',  first: 6500, full: 13000, course: 58500, classicRef: 4200, dur: '1 ч 15 мин',  x: 74, y: 40, benefit: 'Мощность 2000W равномерно обрабатывает всю поверхность рук — результат заметен уже после 1-го визита.' },
      { id: 'bikini',    name: 'Глубокое бикини', first: 7500, full: 15000, course: 67500, classicRef: 4800, dur: '50 мин',      x: 50, y: 50, benefit: '5 визитов по 50 минут на 3-м аппарате ENIGMA в России — гладкость на 2–3 года без бесконечных курсов.' },
      { id: 'thighs',    name: 'Бёдра',           first: 6500, full: 13000, course: 58500, classicRef: 4400, dur: '1 ч',         x: 38, y: 65, benefit: 'Ровная кожа бёдер за 1 час без переплат за 12–15 процедур — 70–90% волос уходят с 1-го визита.' },
      { id: 'shins',     name: 'Голень',          first: 4000, full: 8000,  course: 36000, classicRef: 3000, dur: '40 мин',      x: 61, y: 82, benefit: '40 минут на единственном в Долгопрудном ENIGMA 2000W — курс полностью закрывается за 5 сеансов.' }
    ];

    var activeZone = ZONES[1]; // Default: Подмышки
    var nodes = Array.prototype.slice.call(document.querySelectorAll('.bm-node'));
    var chips = Array.prototype.slice.call(document.querySelectorAll('.bm-chip'));
    var reticle = document.getElementById('bmReticle');

    var elTitle = document.getElementById('labZoneTitle');
    var elDur = document.getElementById('labZoneDur');
    var elBenefit = document.getElementById('labZoneBenefit');
    var elFirst = document.getElementById('labFirst');
    var elCourse = document.getElementById('labCourse');
    var elMonth = document.getElementById('labMonth');
    var elFixBtn = document.getElementById('labFixBtn');
    var salonRange = document.getElementById('salonPriceRange');
    var salonVal = document.getElementById('salonPriceVal');
    var salonRes = document.getElementById('salonCmpRes');

    function updateSalonCompare() {
      if (!salonRange || !salonRes) return;
      var sPrice = parseInt(salonRange.value, 10);
      if (salonVal) salonVal.textContent = fmt(sPrice) + ' × 15 = ' + fmt(sPrice * 15);
      var diff = (sPrice * 15) - activeZone.course;
      if (diff > 0) {
        salonRes.innerHTML = 'Вы экономите <b style="color:var(--status-ok)">' + fmt(diff) + '</b> и&nbsp;<b>10 лишних визитов</b> в&nbsp;студию.';
      } else {
        salonRes.innerHTML = 'Вы экономите <b>10 поездок в&nbsp;студию</b> и&nbsp;получаете 70–90% эффекта уже после 1-го визита. Для&nbsp;меньшего чека за&nbsp;визит есть классика ENIGMA от&nbsp;2&nbsp;000&nbsp;₽.';
      }
    }

    function selectZone(id) {
      var z = ZONES.find(function (x) { return x.id === id; }) || ZONES[1];
      activeZone = z;
      nodes.forEach(function (n) { n.classList.toggle('on', n.getAttribute('data-zone') === z.id); });
      chips.forEach(function (c) { c.classList.toggle('on', c.getAttribute('data-zone') === z.id); });
      if (reticle) { reticle.style.left = z.x + '%'; reticle.style.top = z.y + '%'; }
      if (elTitle) elTitle.textContent = z.name;
      if (elDur) elDur.textContent = z.dur + ' · 5 сеансов';
      if (elBenefit) elBenefit.textContent = z.benefit;
      if (elFirst) elFirst.innerHTML = fmt(z.first) + ' <s>' + fmt(z.full) + '</s>';
      if (elCourse) elCourse.textContent = fmt(z.course);
      if (elMonth) elMonth.textContent = fmt(Math.round(z.course / 36)) + '/мес';
      if (elFixBtn) {
        elFixBtn.href = tgHref('Здравствуйте! Хочу зафиксировать скидку −50% на 1-й визит ENIGMA 2000W «5 сеансов» — зона «' + z.name + '» (' + z.first.toLocaleString('ru-RU') + ' ₽ вместо ' + z.full.toLocaleString('ru-RU') + ' ₽).');
      }
      if (salonRange) { salonRange.value = z.classicRef; updateSalonCompare(); }
    }

    nodes.forEach(function (n) { n.addEventListener('click', function () { markEngaged(); selectZone(n.getAttribute('data-zone')); }); });
    chips.forEach(function (c) { c.addEventListener('click', function () { markEngaged(); selectZone(c.getAttribute('data-zone')); }); });
    if (salonRange) salonRange.addEventListener('input', updateSalonCompare);

    var scrub = document.getElementById('sessionScrub');
    var readout = document.getElementById('scrubReadout');
    var dotE = document.getElementById('dotEnigma');
    var dotC = document.getElementById('dotClassic');
    var guideLine = document.getElementById('curveGuide');
    var pctEnigma = [0, 78, 88, 93, 96, 98, 98, 98, 98, 98, 98, 98, 98, 98, 98, 98];
    var pctClassic = [0, 14, 24, 34, 43, 51, 58, 64, 70, 75, 80, 84, 88, 91, 94, 96];

    function updateScrub(session) {
      var s = Math.max(1, Math.min(15, parseInt(session, 10) || 1));
      var x = 36 + ((s - 1) / 14) * 516;
      if (guideLine) { guideLine.setAttribute('x1', x.toFixed(1)); guideLine.setAttribute('x2', x.toFixed(1)); }
      var yE = 196 - (pctEnigma[s] / 100) * 176;
      var yC = 196 - (pctClassic[s] / 100) * 176;
      if (dotE) { dotE.setAttribute('cx', x.toFixed(1)); dotE.setAttribute('cy', yE.toFixed(1)); }
      if (dotC) { dotC.setAttribute('cx', x.toFixed(1)); dotC.setAttribute('cy', yC.toFixed(1)); }
      if (readout) {
        readout.textContent = s <= 5
          ? ('Сеанс ' + s + ' · ENIGMA: ' + pctEnigma[s] + '% · Обычный: ' + pctClassic[s] + '%')
          : ('Сеанс ' + s + ' · ENIGMA: финиш (5 визитов) · Обычный: ' + pctClassic[s] + '%');
      }
    }
    if (scrub) { scrub.addEventListener('input', function () { updateScrub(scrub.value); }); updateScrub(scrub.value || 1); }
    selectZone('underarms');
  }

  /* ------------------------------------------------------------------------
     5B. SECTION 03: 4-STEP CONCIERGE PROTOCOL QUIZ FUNNEL
     ------------------------------------------------------------------------ */
  function initProtocolQuiz() {
    var root = document.getElementById('protocolQuiz');
    if (!root) return;

    var panes = Array.prototype.slice.call(root.querySelectorAll('.quiz-pane'));
    var stepLbl = document.getElementById('quizStepLbl');
    var progFill = document.getElementById('quizProgFill');
    var backBtn = document.getElementById('quizBackBtn');
    var resetBtn = document.getElementById('quizResetBtn');
    var state = { step: 0, goal: 'enigma_5', fear: 'fear_pain', slot: 'quick_test' };

    var BASE = {
      enigma_5: {
        id: 'NT-ENIGMA-5', title: 'ENIGMA 2000W · Метод «5 сеансов»', specialist: 'Наталья Трус / Александра Трус',
        badge: '−50% на 1-й визит', price: 'Подмышки 2 500 ₽ · Голень 4 000 ₽ · Бикини 7 500 ₽',
        why: {
          fear_pain: 'Начнём с бесплатной тест-зоны 10×10 см (15 мин + консультация = 0 ₽), чтобы вы оценили ощущения на коже, и закрепим −50% на 1-й полноценный визит.',
          fear_no_result: 'ENIGMA 2000W — 3-й аппарат в России и единственный в Долгопрудном: 70–90% волос уходят уже после 1-го визита, курс закрывается за 5 сеансов вместо 15.',
          ready_pro: 'Фиксируем −50% на 1-й визит (подмышки 2 500 ₽, лицо 3 000 ₽, голень 4 000 ₽, гл. бикини 7 500 ₽). Гладкость сохраняется 2–3 года.'
        }
      },
      morpheus8: {
        id: 'NT-MORPH-8', title: 'Morpheus 8 · Микроигольчатый RF-лифтинг', specialist: 'Наталья Трус / Александра Трус',
        badge: '−20% на 1-й визит', price: 'Шея/декольте от 10 400 ₽ · Лицо + веки 17 600 ₽',
        why: {
          fear_pain: 'Перед процедурой проведём консультацию, разберём противопоказания и подберём комфортные параметры глубины под вашу кожу.',
          fear_no_result: 'Morpheus 8 запускает выработку собственного коллагена — плотность и чёткий контур сохраняются 3–4 года.',
          ready_pro: 'На 1-й визит −20%: шея или декольте 10 400 ₽, лицо + веки 17 600 ₽, полный комплекс 28 000 ₽ (вместо 35 000 ₽).'
        }
      },
      lastik: {
        id: 'NT-LASTIK-M', title: 'PERMANENT LASTIK M-PRO · Удаление ПМ и тату', specialist: 'Наталья Трус',
        badge: '−20% на 1-й сеанс', price: 'ПМ бровей 2 400 ₽ (−20%) · проба тату 1×1 см 1 500 ₽',
        why: {
          fear_pain: 'Режим «моноимпульс» дробит частицы пигмента без перегрева кожи, рубцов и ожогов. Для тату можно начать с пробы 1×1 см за 1 500 ₽.',
          fear_no_result: 'Неодимовый Q-Switch лазер прицельно разбивает старый пигмент без травматизации кожи — фиксируем −20% на 1-й сеанс.',
          ready_pro: 'Чистое удаление без рубцов: ПМ бровей 2 400 ₽ на 1-й сеанс (вместо 3 000 ₽), ПМ губ от 2 800 ₽, проба тату 1×1 см — 1 500 ₽.'
        }
      },
      cosmo: {
        id: 'NT-COSMO', title: 'Эстетическая косметология · Александра Трус', specialist: 'Александра Трус (косметик-эстетист)',
        badge: 'Фотоомоложение −14%', price: 'УЗ-чистка 4 500 ₽ · EVASION 5 500 ₽ · экзосомы 6 000 ₽',
        why: {
          fear_pain: 'Начнём с атравматичной 8-этапной УЗ-чистки (4 500 ₽) или ухода EVASION (5 500 ₽) — без реабилитации и покраснений.',
          fear_no_result: 'Для заметного обновления тона — пилинги с экзосомами (6 000 ₽) или абонемент фотоомоложения 3 сеанса за 18 000 ₽ (−14%).',
          ready_pro: 'Подберём точный уход под состояние кожи: УЗ-чистка 4 500 ₽, EVASION 5 500 ₽, флэш-уход 6 000 ₽, Dermapen + ISOV 5 000–8 000 ₽.'
        }
      },
      polymer: {
        id: 'NT-POLYMER', title: 'Полимерная депиляция от Чемпиона Мира', specialist: 'Наталья Трус (Чемпион Мира)',
        badge: 'До 12:00 −10%', price: 'Жен. от 700 ₽ (бикини 2 500 ₽) · Муж. от 1 000 ₽',
        why: {
          fear_pain: 'Скоростная авторская техника Чемпиона Мира минимизирует дискомфорт — кожа остаётся гладкой без раздражения.',
          fear_no_result: 'Мгновенная гладкость за 1 визит к поездке или событию без ожидания курса.',
          ready_pro: 'Открытый прайс: жен. бикини 2 500 ₽, ноги 4 000 ₽; муж. от 1 000 ₽ (спина 3 500 ₽, борода от 3 000 ₽). Утром до 12:00 −10%.'
        }
      },
      school: {
        id: 'NT-ACADEMY', title: 'Школа Натальи Трус · Курсы и модели', specialist: 'Наталья Трус (технолог-преподаватель)',
        badge: 'Модели 1 000 ₽', price: 'Бикини 15 мин 8 000 ₽ · WAX-микс 25 000 ₽',
        why: {
          fear_pain: 'Познакомьтесь со студией вживую: можно прийти моделью на отработку за 1 000 ₽ под контролем Чемпиона Мира.',
          fear_no_result: 'Постановка скорости и техники: полимер ложкой (17–25 тыс. ₽), бикини за 15 мин (8 000 ₽), WAX-микс (25 000 ₽).',
          ready_pro: 'Очные интенсивы с печатными пособиями и онлайн-курс «ФМ с 0».'
        }
      }
    };

    var SLOT_NOTE = {
      morning_discount: 'Утренние окна Пн–Пт до 12:00 свободнее (плюс −10% на классическую ЛЭ и полимер).',
      weekday_evening: 'Студия работает Пн–Пт до 22:00 — подберём удобное вечернее окно после работы.',
      weekend_yclients: 'В выходные принимаем по предварительной записи в YCLIENTS — согласуем время.',
      quick_test: 'Начнём с короткого очного теста / консультации (15 мин) без давления.'
    };

    function renderPrescription() {
      var b = Object.assign({}, BASE[state.goal] || BASE.enigma_5);
      var isEnigmaTest = (state.goal === 'enigma_5' && (state.fear === 'fear_pain' || state.slot === 'quick_test'));
      if (isEnigmaTest) {
        b.id = 'NT-TEST-0';
        b.title = 'Бесплатная тест-зона ENIGMA 2000W (10×10 см)';
        b.badge = '0 ₽ · 15 мин + консультация';
        b.price = '0 ₽ тест + бронь −50% на 1-й визит';
      }
      var slotTxt = SLOT_NOTE[state.slot] || '';
      if (isEnigmaTest && state.slot === 'quick_test') slotTxt = '';
      if (state.slot === 'morning_discount' && (state.goal === 'school' || state.goal === 'morpheus8' || state.goal === 'cosmo')) {
        slotTxt = 'Утренние окна Пн–Пт до 12:00 самые свободные — подберём удобное время.';
      }
      var why = b.why[state.fear] + (slotTxt ? ' ' + slotTxt : '');
      var elId = document.getElementById('rxId');
      var elBadge = document.getElementById('rxBadge');
      var elTitle = document.getElementById('rxTitle');
      var elWhy = document.getElementById('rxWhy');
      var elSpec = document.getElementById('rxSpec');
      var elPrice = document.getElementById('rxPrice');
      var elTg = document.getElementById('rxTgBtn');

      if (elId) elId.textContent = 'ВАШ ПЕРСОНАЛЬНЫЙ ПЛАН';
      if (elBadge) elBadge.textContent = b.badge;
      if (elTitle) elTitle.textContent = b.title;
      if (elWhy) elWhy.textContent = why;
      if (elSpec) elSpec.textContent = b.specialist;
      if (elPrice) elPrice.textContent = b.price;

      var tgMsg = 'Здравствуйте! Результат подбора ухода на сайте Natalia Trus Studio:\n' +
        '• Рекомендация: ' + b.title + ' (' + b.badge + ')\n' +
        '• Прайс: ' + b.price + '\n' +
        'Подскажите ближайшие свободные окна.';
      if (elTg) elTg.href = tgHref(tgMsg);

      sendAdminHook({ event: 'quiz_protocol_completed', protocol_id: b.id, title: b.title, answers: state });
    }

    function goStep(idx) {
      state.step = Math.max(0, Math.min(3, idx));
      panes.forEach(function (p, i) { p.classList.toggle('on', i === state.step); });
      if (stepLbl) stepLbl.textContent = state.step < 3 ? ('ПОДБОР УХОДА · ШАГ 0' + (state.step + 1) + ' / 03') : 'ВАШ ПЕРСОНАЛЬНЫЙ ПЛАН ГОТОВ';
      if (progFill) progFill.style.width = (state.step < 3 ? ((state.step + 1) * 33.3) : 100) + '%';
      if (backBtn) backBtn.hidden = (state.step === 0);
      if (state.step === 3) {
        renderPrescription();
        if (root && root.scrollIntoView) root.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }

    root.querySelectorAll('.quiz-opt').forEach(function (btn) {
      btn.addEventListener('click', function () {
        markEngaged();
        var k = btn.getAttribute('data-qk');
        var v = btn.getAttribute('data-qv');
        state[k] = v;
        btn.parentElement.querySelectorAll('.quiz-opt').forEach(function (x) { x.classList.toggle('on', x === btn); });
        setTimeout(function () { goStep(state.step + 1); }, 180);
      });
    });

    if (backBtn) backBtn.addEventListener('click', function () { goStep(state.step - 1); });
    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        root.querySelectorAll('.quiz-opt.on').forEach(function (x) { x.classList.remove('on'); });
        goStep(0);
      });
    }
    goStep(0);
  }

  /* ------------------------------------------------------------------------
     6. SECTION 03: EDITORIAL INDEX MATRIX (6 DIRECTIONS)
     ------------------------------------------------------------------------ */
  function initIndexMatrix() {
    var rows = document.querySelectorAll('.idx-row');
    var stageImgs = document.querySelectorAll('.idx-frame img');
    var metaSpec = document.getElementById('idxMetaSpec');
    var metaLink = document.getElementById('idxMetaLink');
    if (!rows.length) return;

    function activate(idx) {
      rows.forEach(function (r, i) { r.classList.toggle('on', i === idx); });
      stageImgs.forEach(function (im, i) { im.classList.toggle('on', i === idx); });
      var activeRow = rows[idx];
      if (activeRow) {
        if (metaSpec) metaSpec.textContent = activeRow.getAttribute('data-spec') || '';
        if (metaLink) metaLink.href = activeRow.getAttribute('data-href') || 'prices.html';
      }
    }

    rows.forEach(function (row, idx) {
      var trg = row.querySelector('.idx-trigger');
      row.addEventListener('mouseenter', function () {
        if (window.innerWidth > 1040) activate(idx);
      });
      if (trg) {
        trg.addEventListener('click', function () {
          if (window.innerWidth <= 1040) {
            var already = row.classList.contains('on');
            rows.forEach(function (r) { r.classList.remove('on'); });
            if (!already) row.classList.add('on');
          } else {
            var href = row.getAttribute('data-href');
            if (href) location.href = href;
          }
        });
      }
    });
    activate(0);
  }

  /* ------------------------------------------------------------------------
     7. SECTION 04: OBSIDIAN CLINICAL TECHNOLOGY CONSOLE (WITH BEAM SWEEP)
     ------------------------------------------------------------------------ */
  function initTechConsole() {
    var tabs = document.querySelectorAll('.tech-tab');
    var img = document.getElementById('techImg');
    var beam = document.getElementById('techBeam');
    if (!tabs.length || !img) return;

    var DEVICES = [
      {
        img: ROOT + 'ph/laser-enigma.webp',
        alt: 'Наталья Трус у диодного лазера ENIGMA 2000W',
        crop: 'crop-enigma',
        badge: '3-й аппарат в России · единственный в Долгопрудном',
        title: 'Диодный лазер ENIGMA 2000W',
        desc: 'Мощность 2000 Вт и усиленное сапфировое охлаждение позволяют убирать 70–90% волос уже после 1-го визита по методу «5 сеансов» — без боли, перегрева и 15 походов в салон.',
        specs: [
          ['Мощность излучателя', '2000 Вт', 'Стабильный импульс без потери энергии'],
          ['Курс «5 сеансов»', '5 визитов', 'Гладкость сохраняется 2–3 года'],
          ['Первый визит', '−50%', 'Колено 2 000 ₽ · Подмышки 2 500 ₽'],
          ['Бесплатная проба', '0 ₽', 'Тест-зона 10×10 см · 15 мин']
        ],
        ctaText: 'Записаться на тест 10×10 см (0 ₽)',
        ctaHref: 'book',
        priceHref: 'prices.html#cat-laser5'
      },
      {
        img: ROOT + 'ph/cosmo-isov.webp',
        alt: 'Профессиональные сыворотки ISOV и протоколы Morpheus 8',
        crop: 'crop-isov',
        badge: 'Микроигольчатый RF-лифтинг · −20% на 1-й визит',
        title: 'RF-лифтинг Morpheus 8',
        desc: 'Глубокое безоперационное омоложение и уплотнение кожи лица, век, шеи, декольте и тела с активацией собственного коллагена и эластина. Нарастающий эффект держится 3–4 года.',
        specs: [
          ['Шея / декольте (−20%)', 'от 10 400 ₽', 'Лицо + веки — 17 600 ₽ (вместо 22 000 ₽)'],
          ['Полный комплекс (−20%)', '28 000 ₽', 'Лицо + веки + шея + декольте (вместо 35 000 ₽)'],
          ['Срок эффекта', '3–4 года', 'Стимуляция собственного коллагена'],
          ['Консультация', 'По записи', 'Подбор глубины и параметров · 15 мин']
        ],
        ctaText: 'Записаться на Morpheus 8 (−20%)',
        ctaHref: tgHref('Здравствуйте! Хочу записаться на 1-й визит RF-лифтинга Morpheus 8 со скидкой −20%.'),
        priceHref: 'prices.html#cat-morpheus'
      },
      {
        img: ROOT + 'ph/steril-zone.webp',
        alt: 'Стерильная рабочая зона для лазерного удаления пигмента LASTIK M-PRO',
        crop: 'crop-lastik',
        badge: 'Неодимовый Q-Switch · режим «моноимпульс»',
        title: 'PERMANENT LASTIK M-PRO',
        desc: 'Профессиональное удаление старого перманентного макияжа бровей, губ, век и татуировок. Режим «моноимпульс» прицельно дробит частицы пигмента без перегрева кожи, ожогов и рубцов.',
        specs: [
          ['Пробная зона тату 1×1 см', '1 500 ₽', '30 мин · проверка реакции кожи'],
          ['Удаление ПМ бровей (−20%)', '2 400 ₽', 'На 1-й сеанс (базовый прайс 3 000 ₽)'],
          ['Удаление ПМ губ (−20%)', 'от 2 800 ₽', 'Базовый прайс: контур 3 500 ₽ · полностью 5 000 ₽'],
          ['Безопасность кожи', 'Без рубцов', 'Щадящий моноимпульс без ожогов']
        ],
        ctaText: 'Записаться на пробу 1×1 см',
        ctaHref: tgHref('Здравствуйте! Хочу записаться на удаление тату/ПМ на PERMANENT LASTIK M-PRO (пробная зона / −20% на 1-й сеанс).'),
        priceHref: 'prices.html#cat-tattoo'
      }
    ];

    var elBadge = document.getElementById('techBadge');
    var elTitle = document.getElementById('techTitle');
    var elDesc = document.getElementById('techDesc');
    var elSpecs = document.getElementById('techSpecs');
    var elCta = document.getElementById('techCta');
    var elPrice = document.getElementById('techPrice');

    function renderDevice(idx, animate) {
      var d = DEVICES[idx];
      if (!d) return;
      tabs.forEach(function (t, i) {
        t.classList.toggle('on', i === idx);
        t.setAttribute('aria-selected', String(i === idx));
      });

      if (animate && beam) {
        beam.classList.remove('sweep');
        void beam.offsetWidth;
        beam.classList.add('sweep');
      }

      img.src = d.img;
      img.alt = d.alt;
      img.className = d.crop;

      if (elBadge) elBadge.textContent = d.badge;
      if (elTitle) elTitle.textContent = d.title;
      if (elDesc) elDesc.textContent = d.desc;
      if (elSpecs) {
        elSpecs.innerHTML = d.specs.map(function (s) {
          return '<div class="spec-cell"><div class="spec-k">' + s[0] + '</div><div class="spec-v tnum">' + s[1] + '</div><div class="spec-sub">' + s[2] + '</div></div>';
        }).join('');
      }
      if (elCta) {
        elCta.textContent = d.ctaText;
        if (d.ctaHref === 'book') {
          elCta.setAttribute('data-open-book', 'new');
          elCta.href = '#protocol-quiz';
          elCta.removeAttribute('target');
        } else {
          elCta.removeAttribute('data-open-book');
          elCta.href = d.ctaHref;
          elCta.target = '_blank';
          elCta.rel = 'noopener';
        }
      }
      if (elPrice) elPrice.href = d.priceHref;
      var hud = document.getElementById('vault3dHud');
      var HUDS = ['ENIGMA 2000W · 808 НМ · ОХЛАЖДЕНИЕ −10 °C', 'MORPHEUS 8 · ФРАКЦИОННЫЙ RF ДО 4 ММ', 'LASTIK M-PRO · Q-SWITCH МОНОИМПУЛЬС'];
      if (hud) hud.textContent = HUDS[idx] || HUDS[0];
      if (window.NT3D && window.NT3D.setClinicalMode) window.NT3D.setClinicalMode(idx);
    }

    tabs.forEach(function (t, idx) {
      t.addEventListener('click', function () { renderDevice(idx, true); });
    });
    renderDevice(0, false);
  }

  /* ------------------------------------------------------------------------
     8. SECTION 05: STERILITY SPINE SCROLL FILL & PROOF SWITCHER
     ------------------------------------------------------------------------ */
  function initSterility() {
    var spine = document.getElementById('sterilSpine');
    var fill = document.getElementById('sterilFill');
    if (spine && fill && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      var updateFill = function () {
        var r = spine.getBoundingClientRect();
        var vh = window.innerHeight || 800;
        var p = Math.max(0.18, Math.min(1, (vh * 0.72 - r.top) / Math.max(r.height, 1)));
        fill.style.transform = 'scaleY(' + p.toFixed(3) + ')';
      };
      window.addEventListener('scroll', updateFill, { passive: true });
      updateFill();
    }

    var stabs = document.querySelectorAll('.steril-tab');
    var simg = document.getElementById('sterilImg');
    var swrap = document.getElementById('sterilPhotoWrap');
    var SPHOTOS = [
      { src: ROOT + 'ph/steril-kraft.webp', cap: 'Индивидуальный крафт-пакет с индикатором стерильности — вскрывается при клиенте' },
      { src: ROOT + 'ph/steril-zone.webp',  cap: 'Зона дезинфекции и сухожаровой стерилизатор WX-12C' }
    ];
    stabs.forEach(function (b, idx) {
      b.addEventListener('click', function () {
        stabs.forEach(function (x) { x.classList.toggle('on', x === b); });
        if (simg) simg.src = SPHOTOS[idx].src;
        if (swrap) {
          swrap.setAttribute('data-full', SPHOTOS[idx].src);
          swrap.setAttribute('data-cap', SPHOTOS[idx].cap);
        }
      });
    });
  }

  /* ------------------------------------------------------------------------
     9. SECTION 06: 4-MATERIAL 180° FLIP 3D VELVET GIFT SHOWCASE
     ------------------------------------------------------------------------ */
  function initGiftPreview() {
    var card3d = document.getElementById('giftCard3d');
    var stage = document.getElementById('giftStage3d');
    var realStage = document.getElementById('giftRealStage');
    if (!card3d || !stage) return;

    var gAmt = document.getElementById('gCardAmt');
    var gAmtBack = document.getElementById('gCardAmtBack');
    var gSrv = document.getElementById('gCardSrv');
    var gTo = document.getElementById('gCardTo');
    var gWish = document.getElementById('gCardWish');
    var qrSvg = document.getElementById('gCardQr');
    var inpTo = document.getElementById('giftInpTo');
    var inpMsg = document.getElementById('giftInpMsg');
    var tgBtn = document.getElementById('giftOrderTg');
    var flipBtn = document.getElementById('giftFlipBtn');

    var state = { amt: '10 000 ₽', srv: 'На любые услуги студии', mat: 'velvet', matLabel: 'Чёрный бархат', to: 'Особенному человеку', msg: 'Пусть каждый день дарит лёгкость, гладкость и уверенность.' };

    function renderQr() {
      if (qrSvg && window.NT3D && window.NT3D.buildSvgQr) {
        qrSvg.innerHTML = window.NT3D.buildSvgQr(state.amt + '|' + state.to + '|' + state.mat);
      }
    }

    function syncGift() {
      if (gAmt) gAmt.textContent = state.amt;
      if (gAmtBack) gAmtBack.textContent = state.amt;
      if (gSrv) gSrv.textContent = state.srv;
      if (gTo) gTo.textContent = state.to || 'Особенному человеку';
      if (gWish) gWish.textContent = state.msg || 'Пусть каждый день дарит лёгкость, гладкость и уверенность.';
      card3d.setAttribute('data-mat', state.mat);
      renderQr();
      if (tgBtn) {
        var text = 'Здравствуйте! Хочу оформить подарочный сертификат Natalia Trus Studio:\n' +
          '• Номинал / услуга: ' + state.amt + ' (' + state.srv + ')\n' +
          '• Фактура: ' + state.matLabel + '\n' +
          '• Получатель: ' + (state.to || 'без имени') +
          (state.msg ? '\n• Пожелание: ' + state.msg : '') +
          '\nПодскажите, как забрать в чёрном конверте или получить онлайн?';
        tgBtn.href = tgHref(text);
      }
    }

    document.querySelectorAll('.gift-pill').forEach(function (p) {
      p.addEventListener('click', function () {
        markEngaged();
        document.querySelectorAll('.gift-pill').forEach(function (x) { x.classList.toggle('on', x === p); });
        state.amt = p.getAttribute('data-amt');
        state.srv = p.getAttribute('data-srv');
        card3d.classList.remove('is-flipped');
        if (flipBtn) flipBtn.textContent = '↻ Перевернуть карту (QR)';
        syncGift();
      });
    });

    document.querySelectorAll('.mat-sw').forEach(function (sw) {
      sw.addEventListener('click', function () {
        markEngaged();
        document.querySelectorAll('.mat-sw').forEach(function (x) { x.classList.toggle('on', x === sw); });
        state.mat = sw.getAttribute('data-mat');
        state.matLabel = sw.getAttribute('data-mat-label');
        syncGift();
      });
    });

    if (inpTo) {
      inpTo.addEventListener('input', function () {
        state.to = inpTo.value.trim() || 'Особенному человеку';
        syncGift();
      });
    }
    if (inpMsg) {
      inpMsg.addEventListener('input', function () {
        state.msg = inpMsg.value.trim() || 'Пусть каждый день дарит лёгкость, гладкость и уверенность.';
        if (inpMsg.value.trim().length > 2) {
          card3d.classList.add('is-flipped');
          if (flipBtn) flipBtn.textContent = '↺ Лицевая сторона';
        }
        syncGift();
      });
    }

    if (flipBtn) {
      flipBtn.addEventListener('click', function () {
        card3d.classList.toggle('is-flipped');
        flipBtn.textContent = card3d.classList.contains('is-flipped') ? '↺ Лицевая сторона' : '↻ Перевернуть карту (QR)';
      });
    }

    document.querySelectorAll('.gift-view-btn').forEach(function (b) {
      b.addEventListener('click', function () {
        var v = b.getAttribute('data-gview');
        document.querySelectorAll('.gift-view-btn').forEach(function (x) { x.classList.toggle('on', x === b); });
        stage.hidden = (v !== '3d');
        if (realStage) realStage.hidden = (v === '3d');
      });
    });

    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches && window.matchMedia('(pointer: fine)').matches) {
      var tx = 0, ty = 0, cx = 0, cy = 0, raf = 0;
      var tick = function () {
        cx += (tx - cx) * 0.09;
        cy += (ty - cy) * 0.09;
        card3d.style.setProperty('--rx', cy.toFixed(2) + 'deg');
        card3d.style.setProperty('--ry', cx.toFixed(2) + 'deg');
        if (Math.abs(tx - cx) > 0.02 || Math.abs(ty - cy) > 0.02) raf = requestAnimationFrame(tick);
        else raf = 0;
      };
      stage.addEventListener('mousemove', function (e) {
        var r = stage.getBoundingClientRect();
        var nx = ((e.clientX - r.left) / r.width) * 2 - 1;
        var ny = ((e.clientY - r.top) / r.height) * 2 - 1;
        tx = nx * 10;
        ty = -ny * 8;
        card3d.style.setProperty('--gx', (((nx + 1) / 2) * 100).toFixed(1) + '%');
        card3d.style.setProperty('--gy', (((ny + 1) / 2) * 100).toFixed(1) + '%');
        if (!raf) raf = requestAnimationFrame(tick);
      });
      stage.addEventListener('mouseleave', function () {
        tx = 0; ty = 0;
        if (!raf) raf = requestAnimationFrame(tick);
      });
    }

    setTimeout(syncGift, 60);
  }

  /* ------------------------------------------------------------------------
     10. SECTION 07: HORIZONTAL ARCHITECTURAL LOOKBOOK
     ------------------------------------------------------------------------ */
  function initLookbook() {
    var track = document.getElementById('lookTrack');
    var prev = document.getElementById('lookPrev');
    var next = document.getElementById('lookNext');
    var bar = document.getElementById('lookBar');
    var cnt = document.getElementById('lookCounter');
    if (!track) return;

    function updateLook() {
      var max = Math.max(1, track.scrollWidth - track.clientWidth);
      var ratio = Math.max(0, Math.min(1, track.scrollLeft / max));
      if (bar) bar.style.width = (25 + ratio * 75).toFixed(1) + '%';
      var step = Math.min(4, Math.max(1, Math.round(ratio * 3) + 1));
      if (cnt) cnt.textContent = '0' + step + ' / 04';
    }

    if (prev) prev.addEventListener('click', function () { track.scrollBy({ left: -420, behavior: 'smooth' }); });
    if (next) next.addEventListener('click', function () { track.scrollBy({ left: 420, behavior: 'smooth' }); });
    track.addEventListener('scroll', updateLook, { passive: true });

    /* Drag-to-scroll on desktop */
    var isDown = false, startX = 0, scrollL = 0;
    track.addEventListener('mousedown', function (e) {
      isDown = true; startX = e.pageX; scrollL = track.scrollLeft;
    });
    window.addEventListener('mouseup', function () { isDown = false; });
    track.addEventListener('mousemove', function (e) {
      if (!isDown) return;
      e.preventDefault();
      track.scrollLeft = scrollL - (e.pageX - startX) * 1.15;
    });
    updateLook();
  }

  /* ------------------------------------------------------------------------
     11. SECTION 08: SMART VISIT BUILDER (CALCULATOR)
     ------------------------------------------------------------------------ */
  function initVisitBuilder() {
    var catBox = document.getElementById('calcCats');
    var rowsBox = document.getElementById('calcRows');
    if (!catBox || !rowsBox || !NT.categories) return;

    var BUILDER_CATS = ['laser5', 'laser-classic', 'morpheus', 'tattoo', 'wax-w', 'cosmo'];
    var activeCat = 'laser5';
    var mods = { first: true, morning: false, men: false };
    var selected = {}; // key -> { catId, name, base, dur }

    function getCatById(id) {
      if (id === 'wax-w' && mods.men) id = 'wax-m';
      return NT.categories.find(function (c) { return c.id === id; });
    }

    function calcItemPrice(catId, base, noPromo) {
      if (!base) return { final: 0, base: 0 };
      var p = base;
      if (mods.men && (catId === 'laser5' || catId === 'laser-classic')) {
        p = Math.round(p * 1.2);
      }
      var afterMen = p;
      if (!noPromo) {
        if (mods.first && catId === 'laser5') {
          p = Math.round(p * 0.5);
        } else if (mods.first && (catId === 'morpheus' || catId === 'tattoo')) {
          p = Math.round(p * 0.8);
        } else if (mods.morning && (catId === 'laser-classic' || catId === 'wax-w' || catId === 'wax-m' || catId === 'body')) {
          p = Math.round(p * 0.9);
        }
      }
      return { final: p, base: afterMen };
    }

    function renderCats() {
      catBox.innerHTML = BUILDER_CATS.map(function (id) {
        var c = getCatById(id);
        if (!c) return '';
        var lbl = id === 'wax-w' ? (mods.men ? 'Полимер (муж.)' : 'Полимер (жен.)') : c.short;
        return '<button type="button" class="calc-cat' + (activeCat === id ? ' on' : '') + '" data-ccat="' + id + '">' + lbl + '</button>';
      }).join('');
      catBox.querySelectorAll('.calc-cat').forEach(function (b) {
        b.addEventListener('click', function () {
          markEngaged();
          activeCat = b.getAttribute('data-ccat');
          renderCats();
          renderRows();
        });
      });
    }

    function renderRows() {
      var c = getCatById(activeCat);
      if (!c) return;
      var items = c.items;
      rowsBox.innerHTML = items.map(function (it, idx) {
        var key = c.id + '__' + idx;
        var isOn = !!selected[key];
        var pr = calcItemPrice(c.id, it.p, it.noPromo);
        var priceHtml;
        if (it.p === 0) {
          priceHtml = '<span style="color:var(--status-ok)">' + (it.label || 'Бесплатно') + '</span>';
        } else if (pr.final < pr.base) {
          priceHtml = '<s>' + fmt(pr.base) + '</s>' + fmt(pr.final);
        } else if (it.max) {
          priceHtml = fmt(pr.final) + '–' + fmt(it.max);
        } else {
          priceHtml = fmt(pr.final);
        }
        return (
          '<button type="button" class="calc-row' + (isOn ? ' on' : '') + '" data-ckey="' + key + '">' +
            '<span class="calc-box" aria-hidden="true">' + (isOn ? '✓' : '') + '</span>' +
            '<span class="calc-row-name">' + it.n + '</span>' +
            '<span class="calc-row-dur tnum">' + (it.d || '') + '</span>' +
            '<span class="calc-row-price tnum">' + priceHtml + '</span>' +
          '</button>'
        );
      }).join('');

      rowsBox.querySelectorAll('.calc-row').forEach(function (row, idx) {
        row.addEventListener('click', function () {
          markEngaged();
          var key = row.getAttribute('data-ckey');
          if (selected[key]) delete selected[key];
          else selected[key] = { catId: c.id, name: items[idx].n, base: items[idx].p, noPromo: !!items[idx].noPromo, dur: items[idx].d || '' };
          renderRows();
          renderFolio();
        });
      });
    }

    function renderFolio() {
      var listEl = document.getElementById('folioList');
      var sumEl = document.getElementById('folioSum');
      var saveEl = document.getElementById('folioSave');
      var tgEl = document.getElementById('folioTg');
      var keys = Object.keys(selected);

      if (!keys.length) {
        if (listEl) listEl.innerHTML = '<div class="folio-empty">Отметьте одну или несколько процедур слева — сразу посчитаем итог со скидками.</div>';
        if (sumEl) sumEl.textContent = '0\u00a0₽';
        if (saveEl) saveEl.textContent = 'Скидка −50% на ENIGMA и −20% на Morpheus 8';
        if (tgEl) tgEl.href = tgHref('Здравствуйте! Хочу подобрать процедуры и записаться в Natalia Trus Studio.');
        return;
      }

      var total = 0, rawTotal = 0;
      var lines = [];
      if (listEl) {
        listEl.innerHTML = keys.map(function (k) {
          var item = selected[k];
          var pr = calcItemPrice(item.catId, item.base, item.noPromo);
          total += pr.final;
          rawTotal += pr.base;
          lines.push('• ' + item.name + ' — ' + (pr.final ? pr.final.toLocaleString('ru-RU') + ' ₽' : '0 ₽'));
          return '<div class="folio-item"><span>' + item.name + '</span><span class="tnum">' + (pr.final ? fmt(pr.final) : '0\u00a0₽') + '<button type="button" data-rm="' + k + '" aria-label="Удалить">✕</button></span></div>';
        }).join('');
        listEl.querySelectorAll('[data-rm]').forEach(function (b) {
          b.addEventListener('click', function () {
            delete selected[b.getAttribute('data-rm')];
            renderRows();
            renderFolio();
          });
        });
      }

      if (sumEl) sumEl.textContent = fmt(total);
      var diff = rawTotal - total;
      if (saveEl) {
        saveEl.textContent = diff > 0 ? ('Ваша выгода: ' + fmt(diff)) : 'Базовый прайс студии';
      }
      var tags = [];
      if (mods.first) tags.push('Первый визит');
      if (mods.morning) tags.push('Утро до 12:00');
      if (mods.men) tags.push('Мужской прайс');
      var msg = 'Здравствуйте! Хочу записаться на выбранные процедуры в Natalia Trus Studio' +
        (tags.length ? ' (' + tags.join(', ') + ')' : '') + ':\n' +
        lines.join('\n') + '\nИтого: ' + total.toLocaleString('ru-RU') + ' ₽.\nПодскажите ближайшие свободные окна.';
      if (tgEl) tgEl.href = tgHref(msg);
    }

    document.querySelectorAll('[data-cmod]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var m = btn.getAttribute('data-cmod');
        mods[m] = !mods[m];
        if (m === 'men') {
          Object.keys(selected).forEach(function (k) {
            if (k.indexOf('wax-w__') === 0 || k.indexOf('wax-m__') === 0) delete selected[k];
          });
        }
        document.querySelectorAll('[data-cmod]').forEach(function (x) {
          x.classList.toggle('on', !!mods[x.getAttribute('data-cmod')]);
        });
        renderCats();
        renderRows();
        renderFolio();
      });
    });

    var clearBtn = document.getElementById('folioClear');
    if (clearBtn) {
      clearBtn.addEventListener('click', function () {
        selected = {};
        renderRows();
        renderFolio();
      });
    }

    renderCats();
    renderRows();
    renderFolio();
  }

  /* ------------------------------------------------------------------------
     12. SECTION 09: FEAR-FILTERED VERIFIED REVIEWS & FAQ ACCORDION
     ------------------------------------------------------------------------ */
  function initReviewsAndFaq() {
    var box = document.getElementById('revCards');
    var chips = document.querySelectorAll('.rev-chip');
    if (box && NT.reviews) {
      var TAGGED = NT.reviews.map(function (r, idx) {
        var tags = ['all'];
        if (/безболезн|боли|покалыван|дискомфорт/i.test(r.text)) tags.push('pain');
        if (/5 сеанс|первого сеанса|первой процедур|лазерн/i.test(r.text)) tags.push('laser5');
        if (/воском|депиляц|косметолог|косметик|полимер/i.test(r.text)) tags.push('wax');
        return Object.assign({ tags: tags, idx: idx }, r);
      });

      function renderReviews(filter) {
        var list = TAGGED.filter(function (r) { return filter === 'all' || r.tags.indexOf(filter) !== -1; });
        box.innerHTML = list.map(function (r) {
          return (
            '<article class="rev-card">' +
              '<p class="rev-quote">«' + r.text + '»</p>' +
              '<div class="rev-meta"><span>' + r.who + '</span><span>' + r.date + ' · 5,0 ★</span></div>' +
            '</article>'
          );
        }).join('');
      }

      chips.forEach(function (ch) {
        ch.addEventListener('click', function () {
          chips.forEach(function (x) {
            x.classList.toggle('on', x === ch);
            x.setAttribute('aria-selected', String(x === ch));
          });
          renderReviews(ch.getAttribute('data-rf'));
        });
      });
      renderReviews('all');
    }

    document.querySelectorAll('.faq-q').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var item = btn.closest('.faq-item');
        var wasOpen = item.classList.contains('open');
        document.querySelectorAll('.faq-item.open').forEach(function (x) {
          x.classList.remove('open');
          var q = x.querySelector('.faq-q');
          if (q) q.setAttribute('aria-expanded', 'false');
        });
        if (!wasOpen) {
          item.classList.add('open');
          btn.setAttribute('aria-expanded', 'true');
        }
      });
    });
  }

  /* ------------------------------------------------------------------------
     13. SUBPAGE ENGINES (FULL 3-COL PRICES, .ICS PREP CALENDAR, SCHOOL FORM)
     ------------------------------------------------------------------------ */
  function initSubpages() {
    /* Full 3-Column Price List (prices.html) */
    var pricesMain = document.getElementById('ntPrices');
    if (pricesMain && NT.categories) {
      var side = document.getElementById('pSideNav');
      var search = document.getElementById('pSearch');
      var mode = 'base';
      var bag = {};

      function priceFor(cat, p, noPromo) {
        if (!p) return 0;
        if (mode === 'first' && cat.promoFirst && !noPromo) return Math.round(p * (1 - cat.promoFirst));
        if (mode === 'morning' && (cat.id === 'laser-classic' || cat.id.indexOf('wax') === 0 || cat.id === 'body' || cat.id === 'brows')) return Math.round(p * 0.9);
        if (mode === 'men' && cat.menPlus) return Math.round(p * (1 + cat.menPlus));
        return p;
      }

      function renderSide() {
        if (!side) return;
        side.innerHTML = NT.categories.map(function (c) {
          return '<a href="#cat-' + c.id + '"><span>' + c.short + '</span><span class="tnum" style="color:var(--ink-subtle)">' + c.items.length + '</span></a>';
        }).join('');
      }

      function renderBag() {
        var ul = document.getElementById('pBagItems');
        var sum = document.getElementById('pBagSum');
        var save = document.getElementById('pBagSave');
        var tg = document.getElementById('pBagTg');
        var ks = Object.keys(bag);
        if (!ks.length) {
          if (ul) ul.innerHTML = '<div class="folio-empty">Нажмите на любую услугу в прайсе, чтобы добавить её в расчёт визита.</div>';
          if (sum) sum.textContent = '0\u00a0₽';
          if (save) save.textContent = 'Переключайте скидки сверху';
          if (tg) tg.href = NT.tgChat;
          return;
        }
        var tot = 0, baseTot = 0, lines = [];
        if (ul) {
          ul.innerHTML = ks.map(function (k) {
            var it = bag[k];
            var fp = priceFor(it.cat, it.item.p, it.item.noPromo);
            tot += fp; baseTot += it.item.p;
            lines.push('• ' + it.item.n + ' — ' + (fp ? fp.toLocaleString('ru-RU') + ' ₽' : 'Бесплатно'));
            return '<div class="folio-item"><span>' + it.item.n + '</span><span class="tnum">' + (fp ? fmt(fp) : '0\u00a0₽') + '<button type="button" data-pbrm="' + k + '">✕</button></span></div>';
          }).join('');
          ul.querySelectorAll('[data-pbrm]').forEach(function (b) {
            b.addEventListener('click', function () { delete bag[b.getAttribute('data-pbrm')]; renderList(); renderBag(); });
          });
        }
        if (sum) sum.textContent = fmt(tot);
        if (save) save.textContent = baseTot > tot ? ('Выгода: ' + fmt(baseTot - tot)) : 'Оплата в студии — наличными';
        if (tg) tg.href = tgHref('Здравствуйте! Хочу записаться на выбранные услуги из прайса Natalia Trus Studio:\n' + lines.join('\n') + '\nИтого: ' + tot.toLocaleString('ru-RU') + ' ₽.');
      }

      function renderList() {
        var q = (search && search.value.trim().toLowerCase()) || '';
        pricesMain.innerHTML = NT.categories.map(function (c) {
          var filtered = c.items.filter(function (it) {
            return !q || it.n.toLowerCase().indexOf(q) !== -1 || c.title.toLowerCase().indexOf(q) !== -1;
          });
          if (!filtered.length) return '';
          var rows = filtered.map(function (it) {
            var key = c.id + '__' + it.n;
            var on = !!bag[key];
            var fp = priceFor(c, it.p, it.noPromo);
            var prHtml = it.p === 0
              ? '<span style="color:var(--status-ok)">' + (it.label || 'Бесплатно') + '</span>'
              : (fp < it.p ? '<s>' + fmt(it.p) + '</s>' + fmt(fp) : (it.max && fp === it.p ? fmt(it.p) + '–' + fmt(it.max) : fmt(fp)));
            return '<button type="button" class="calc-row' + (on ? ' on' : '') + '" data-pcat="' + c.id + '" data-pname="' + it.n.replace(/"/g, '&quot;') + '">' +
              '<span class="calc-box">' + (on ? '✓' : '') + '</span>' +
              '<span class="calc-row-name">' + it.n + '</span>' +
              '<span class="calc-row-dur tnum">' + (it.d || '') + '</span>' +
              '<span class="calc-row-price tnum">' + prHtml + '</span>' +
            '</button>';
          }).join('');
          return '<section class="p-cat-sec" id="cat-' + c.id + '"><div class="p-cat-hd"><h2 class="h3">' + c.title + '</h2><div class="p-cat-note">' + c.note + '</div></div><div class="calc-rows">' + rows + '</div></section>';
        }).join('') || '<p class="lead">По запросу ничего не найдено.</p>';

        pricesMain.querySelectorAll('.calc-row').forEach(function (r) {
          r.addEventListener('click', function () {
            var cid = r.getAttribute('data-pcat');
            var nm = r.getAttribute('data-pname');
            var cat = NT.categories.find(function (c) { return c.id === cid; });
            var item = cat && cat.items.find(function (i) { return i.n === nm; });
            if (!cat || !item) return;
            var key = cid + '__' + nm;
            if (bag[key]) delete bag[key];
            else bag[key] = { cat: cat, item: item };
            renderList();
            renderBag();
          });
        });
      }

      document.querySelectorAll('[data-pmode]').forEach(function (b) {
        b.addEventListener('click', function () {
          mode = b.getAttribute('data-pmode');
          document.querySelectorAll('[data-pmode]').forEach(function (x) { x.classList.toggle('on', x === b); });
          renderList();
          renderBag();
        });
      });
      if (search) search.addEventListener('input', renderList);
      var pClr = document.getElementById('pBagClear');
      if (pClr) pClr.addEventListener('click', function () { bag = {}; renderList(); renderBag(); });

      renderSide();
      renderList();
      renderBag();
    }

    /* .ICS Laser Prep Calendar Download (laser.html) */
    var dlBtn = document.getElementById('dlPrepIcs');
    if (dlBtn) {
      dlBtn.addEventListener('click', function () {
        var inp = document.getElementById('prepDate');
        var msg = document.getElementById('prepMsg');
        var d = inp && inp.value ? new Date(inp.value + 'T10:00:00') : new Date(Date.now() + 86400000 * 2);
        d.setDate(d.getDate() - 1);
        var pad = function (n) { return (n < 10 ? '0' : '') + n; };
        var ds = '' + d.getFullYear() + pad(d.getMonth() + 1) + pad(d.getDate());
        var ics = [
          'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Natalia Trus Studio//RU',
          'BEGIN:VEVENT',
          'DTSTART:' + ds + 'T190000',
          'DTEND:' + ds + 'T193000',
          'SUMMARY:Подготовка к лазеру ENIGMA 2000W — Natalia Trus Studio',
          'DESCRIPTION:Побрейте зону бритвой за 24 ч до визита. Завтра без крема и дезодоранта. Оплата в студии наличными. Адрес: Долгопрудный, Первомайская ул., 17.',
          'LOCATION:Долгопрудный, Первомайская ул., 17',
          'END:VEVENT', 'END:VCALENDAR'
        ].join('\r\n');
        var blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
        var a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = 'podgotovka-enigma-natalia-trus.ics';
        a.click();
        if (msg) msg.textContent = 'Файл напоминания скачан — откройте его, чтобы добавить событие в календарь.';
      });
    }

    /* School Course Application Form (school.html) */
    var scForm = document.getElementById('schoolForm');
    if (scForm) {
      scForm.addEventListener('submit', function (e) {
        e.preventDefault();
        var course = document.getElementById('scCourse').value;
        var name = document.getElementById('scName').value.trim();
        var phone = document.getElementById('scPhone').value.trim();
        var done = document.getElementById('scDone');
        var tg = document.getElementById('scTg');
        var text = 'Здравствуйте, Наталья! Хочу записаться на обучение:\n• Программа: ' + course + '\n• Имя: ' + name + '\n• Телефон: ' + phone + '\nПодскажите ближайшие даты.';
        if (tg) tg.href = tgHref(text);
        if (done) done.hidden = false;
        sendAdminHook({ event: 'school_apply', course: course, client_name: name, phone: phone });
      });
    }
  }

  /* ------------------------------------------------------------------------
     BOOT
     ------------------------------------------------------------------------ */
  injectShell();
  initShellBehavior();
  initAiAdmin();
  initHeroEntrance();
  initEnigmaLab();
  initProtocolQuiz();
  initIndexMatrix();
  initTechConsole();
  initSterility();
  initGiftPreview();
  initLookbook();
  initVisitBuilder();
  initReviewsAndFaq();
  initSubpages();
})();
