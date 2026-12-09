/* Éclat Club: реферальный код и копирование */
(function () {
  'use strict';
  const $ = (s, c) => (c || document).querySelector(s);
  const name = $('#refName'), code = $('#refCode'), copy = $('#refCopy'), share = $('#refShare');
  if (!name || !code) return;
  const translit = {
    а: 'a', б: 'b', в: 'v', г: 'g', д: 'd', е: 'e', ё: 'e', ж: 'zh', з: 'z', и: 'i', й: 'y', к: 'k', л: 'l', м: 'm',
    н: 'n', о: 'o', п: 'p', р: 'r', с: 's', т: 't', у: 'u', ф: 'f', х: 'h', ц: 'c', ч: 'ch', ш: 'sh', щ: 'sch',
    ъ: '', ы: 'y', ь: '', э: 'e', ю: 'yu', я: 'ya'
  };
  function make(v) {
    const s = v.toLowerCase().trim().replace(/[^a-zа-яё\s-]/gi, '').split(/\s+/)[0] || 'soi';
    const tr = s.split('').map(c => translit[c] !== undefined ? translit[c] : c).join('').replace(/[^a-z]/g, '').toUpperCase();
    return 'SE-' + (tr || 'SOI').slice(0, 8) + '-' + String(1000 + Math.floor(Math.random() * 8999));
  }
  name.addEventListener('input', () => {
    code.textContent = name.value.trim() ? make(name.value) : 'SE-••••-••••';
    if (share) share.dataset.code = code.textContent;
  });
  if (copy) copy.addEventListener('click', () => {
    const v = code.textContent;
    if (!/^SE-[A-Z0-9]{2,8}-\d{4}$/.test(v)) return;
    const done = () => { copy.textContent = 'Скопировано ✓'; setTimeout(() => copy.textContent = 'Скопировать', 1800); };
    if (navigator.clipboard) navigator.clipboard.writeText(v).then(done, done); else done();
  });
  if (share) share.addEventListener('click', () => {
    const v = code.textContent;
    if (!/^SE-[A-Z0-9]{2,8}-\d{4}$/.test(v)) return;
    const text = encodeURIComponent('Дарю тебе скидку 10% на первый визит в Soi Éclat. Мой код: ' + v + ' — скажи его администратору при записи.');
    window.open('https://t.me/share/url?url=' + encodeURIComponent(location.href) + '&text=' + text, '_blank', 'noopener');
  });
})();
