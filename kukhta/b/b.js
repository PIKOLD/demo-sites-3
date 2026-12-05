/* KUKHTA · Édition — вариант B */
(() => {
'use strict';
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
const HOVER = matchMedia('(hover: hover) and (pointer: fine)').matches;
const MOB = () => matchMedia('(max-width: 900px)').matches;
const NB = ' ';

/* ---------- типограф для динамического текста ---------- */
const SHORT = 'в|во|и|с|со|к|ко|о|об|у|а|на|не|ни|по|за|от|до|для|из|без|под|при|про|над|но|что|как|я|мы|вы|ты|их|её|его|это|то|все|всё|или|уже|ещё|же';
const reS = new RegExp('(^|[\\s«(„])(' + SHORT + ')\\s+', 'gi');
const ty = s => String(s)
  .replace(reS, (m, a, b) => a + b + NB).replace(reS, (m, a, b) => a + b + NB)
  .replace(/\s+—/g, NB + '—')
  .replace(/(\d)–(\d)/g, '$1–⁠$2')
  .replace(/(\d)\s(\d{3})/g, '$1' + NB + '$2')
  .replace(/(\d)\s(₽|%|мин|ч\b|мес|лет|дней|дня|модел)/g, '$1' + NB + '$2');
const rub = v => typeof v === 'number' ? ty(v.toLocaleString('ru-RU').replace(/\s/g, ' ') + ' ₽') : ty(v);
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

/* ---------- фокус-ловушка ---------- */
const FOC = 'a[href],button:not([disabled]),input:not([disabled]),select,textarea,[tabindex]:not([tabindex="-1"])';
function trap(el, e) {
  if (e.key !== 'Tab') return;
  const f = $$(FOC, el).filter(x => x.offsetParent !== null || x === document.activeElement);
  if (!f.length) return;
  const a = f[0], z = f[f.length - 1];
  if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); }
  else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
}
let locks = 0;
const lock = on => { locks += on ? 1 : -1; if (locks < 0) locks = 0; document.body.classList.toggle('lock', locks > 0); };

/* ---------- шапка ---------- */
const hd = $('#hd');
const onS = () => hd && hd.classList.toggle('s', scrollY > 24);
onS(); addEventListener('scroll', onS, { passive: true });

/* ---------- появление ---------- */
const io = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
}), { threshold: .12, rootMargin: '0px 0px -6% 0px' });
const observe = r => $$('.rv,.mk,.tn', r).forEach(el => io.observe(el));
observe(document);

/* ---------- обложка ---------- */
const cov = $('.cov');
if (cov) {
  $$('.mast .l', cov).forEach((l, i) => l.style.transitionDelay = (.08 * i + .1) + 's');
  const go = () => requestAnimationFrame(() => document.body.classList.add('ready'));
  (document.fonts && document.fonts.ready ? Promise.race([document.fonts.ready, new Promise(r => setTimeout(r, 900))]) : Promise.resolve()).then(go);
  const anim = $$('.ff,.stk', cov);
  new IntersectionObserver(es => es.forEach(e => anim.forEach(a => a.classList.toggle('paused', !e.isIntersecting))), { threshold: 0 }).observe(cov);
  const card = $('.card', cov), cw = $('.card-w', cov);
  if (card && HOVER && !RM) {
    let raf = 0;
    cw.addEventListener('pointermove', e => {
      const r = cw.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        card.style.transform = `perspective(1400px) rotateY(${x * 7}deg) rotateX(${-y * 6}deg)`;
        card.style.setProperty('--sx', (60 - x * 80) + '%');
      });
    });
    cw.addEventListener('pointerleave', () => { card.style.transform = ''; card.style.removeProperty('--sx'); });
  }
} else {
  document.body.classList.add('ready');
}

/* ---------- оглавление ---------- */
const PAGES = [
  ['index.html', 'Студия перманентного макияжа', 'стр. 01'],
  ['school.html', 'Академия', 'обучение'],
  ['laser.html', 'Лазер и удаление', 'эпиляция · ПМ'],
  ['../gift/?from=b', 'Подарочные сертификаты', 'конструктор']
];
const page = document.body.dataset.page;
const pf = { index: 'index.html', school: 'school.html', laser: 'laser.html' }[page];
const toc = document.createElement('div');
toc.className = 'toc'; toc.id = 'toc';
toc.setAttribute('role', 'dialog'); toc.setAttribute('aria-modal', 'true'); toc.setAttribute('aria-label', 'Содержание');
const secs = $$('[data-toc]');
toc.innerHTML = `<button class="toc-x" type="button" aria-label="Закрыть содержание"></button>
<div class="w toc-in"><div><span class="kick">KUKHTA · Édition № 01</span><h2 style="margin-top:24px">Содержание <em>номера</em></h2>
<nav class="toc-pages" aria-label="Страницы">${PAGES.map(p => `<a href="${p[0]}"${p[0] === pf ? ' aria-current="page"' : ''}><span>${ty(p[1])}</span><small>${p[2]}</small></a>`).join('')}</nav>
<div class="contacts"><a href="tel:+79111595936">8 (911) 159-59-36</a><span>${ty('Московский пр., 199 · ежедневно 10:00–20:00')}</span></div>
<div class="btns" style="margin-top:24px"><button class="btn btn-ink" type="button" data-book>Записаться</button></div></div>
<div><span class="kick">На этой странице</span><nav class="toc-list" style="margin-top:24px" aria-label="Разделы страницы">${secs.map(s => `<a href="#${s.id}"><b>${s.dataset.pg || ''}</b><span>${ty(s.dataset.toc)}</span><i>→</i></a>`).join('')}</nav></div></div>`;
document.body.appendChild(toc);
let tocBack = null;
const tocOpen = () => { tocBack = document.activeElement; toc.classList.add('o'); lock(true); setTimeout(() => $('.toc-x', toc).focus(), 50); };
const tocClose = (ret = true) => { if (!toc.classList.contains('o')) return; toc.classList.remove('o'); lock(false); if (ret && tocBack) tocBack.focus(); };
$$('[data-toc-open]').forEach(b => b.addEventListener('click', tocOpen));
$('.toc-x', toc).addEventListener('click', () => tocClose());
toc.addEventListener('keydown', e => { if (e.key === 'Escape') tocClose(); trap(toc, e); });
toc.addEventListener('click', e => {
  const a = e.target.closest('a[href^="#"]');
  if (a) { e.preventDefault(); tocClose(false); const t = $(a.getAttribute('href')); if (t) requestAnimationFrame(() => { t.scrollIntoView({ behavior: RM ? 'auto' : 'smooth' }); history.replaceState(null, '', a.getAttribute('href')); }); }
  if (e.target.closest('[data-book]')) tocClose(false);
});

