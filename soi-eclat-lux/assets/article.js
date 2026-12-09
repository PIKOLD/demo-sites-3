/* Журнал: прогресс чтения и активное содержание */
(function () {
  'use strict';
  const $ = (s, c) => (c || document).querySelector(s);
  const $$ = (s, c) => Array.from((c || document).querySelectorAll(s));
  const bar = $('#progress');
  const toc = $$('.art-toc a');
  const heads = $$('.art section[id]');
  function onScroll() {
    const h = document.documentElement;
    const max = h.scrollHeight - innerHeight;
    if (bar) bar.style.width = (max > 0 ? (scrollY / max) * 100 : 0) + '%';
    if (!heads.length) return;
    let cur = heads[0];
    for (const s of heads) if (s.getBoundingClientRect().top < 180) cur = s;
    toc.forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + cur.id));
  }
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  toc.forEach(a => a.addEventListener('click', e => {
    const el = $(a.getAttribute('href'));
    if (!el) return;
    e.preventDefault();
    const y = el.getBoundingClientRect().top + scrollY - 110;
    window.scrollTo({ top: y, behavior: 'smooth' });
  }));
})();
