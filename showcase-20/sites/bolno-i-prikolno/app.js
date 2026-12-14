/* Больно и Прикольно · 14.12.2026 */
'use strict';
const works = [
 {
  "id": "bird",
  "photos": [
   1
  ],
  "title": "Птица и магнолии",
  "text": "Красное крыло продолжается в лепестках. Тёмная листва отделяет силуэт птицы от цветов.",
  "place": "Плечо",
  "tags": [
   "flora"
  ]
 },
 {
  "id": "rose",
  "photos": [
   12
  ],
  "title": "Синяя роза",
  "text": "Вместо плавных лепестков — острые грани. Широкий чёрный контур выходит за границы цвета.",
  "place": "Плечо",
  "tags": [
   "flora"
  ]
 },
 {
  "id": "cat",
  "photos": [
   6
  ],
  "title": "Чеширский кот",
  "text": "По краям цвет распадается на брызги. Улыбку и глаза держит тонкий тёмный контур.",
  "place": "Рука",
  "tags": [
   "heroes"
  ]
 },
 {
  "id": "lion",
  "photos": [
   9,
   7
  ],
  "title": "Львёнок",
  "text": "Портрет, следы лап и надпись связаны светлой лентой. На втором снимке видна вся композиция.",
  "place": "Предплечье",
  "tags": [
   "animals",
   "mono"
  ]
 },
 {
  "id": "poppy",
  "photos": [
   3,
   5
  ],
  "title": "Мак и полевые цветы",
  "text": "Вокруг красного мака — тонкая геометрия. Рядом с ним ярко звучат синий, фиолетовый и зелёный.",
  "place": "Предплечье",
  "tags": [
   "flora"
  ]
 },
 {
  "id": "mask",
  "photos": [
   13
  ],
  "title": "Дэдпул",
  "text": "Красная маска и белые глаза на фоне ломаных линий. В рисунке много мелких графических деталей.",
  "place": "Предплечье",
  "tags": [
   "heroes"
  ]
 },
 {
  "id": "fire",
  "photos": [
   2
  ],
  "title": "Огненная птица",
  "text": "Узкий силуэт вытянут вдоль руки. Кончики перьев похожи на языки пламени.",
  "place": "Предплечье",
  "tags": [
   "animals"
  ]
 },
 {
  "id": "kitten",
  "photos": [
   8
  ],
  "title": "Кот на руке",
  "text": "У маленького кота длинный полосатый хвост. На мордочке — очки, на лапках — крошечные подушечки.",
  "place": "Рука",
  "tags": [
   "animals"
  ]
 },
 {
  "id": "phoenix",
  "photos": [
   10
  ],
  "title": "Феникс",
  "text": "Размах крыльев повторяет линию плеч. Хвост уходит вниз по центру спины.",
  "place": "Спина",
  "tags": [
   "animals"
  ]
 },
 {
  "id": "space",
  "photos": [
   14
  ],
  "title": "Атлант",
  "text": "Крупная фигура на фоне космоса. Тёплые оттенки кожи соседствуют с холодным синим светом.",
  "place": "Плечо",
  "tags": [
   "heroes"
  ]
 }
];
const zones = [
 {
  "id": "lobe",
  "name": "Мочка уха",
  "title": "Классический прокол уха",
  "tip": "Укажи, какое ухо хочешь проколоть и сколько проколов хотелось бы сделать."
 },
 {
  "id": "cartilage",
  "name": "Хрящ уха",
  "title": "Пирсинг хряща уха",
  "tip": "Напиши, где на ухе хочется носить украшение. Если пока не знаешь название прокола, покажи точку на фото."
 },
 {
  "id": "nose",
  "name": "Крыло носа",
  "title": "Пирсинг носа",
  "tip": "Какую сторону ты выбираешь? В сообщении можно описать украшение, которое тебе нравится."
 },
 {
  "id": "septum",
  "name": "Септум",
  "title": "Пирсинг септума",
  "tip": "Для прокола перегородки носа можно заранее подобрать примеры украшений и обсудить их с мастером."
 },
 {
  "id": "navel",
  "name": "Пупок",
  "title": "Пирсинг пупка",
  "tip": "Опиши, какой формы и цвета украшение хочется носить. Пример можно приложить в чате."
 },
 {
  "id": "tongue",
  "name": "Язык",
  "title": "Пирсинг языка",
  "tip": "Спроси мастера о выборе украшения и подготовке к визиту. Добавь в сообщение свои вопросы."
 },
 {
  "id": "jewelry",
  "name": "Украшения",
  "title": "Украшения для пирсинга",
  "tip": "Уточни место прокола, желаемый цвет и форму. Если знаешь размер украшения, добавь его в сообщение."
 }
];
const findWork = id => works.find(item => item.id === id);
const one = (selector, scope = document) => scope.querySelector(selector);
const all = (selector, scope = document) => Array.from(scope.querySelectorAll(selector));
const params = new URLSearchParams(location.search);
const reduced = matchMedia('(prefers-reduced-motion: reduce)');