/* ---------- лайтбокс ---------- */
const lb = document.createElement('div');
lb.className = 'lb'; lb.setAttribute('role', 'dialog'); lb.setAttribute('aria-modal', 'true'); lb.setAttribute('aria-label', 'Просмотр фото');
lb.innerHTML = `<div class="lb-top"><span class="lb-c" aria-live="polite"></span><button class="lb-x" type="button" aria-label="Закрыть просмотр"></button></div>
<div class="lb-st"><img alt=""><button class="lb-nav lb-p" type="button" aria-label="Предыдущее фото"><svg aria-hidden="true"><use href="#i-l"/></svg></button><button class="lb-nav lb-n" type="button" aria-label="Следующее фото"><svg aria-hidden="true"><use href="#i-r"/></svg></button></div>
<div class="lb-cap"></div>`;
document.body.appendChild(lb);
const lbImg = $('img', lb), lbCap = $('.lb-cap', lb), lbC = $('.lb-c', lb);
let lbList = [], lbI = 0, lbBack = null;
function lbShow(i, dir) {
  lbI = (i + lbList.length) % lbList.length;
  const a = lbList[lbI];
  const set = () => {
    lbImg.src = a.getAttribute('href'); lbImg.alt = (a.querySelector('img') || {}).alt || '';
    lbCap.innerHTML = ty(esc(a.dataset.cap || '')) + (a.dataset.sub ? `<small>${ty(esc(a.dataset.sub))}</small>` : '');
    lbC.textContent = String(lbI + 1).padStart(2, '0') + ' / ' + String(lbList.length).padStart(2, '0');
    lbImg.classList.remove('sw');
    [lbI + 1, lbI - 1].forEach(j => { const n = lbList[(j + lbList.length) % lbList.length]; if (n) { const im = new Image(); im.src = n.getAttribute('href'); } });
  };
  if (dir && !RM) { lbImg.classList.add('sw'); setTimeout(set, 180); } else set();
  const multi = lbList.length > 1;
  $$('.lb-nav', lb).forEach(b => b.hidden = !multi);
}
function lbOpen(list, i) { lbList = list; lbBack = document.activeElement; lb.classList.add('o'); lock(true); lbShow(i); setTimeout(() => $('.lb-x', lb).focus(), 50); }
function lbClose() { lb.classList.remove('o'); lock(false); if (lbBack) lbBack.focus(); }
$('.lb-x', lb).addEventListener('click', lbClose);
$('.lb-p', lb).addEventListener('click', () => lbShow(lbI - 1, -1));
$('.lb-n', lb).addEventListener('click', () => lbShow(lbI + 1, 1));
lb.addEventListener('click', e => { if (e.target === lb || e.target.classList.contains('lb-st')) lbClose(); });
lb.addEventListener('keydown', e => {
  if (e.key === 'Escape') lbClose();
  else if (e.key === 'ArrowLeft') lbShow(lbI - 1, -1);
  else if (e.key === 'ArrowRight') lbShow(lbI + 1, 1);
  trap(lb, e);
});
let sx = null, sy = null;
lb.addEventListener('pointerdown', e => { sx = e.clientX; sy = e.clientY; });
lb.addEventListener('pointerup', e => {
  if (sx === null) return;
  const dx = e.clientX - sx, dy = e.clientY - sy; sx = null;
  if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) && lbList.length > 1) lbShow(lbI + (dx < 0 ? 1 : -1), dx < 0 ? 1 : -1);
});
document.addEventListener('click', e => {
  const a = e.target.closest('a[data-lb]');
  if (!a) return;
  e.preventDefault();
  const list = $$(`a[data-lb="${a.dataset.lb}"]`).filter(x => !x.closest('.hide') && x.offsetParent !== null);
  lbOpen(list, Math.max(0, list.indexOf(a)));
});

/* ---------- фоторепортаж ---------- */
const wk = $('#wk');
if (wk) {
  const ORD = ['brows-01', 'lips-02', 'eyes-02', 'face-01', 'brows-02', 'lips-01', 'eyes-01', 'brows-03', 'lips-04', 'eyes-03', 'face-02', 'brows-05', 'lips-05', 'eyes-07', 'brows-06', 'lips-06', 'eyes-05', 'lips-07', 'brows-07', 'eyes-04', 'face-03', 'lips-08', 'eyes-06', 'lips-09', 'eyes-08', 'lips-11', 'eyes-09', 'lips-12', 'eyes-10', 'lips-13', 'eyes-11', 'lips-14', 'lips-03', 'brows-04'];
  const Z = { brows: ['Брови', 'бровей'], lips: ['Губы', 'губ'], eyes: ['Веки', 'век'], face: ['Образ', 'образ целиком'] };
  wk.innerHTML = ORD.map((k, i) => {
    const z = k.split('-')[0], n = String(i + 1).padStart(2, '0');
    const alt = z === 'face' ? `Результат перманентного макияжа, лицо — работа студии KUKHTA, фото ${i + 1}` : `Перманентный макияж ${Z[z][1]} — работа студии KUKHTA, фото ${i + 1}`;
    return `<figure data-z="${z}"><a href="../ph/w-${k}.webp" data-lb="works" data-cap="${Z[z][0]} — работа мастеров студии KUKHTA" data-sub="Результат индивидуален и зависит от особенностей кожи"><div class="im"><img src="../ph/w-${k}-s.webp" srcset="../ph/w-${k}-s.webp 600w, ../ph/w-${k}.webp 960w" sizes="(max-width:640px) 46vw, (max-width:1100px) 30vw, 312px" width="600" height="800" alt="${alt}" loading="lazy" decoding="async"></div><span class="zoom" aria-hidden="true"><svg><use href="#i-zoom"/></svg></span></a><figcaption><b>№ ${n}</b><span>${Z[z][0]}</span></figcaption></figure>`;
  }).join('');
  const figs = $$('figure', wk), more = $('#wkm'), flt = $('#wkf');
  let f = 'all', shown = 0;
  const step = () => MOB() ? 8 : 12;
  const apply = (add) => {
    const m = figs.filter(x => f === 'all' || x.dataset.z === f);
    shown = add ? shown + step() : step();
    figs.forEach(x => { x.classList.add('hide'); x.classList.remove('ap'); });
    m.slice(0, shown).forEach((x, i) => { x.classList.remove('hide'); if (add && i >= shown - step()) x.classList.add('ap'); });
    more.hidden = shown >= m.length;
    if (!more.hidden) more.textContent = `Показать ещё · ${Math.min(step(), m.length - shown)} из ${m.length - shown}`;
  };
  apply();
  more.addEventListener('click', () => apply(true));
  flt.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    f = b.dataset.f;
    $$('button', flt).forEach(x => x.setAttribute('aria-pressed', x === b ? 'true' : 'false'));
    apply();
    figs.filter(x => !x.classList.contains('hide')).forEach(x => x.classList.add('ap'));
  });
  $$('button', flt).forEach(b => { const n = b.dataset.f === 'all' ? figs.length : figs.filter(x => x.dataset.z === b.dataset.f).length; b.insertAdjacentHTML('beforeend', `<sup>${n}</sup>`); });
}

