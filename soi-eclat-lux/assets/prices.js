/* Прайс-лист: поиск, категории, счётчик */
(function () {
  'use strict';
  const $ = (s, c) => (c || document).querySelector(s);
  const $$ = (s, c) => Array.from((c || document).querySelectorAll(s));
  const q = $('#q'), cats = $('.cats'), pl = $('#pl');
  if (!q || !pl) return;
  const groups = $$('.price-group', pl);
  const empty = $('.pl__empty');
  let cat = 'all';

  if (cats) {
    cats.addEventListener('click', e => {
      const b = e.target.closest('button');
      if (!b) return;
      cat = b.dataset.cat;
      $$('button', cats).forEach(x => x.setAttribute('aria-pressed', x === b));
      render();
    });
  }
  function render() {
    const s = q.value.trim().toLowerCase();
    let shown = 0;
    groups.forEach(g => {
      let n = 0;
      $$('.row', g).forEach(row => {
        const matchCat = cat === 'all' || g.dataset.dir === cat;
        const matchText = !s || row.textContent.toLowerCase().indexOf(s) >= 0;
        const on = matchCat && matchText;
        row.hidden = !on;
        if (on) n++;
      });
      g.hidden = n === 0;
      shown += n;
    });
    if (empty) {
      empty.hidden = shown > 0;
      empty.textContent = 'По запросу «' + q.value.trim() + '» ничего не нашлось. Спросите администратора в чате — подберём вместе.';
    }
    const cnt = $('#pcount');
    if (cnt) cnt.textContent = shown;
  }
  q.addEventListener('input', render);
  render();
})();
