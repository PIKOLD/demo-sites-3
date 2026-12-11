/* Главная v3 — лёгкий слой: карточки услуг, отзывы, появление блоков */
(function () {
  'use strict';
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var NT = window.NT || {};

  /* --- услуги --- */
  var SERVICES = [
    { id: 'laser5', img: 'ph/laser-enigma-s.webp', title: 'Лазер · 5 сеансов', desc: 'До 70–90% волос уже после первого визита', href: 'laser.html', label: '5 сеансов', price: 'от 5 000 ₽' },
    { id: 'laser-classic', img: 'ph/equip-cosmo-s.webp', title: 'Лазер · классика', desc: 'Деликатный протокол на ENIGMA 2000W', href: 'laser.html', label: 'до 12:00 −10%', price: 'от 2 000 ₽' },
    { id: 'morpheus', img: 'ph/proc-mask-s.webp', title: 'Morpheus 8', desc: 'Плотность кожи и овал без операции', href: 'laser.html', label: '−20%', price: 'от 8 000 ₽' },
    { id: 'wax', img: 'ph/wax-stand-s.webp', title: 'Полимерная депиляция', desc: 'Мягкий воск, спокойная кожа', href: 'prices.html', label: 'жен. и муж.', price: 'от 700 ₽' },
    { id: 'cosmo', img: 'ph/cosmo-isov-s.webp', title: 'Косметология', desc: 'Уходовые протоколы и чистки', href: 'prices.html', label: 'по показаниям', price: 'от 1 000 ₽' },
    { id: 'school', img: 'ph/studio-diplomas-s.webp', title: 'Обучение мастеров', desc: 'Курсы лазерной эпиляции и депиляции', href: 'school.html', label: 'с сертификатом', price: 'от 8 000 ₽' }
  ];
  var grid = $('#v3Services');
  if (grid) {
    grid.innerHTML = SERVICES.map(function (s) {
      var cat = (NT.categories || []).filter(function (c) { return c.id === s.id; })[0];
      var min = cat && cat.items ? Math.min.apply(null, cat.items.map(function (i) { return i.p; }).filter(function (p) { return p > 0; })) : 0;
      return '<a class="v3-card" href="' + s.href + '">' +
        '<div class="v3-card__img"><img src="' + s.img + '" alt="' + s.title + '"></div>' +
        '<div class="v3-card__c"><h3>' + s.title + '</h3><p>' + s.desc + '</p>' +
        '<div class="v3-card__b"><span>' + s.label + '</span><b>' + (s.price || (min ? 'от ' + min.toLocaleString('ru-RU') + ' ₽' : 'по записи')) + '</b></div>' +
        '</div></a>';
    }).join('');
  }

  /* --- отзывы --- */
  var rev = $('#v3Reviews');
  if (rev && NT.reviews) {
    rev.innerHTML = NT.reviews.slice(0, 3).map(function (r) {
      var text = r.text.length > 190 ? r.text.slice(0, 188).replace(/[,.;]\s*$/, '') + '…' : r.text;
      return '<figure class="v3-quote"><div class="v3-rev__stars" aria-hidden="true">★★★★★</div><p>«' + text + '»</p><footer>' + r.who + ' · ' + r.date.split('·')[0].trim() + '</footer></figure>';
    }).join('');
  }

  /* --- мягкое появление --- */
  var items = $$('[data-rv]');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: .08 });
    items.forEach(function (el, i) { el.style.transitionDelay = (Math.min(i % 3, 2) * 60) + 'ms'; io.observe(el); });
  } else items.forEach(function (el) { el.classList.add('in'); });

  /* --- год в копирайте подвала (если есть) --- */
  var y = $('#v3Year');
  if (y) y.textContent = new Date().getFullYear();
})();