/* ---------- указатель цен ---------- */
const MN = { e: ['Екатерина', 'основатель · 9+ лет'], a: ['Арина', 'мастер · 4+ года'], l: ['Лиза', 'мастер · от полугода'] };
const PR = [
  ['Брови', 'brows', [['Пудровое напыление', '', 19000, 12000, 8000], ['Волоски «Гиперреализм»', 'авторская техника Екатерины', 30000, 0, 0]]],
  ['Губы', 'lips', [['Акварельная техника', '', 25000, 12000, 8000], ['Помадная техника', '', 25000, 0, 8000], ['Губы 3D', 'объёмное наполнение', 25000, 12000, 0]]],
  ['Веки', 'eyes', [['Межресничка', '', 15000, 10000, 8000], ['Стрелка классическая', '', 20000, 0, 0], ['Стрелка с растушёвкой', '', 27000, 0, 0]]],
  ['Коррекция', 'corr', [['Пудровое напыление', '', 10000, 6000, 5000], ['Волоски реализм', '', 15000, 0, 0], ['Губы', '', 10000, 6000, 5000], ['Межресничка', '', 8000, 5000, 5000], ['Стрелка классическая', '', 10000, 0, 0], ['Стрелка с растушёвкой', '', 9000, 5000, 0]]],
  ['Осветление и удаление', 'removal', [['Удаление лазером', 'брови, губы', 5000, 0, 0], ['Удаление ремувером', '', 6000, 0, 4000], ['Осветление', 'брови, губы', 5000, 0, 0], ['Осветление / удаление на веках', 'с защитными шильдами', 7000, 0, 0], ['Удаление тату', '', 'от 3 000 ₽', 0, 0]], 'цена за сеанс · интервал 1,5–2,5 мес.'],
  ['Перекрытие старого ПМ', 'cover', [['Брови, губы, стрелка', '', 'от 16 000 ₽', 0, 0]]],
  ['Другие процедуры', 'other', [['Камуфляж витилиго и шрамов', 'стоимость за 1 час', '10 000 ₽ / час', 0, 0], ['Реконструкция ареолярно-соскового комплекса', 'стоимость за 1 час', '10 000 ₽ / час', 0, 0]]]
];
const ROM = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X'];
const pt = $('#pt'), pc = $('#pcards'), ptabs = $('#ptabs');
let psel = 'all';
if (pt) {
  pt.insertAdjacentHTML('beforeend', `<colgroup><col class="c1"><col><col><col></colgroup><thead><tr><th scope="col">Процедура</th>${['e', 'a', 'l'].map(m => `<th scope="col" data-m="${m}"><button type="button" data-pick="${m}">${MN[m][0]}<small>${MN[m][1]}</small></button></th>`).join('')}</tr></thead><tbody>${PR.map((g, gi) => `<tr class="grp" data-z="${g[1]}"><th colspan="4" scope="colgroup"><b>${ROM[gi]}</b><span>${g[0]}</span>${g[3] ? `<small>${ty(g[3])}</small>` : ''}</th></tr>` + g[2].map(r => `<tr><th scope="row">${ty(r[0])}${r[1] ? `<small>${ty(r[1])}</small>` : ''}</th>${['e', 'a', 'l'].map((m, i) => r[2 + i] ? `<td data-m="${m}">${rub(r[2 + i])}</td>` : `<td data-m="${m}" class="na"><span aria-hidden="true">—</span><span class="sr">не выполняет</span></td>`).join('')}</tr>`).join('')).join('')}</tbody>`);
  pt.addEventListener('click', e => { const b = e.target.closest('[data-pick]'); if (b) pick(psel === b.dataset.pick ? 'all' : b.dataset.pick); });
}
function renderCards(m) {
  if (!pc) return;
  const mi = { e: 0, a: 1, l: 2 }[m];
  pc.innerHTML = PR.map((g, gi) => {
    const rows = g[2].filter(r => r[2 + mi]);
    if (!rows.length) return '';
    return `<section data-z="${g[1]}"><h3><b>${ROM[gi]}</b>${g[0]}${g[3] ? `<small>${ty(g[3])}</small>` : ''}</h3><ul>${rows.map(r => `<li><span>${ty(r[0])}${r[1] ? `<small>${ty(r[1])}</small>` : ''}</span><b>${rub(r[2 + mi])}</b></li>`).join('')}</ul></section>`;
  }).join('') + `<p class="note" style="margin-top:16px">${ty('Показан прайс мастера ' + MN[m][0] + '. Выберите другого мастера выше.')}</p>`;
}
function pick(m) {
  if (!pt) return;
  if (MOB() && m === 'all') m = 'e';
  psel = m;
  pt.dataset.sel = m;
  $$('button', ptabs).forEach(b => b.setAttribute('aria-selected', b.dataset.m === m ? 'true' : 'false'));
  renderCards(m === 'all' ? 'e' : m);
}
if (pt) {
  pick(MOB() ? 'e' : 'all');
  ptabs.addEventListener('click', e => { const b = e.target.closest('button'); if (b) pick(b.dataset.m); });
  ptabs.addEventListener('keydown', e => {
    if (!['ArrowLeft', 'ArrowRight'].includes(e.key)) return;
    const bs = $$('button', ptabs).filter(b => b.offsetParent !== null), i = bs.indexOf(document.activeElement);
    if (i < 0) return;
    const n = bs[(i + (e.key === 'ArrowRight' ? 1 : -1) + bs.length) % bs.length]; n.focus(); pick(n.dataset.m);
  });
  let wasMob = MOB();
  addEventListener('resize', () => { const m = MOB(); if (m !== wasMob) { wasMob = m; pick(psel); } });
}
const hdH = () => (hd ? hd.offsetHeight : 64);
document.addEventListener('click', e => {
  const a = e.target.closest('a[data-master],a[data-zone]');
  if (!a || !pt) return;
  e.preventDefault();
  if (a.dataset.master) pick(a.dataset.master);
  let t = $('#prices');
  if (a.dataset.zone) {
    const z = a.dataset.zone;
    t = MOB() ? $(`section[data-z="${z}"]`, pc) || t : $(`tr.grp[data-z="${z}"]`, pt) || t;
  }
  const extra = (!MOB() && a.dataset.zone) ? ($('thead', pt).offsetHeight || 0) : 0;
  const y = t.getBoundingClientRect().top + scrollY - hdH() - extra - 16;
  scrollTo({ top: y, behavior: RM ? 'auto' : 'smooth' });
});

