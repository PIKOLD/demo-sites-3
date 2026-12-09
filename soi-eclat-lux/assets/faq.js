/* FAQ: поиск по вопросам */
(function () {
  'use strict';
  const $ = (s, c) => (c || document).querySelector(s);
  const $$ = (s, c) => Array.from((c || document).querySelectorAll(s));
  const q = $('#fq');
  if (!q) return;
  const items = $$('.qa details');
  const empty = $('#fempty');
  q.addEventListener('input', () => {
    const s = q.value.trim().toLowerCase();
    let n = 0;
    items.forEach(d => {
      const on = !s || d.textContent.toLowerCase().indexOf(s) >= 0;
      d.hidden = !on;
      if (on) n++;
    });
    $$('.qa').forEach(g => { if (!g.querySelector('details:not([hidden])')) g.hidden = true; else g.hidden = false; });
    if (empty) empty.hidden = n > 0;
  });
})();