function navigation() {
  const button = one('.toggle'), menu = one('#menu');
  function toggle(open) {
    button.setAttribute('aria-expanded', open);
    button.setAttribute('aria-label', open ? 'Закрыть меню' : 'Открыть меню');
    menu.classList.toggle('open', open);
  }
  button.addEventListener('click', event => {
    toggle(!menu.classList.contains('open'));
    if (!event.detail && menu.classList.contains('open')) one('a',menu).focus();
  });
  document.addEventListener('click', event => {
    if (!button.contains(event.target)) toggle(false);
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menu.classList.contains('open')) {
      toggle(false);
      button.focus();
    }
  });
  document.addEventListener('focusin', event => {
    if (!event.target.closest('header')) toggle(false);
  });
  matchMedia('(min-width:851px)').addEventListener('change', () => toggle(false));
}

function motion() {
  const hero = one('.hero');
  const ear = one('.ear img,.pierce-art img');
  let queued = false;
  function draw() {
    queued = false;
    if (reduced.matches) return;
    if (hero && scrollY < hero.offsetHeight + 160) {
      hero.style.setProperty('--move', Math.floor(scrollY * .36) + 'px');
      hero.style.setProperty('--shift', Math.min(36,scrollY * .065) + 'px');
    }
    if (ear) {
      const y = ear.parentElement.getBoundingClientRect().top;
      const travel = Math.min(1, Math.max(0, 1-y/innerHeight));
      ear.style.transform = 'rotate(' + (-18 + travel * 16) + 'deg)';
    }
  }
  function update() {
    if (!queued) requestAnimationFrame(draw);
    queued = true;
  }
  window.addEventListener('scroll',update,{passive:true});
  reduced.addEventListener('change', update);
  draw();
}

function dialogs() {
  for (const dialog of all('dialog')) {
    one('.close',dialog).onclick = () => dialog.close();
    dialog.addEventListener('click', e => {
      if (e.target === dialog) dialog.close();
    });
  }
}

