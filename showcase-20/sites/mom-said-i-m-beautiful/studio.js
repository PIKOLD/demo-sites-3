/* Mom said I’m beautiful · 14.12.2026 */
(() => {
  'use strict';
  const $ = (s, root = document) => root.querySelector(s);
  const $$ = (s, root = document) => Array.from(root.querySelectorAll(s));
  const icon = id => '<svg class="icon" aria-hidden="true"><use href="#' + id + '"/></svg>';
  const idText = id => String(id).padStart(2, '0');
  const gallery = $('#viewer');
  const drawer = $('#order');
  const menu = $('#menu');
  const burger = $('.burger');
  const phone = '+79652491207';
  const storageKey = 'mom-said-beautiful.moscow.likes.v1';
  const moods = ['Нежно', 'Дерзко', 'Игриво', 'С блеском'];
  const colors = ['#ffaed1', '#ff4e45', '#ffe72e', '#9fbaff'];
  const lengths = ['Короткие', 'Средние', 'Длинные'];
  // Номер всегда соответствует исходному фото из 2ГИС.
  const works = [
    [4, 'Малиновый микс', 'Ягодный принт, розовый фон и фисташковые звёзды', 2, [1,2]],
    [6, 'Пломбир', 'Пастельные пятна с объёмными каплями на квадратной форме', 1, [2,0]],
    [7, 'Ночной хром', 'Чёрный глянец, серебристые полосы и объёмные звёзды', 0, [1,3]],
    [1, 'Морская пена', 'Голубые волны и прозрачные объёмные детали', 2, [0,3]],
    [2, 'Леденцы', 'Полупрозрачная розовая база и цветные кристаллы', 1, [3,0]],
    [13, 'Все принты сразу', 'Розовые полоски, пятна и голубые акценты на длинном миндале', 2, [2,1]],
    [11, 'Зефирный френч', 'Разноцветные пастельные кончики с округлой линией', 0, [0,2]],
    [3, 'Леопард и мята', 'Пятнистый принт, мятный и молочный с контрастными точками', 2, [1,2]],
    [8, 'Диско', 'Серебристый блеск и крупное переливающееся конфетти', 0, [3,2]],
    [10, 'Бантики', 'Розовые банты и пастельные полосы на длинном квадрате', 2, [2,0,3]],
    [14, 'Горький шоколад', 'Тёмная база с голубыми волнистыми линиями', 0, [1]],
    [5, 'Синий лёд', 'Дымчато-голубой металлик и мерцающая мозаика', 0, [0,3]]
  ].map(([id, title, desc, size, tags]) => ({ id, title, desc, size, tags }));
  const lookup = id => works.find(w => w.id === Number(id));
  const byIds = ids => ids.map(lookup).filter(Boolean);
  const validIds = list => Array.isArray(list) ? [...new Set(byIds(list).map(w => w.id))] : [];
  const services = ['Маникюр','Маникюр с дизайном','Маникюр с гель-лаком','Аппаратный маникюр','Японский маникюр','Мужской маникюр','Женский педикюр','Мужской педикюр','Аппаратный педикюр','Наращивание ногтей гелем','Наращивание ногтей акрилом','Коррекция бровей','Окрашивание бровей','Ламинирование бровей','Наращивание ресниц','Ламинирование ресниц','Окрашивание ресниц'];
  let saved = [];
  let temporary = false;
  try { saved = validIds(JSON.parse(localStorage.getItem(storageKey))); }
  catch { temporary = true; }

  let toastTimer;
  const notice = $('.notice');
  function toast(message) {
    clearTimeout(toastTimer);
    const parent = $('dialog[open]') || document.body;
    parent.append(notice);
    notice.textContent = message;
    notice.classList.add('show');
    toastTimer = setTimeout(() => notice.classList.remove('show'), 2300);
  }
  function openModal(el) {
    if (menu.open && el !== menu) menu.close();
    if (!el.open) el.showModal();
    el.scrollTop = 0;
  }
  burger.addEventListener('click', () => {
    burger.setAttribute('aria-expanded', 'true');
    openModal(menu);
  });
  menu.addEventListener('close', () => burger.setAttribute('aria-expanded','false'));
  $$('dialog').forEach(el => {
    el.addEventListener('click', e => {
      if (e.target.closest('[data-close]') || e.target.closest('#menu a')) el.close();
      else if (e.target === el) {
        const r = el.getBoundingClientRect();
        if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) el.close();
      }
    });
    el.addEventListener('close', () => {
      if (notice.parentNode === el) { notice.classList.remove('show'); document.body.append(notice); }
    });
  });
  function sync() {
    document.body.classList.toggle('has-saved', Boolean(saved.length));
    $$('[data-count]').forEach(el => el.textContent = saved.length);
    $('.tools .saved').setAttribute('aria-label', 'Моя подборка, работ ' + saved.length);
    $$('[data-fav]').forEach(btn => {
      const id = Number(btn.dataset.fav);
      const on = saved.includes(id);
      const text = on ? 'Убрать из подборки' : 'Сохранить в подборку';
      btn.setAttribute('aria-pressed', String(on));
      btn.setAttribute('aria-label', text + ' — ' + lookup(id).title);
      const label = $('span',btn);
      if (label) label.textContent = btn.classList.contains('want') ? (on ? 'В подборке' : 'Хочу такие') : text;
    });
  }
  function persist() {
    try { localStorage.setItem(storageKey, JSON.stringify(saved)); temporary = false; }
    catch { temporary = true; }
    sync();
  }
  function toggle(id) {
    const add = !saved.includes(id);
    saved = add ? [...saved, id] : saved.filter(n => n !== id);
    persist();
    if (drawer.open) {
      const pos = drawer.scrollTop;
      const oldIndex = Number(document.activeElement.closest('[data-index]')?.dataset.index || 0);
      showBoard();
      drawer.scrollTop = pos;
      const rest = $$('[data-remove]',drawer);
      (rest[Math.min(oldIndex,rest.length-1)] || $('.empty a',drawer))?.focus({preventScroll:true});
    } else toast(add ? (temporary ? 'Сохранено только на этой странице' : 'Добавлено в подборку') : 'Удалено из подборки');
  }
  function card(w, index, small = false) {
    const action = small ? '<button class="round" data-remove="' + w.id + '" aria-label="Убрать из подборки — ' + w.title + '">' + icon('x') + '</button>'
      : '<button class="round" data-fav="' + w.id + '">' + icon('heart') + '</button>';
    return '<div class="card" data-index="' + index + '"><button class="open" data-open="' + w.id + '" aria-label="Посмотреть ' + w.title + '"><img src="images/p' + w.id + '.jpg" alt="' + w.desc + '" loading="eager"></button><span class="num">№ ' + idText(w.id) + '</span>' + action + '</div>';
  }
  function populate(el, list, small = false) {
    el.innerHTML = list.map((w,i) => card(w,i,small)).join('');
    sync();
  }
  const pick = $('#pick');
  const grid = $('[data-grid]');
  const length = $('#length');
  let mood = pick ? 2 : -1;
  let offset = pick ? 2 : 0;
  function renderGrid() {
    $$('[data-mood]').forEach(b => b.setAttribute('aria-pressed', String(Number(b.dataset.mood) === mood)));
    let results = works.filter(w => (mood < 0 || w.tags.includes(mood)) && (!length?.value || lengths[w.size] === length.value));
    if (pick) results = results.slice(offset).concat(results.slice(0,offset)).slice(0,3);
    populate(grid, results);
    if (!results.length) grid.innerHTML = '<div class="empty"><p>Для этой длины нет работ с&nbsp;таким настроением.</p><button class="pill blue" data-reset>Сбросить фильтры</button></div>';
  }
  if (grid) {
    const filters = $('[data-moods]');
    filters.innerHTML = (pick ? '' : '<button data-mood="-1">Все</button>') + moods.map((name,i) =>
      '<button data-mood="' + i + '"><span class="swatch" style="--swatch:' + colors[i] + '"></span>' + name + '</button>').join('');
    filters.addEventListener('click', e => {
      const b = e.target.closest('[data-mood]');
      if (!b) return;
      mood = Number(b.dataset.mood);
      offset = 0;
      renderGrid();
    });
    length?.addEventListener('change', renderGrid);
    $('.random')?.addEventListener('click', () => {
      mood = (mood + 1 + Math.floor(Math.random() * 3)) % moods.length;
      offset = Math.floor(Math.random() * works.filter(w => w.tags.includes(mood)).length);
      renderGrid();
    });
    grid.addEventListener('click', e => {
      if (e.target.closest('[data-reset]')) {
        mood = -1;
        length.value = '';
        renderGrid();
        $('[data-mood]').focus({preventScroll:true});
      }
    });
    renderGrid();
  }
  function shared() {
    const box = $('.shared');
    if (!box) return;
    const ids = validIds(new URLSearchParams(location.hash.slice(1)).get('looks')?.split(','));
    box.hidden = !ids.length;
    if (!ids.length) return;
    box.innerHTML = '<h2>Подборка по&nbsp;ссылке</h2><div class="grid"></div><button class="pill blue" data-import>Сохранить подборку</button>';
    populate($('.grid',box), byIds(ids));
    $('[data-import]',box).onclick = () => {
      saved = validIds(saved.concat(ids));
      persist();
      showBoard();
    };
  }
  function changeCategory() {
    const links = $$('[data-category]');
    if (!links.length) return;
    const key = links.find(el => el.hash === location.hash)?.dataset.category || 'nails';
    links.forEach(el => {
      if (el.dataset.category === key) el.setAttribute('aria-current','true');
      else el.removeAttribute('aria-current');
    });
    $$('.service').forEach(article => article.hidden = article.id !== key);
  }
  $$('.categories a').forEach(link => link.addEventListener('click', e => {
    e.preventDefault();
    history.replaceState(null,'',link.hash);
    changeCategory();
  }));
  window.addEventListener('hashchange', () => { changeCategory(); shared(); });
  shared();
  changeCategory();

  let slides = [];
  let currentIndex = 0;
  function showPhoto(step = 0) {
    currentIndex = (currentIndex + step + slides.length) % slides.length;
    const w = slides[currentIndex];
    const previous = document.activeElement?.dataset.step;
    const arrows = slides.length > 1 ? '<button class="round prev" data-step="-1" aria-label="Предыдущая работа">' + icon('arrow') + '</button><button class="round next" data-step="1" aria-label="Следующая работа">' + icon('arrow') + '</button>' : '';
    const booking = drawer.open ? '<button class="pill ink" data-close>К подборке</button>' : '<button class="pill ink" data-with="' + w.id + '">Записаться с дизайном ' + icon('up') + '</button>';
    gallery.innerHTML = '<div class="view-wrap"><div class="large"><img alt="' + w.desc + '" src="images/p' + w.id + '.jpg">' + arrows +
      '</div><div class="view-info"><div class="between"><strong>№ ' + idText(w.id) + ' &nbsp; · &nbsp; ' + lengths[w.size] + ' ногти</strong><button autofocus data-close class="round" aria-label="Закрыть фото">' + icon('x') +
      '</button></div><h2 aria-live="polite">' + w.title + '</h2><p>' + w.desc + '.</p>' +
      (drawer.open ? '' : '<button class="pill" data-fav="' + w.id + '">' + icon('heart') + '<span></span></button>') + booking + '</div></div>';
    sync();
    openModal(gallery);
    if (previous) $('[data-step="' + previous + '"]',gallery)?.focus({preventScroll:true});
  }
  gallery.addEventListener('keydown', e => {
    if (e.key === 'ArrowRight') showPhoto(1);
    if (e.key === 'ArrowLeft') showPhoto(-1);
  });
  let touch;
  gallery.addEventListener('touchstart', e => touch = e.touches[0], {passive:true});
  gallery.addEventListener('touchend', e => {
    const t = e.changedTouches[0];
    if (touch && Math.abs(t.clientX-touch.clientX) > 55 && Math.abs(t.clientY-touch.clientY) < 65)
      showPhoto(t.clientX < touch.clientX ? 1 : -1);
    touch = null;
  }, {passive:true});
  const close = '<button class="round" data-close aria-label="Закрыть">' + icon('x') + '</button>';
  const heading = title => '<div class="between"><h2 id="order-title">' + title + '</h2>' + close + '</div>';
  const download = '<button class="line" data-download>Скачать коллаж</button>';
  const edit = '<button class="line" data-saved>Изменить подборку</button>';
  const phoneLink = '<a class="tel" href="tel:' + phone + '">Позвонить +7 965 249-12-07</a>';
  function showBoard() {
    const note = temporary ? 'Память браузера недоступна. Скачай коллаж до перехода на другую страницу.' : 'Работы хранятся в&nbsp;этом браузере. Скачай коллаж, чтобы приложить его к&nbsp;сообщению.';
    const body = saved.length ? '<p>' + note + '</p><div class="board"></div><div class="board-tools">' + download + '<a href="works.html" class="line">Все работы ' + icon('up') + '</a></div>'
      : '<div class="empty"><img src="images/heart.svg" alt=""><p>Здесь появятся работы, которые ты отметишь сердечком.</p><a href="works.html" class="pill blue">Смотреть работы ' + icon('arrow') + '</a></div>';
    drawer.innerHTML = '<div class="order-body">' + heading('Моя подборка') + body + '<div class="bar"><button class="pill ink" data-book>' + (saved.length ? 'Записаться с подборкой' : 'Записаться') + icon('up') + '</button>' + phoneLink + '</div></div>';
    if (saved.length) populate($('.board',drawer), byIds(saved), true);
    openModal(drawer);
  }

  // На file:// Edge запрещает экспорт canvas с локальным img.
  // Загружаем те же фото как data URI только при скачивании с диска.
  let offline;
  function imageSources() {
    if (location.protocol !== 'file:') return Promise.resolve(null);
    if (!offline) offline = new Promise((resolve,reject) => {
      const script = document.createElement('script');
      script.src = 'images/offline.js?v=3';
      script.onload = () => resolve(window.momOfflinePhotos);
      script.onerror = () => { offline = null; reject(new Error('offline')); };
      document.head.append(script);
    });
    return offline;
  }
  async function exportBoard(btn) {
    const list = byIds(saved);
    if (!list.length) return;
    btn.disabled = true;
    btn.textContent = 'Готовим…';
    try {
      const src = await imageSources();
      const images = await Promise.all(list.map(async w => {
        const img = new Image();
        img.src = src ? src[w.id] : 'images/p' + w.id + '.jpg';
        await img.decode();
        return img;
      }));
      const cols = list.length === 1 ? 1 : list.length <= 4 ? 2 : 3;
      const canvas = document.createElement('canvas');
      canvas.width = cols * 624 + 24;
      canvas.height = Math.ceil(list.length/cols) * 876 + 104;
      const ctx = canvas.getContext('2d');
      const style = getComputedStyle(document.documentElement);
      ctx.fillStyle = style.getPropertyValue('--pink');
      ctx.fillRect(0,0,canvas.width,canvas.height);
      ctx.fillStyle = style.getPropertyValue('--blue');
      ctx.font = '900 40px Onest, sans-serif';
      ctx.fillText('MOM SAID I’M BEAUTIFUL',24,66);
      ctx.fillStyle = style.getPropertyValue('--ink');
      ctx.font = '650 30px Onest, sans-serif';
      images.forEach((img,i) => {
        const x = 24 + 624*(i%cols);
        const y = 96 + 876*Math.floor(i/cols);
        const k = Math.min(600/img.width,800/img.height);
        ctx.drawImage(img,x+(600-img.width*k)/2,y+(800-img.height*k)/2,img.width*k,img.height*k);
        ctx.fillText('№ ' + idText(list[i].id) + '   ' + list[i].title, x,y+842);
      });
      const jpg = await new Promise(ok => canvas.toBlob(ok,'image/jpeg',.93));
      const link = document.createElement('a');
      link.href = URL.createObjectURL(jpg);
      link.download = 'mom-said-looks.jpg';
      link.click();
      setTimeout(() => URL.revokeObjectURL(link.href), 30000);
    } catch { toast('Не удалось создать коллаж. Сохрани фото по одному.'); }
    finally { btn.disabled = false; btn.textContent = 'Скачать коллаж'; }
  }
  async function copy(value, field) {
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      const el = field || document.createElement('textarea');
      if (!field) {
        document.body.append(el);
        el.value = value;
        el.style.position = 'fixed';
        el.style.top = '0';
      }
      el.focus();
      el.select();
      const ok = document.execCommand('copy');
      if (!field) el.remove();
      if (!ok) { toast('Выдели и скопируй текст вручную'); return; }
    }
    toast('Скопировано');
  }

  let selectedService = '';
  let wish = '';
  function makeDraft(service, attach) {
    const lines = ['Здравствуйте! Хочу записаться в студию на Курской.', 'Услуга — ' + service + '.'];
    if (saved.length && attach) {
      lines.push('Мне понравились ваши работы:');
      byIds(saved).forEach(w => lines.push('№ ' + idText(w.id) + ' — ' + w.desc.toLowerCase() + '.'));
      if (/^https?:$/.test(location.protocol) && !/^(localhost|127\.|0\.0\.0\.0|\[::1\])/.test(location.hostname)) {
        const share = new URL('works.html',location.href);
        share.hash = 'looks=' + saved.join(',');
        lines.push(share.href);
      }
    }
    if (wish.trim()) lines.push(wish.trim());
    lines.push('Подскажите, пожалуйста, свободное время и стоимость.');
    return lines.join('\n');
  }
  function booking(service) {
    if (gallery.open) gallery.close();
    if (services.includes(service)) selectedService = service;
    const options = services.map(title => '<option>' + title + '</option>').join('');
    const selected = saved.length
      ? '<div><label class="attach"><input type="checkbox" id="attach">Добавить работы в сообщение (' + saved.length + ')</label><div class="board-tools">' + edit + download + '</div><p class="hint">В&nbsp;тексте есть описания работ. Фотографии можно добавить в&nbsp;чат вручную, скачав коллаж.</p></div>'
      : '<a class="line" href="works.html">Добавить работы ' + icon('up') + '</a>';
    drawer.innerHTML = '<div class="order-body">' + heading('Запись в студию') +
      '<p>Курская · Каждый день <span class="keep">09:00–21:00</span><br>' + 'Яковоапостольский переулок,&nbsp;17</p>' +
      '<div class="formrow"><label>Услуга<select id="procedure">' + options + '</select></label>' +
      '<label>Когда удобно и другие пожелания<input class="field wish" maxlength="250" placeholder="Например, в пятницу после 17:00"></label></div>' +
      selected + '<div class="formrow"><label>Текст сообщения<textarea class="field draft" readonly rows="5"></textarea></label>' +
      '<button class="line" data-copy>Скопировать текст</button></div>' +
      '<div class="bar"><p class="hint">В&nbsp;WhatsApp откроется черновик. Отправь его самостоятельно и&nbsp;дождись подтверждения от&nbsp;студии.</p>' +
      '<a class="pill blue" id="chat" target="_blank" rel="noopener noreferrer">Открыть WhatsApp ' + icon('up') + '</a>' + phoneLink + '</div></div>';
    const input = $('.wish',drawer);
    const field = $('.draft',drawer);
    const select = $('#procedure');
    select.value = selectedService || (saved.length ? 'Маникюр с дизайном' : 'Маникюр');
    input.value = wish;
    const attach = $('#attach',drawer);
    const isNails = () => /маникюр|ногтей/i.test(select.value);
    if (attach) attach.checked = isNails();
    function refresh() {
      wish = input.value;
      field.value = makeDraft(select.value,attach?.checked);
      if (attach) $('.board-tools + .hint',drawer).hidden = !attach.checked;
      $('#chat').href = 'https://wa.me/' + phone.slice(1) + '?text=' + encodeURIComponent(field.value);
    }
    attach?.addEventListener('change',refresh);
    input.addEventListener('input',refresh);
    select.addEventListener('change', () => { selectedService = select.value; if (attach) attach.checked = isNails(); refresh(); });
    refresh();
    openModal(drawer);
  }
  document.addEventListener('click',e => {
    const btn = e.target.closest('button');
    if (!btn) return;
    const d = btn.dataset;
    if ('fav' in d || 'remove' in d) toggle(Number(d.fav || d.remove));
    if ('saved' in d) showBoard();
    if ('book' in d) booking(d.book || (btn.closest('#order') && saved.length && selectedService && !/маникюр|ногтей/i.test(selectedService) ? 'Маникюр с дизайном' : ''));
    if ('with' in d) {
      saved = validIds(saved.concat(Number(d.with)));
      persist();
      booking('Маникюр с дизайном');
    }
    if ('step' in d) showPhoto(Number(d.step));
    if ('open' in d) {
      slides = byIds($$('[data-open]',btn.closest('.grid, .board')).map(item => item.dataset.open));
      currentIndex = slides.findIndex(w => w.id === Number(d.open));
      showPhoto();
    }
    if ('download' in d) exportBoard(btn);
    if ('copy' in d) copy($('.draft').value, $('.draft'));
    if ('address' in d) copy('Москва, Яковоапостольский переулок, 17, 1-й этаж');
  });
  function restore() {
    if (temporary || drawer.open) return;
    try { saved = validIds(JSON.parse(localStorage.getItem(storageKey))); } catch { return; }
    sync();
  }
  window.addEventListener('pageshow', restore);
  window.addEventListener('storage', restore);
  sync();
  if (pick && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const tape = $('.tape>div');
    const animate = () => tape.style.setProperty('--roll', (Math.min(scrollY,innerHeight)*.35) + 'deg');
    window.addEventListener('scroll',animate,{passive:true});
    animate();
    const observe = new IntersectionObserver(entries => {
      for (const entry of entries) if (entry.isIntersecting) {
        entry.target.classList.add('in');
        observe.unobserve(entry.target);
      }
    },{threshold:.16});
    $$('[data-reveal]').forEach(el => observe.observe(el));
  }
})();