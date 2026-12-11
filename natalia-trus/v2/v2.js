/* Вариант B — интерактив: меню, карта зон, визит, аппараты, сертификат */
(function () {
  'use strict';
  document.documentElement.classList.add('js');
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var body = document.body, head = $('.v2-head');

  /* ---------- header ---------- */
  function onScroll() {
    if (!head) return;
    head.classList.toggle('v2-head--solid', scrollY > innerHeight - 120);
  }
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  /* ---------- menu ---------- */
  var menu = $('#v2Menu'), burger = $('#v2Burger'), close = $('#v2MenuClose');
  function openMenu() {
    menu.classList.add('open'); body.style.overflow = 'hidden';
    burger && burger.setAttribute('aria-expanded', 'true');
    setTimeout(function () { close && close.focus(); }, 300);
  }
  function closeMenu() {
    menu.classList.remove('open'); body.style.overflow = '';
    burger && burger.setAttribute('aria-expanded', 'false');
  }
  burger && burger.addEventListener('click', openMenu);
  close && close.addEventListener('click', closeMenu);
  $$('#v2Menu a').forEach(function (a) { a.addEventListener('click', closeMenu); });
  addEventListener('keydown', function (e) { if (e.key === 'Escape') closeMenu(); });

  /* ---------- reveal ---------- */
  var io = 'IntersectionObserver' in window ? new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { threshold: .1, rootMargin: '0px 0px -6% 0px' }) : null;
  $$('[data-rv]').forEach(function (el) { io ? io.observe(el) : el.classList.add('in'); });

  /* ---------- zones ---------- */
  var ZONES = [
    { id: 'underarms', name: 'Подмышки', price: 5000, min: 35, img: '../ph/laser-enigma.webp', note: 'самая частая зона' },
    { id: 'bikini', name: 'Глубокое бикини', price: 15000, min: 50, img: '../ph/proc-wax-leg.webp', note: 'метод 5 сеансов' },
    { id: 'shins', name: 'Голень', price: 8000, min: 40, img: '../ph/laser-enigma.webp', note: 'курс 5 процедур' },
    { id: 'thighs', name: 'Бёдра', price: 13000, min: 60, img: '../ph/studio-mirror.webp', note: 'комфортный протокол' },
    { id: 'face', name: 'Лицо', price: 6000, min: 25, img: '../ph/proc-wax-face.webp', note: 'по показаниям' },
    { id: 'arms', name: 'Руки до локтя', price: 8000, min: 45, img: '../ph/proc-wax-men.webp', note: 'деликатно' }
  ];
  var media = $('#v2ZoneMedia'), tag = $('#v2ZoneTag'), list = $('#v2ZoneList');
  var visit = [];
  var fmt = function (n) { return Math.round(n).toLocaleString('ru-RU').replace(/\u00a0/g, ' ') + ' ₽'; };
  var imgs = ZONES.map(function (z, i) {
    var im = document.createElement('img');
    im.src = z.img; im.alt = z.name; im.loading = 'lazy';
    if (i === 0) im.className = 'on';
    media && media.appendChild(im);
    return im;
  });
  function paintZone(i) {
    imgs.forEach(function (im, n) { im.classList.toggle('on', n === i); });
    if (tag) tag.textContent = ZONES[i].name + ' · ' + ZONES[i].min + ' мин';
  }
  if (list) {
    list.innerHTML = ZONES.map(function (z, i) {
      return '<button type="button" class="v2-zone" data-i="' + i + '" aria-pressed="false">' +
        '<span><b>' + z.name + '</b><small>' + z.note + ' · ' + z.min + ' мин</small></span>' +
        '<span class="price">' + fmt(z.price) + '</span>' +
        '<span class="v2-zone__add">Добавлено в визит · нажмите, чтобы убрать</span></button>';
    }).join('');
    var zbtns = $$('.v2-zone', list);
    zbtns.forEach(function (b) {
      b.addEventListener('mouseenter', function () { paintZone(+b.dataset.i); });
      b.addEventListener('click', function () { toggleZone(+b.dataset.i, b, zbtns); });
    });
    paintZone(0);
  }
  function toggleZone(i, btn, all) {
    var id = ZONES[i].id, k = visit.indexOf(id);
    if (k >= 0) visit.splice(k, 1); else visit.push(id);
    btn.setAttribute('aria-pressed', k < 0);
    renderVisit();
  }
  function renderVisit() {
    var sum = visit.reduce(function (a, id) { return a + ZONES.filter(function (z) { return z.id === id; })[0].price; }, 0);
    var mins = visit.reduce(function (a, id) { return a + ZONES.filter(function (z) { return z.id === id; })[0].min; }, 0);
    var disc = $('#v2Disc'); var half = disc && disc.checked;
    var total = half ? sum / 2 : sum;
    var cnt = visit.length;
    var t = $('#v2VisitTotal'), l = $('#v2VisitList'), time = $('#v2VisitTime');
    if (t) t.textContent = cnt ? (half ? fmt(total) : 'от ' + fmt(total)) : '—';
    if (time) time.textContent = cnt ? cnt + ' зон · ~' + mins + ' мин' : 'ничего не выбрано';
    if (l) l.textContent = cnt ? visit.map(function (id) { return ZONES.filter(function (z) { return z.id === id; })[0].name; }).join(' · ') : 'Выберите зоны в списке — стоимость и время посчитаются сами.';
    var book = $('#v2VisitBook');
    if (book) book.href = 'https://n1303685.yclients.com/company/1296426/personal/select-time?o=';
  }
  var disc = $('#v2Disc');
  disc && disc.addEventListener('change', renderVisit);
  renderVisit();

  /* копировать набор */
  var copyBtn = $('#v2VisitCopy');
  copyBtn && copyBtn.addEventListener('click', function () {
    var text = 'Хочу записаться: ' + (visit.length ? visit.map(function (id) { return ZONES.filter(function (z) { return z.id === id; })[0].name; }).join(', ') : 'консультация') + '.';
    var done = function () { copyBtn.textContent = 'Скопировано ✓'; setTimeout(function () { copyBtn.textContent = 'Скопировать'; }, 1600); };
    if (navigator.clipboard) navigator.clipboard.writeText(text).then(done, done); else done();
  });

  /* ---------- аппараты ---------- */
  var tabs = $$('.v2-tab'), panels = $$('.v2-panel');
  tabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      tabs.forEach(function (t) { t.setAttribute('aria-selected', t === tab); });
      panels.forEach(function (p) { p.hidden = p.id !== tab.getAttribute('aria-controls'); });
    });
  });

  /* ---------- сертификат ---------- */
  var amounts = $$('.v2-amounts button'), cardVal = $('#v2CardVal'), card = $('.v2-card');
  amounts.forEach(function (b) {
    b.addEventListener('click', function () {
      amounts.forEach(function (x) { x.setAttribute('aria-pressed', x === b); });
      if (cardVal) cardVal.textContent = fmt(+b.dataset.v);
      var link = $('#v2CertLink');
      if (link) link.href = '../gift.html';
    });
  });
  if (card) card.addEventListener('pointermove', function (e) {
    var r = card.getBoundingClientRect();
    card.style.setProperty('--mx', (e.clientX - r.left) + 'px');
    card.style.setProperty('--my', (e.clientY - r.top) + 'px');
  });

  /* ---------- плавные якоря ---------- */
  document.addEventListener('click', function (e) {
    var a = e.target.closest('a[href^="#"]');
    if (!a) return;
    var el = $(a.getAttribute('href'));
    if (!el) return;
    e.preventDefault();
    closeMenu();
    window.scrollTo({ top: el.getBoundingClientRect().top + scrollY - 70, behavior: 'smooth' });
  });
})();