function archive() {
  const viewer = one('#gallery');
  const catalogue = one('.catalog');
  const filters = all('[data-filter]');
  const shots = all('[data-shot]');
  const full = one('#full-image');
  let visible = works;
  let current, angle = 0;
  const format = n => String(n).padStart(2, '0');
  function filterBy(key) {
    visible = works.filter(w => key === 'all' || w.tags.includes(key));
    filters.forEach(el => el.setAttribute('aria-pressed', key === el.dataset.filter));
    shots.forEach(el => el.hidden = !visible.includes(findWork(el.dataset.shot)));
    catalogue.classList.toggle('filtered', key !== 'all');
  }
  filters.forEach(el => el.onclick = () => filterBy(el.dataset.filter));
  function photo(i) {
    angle = i;
    full.src = 'img/p' + current.photos[angle] + '.jpg';
    full.alt = current.title + (current.photos.length > 1 ? ', снимок ' + (i+1) : '');
    one('#reference').href = 'brief.html?work=' + current.id + (angle ? '&photo=' + angle : '');
    all('.angles button').forEach((button,k) => button.setAttribute('aria-pressed',k===i));
  }
  function show(work) {
    if (!visible.includes(work)) filterBy('all');
    current = work;
    one('#art-name').textContent = work.title;
    one('#placement').textContent = work.place;
    one('#description').textContent = work.text;
    const single = visible.length === 1;
    one('.prev').hidden = one('.next').hidden = single;
    one('#counter').textContent = format(visible.indexOf(work)+1) + ' / ' + format(visible.length);
    const angles = one('.angles');
    angles.hidden = work.photos.length < 2;
    angles.replaceChildren();
    if (!angles.hidden) work.photos.forEach((num,i) => {
      const button = document.createElement('button');
      button.textContent = 'Фото ' + (i+1);
      button.onclick = () => photo(i);
      angles.append(button);
    });
    photo(0);
    if (!viewer.open) viewer.showModal();
    viewer.scrollTop = 0;
  }
  function move(delta) {
    const n = (visible.indexOf(current)+delta+visible.length)%visible.length;
    show(visible[n]);
  }
  shots.forEach(el => el.onclick = event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    show(findWork(el.dataset.shot));
  });
  one('.prev').onclick = () => move(-1);
  one('.next').onclick = () => move(1);
  viewer.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      move(event.key === 'ArrowLeft' ? -1 : 1);
    }
  });
  let start;
  full.addEventListener('touchstart', e => start=e.touches.length === 1 ? e.touches[0] : null, {passive:true});
  full.addEventListener('touchend', e => {
    if (!start) return;
    const end = e.changedTouches[0], dx = end.clientX - start.clientX;
    if (Math.abs(dx)>60 && Math.abs(dx)>1.5*Math.abs(end.clientY-start.clientY)) move(dx<0?1:-1);
    start=null;
  }, {passive:true});
  const fromLink = findWork(location.hash.slice(1));
  if (catalogue && fromLink) show(fromLink);
  viewer.addEventListener('close', () => {
    if (catalogue && fromLink && location.hash.slice(1) === fromLink.id) {
      history.replaceState(null,'',location.href.split('#')[0]);
    }
  });
}

function piercing() {
  const link = one('#pierce-start');
  const buttons = all('[data-zone]');
  function select(zone) {
    buttons.forEach(btn => btn.setAttribute('aria-pressed',btn.dataset.zone===zone.id));
    const illustration = one('.pierce-art img');
    const iconName = ['lobe','cartilage'].includes(zone.id) ? 'ear' : zone.id;
    illustration.src = 'art/' + iconName + '.svg';
    if (!reduced.matches) illustration.animate(
      [{scale:'.94', opacity:.65},{scale:'1', opacity:1}], {duration:215, easing:'ease-out'}
    );
    one('.zone-info h2').textContent = zone.title;
    one('.zone-info p').textContent = zone.tip;
    link.href = 'brief.html?zone=' + zone.id;
    link.firstChild.textContent = zone.id==='jewelry' ? 'Обсудить украшение ' : 'Обсудить прокол ';
  }
  buttons.forEach((button,i) => button.onclick = () => select(zones[i]));
  select(zones.find(z => z.id===params.get('zone')) || zones[0]);
}

// В буфер попадает только текст, только по кнопке.
async function copyText(source, message, confirmation) {
  const text = typeof source === 'string' ? source : source.textContent;
  let copied = false;
  try {
    await navigator.clipboard.writeText(text);
    copied = true;
  } catch {
    const temp = document.createElement('textarea');
    temp.value = text;
    temp.className = 'copy-support';
    document.body.append(temp);
    temp.select();
    try { copied = document.execCommand('copy'); } catch {}
    temp.remove();
  }
  if (copied) message.textContent = confirmation;
  else if (typeof source === 'string') message.textContent = text;
  else {
    const range = document.createRange();
    range.selectNodeContents(source);
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    message.textContent = 'Текст выделен. Скопируй его вручную.';
  }
}

