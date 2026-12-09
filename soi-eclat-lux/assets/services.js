/* Каталог услуг: фильтр по направлениям */
(function () {
  'use strict';
  const $ = (s, c) => (c || document).querySelector(s);
  const $$ = (s, c) => Array.from((c || document).querySelectorAll(s));
  const cats = $('.cat');
  const cards = $$('.pcard[data-dir]');
  if (!cats || !cards.length) return;
  const cnt = $('#scount');
  cats.addEventListener('click', e => {
    const b = e.target.closest('button');
    if (!b) return;
    const dir = b.dataset.dir;
    $$('button', cats).forEach(x => x.setAttribute('aria-pressed', x === b));
    let n = 0;
    cards.forEach(c => {
      const on = dir === 'all' || c.dataset.dir === dir;
      c.hidden = !on;
      if (on) n++;
    });
    if (cnt) cnt.textContent = n;
    const empty = $('#sempty');
    if (empty) empty.hidden = n > 0;
  });
  if (cnt) cnt.textContent = cards.length;
})();
