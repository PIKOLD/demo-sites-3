'use strict';
const $ = (selector, root = document) => root.querySelector(selector);
const all = (selector, root = document) => [...root.querySelectorAll(selector)];
const reduce = matchMedia('(prefers-reduced-motion: reduce)');
const query = new URLSearchParams(location.search);
const rooms = ['Кухня', 'Спальня', 'Ванная', 'Кабинет'];
const catalog = [
  [
    ['m9', 'Зелёный и дерево', 'Угловая кухня с зелёными фасадами и вставками под дерево. Высокие пеналы с техникой замыкают рабочую зону.', 'Зелёная угловая кухня'],
    ['m10', 'Серый и белый', 'Прямая кухня вдоль одной стены. Между мойкой и варочной панелью оставили свободную столешницу.', 'Серая прямая кухня'],
    ['m12', 'Графит и камень', 'Подсветка подчёркивает рисунок фартука. Под столешницей расположили широкие ящики без выступающих ручек.', 'Серая кухня с подсветкой'],
    ['m20', 'Белый и чёрный', 'Светлые шкафы идут вдоль двух стен. Варочную панель разместили на короткой стороне, мойку — на длинной.', 'Светлая угловая кухня']
  ],
  [
    ['t1892-1', 'Мист', 'Корпус и фасады из ЛДСП «Мист». Над основной секцией сделали антресоли, у кровати оставили место для подвесной тумбы.', 'Светлый шкаф «Мист»'],
    ['t1892-5', 'Консоль «Мист»', 'Два ящика под зеркалом выдвигаются отдельно. Под подвесной консолью остаётся место для стула.', 'Ящики консоли «Мист»'],
    ['t1892-7', 'Дуб галиано', 'Шкаф вдоль всей стены. Корпус из ЛДСП «Дуб шамони», фасады из МДФ в плёнке «Дуб галиано».', 'Шкаф «Дуб галиано»'],
    ['t1892-9', 'Консоль у окна', 'С краю шкафа «Дуб галиано» поместились консоль с зеркалом и пуф. На столешницу падает свет из окна.', 'Консоль у окна']
  ],
  [
    ['t1880-2', 'Санд кварц грей', 'В нише между тумбой и шкафом над инсталляцией разместили узкий пенал с открытыми полками.', 'Комплект для ванной с пеналом'],
    ['t1880-4', 'Шкаф над инсталляцией', 'За высокими дверцами спрятали полки для запасов. Слева оставили открытый доступ к мелочам на каждый день.', 'Полки над инсталляцией'],
    ['t1880-5', 'Полки над техникой', 'Под шкафом встали друг на друга стиральная и сушильная машины.', 'Открытые секции над техникой'],
    ['t1880-7', 'Тумба под раковину', 'В верхнем ящике сделали вырез под слив. По обе стороны от него осталось место для косметики.', 'Ящики под раковиной'],
    ['t1880-6', 'Рифлёные фасады', 'По всей ширине тумбы идёт вертикальная фрезеровка. Ящики открываются нажатием.', 'Рифлёные фасады тумбы'],
    ['t1880-3', 'Пенал для техники', 'Дверца над сушильной машиной закрывает полки, а в самом верху видна вентиляционная решётка.', 'Пенал над стиральной машиной']
  ],
  [
    ['m2', 'Стол со стеллажом', 'В центре оставили место для двух экранов. Книги и документы можно убрать в верхние шкафы или на открытые полки.', 'Стол со стеллажом'],
    ['m5', 'Стол под окном', 'Столешницу протянули от стены до стены, по бокам поставили тумбы с ящиками.', 'Письменный стол у окна'],
    ['m18', 'Столешница под дерево', 'Подоконник и столешница соединились в одну плоскость. Справа от окна встроили стеллаж.', 'Светлая столешница под дерево'],
    ['m22', 'Зелёный шкаф', 'Рабочую зону у окна продолжили шкафом во всю стену. Открытые секции чередуются с закрытыми.', 'Шкаф с зелёными секциями']
  ]
];
const details = [
  [[.45,.43,'Навесные шкафы','Верхний ряд в цвет пеналов, нижний — под светлое дерево.'],[.78,.60,'Встроенная техника','Духовой шкаф и микроволновка собраны в одном пенале.']],
  [[.50,.37,'Верхний ряд','Фасады в два яруса до потолка.'],[.61,.64,'Рабочая поверхность','Светлая столешница объединяет мойку и варочную панель.']],
  [[.44,.39,'Подсветка','Линия света проходит под навесными шкафами.'],[.63,.55,'Выдвижные ящики','В нижнем ряду — широкие секции без выступающих ручек.']],
  [[.33,.34,'Светлые фасады','Навесные шкафы занимают всю высоту до потолка.'],[.62,.54,'Угловая столешница','Две рабочие поверхности стыкуются в углу.']]
];
const data = {k:0, set:0, finish:0, show:0, vanity:true};
const pickers = all('[data-pick]');
function pick(group, value) {
  const buttons = all('button',group);
  const active = buttons.find(b => b.dataset.v === value) || buttons[0];
  data[group.dataset.pick] = +active.dataset.v;
  buttons.forEach(b => b.setAttribute('aria-pressed',b === active));
}
pickers.forEach(group => pick(group,query.get(group.dataset.pick)));
let selected = catalog.map(() => 0);
const startPhoto = Number(query.get('v'));
if(Number.isInteger(startPhoto) && catalog[data.k][startPhoto]) selected[data.k] = startPhoto;
function updateURL() {
  const url = new URL(location.href);
  for(const group of pickers) {
    const key = group.dataset.pick;
    url.searchParams.set(key,data[key]);
  }
  if($('.book')) url.searchParams.set('v',selected[data.k]);
  if($('#vanity')) url.searchParams.set('vanity',Number(data.vanity));
  history.replaceState(null,'',url);
}
function replaceImage(img, file, name) {
  img.alt = name;
  img.closest('.zoom')?.setAttribute('aria-label','Увеличить фото. '+name);
  if (img.getAttribute('src') === file+'.webp') return;
  img.src = file+'.webp';
  if (!reduce.matches) {
    img.getAnimations().forEach(animation => animation.cancel());
    img.animate([{opacity:.45, scale:1.025},{opacity:1,scale:1}],{duration:380,easing:'ease-out'});
  }
}
function setMenu(open) {
  $('header').classList.toggle('open', open);
  $('.menu').setAttribute('aria-expanded',open);
}
$('.menu').onclick = () => setMenu(!$('.open'));
document.addEventListener('click',e => {
  if (!e.target.closest('.menu')) setMenu(false);
  if (!e.target.closest('.spot')) hideHint();
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    if ($('header.open')) $('.menu').focus();
    setMenu(false);
    hideHint();
  }
});
$('header').addEventListener('focusout',e => {
  if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) setMenu(false);
});
all('dialog').forEach(dialog => {
  $('[data-close]',dialog).onclick = () => dialog.close();
  dialog.onclick = e => {
    if (e.target !== dialog && dialog !== $('#light')) return;
    const rect = dialog.getBoundingClientRect();
    if (dialog === $('#light') || e.clientX < rect.left || e.clientX > rect.right || e.clientY < rect.top || e.clientY > rect.bottom) dialog.close();
  };
});
all('.zoom').forEach(button => button.onclick = () => {
  const img = $('img',button);
  const large = $('#light img');
  large.src = img.src;
  large.alt = img.alt;
  $('#light').showModal();
});