/* ---------- запись ---------- */
const MS = {
  e: ['Екатерина', 'основатель, топ-мастер · 9+ лет'], a: ['Арина', 'мастер · опыт более 4 лет'], l: ['Лиза', 'мастер · опыт более полугода'],
  x: ['Специалист по лазерной эпиляции', 'медицинское образование'], t: ['Екатерина Кухта', 'тренер, автор курсов'],
  s: ['Ученица под контролем тренера', 'контроль — Екатерина Кухта'], y: ['Мастер студии', 'ресницы — Анастасия, косметолог — Ксения']
};
const SV = [
  ['Перманентный макияж', [
    ['consult', 'Консультация и эскиз тенями', 'для новых клиентов — бесплатно', { e: 'бесплатно', a: 'бесплатно', l: 'бесплатно' }],
    ['brows-powder', 'Брови · пудровое напыление', '', { e: 19000, a: 12000, l: 8000 }],
    ['brows-hyper', 'Брови · волоски «Гиперреализм»', 'авторская техника', { e: 30000 }],
    ['lips-aqua', 'Губы · акварельная техника', '', { e: 25000, a: 12000, l: 8000 }],
    ['lips-lip', 'Губы · помадная техника', '', { e: 25000, l: 8000 }],
    ['lips-3d', 'Губы 3D', 'объёмное наполнение', { e: 25000, a: 12000 }],
    ['eyes-mr', 'Веки · межресничка', '', { e: 15000, a: 10000, l: 8000 }],
    ['eyes-cl', 'Веки · классическая стрелка', '', { e: 20000 }],
    ['eyes-sh', 'Веки · стрелка с растушёвкой', '', { e: 27000 }]
  ]],
  ['Коррекция и исправление', [
    ['corr', 'Коррекция', 'брови, губы, веки', { e: 'от 8 000 ₽', a: 'от 5 000 ₽', l: 'от 5 000 ₽' }],
    ['removal', 'Удаление или осветление ПМ', 'лазер или ремувер, за сеанс', { e: 'от 5 000 ₽', l: '4 000 ₽' }],
    ['cover', 'Перекрытие старого ПМ', 'брови, губы, стрелка', { e: 'от 16 000 ₽' }],
    ['camo', 'Камуфляж шрамов и витилиго, реконструкция ареолы', 'за 1 час', { e: '10 000 ₽ / час' }],
    ['tattoo', 'Удаление тату', 'за сеанс', { e: 'от 3 000 ₽' }]
  ]],
  ['Лазер и уход', [
    ['laser', 'Лазерная эпиляция', 'Mayer Sapphire 808 нм', { x: 'от 400 ₽' }],
    ['laser3', 'Комплекс «3 в 1»', 'подмышки, бикини, ноги полностью', { x: 5500 }],
    ['extra', 'Ресницы, карбоновый пилинг, массаж лица', '', { y: '[цена уточняется]' }]
  ]],
  ['Академия', [
    ['lesson', 'Бесплатный урок', 'знакомство с профессией', { t: 'бесплатно' }],
    ['school', 'Обучение: тариф или курс', 'BASE, VIP, PLATINUM, курсы по зонам', { t: 'от 90 000 ₽' }],
    ['model', 'Стать моделью для обучения', 'брови, губы или межресничка', { s: '3 500 ₽' }]
  ]]
];
const SVM = {}; SV.forEach(g => g[1].forEach(s => SVM[s[0]] = { id: s[0], n: s[1], sub: s[2], p: s[3], g: g[0] }));
const STEPS = ['Услуга', 'Мастер', 'Время', 'Контакты'];
const bk = document.createElement('div');
bk.className = 'bk'; bk.id = 'bk';
bk.innerHTML = `<div class="bk-sh" data-close></div><div class="bk-p" role="dialog" aria-modal="true" aria-labelledby="bkT">
<div class="bk-h"><div class="top"><h2 id="bkT" tabindex="-1">Запись <em>в студию</em></h2><button class="bk-x" type="button" data-close aria-label="Закрыть запись"></button></div><div class="bk-steps" aria-hidden="true">${STEPS.map(s => `<span>${s}</span>`).join('')}</div><p class="sr" aria-live="polite" id="bkL"></p></div>
<div class="bk-b" id="bkB"></div>
<div class="bk-f"><button class="bk-back" type="button" id="bkBack">Назад</button><div class="sum" id="bkS"></div><button class="btn btn-ink" type="button" id="bkN">Далее</button></div></div>`;
document.body.appendChild(bk);
const bkB = $('#bkB'), bkN = $('#bkN'), bkBack = $('#bkBack'), bkS = $('#bkS'), bkL = $('#bkL');
let S = {}, step = 0, bkRet = null, tried = false;
const DAYS = (() => {
  const out = [], d0 = new Date(); d0.setHours(0, 0, 0, 0);
  for (let i = 0; i < 14; i++) { const d = new Date(d0); d.setDate(d0.getDate() + i); out.push(d); }
  return out;
})();
const WD = ['Вс', 'Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб'];
const MON = ['января', 'февраля', 'марта', 'апреля', 'мая', 'июня', 'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря'];
const SLOTS = ['10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00', '18:00', '19:00'];
const busy = (di, si) => { if (di === 0 && new Date().getHours() + 1 >= 10 + si) return true; return ((di * 7 + si * 3 + DAYS[di].getDate()) % 5) === 0; };
const mastersOf = s => s ? Object.keys(s.p) : [];
const priceOf = (s, m) => {
  if (!s) return '';
  if (m && m !== 'any') return rub(s.p[m]);
  const v = Object.values(s.p);
  const nums = v.filter(x => typeof x === 'number');
  if (nums.length === v.length && v.length > 1) return ty('от ' + Math.min(...nums).toLocaleString('ru-RU').replace(/\s/g, ' ') + ' ₽');
  return rub(v[0]);
};
const dayLabel = i => `${WD[DAYS[i].getDay()]}, ${DAYS[i].getDate()} ${MON[DAYS[i].getMonth()]}`;
function valid() {
  if (step === 0) return !!S.svc;
  if (step === 1) return !!S.m;
  if (step === 2) return S.any || (S.day != null && S.time);
  if (step === 3) return S.name.trim().length > 1 && S.phone.replace(/\D/g, '').length >= 11 && S.ok;
  return true;
}
function summary() {
  const s = SVM[S.svc]; if (!s) return 'Выберите услугу';
  const m = S.m === 'any' ? 'любой мастер' : (S.m ? MS[S.m][0] : '');
  return `<b>${ty(s.n)}</b>${[m, priceOf(s, S.m)].filter(Boolean).join(' · ')}`;
}
function opt(id, name, sub, price, on, group) {
  return `<button type="button" class="opt" role="radio" aria-checked="${on}" data-${group}="${id}"><i aria-hidden="true"></i><span>${ty(name)}${sub ? `<small>${ty(sub)}</small>` : ''}</span><b>${price || ''}</b></button>`;
}
function render(focus) {
  $$('.bk-steps span', bk).forEach((s, i) => { s.className = i === step ? 'on' : i < step ? 'done' : ''; });
  const s = SVM[S.svc];
  let h = '';
  if (step === 0) {
    h = `<h3>Что хотите сделать?</h3>` + SV.map(g => `<h4>${g[0]}</h4><div role="radiogroup" aria-label="${g[0]}">${g[1].map(x => opt(x[0], x[1], x[2], priceOf(SVM[x[0]]), S.svc === x[0], 'svc')).join('')}</div>`).join('');
  } else if (step === 1) {
    const ms = mastersOf(s);
    h = `<h3>${ms.length > 1 ? 'Выберите мастера' : 'Кто проведёт процедуру'}</h3><div role="radiogroup" aria-label="Мастер">` + ms.map(m => opt(m, MS[m][0], MS[m][1], rub(s.p[m]), S.m === m, 'm')).join('') + (ms.length > 1 ? opt('any', 'Любой мастер', 'ближайшее свободное время', '', S.m === 'any', 'm') : '') + `</div><p class="note" style="margin-top:16px">${ty('Новым клиентам — скидка 10% на первую процедуру и бесплатный эскиз тенями.')}</p>`;
  } else if (step === 2) {
    h = `<h3>Удобное время</h3><h4>День</h4><div class="days" role="group" aria-label="День">${DAYS.map((d, i) => `<button type="button" class="day" data-day="${i}" aria-pressed="${S.day === i}" aria-label="${dayLabel(i)}"><small>${i === 0 ? 'сегодня' : WD[d.getDay()]}</small><b>${d.getDate()}</b><small>${MON[d.getMonth()].slice(0, 3)}</small></button>`).join('')}</div>
    <h4>Время</h4>${S.day == null ? `<p class="note">Сначала выберите день.</p>` : `<div class="slots" role="group" aria-label="Время">${SLOTS.map((t, si) => `<button type="button" class="slot" data-time="${t}" aria-pressed="${S.time === t}" ${busy(S.day, si) ? 'disabled aria-label="' + t + ' — занято"' : ''}>${t}</button>`).join('')}</div>`}
    <label class="chk bk-any"><input type="checkbox" id="bkAny" ${S.any ? 'checked' : ''}> ${ty('Время не важно — администратор предложит варианты')}</label>
    <p class="note" style="margin-top:16px">${ty('Студия работает ежедневно с 10:00 до 20:00. Время подтвердит администратор.')}</p>`;
  } else if (step === 3) {
    h = `<h3>Как с вами связаться</h3><form class="form" id="bkF" novalidate>
    <label class="fld ${tried && S.name.trim().length < 2 ? 'err' : ''}"><span>Имя</span><input name="name" autocomplete="name" value="${esc(S.name)}" required><em class="er">Напишите, как к вам обращаться</em></label>
    <label class="fld ${tried && S.phone.replace(/\D/g, '').length < 11 ? 'err' : ''}"><span>Телефон</span><input name="phone" type="tel" inputmode="tel" autocomplete="tel" placeholder="+7 (___) ___-__-__" value="${esc(S.phone)}" required><em class="er">Проверьте номер телефона</em></label>
    <div class="fld"><span>Удобнее связаться</span><div class="flt" role="radiogroup" aria-label="Способ связи">${['Звонок', 'WhatsApp', 'Telegram'].map(v => `<button type="button" role="radio" aria-pressed="${S.via === v}" aria-checked="${S.via === v}" data-via="${v}">${v}</button>`).join('')}</div></div>
    <label class="fld"><span>Комментарий</span><textarea name="cmt" rows="2" placeholder="${ty('Например: хочу исправить старый татуаж')}">${esc(S.cmt)}</textarea></label>
    <label class="chk" style="${tried && !S.ok ? 'color:#B3261E' : ''}"><input type="checkbox" name="ok" ${S.ok ? 'checked' : ''}> ${ty('Согласна на обработку персональных данных для связи по записи')}</label></form>`;
  } else {
    const t = S.any ? 'администратор предложит варианты' : `${dayLabel(S.day)}, ${S.time}`;
    h = `<div class="bk-done"><div class="ic"><svg aria-hidden="true"><use href="#i-ok"/></svg></div><h3>Заявка принята</h3><p>${ty(`${esc(S.name.trim())}, спасибо! Администратор свяжется с вами (${S.via === 'Звонок' ? 'звонком' : S.via}) и подтвердит запись.`)}</p>
    <dl><div><dt>Услуга</dt><dd>${ty(s.n)}</dd></div><div><dt>Мастер</dt><dd>${S.m === 'any' ? 'Любой свободный мастер' : ty(MS[S.m][0])}</dd></div><div><dt>Стоимость</dt><dd>${priceOf(s, S.m)}</dd></div><div><dt>Время</dt><dd>${ty(t)}</dd></div><div><dt>Телефон</dt><dd>${esc(S.phone)}</dd></div></dl>
    <p class="note">${ty('Это демо-версия сайта: заявка никуда не отправлена. В рабочей версии она придёт администратору студии в Telegram. Новым клиентам — −10% на первую процедуру.')}</p></div>`;
  }
  bkB.innerHTML = h;
  bkB.scrollTop = 0;
  bkBack.style.visibility = step > 0 && step < 4 ? 'visible' : 'hidden';
  bkN.textContent = step === 3 ? 'Отправить заявку' : step === 4 ? 'Готово' : 'Далее';
  bkN.disabled = step < 3 && !valid();
  bkS.innerHTML = step === 4 ? '' : summary();
  bkL.textContent = step < 4 ? `Шаг ${step + 1} из 4: ${STEPS[step]}` : 'Заявка принята';
  if (focus) { const f = step === 3 ? $('input[name="name"]', bkB) : ($('[aria-checked="true"],[aria-pressed="true"]', bkB) || $(FOC, bkB)); if (f) f.focus({ preventScroll: true }); }
}
function next() {
  if (step === 3) { tried = true; if (!valid()) { render(); const er = $('.fld.err input', bkB); if (er) er.focus(); return; } }
  if (step === 4) { bkClose(); return; }
  if (!valid()) return;
  step++;
  if (step === 1) { const ms = mastersOf(SVM[S.svc]); if (S.m && S.m !== 'any' && !ms.includes(S.m)) S.m = null; if (ms.length === 1) S.m = ms[0]; }
  tried = false;
  render(true);
}
function bkOpen(o = {}) {
  bkRet = document.activeElement;
  S = { svc: null, m: null, day: null, time: null, any: false, name: '', phone: '', via: 'Звонок', cmt: o.note || '', ok: false };
  step = 0; tried = false;
  if (o.svc && SVM[o.svc]) S.svc = o.svc;
  if (o.m) S.m = o.m;
  if (S.svc) {
    const ms = mastersOf(SVM[S.svc]);
    if (S.m && !ms.includes(S.m)) S.m = null;
    if (ms.length === 1) S.m = ms[0];
    step = S.m && o.m ? 2 : 1;
  }
  render();
  bk.classList.add('o'); lock(true);
  setTimeout(() => $('#bkT').focus(), 80);
}
function bkClose() { bk.classList.remove('o'); lock(false); if (bkRet && bkRet.focus) bkRet.focus(); }
bk.addEventListener('click', e => {
  if (e.target.closest('[data-close]')) return bkClose();
  const o = e.target.closest('[data-svc]');
  if (o) { S.svc = o.dataset.svc; render(); if (e.detail) setTimeout(next, 260); return; }
  const m = e.target.closest('[data-m]');
  if (m && step === 1) { S.m = m.dataset.m; render(); if (e.detail) setTimeout(next, 260); return; }
  const d = e.target.closest('[data-day]');
  if (d) { S.day = +d.dataset.day; S.time = null; S.any = false; render(); const sl = $('.slot:not(:disabled)', bkB); if (sl && !e.detail) sl.focus(); return; }
  const t = e.target.closest('[data-time]');
  if (t) { S.time = t.dataset.time; S.any = false; render(); return; }
  const v = e.target.closest('[data-via]');
  if (v) { S.via = v.dataset.via; $$('[data-via]', bkB).forEach(b => { const on = b === v; b.setAttribute('aria-pressed', on); b.setAttribute('aria-checked', on); }); return; }
});
bk.addEventListener('change', e => {
  if (e.target.id === 'bkAny') { S.any = e.target.checked; if (S.any) { S.day = null; S.time = null; } render(); $('#bkAny').focus(); }
  if (e.target.name === 'ok') { S.ok = e.target.checked; if (tried) { render(); $('input[name="ok"]', bkB).focus(); } }
});
bk.addEventListener('input', e => {
  const n = e.target.name;
  if (n === 'phone') {
    let d = e.target.value.replace(/\D/g, '');
    if (d[0] === '8') d = '7' + d.slice(1);
    if (d && d[0] !== '7') d = '7' + d;
    d = d.slice(0, 11);
    const p = d.slice(1);
    let f = d ? '+7' : '';
    if (p.length) f += ' (' + p.slice(0, 3);
    if (p.length >= 3) f += ')';
    if (p.length > 3) f += ' ' + p.slice(3, 6);
    if (p.length > 6) f += '-' + p.slice(6, 8);
    if (p.length > 8) f += '-' + p.slice(8, 10);
    e.target.value = f; S.phone = f;
  }
  if (n === 'name') S.name = e.target.value;
  if (n === 'cmt') S.cmt = e.target.value;
});
bk.addEventListener('submit', e => { e.preventDefault(); next(); });
bk.addEventListener('keydown', e => {
  if (e.key === 'Escape') bkClose();
  if (e.key === 'Enter' && e.target.matches('input:not([type="checkbox"])')) { e.preventDefault(); next(); }
  trap($('.bk-p', bk), e);
});
bkN.addEventListener('click', next);
bkBack.addEventListener('click', () => { if (step > 0) { step--; render(true); } });
document.addEventListener('click', e => {
  const b = e.target.closest('[data-book]');
  if (!b || bk.contains(b)) return;
  e.preventDefault();
  bkOpen({ svc: b.dataset.book || null, m: b.dataset.master || null, note: b.dataset.note || '' });
});

