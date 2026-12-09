/* Аналитика: единая точка для событий. Демо — события только в dataLayer/консоль.
   На рабочем сайте сюда подключаются Яндекс.Метрика и цели. */
(function () {
  'use strict';
  window.dataLayer = window.dataLayer || [];
  function track(event, params) {
    var payload = Object.assign({ event: event, page: location.pathname }, params || {});
    window.dataLayer.push(payload);
    if (location.search.indexOf('debug') >= 0) console.log('[analytics]', payload);
  }
  window.SEtrack = track;
  track('page_view', { title: document.title });

  document.addEventListener('click', function (e) {
    var a = e.target.closest('a,button');
    if (!a) return;
    var href = a.getAttribute('href') || '';
    var label = (a.getAttribute('aria-label') || a.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 60);
    if (a.hasAttribute('data-book') || href.indexOf('book.html') === 0) track('booking_click', { label: label, place: location.pathname });
    else if (href.indexOf('tel:') === 0) track('phone_click', { phone: href });
    else if (href.indexOf('t.me') >= 0 || href.indexOf('wa.me') >= 0 || href.indexOf('vk.com') >= 0) track('messenger_click', { link: href });
    else if (href.indexOf('gift.html') === 0) track('gift_click', { label: label });
    else if (a.classList.contains('add')) {
      var on = a.getAttribute('aria-pressed') === 'true';
      track(on ? 'plan_remove' : 'plan_add', { item: a.getAttribute('data-n'), price: a.getAttribute('data-p') });
    }
  }, true);

  document.addEventListener('se:plan-updated', function () {
    try { track('plan_from_quiz', { items: JSON.parse(localStorage.getItem('se_plan_v3') || '[]').length }); } catch (e) {}
  });

  /* дочитывание статьи */
  if (document.body.classList.contains('is-article')) {
    var sent = false;
    addEventListener('scroll', function () {
      if (sent) return;
      var h = document.documentElement;
      if ((scrollY + innerHeight) / h.scrollHeight > 0.85) { sent = true; track('article_read', { title: document.title }); }
    }, { passive: true });
  }
})();