const stage = $('.stage');
const spots = all('.spot');
function hideHint(){
  if (!stage) return;
  $('#hint').hidden = true;
  spots.forEach(el => el.setAttribute('aria-expanded','false'));
}
function placeSpots(){
  const img = $('.scene img');
  const w = stage.clientWidth, h = stage.clientHeight;
  const ratio = Math.max(w/img.naturalWidth, h/img.naturalHeight);
  if (!Number.isFinite(ratio)) return;
  spots.forEach((button,i) => {
    const [x,y,name,content] = details[data.finish][i];
    const left = Math.max(30,Math.min(w-30,w/2+(x-.5)*img.naturalWidth*ratio));
    const top = Math.max(30,Math.min(h-30,h/2+(y-.5)*img.naturalHeight*ratio));
    button.style.left = left+'px';
    button.style.top = top+'px';
    button.setAttribute('aria-label',name);
    button.onclick = () => {
      const opened = button.getAttribute('aria-expanded') === 'true';
      hideHint();
      if(opened) return;
      button.setAttribute('aria-expanded','true');
      const hint = $('#hint');
      hint.hidden = false;
      const heading = document.createElement('strong');
      heading.textContent = name;
      hint.replaceChildren(heading,content);
      hint.style.left = Math.max(10,Math.min(left-22,w-hint.offsetWidth-10))+'px';
      hint.style.top = (top+hint.offsetHeight+38<h ? top+30 : top-30-hint.offsetHeight)+'px';
    };
  });
}
if(stage) {
  $('.scene img').onload = placeSpots;
  new ResizeObserver(() => {hideHint();placeSpots()}).observe(stage);
}
function home(){
  const [file,name,,alt] = catalog[0][data.finish];
  replaceImage($('.scene img'),file,alt);
  $('#count').textContent = '0'+(data.finish+1)+' / 04';
  $('#finish').textContent = name;
  hideHint();
  placeSpots();
  replaceImage($('.door img'),data.show?'t1892-3':'t1892-2',data.show?'Наполнение шкафа «Мист»':'Фасады шкафа «Мист»');
  $('#door-text').textContent = data.show ?
    'Внутри «Мист» — выдвижная брючница, овальная золотистая штанга, открытые полки и ящики.' :
    'У «Мист» светлые фасады и золотистые ручки. Откройте шкаф, чтобы посмотреть наполнение.';
  $('.rooms-list a').href = 'rooms.html?k=0&v='+data.finish;
}
function gallery(){
  const k = data.k, v = selected[k];
  const [file,name,desc,alt] = catalog[k][v];
  replaceImage($('.selected img'),file,alt);
  $('#group').textContent = rooms[k]+'   /   0'+(v+1)+' из 0'+catalog[k].length;
  $('#variant').textContent = name;
  $('#description').textContent = desc;
  const list = $('.thumbs');
  if(list.dataset.room !== String(k)){
    list.dataset.room = k;
    list.replaceChildren();
    catalog[k].forEach(([file,label],i) => {
      const button = document.createElement('button');
      button.setAttribute('aria-label',label);
      const img = new Image();
      img.src = file+'.webp';
      img.alt = '';
      button.append(img);
      button.onclick = () => {selected[k] = i;gallery();updateURL()};
      list.append(button);
    });
  }
  all('button',list).forEach((b,i) => b.setAttribute('aria-pressed',i===v));
  all('#extras > *').forEach((el,i) => el.hidden = i!==k);
  $('#pairlink').href = 'pair.html?set='+Number(v>1);
}
const names = ['Мист','Дуб галиано'];
const money = n => n.toLocaleString('ru-RU')+' ₽';
const totals = () => [140300 + 37600*data.vanity, 271000 + 53100*data.vanity];
let redraw;
function compare(){
  const j = data.set;
  data.vanity = $('#vanity').checked;
  $('#variant').textContent = names[j];
  $('#spec').textContent = [
    'Корпус и фасады из ЛДСП «Мист» с кромкой 1 мм. Золотистая штанга и выдвижная брючница.',
    'Корпус из ЛДСП «Дуб шамони». Фасады и видимая боковина из МДФ 16 мм в плёнке «Дуб галиано». Чёрная штанга.'
  ][j]+' Петли Blum с доводчиками, ручки Boyard.';
  $('#dim').textContent = (j?'2 990 × 2 765 × 575':'1 850 × 2 650 × 570')+' мм';
  $('#row').hidden = !data.vanity;
  const prices = totals();
  all('#totals td').forEach((cell,i) => cell.textContent = money(prices[i]));
  $('table').dataset.active = j;
  $('#diff').textContent = 'Разница в цене — '+money(prices[1]-prices[0]);
  replaceImage($('.fallback'),j?'t1892-7':'t1892-1','Шкаф «'+names[j]+'»');
  all('.originals img').forEach((img,i) => replaceImage(img,'t1892-'+[[2,4],[7,9]][j][i],(i?'Консоль':'Шкаф')+' «'+names[j]+'»'));
  $('.originals').classList.toggle('single',!data.vanity);
  $('.originals .zoom:last-child').hidden = !data.vanity;
  $('#photos a').href = 'rooms.html?k=1&v='+(j*2);
  redraw?.(data);
}
if($('#vanity')){
  $('#vanity').checked = query.get('vanity') !== '0';
  $('#vanity').onchange = () => {compare();updateURL()};
  import('./space.js?v=atelier2').then(module => {
    redraw = module.redraw;
    redraw(data);
  }).catch(() => $('.model').classList.add('static'));
}
const refresh = stage ? home : $('.book') ? gallery : compare;
pickers.forEach(group => all('button',group).forEach(button => {
  button.onclick = () => {pick(group,button.dataset.v);refresh();updateURL()};
}));
refresh();