/* ---------- тесты ---------- */
const L = 'ABCD';
const QZ = {
  pm: {
    k: 'Тест номера · какая процедура ваша', q: [
      ['Что хочется подчеркнуть?', [['brows', 'Брови', 'форма и густота'], ['lips', 'Губы', 'цвет и контур'], ['eyes', 'Взгляд', 'межресничка или стрелка'], ['old', 'Исправить старый татуаж', 'осветлить, удалить, перекрыть']]],
      ['Какой эффект ближе?', [['nat', 'Едва заметно', '«как будто так и было»'], ['soft', 'Мягкий макияж', 'аккуратно, но заметно'], ['bold', 'Выразительно', 'графично и насыщенно']]],
      ['Что важнее при выборе мастера?', [['e', 'Максимальный опыт', 'топ-мастер, 9+ лет'], ['a', 'Баланс опыта и цены', 'мастер с опытом 4+ года'], ['l', 'Деликатный бюджет', 'молодой мастер студии']]]
    ],
    res(a) {
      const [z, fx, pm] = a;
      let svc, title, text;
      if (z === 'old') { svc = 'removal'; title = 'Консультация <em>по старому татуажу</em>'; text = 'Сначала мастер оценит остаточный пигмент: осветление или удаление лазером и ремувером, затем перекрытие или новая работа. Интервал между сеансами удаления — 1,5–2,5 месяца.'; }
      else {
        const M = {
          brows: { nat: pm === 'e' ? ['brows-hyper', 'Брови <em>«Гиперреализм»</em>', 'Авторская техника Екатерины: волоски, которые сложно отличить от натуральных.'] : ['brows-powder', 'Пудровые брови, <em>светлый тон</em>', 'Мягкое напыление в оттенок ваших бровей — эффект едва заметной дымки.'], soft: ['brows-powder', '<em>Пудровое</em> напыление', 'Мягкая дымка, как будто брови подкрашены тенями.'], bold: ['brows-powder', 'Пудровые брови <em>с чёткой формой</em>', 'Насыщенное напыление и выверенная архитектура брови.'] },
          lips: { nat: ['lips-aqua', '<em>Акварельные</em> губы', 'Прозрачный прокрас в цвет губ: свежесть и ровный контур.'], soft: ['lips-3d', 'Губы <em>3D</em>', 'Объёмное наполнение цветом с мягким переходом.'], bold: ['lips-lip', '<em>Помадная</em> техника', 'Насыщенный цвет — эффект нанесённой помады.'] },
          eyes: { nat: ['eyes-mr', '<em>Межресничка</em>', 'Ресницы кажутся гуще, взгляд выразительнее — без видимой стрелки.'], soft: ['eyes-sh', 'Стрелка <em>с растушёвкой</em>', 'Дымчатая стрелка, мягкая, как карандаш.'], bold: ['eyes-cl', '<em>Классическая</em> стрелка', 'Чёткая графичная линия.'] }
        };
        [svc, title, text] = M[z][fx];
      }
      const s = SVM[svc], ms = Object.keys(s.p);
      let m = pm, note = '';
      if (!ms.includes(m)) { m = ms.includes('e') ? 'e' : ms[0]; note = ` Эту процедуру в студии выполняет ${MS[m][0]}.`; }
      return { title, text: text + note, svc, m, rows: [['Техника', s.n.replace(/^.*· /, '')], ['Мастер', MS[m][0]], ['Стоимость', rub(s.p[m])]], cta: 'Записаться', note: 'Это подсказка, а не диагноз: технику и форму подберём на консультации с бесплатным эскизом тенями. Имеются противопоказания.' };
    }
  },
  school: {
    k: 'Тест · какой курс мне подходит', q: [
      ['Ваш опыт?', [['zero', 'С нуля', 'пока не работала в бьюти-сфере'], ['beauty', 'Бьюти-мастер', 'брови, ресницы, визаж'], ['pm', 'Уже делаю ПМ', 'хочу расти дальше']]],
      ['Какой формат ближе?', [['all', 'Все три зоны в мини-группе', 'губы, брови, межресничка'], ['one', 'Одна зона, быстрый старт', '10–16 дней'], ['ind', 'Индивидуально с тренером', 'максимум практики и стажировки']]],
      ['Что хочется делать?', [['lips', 'Губы', ''], ['brows', 'Брови', 'напыление и градиент'], ['hair', 'Брови с волосками', 'реализм'], ['any', 'Всё сразу', '']]]
    ],
    res(a) {
      const [ex, fm, z] = a;
      const C = {
        PLATINUM: ['Тариф <em>PLATINUM</em>', '80 дней, индивидуальное обучение, 9 моделей и 40 дней стажировки под личным контролем Екатерины.', 'от 26 600 ₽ / мес · 320 000 ₽', '80 дней'],
        VIP: ['Тариф <em>VIP</em>', 'Три зоны за 30 дней, урок по удалению ремувером, стартовый набор в подарок и 7 дней стажировки.', 'от 17 500 ₽ / мес · 210 000 ₽', '30 дней'],
        BASE: ['Тариф <em>BASE</em>', 'Три зоны за 20 дней в группе 2–4 человека: губы, брови и межресничка.', '110 000 ₽', '20 дней'],
        LIPS: ['Курс <em>LIPS</em>', 'Три техники губ за 10 дней — Aquarelle, Velvet и Ombre Lips. Межресничка в подарок.', '90 000 ₽', '10 дней'],
        'BROWS 1': ['Курс <em>BROWS 1</em>', 'Архитектура бровей и три техники: Smooth Shadow, Gradient и Accent Brows.', '100 000 ₽', '10 дней'],
        'BROWS 2': ['Курс <em>BROWS 2</em>', 'Пять техник бровей, включая волоски реализм, 5 моделей.', '170 000 ₽', '16 дней'],
        REALISM: ['Курс <em>REALISM</em>', 'Волоски реализм и смешанная техника, тема перекрытия. Удаление ремувером — в подарок.', '100 000 ₽', '10 дней']
      };
      let k;
      if (fm === 'ind') k = 'PLATINUM';
      else if (fm === 'one') k = z === 'lips' ? 'LIPS' : z === 'hair' ? (ex === 'pm' ? 'REALISM' : 'BROWS 2') : z === 'brows' ? 'BROWS 1' : (ex === 'zero' ? 'VIP' : 'BASE');
      else k = ex === 'zero' ? 'VIP' : 'BASE';
      const c = C[k];
      return { title: c[0], text: c[1], svc: 'school', m: 't', bookNote: 'Курс: ' + k, rows: [['Программа', k], ['Длительность', c[3]], ['Стоимость', ty(c[2])]], cta: 'Оставить заявку', alt: ['lesson', 'Бесплатный урок'], note: 'Точно подберём программу на бесплатном уроке — за чашкой чая.' };
    }
  }
};
$$('[data-quiz]').forEach(el => {
  const Q = QZ[el.dataset.quiz]; let i = 0, a = [];
  const prog = n => `<div class="qz-prog" aria-hidden="true">${Q.q.map((_, j) => `<i class="${j < n ? 'on' : ''}"></i>`).join('')}</div>`;
  const r = (focus) => {
    if (i < Q.q.length) {
      const [q, o] = Q.q[i];
      el.innerHTML = `<div class="qz-h"><span class="kick">${ty(Q.k)} · вопрос ${i + 1} из ${Q.q.length}</span>${prog(i + 1)}</div><p class="qz-q" id="qq-${el.dataset.quiz}">${ty(q)}</p><div class="qz-o" role="group" aria-labelledby="qq-${el.dataset.quiz}">${o.map((x, j) => `<button type="button" data-v="${x[0]}"><b>${L[j]}</b><span>${ty(x[1])}${x[2] ? `<small>${ty(x[2])}</small>` : ''}</span></button>`).join('')}</div>${i ? '<button class="qz-back" type="button" data-back>← Предыдущий вопрос</button>' : ''}`;
    } else {
      const R = Q.res(a);
      el.innerHTML = `<div class="qz-h"><span class="kick">Ваш результат</span>${prog(Q.q.length)}</div><div class="qz-r"><div><h3>${R.title}</h3><p>${ty(R.text)}</p><p class="note" style="margin-top:16px">${ty(R.note)}</p><button class="qz-back" type="button" data-again>Пройти заново</button></div><div class="qz-card"><dl>${R.rows.map(x => `<dt>${x[0]}</dt><dd>${ty(x[1])}</dd>`).join('')}</dl><div class="btns"><button class="btn btn-light" type="button" data-book="${R.svc}" data-master="${R.m}"${R.bookNote ? ` data-note="${esc(R.bookNote)}"` : ''}>${R.cta}</button>${R.alt ? `<button class="btn btn-ghost" type="button" data-book="${R.alt[0]}" data-master="t">${R.alt[1]}</button>` : ''}</div></div></div>`;
    }
    if (focus) { const f = $('button', el); if (f) f.focus({ preventScroll: true }); }
  };
  el.addEventListener('click', e => {
    const b = e.target.closest('button[data-v]');
    if (b) { a.push(b.dataset.v); i++; r(true); return; }
    if (e.target.closest('[data-back]')) { a.pop(); i--; r(true); return; }
    if (e.target.closest('[data-again]')) { a = []; i = 0; r(true); }
  });
  r();
});

