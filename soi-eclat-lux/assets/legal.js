/* cookie-плашка: только необходимые, аналитика — по согласию.
   Показываем после первого скролла (или через 12 секунд), чтобы не закрывать первый экран. */
(function () {
  try { if (localStorage.getItem('se_ck')) return; } catch (e) { return; }
  var b = document.createElement('div');
  b.className = 'ck';
  b.setAttribute('role', 'region');
  b.setAttribute('aria-label', 'Cookies');
  b.innerHTML = '<p>Мы используем необходимые cookies, чтобы сайт работал. Аналитику включим только с вашего согласия. <a href="docs.html#cookies">Подробнее</a></p><div><button type="button" data-v="all">Принять</button><button type="button" data-v="need">Только необходимые</button></div>';
  document.body.appendChild(b);
  var shown = false;
  function show() {
    if (shown) return;
    shown = true;
    b.classList.add('on');
  }
  addEventListener('scroll', function () { if (scrollY > 220) show(); }, { passive: true });
  setTimeout(show, 12000);
  b.addEventListener('click', function (e) {
    var t = e.target.closest('button');
    if (!t) return;
    try { localStorage.setItem('se_ck', t.dataset.v); } catch (_) {}
    b.classList.remove('on');
    setTimeout(function () { b.remove(); }, 500);
  });
})();