// A local draft. The customer chooses whether to send it in WhatsApp.
const order = $('#order'), room = $('#room'), sample = $('#sample');
let purpose;
function populate(v){
  const items = catalog[room.selectedIndex] || [];
  sample.replaceChildren(...items.map((item,i) => new Option(item[1],i)));
  sample.add(new Option('Свой проект','custom'));
  sample.value = String(v);
  sample.parentElement.hidden = !items.length;
  preview();
}
function preview(){
  const k = room.selectedIndex;
  const item = catalog[k]?.[sample.value];
  const pair = $('.model') && k===1 && Number(sample.value) === 2*data.set;
  $('#chosen').hidden = !item;
  if(item) $('#chosen').src = item[0]+'.webp';
  let text = purpose === 'measure' ? 'Здравствуйте! Хочу записаться на замер.' : 'Здравствуйте! Хочу узнать стоимость мебели по моим размерам.';
  if(k<4) text += ' '+rooms[k]+(item ? ' — '+item[1] : '')+'.';
  if(item && k===0) text += ' '+item[3]+'.';
  if(pair) text += ' Выбираю шкаф '+(data.vanity?'с консолью и зеркалом':'без консоли')+' из публикации от 10.12.2026 ('+money(totals()[data.set])+').';
  const notes = $('#notes').value.trim();
  if(notes) text += '\n'+notes;
  if(purpose==='quote') text += '\nКогда можно договориться о замере?';
  $('#request').textContent = text;
  $('#wa').href = 'https://wa.me/79374332244?text='+encodeURIComponent(text);
  $('.draft small').textContent = '';
}
all('[data-order]').forEach(button => button.onclick = () => {
  purpose = button.dataset.order;
  $('#order-title').textContent = purpose === 'measure' ? 'Запись на замер' : 'Запросить расчёт';
  room.selectedIndex = $('.model') ? 1 : data.k;
  populate(stage ? data.finish : $('.model') ? 2*data.set : selected[data.k]);
  setMenu(false);
  order.showModal();
  order.scrollTop = 0;
});
room.onchange = () => populate('custom');
sample.onchange = preview;
$('#notes').oninput = preview;
$('#copy').onclick = async () => {
  let copied = false;
  try {
    await navigator.clipboard.writeText($('#request').textContent);
    copied = true;
  } catch {
    const range = document.createRange();
    range.selectNodeContents($('#request'));
    getSelection().removeAllRanges();
    getSelection().addRange(range);
    try {copied = document.execCommand('copy')} catch {}
  }
  $('.draft small').textContent = copied ? 'Запрос скопирован' : 'Выделенный текст можно скопировать вручную.';
};