/* ---------- конверт ---------- */
const env = $('#env');
if (env) {
  if (RM) env.classList.add('open');
  else new IntersectionObserver((es, o) => es.forEach(e => { if (e.isIntersecting) { setTimeout(() => env.classList.add('open'), 500); o.disconnect(); } }), { threshold: .6 }).observe(env);
}

/* ---------- вкладки (лазер) ---------- */
$$('[data-tabs]').forEach(t => {
  const bs = $$('[role="tab"]', t);
  const set = b => { bs.forEach(x => { const on = x === b; x.setAttribute('aria-selected', on); x.tabIndex = on ? 0 : -1; const p = document.getElementById(x.getAttribute('aria-controls')); if (p) p.hidden = !on; }); };
  t.addEventListener('click', e => { const b = e.target.closest('[role="tab"]'); if (b) set(b); });
  t.addEventListener('keydown', e => { if (!['ArrowLeft', 'ArrowRight'].includes(e.key)) return; const i = bs.indexOf(document.activeElement); if (i < 0) return; const n = bs[(i + (e.key === 'ArrowRight' ? 1 : -1) + bs.length) % bs.length]; n.focus(); set(n); });
});

/* ---------- заявка (школа) ---------- */
$$('form[data-apply]').forEach(f => {
  f.addEventListener('submit', e => {
    e.preventDefault();
    const n = f.elements.name, p = f.elements.phone, ok = f.elements.ok;
    const nOk = n.value.trim().length > 1, pOk = p.value.replace(/\D/g, '').length >= 10;
    n.closest('.fld').classList.toggle('err', !nOk); p.closest('.fld').classList.toggle('err', !pOk);
    ok.closest('.chk').style.color = ok.checked ? '' : '#B3261E';
    if (!nOk) return n.focus(); if (!pOk) return p.focus(); if (!ok.checked) return ok.focus();
    const done = $('.done', f.parentNode);
    f.hidden = true; done.hidden = false; done.focus();
  });
});
$$('[data-course]').forEach(b => b.addEventListener('click', () => { const s = $('#apC'); if (s) s.value = b.dataset.course; }));
})();

/* точный sizes по фактической ширине — чтобы на ретине грузилась нужная версия фото */
(function(){function fx(){document.querySelectorAll('img[srcset]').forEach(function(i){var w=i.getBoundingClientRect().width;if(w>0){var s=Math.ceil(w)+'px';if(i.sizes!==s)i.sizes=s}})}
var t;addEventListener('load',fx);addEventListener('resize',function(){clearTimeout(t);t=setTimeout(fx,200)});
if('IntersectionObserver'in window){var o=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){var w=e.target.getBoundingClientRect().width;if(w>0)e.target.sizes=Math.ceil(w)+'px'}})},{rootMargin:'400px'});document.querySelectorAll('img[srcset]').forEach(function(i){o.observe(i)})}})();