function builder() {
  const idea = one('#idea'), input = idea.elements;
  const pick = one('.pick'), remove = one('.remove');
  const picker = one('#picker'), download = one('#save-photo');
  const result = one('#result'), status = one('#status');
  const active = zones.find(z => z.id === params.get('zone'));
  let work = findWork(params.get('work'));
  let photo = work?.photos[Number(params.get('photo'))] || work?.photos[0];
  if (active) {
    input.kind.value = active.id === 'jewelry' ? 'jewelry' : 'piercing';
    input.zone.value = active.id === 'jewelry' ? 'Уточню' : active.name;
  }
  const notes = {tattoo:'',piercing:'',jewelry:''};
  let mode = input.kind.value;
  function refresh() {
    const kind = input.kind.value;
    if (mode !== kind) {
      notes[mode] = input.details.value;
      mode = kind;
      input.details.value = notes[kind];
    }
    const ink = kind === 'tattoo', jewels = kind === 'jewelry';
    one('#tattoo').hidden = !ink;
    one('#pierce').hidden = ink;
    one('#jewel-ask').hidden = jewels;
    one('#note-label').textContent = ink ? 'Твоя идея' : 'Пожелания и вопросы';
    input.details.placeholder = ink ? 'Сюжет, детали, что хочется изменить' :
      jewels ? 'Цвет, форма и размер украшения' : 'Сторона, количество проколов, украшение';
    const hasWork = ink && Boolean(work);
    one('.empty-image').hidden = hasWork;
    one('img',pick).hidden = remove.hidden = download.hidden = !hasWork;
    if (hasWork) {
      one('img',pick).src = download.href = 'img/p' + photo + '.jpg';
      download.download = 'bolno-i-prikolno-' + work.id + '-' + photo + '.jpg';
    }
    one('.ref-label b').textContent = hasWork ? work.title : 'Выбрать работу';
    one('.ref-label span').textContent = hasWork ? 'Заменить пример' : 'Или опиши свою идею ниже';
    const text = ['Здравствуйте!'];
    if (ink) {
      text.push('Хочу обсудить татуировку.');
      if (work) text.push('Нравится ваша работа «'+work.title+'» ('+work.place.toLowerCase()+').');
      if (!['Пока не знаю','Другое'].includes(input.place.value)) text.push('Место: '+input.place.value.toLowerCase()+'.');
      if (input.place.value === 'Другое' && input.other.value.trim()) text.push('Место: '+input.other.value.trim());
      one('#custom-place').hidden = input.place.value !== 'Другое';
      if (input.color.value !== 'Обсудим') text.push('Татуировка: '+input.color.value.toLowerCase()+'.');
      if (input.size.value.trim()) text.push('Примерный размер: '+input.size.value.trim());
    } else {
      text.push(jewels ? 'Хочу подобрать украшение для пирсинга.' : 'Хочу обсудить пирсинг.');
      if (input.zone.value !== 'Уточню') text.push('Место прокола: '+input.zone.value.toLowerCase()+'.');
      if (!jewels && input.jewels.checked) text.push('Хочу также подобрать украшение.');
    }
    if (input.details.value.trim()) text.push(input.details.value.trim());
    text.push(jewels ? 'Какие есть варианты и сколько они стоят?' : 'Подскажите, пожалуйста, стоимость и свободные даты.');
    result.textContent = text.join('\n');
    one('#wa').href = 'https://wa.me/79099210942?text=' + encodeURIComponent(result.textContent);
    status.textContent = '';
  }
  pick.onclick = () => {
    all('[data-pick]').forEach(el => el.setAttribute('aria-pressed',el.dataset.pick===work?.id));
    picker.showModal();
  };
  all('[data-pick]').forEach(el => el.onclick = () => {
    work=findWork(el.dataset.pick);
    photo=work.photos[0];
    picker.close();
    refresh();
  });
  remove.onclick = () => { work=null; refresh(); pick.focus(); };
  idea.addEventListener('input', refresh);
  idea.addEventListener('submit', event => event.preventDefault());
  one('#copy').onclick = () => copyText(result,status,'Текст скопирован. Вставь его в чат.');
  refresh();
}
navigation();
dialogs();
if (one('#gallery')) archive();
if (one('#pierce-start')) piercing();
if (one('#idea')) builder();
if (one('#copy-address')) one('#copy-address').onclick = () =>
  copyText('Москва, Студенческая улица, 22 к1, цокольный этаж, офис 5, вторая дверь справа',one('#address-status'),'Адрес скопирован');
motion();

