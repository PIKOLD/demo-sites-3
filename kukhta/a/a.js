/* KUKHTA · вариант A «Внутренний свет» — общий скрипт */
(() => {
'use strict';
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
const TOUCH = matchMedia('(hover: none)').matches;
const NB = ' ';
const rub = v => typeof v === 'number' ? v.toLocaleString('ru-RU').replace(/\s/g, NB) + NB + '₽' : v;
const ICON = {
 ar: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.4" d="M4 12h16m-6-6 6 6-6 6"/></svg>',
 x: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.4" d="M5 5l14 14M19 5 5 19"/></svg>',
 ok: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.4" d="m4 12.5 5 5L20 6.5"/></svg>'
};

/* ============ ДАННЫЕ ============ */
const MASTERS = {
 ek: { name: 'Екатерина', full: 'Екатерина Кухта', img: 'm-ekaterina', role: 'основатель · топ-мастер · 9+ лет' },
 ar: { name: 'Арина', full: 'Арина', img: 'm-arina', role: 'мастер ПМ · 4+ года' },
 li: { name: 'Лиза', full: 'Лиза', img: 'm-liza', role: 'мастер ПМ · от полугода' }
};
const PRICE = {
 ek: { brows: [['Пудровое напыление', 19000], ['Волоски реализм', 30000, 'авторская техника «Гиперреализм»']],
   eyes: [['Межресничка', 15000], ['Стрелка классическая', 20000], ['Стрелка с растушёвкой', 27000]],
   lips: [['Акварельная техника', 25000], ['Помадная техника', 25000], ['Губы 3D', 25000, 'объёмное наполнение']],
   corr: [['Пудровое напыление', 10000], ['Волоски реализм', 15000], ['Губы', 10000], ['Межресничка', 8000], ['Стрелка классическая', 10000], ['Стрелка с растушёвкой', 9000]] },
 ar: { brows: [['Пудровое напыление', 12000]], eyes: [['Межресничка', 10000]],
   lips: [['Акварельная техника', 12000], ['Губы 3D', 12000, 'объёмное наполнение']],
   corr: [['Пудровое напыление', 6000], ['Губы', 6000], ['Межресничка', 5000], ['Стрелка с растушёвкой', 5000]] },
 li: { brows: [['Пудровое напыление', 8000]], eyes: [['Межресничка', 8000]],
   lips: [['Акварельная техника', 8000], ['Помадная техника', 8000]],
   corr: [['Пудровое напыление', 5000], ['Губы', 5000], ['Межресничка', 5000]] }
};
const minOf = (m, k) => { const r = PRICE[m] && PRICE[m][k]; if (!r || !r.length) return null; return Math.min(...r.map(x => x[1])); };

/* ============ БАЗА ============ */
document.documentElement.classList.add('js');
const hdr = $('.hdr');
const onScroll = () => {
 const y = scrollY;
 hdr && hdr.classList.toggle('s', y > 24);
 const tt = $('.totop'); tt && tt.classList.toggle('v', y > innerHeight * 1.5);
};
addEventListener('scroll', onScroll, { passive: true }); onScroll();

/* меню */
const burger = $('.burger'), mnav = $('.mnav');
const setMenu = open => {
 document.body.classList.toggle('menu-open', open);
 burger && burger.setAttribute('aria-expanded', open);
 burger && burger.setAttribute('aria-label', open ? 'Закрыть меню' : 'Открыть меню');
 if (mnav) mnav.inert = !open;
 document.documentElement.style.overflow = open ? 'hidden' : '';
};
if (mnav) mnav.inert = true;
burger && burger.addEventListener('click', () => setMenu(!document.body.classList.contains('menu-open')));
mnav && mnav.addEventListener('click', e => { if (e.target.closest('a,button')) setMenu(false); });
addEventListener('keydown', e => { if (e.key === 'Escape' && document.body.classList.contains('menu-open')) { setMenu(false); burger.focus(); } });
addEventListener('resize', () => { if (innerWidth > 1020 && document.body.classList.contains('menu-open')) setMenu(false); });

/* наверх */
const tt = $('.totop'); tt && tt.addEventListener('click', () => scrollTo({ top: 0, behavior: RM ? 'auto' : 'smooth' }));

/* появление */
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .12, rootMargin: '0px 0px -40px 0px' });
const observe = root => $$('.rv:not(.in)', root).forEach(el => RM ? el.classList.add('in') : io.observe(el));
observe(document);

/* счётчики */
const cio = new IntersectionObserver(es => es.forEach(e => {
 if (!e.isIntersecting) return; cio.unobserve(e.target);
 const el = e.target, to = +el.dataset.count, suf = el.dataset.suf || '', t0 = performance.now(), D = 1600;
 if (RM) return;
 const f = t => { const p = Math.min(1, (t - t0) / D), v = Math.round(to * (1 - Math.pow(1 - p, 3))); el.textContent = v.toLocaleString('ru-RU').replace(/\s/g, NB) + suf; if (p < 1) requestAnimationFrame(f); };
 requestAnimationFrame(f);
}), { threshold: .6 });
$$('[data-count]').forEach(el => cio.observe(el));

/* ============ СВЕТЛЯЧОК ============ */
function firefly() {
 const hero = $('.hero'), cv = $('#fly'), arcSvg = $('.brand .arc'), arc = arcSvg && arcSvg.querySelector('path');
 if (!hero || !cv) return;
 const cx = cv.getContext('2d');
 let W = 0, H = 0, DPR = Math.min(devicePixelRatio || 1, 2), len = arc ? arc.getTotalLength() : 0;
 const size = () => { const r = hero.getBoundingClientRect(); W = r.width; H = r.height; cv.width = Math.round(W * DPR); cv.height = Math.round(H * DPR); cx.setTransform(DPR, 0, 0, DPR, 0, 0); };
 size(); addEventListener('resize', size);
 const arcPt = d => { const p = arc.getPointAtLength(d), m = arc.getScreenCTM(), hr = hero.getBoundingClientRect(); const sp = new DOMPoint(p.x, p.y).matrixTransform(m); return { x: sp.x - hr.left, y: sp.y - hr.top }; };
 if (arc) { arc.style.strokeDasharray = len; arc.style.strokeDashoffset = RM ? 0 : len; }
 const S = W < 640 ? .82 : 1;
 const F = { x: -40, y: H * .3, vx: 0, vy: 0, ang: 0 };
 const trail = [], dust = [];
 let mouse = null, mouseT = -1e9, tapT = -1e9;
 hero.addEventListener('pointermove', e => { const r = hero.getBoundingClientRect(); mouse = { x: e.clientX - r.left, y: e.clientY - r.top }; mouseT = performance.now(); if (e.pointerType !== 'mouse') tapT = mouseT; }, { passive: true });
 hero.addEventListener('pointerdown', e => { const r = hero.getBoundingClientRect(); mouse = { x: e.clientX - r.left, y: e.clientY - r.top }; mouseT = tapT = performance.now(); }, { passive: true });
 hero.addEventListener('pointerleave', () => { mouseT = -1e9; });

 function drawFly(x, y, ang, t, glow = 1) {
  const pulse = .82 + .18 * Math.sin(t * 2.6);
  cx.save(); cx.translate(x, y); cx.rotate(ang); cx.scale(S, S);
  // свечение
  cx.globalCompositeOperation = 'lighter';
  const g = cx.createRadialGradient(-8, 0, 0, -8, 0, 34 * pulse);
  g.addColorStop(0, `rgba(255,226,160,${.75 * glow})`); g.addColorStop(.22, `rgba(240,190,105,${.32 * glow})`); g.addColorStop(1, 'rgba(240,190,105,0)');
  cx.fillStyle = g; cx.beginPath(); cx.arc(-8, 0, 34 * pulse, 0, 7); cx.fill();
  cx.globalCompositeOperation = 'source-over';
  // крылья
  const fl = TOUCH && RM ? .6 : Math.abs(Math.sin(t * 22));
  for (const d of [-1, 1]) {
   for (const [ox, oy, rx, ry, rot, a] of [[-3, 9, 5.2, 10.5, .42, .2], [-8, 7, 3.8, 7.2, .7, .14]]) {
    cx.save(); cx.translate(0, 0); cx.scale(1, d * (.5 + .5 * fl));
    cx.translate(ox, oy); cx.rotate(rot);
    cx.beginPath(); cx.ellipse(0, 0, rx, ry, 0, 0, 7);
    cx.fillStyle = `rgba(244,234,214,${a})`; cx.fill();
    cx.lineWidth = .7; cx.strokeStyle = 'rgba(246,230,196,.75)'; cx.stroke();
    cx.beginPath(); cx.moveTo(0, -ry * .9); cx.quadraticCurveTo(rx * .3, 0, 0, ry * .85); cx.lineWidth = .4; cx.strokeStyle = 'rgba(246,230,196,.45)'; cx.stroke();
    cx.restore();
   }
  }
  // тело
  cx.lineWidth = .7; cx.strokeStyle = 'rgba(226,200,147,.8)';
  cx.fillStyle = '#4a3a20'; cx.beginPath(); cx.ellipse(1, 0, 4.2, 2.6, 0, 0, 7); cx.fill(); cx.stroke();
  cx.beginPath(); cx.arc(6.2, 0, 2.1, 0, 7); cx.fill(); cx.stroke();
  cx.beginPath(); cx.moveTo(7.5, -1); cx.quadraticCurveTo(12, -3, 15, -7); cx.moveTo(7.5, 1); cx.quadraticCurveTo(12, 3, 15, 7); cx.lineWidth = .6; cx.stroke();
  const lg = cx.createRadialGradient(-7, 0, 0, -7, 0, 6.5);
  lg.addColorStop(0, '#fffbe8'); lg.addColorStop(.5, '#ffd98a'); lg.addColorStop(1, '#d49a42');
  cx.fillStyle = lg; cx.beginPath(); cx.ellipse(-7, 0, 6.2, 3.7, 0, 0, 7); cx.fill();
  cx.restore();
 }

 if (RM) { // статично: дуга нарисована, светлячок на её конце
  const p = arc ? arcPt(len) : { x: W * .7, y: H * .3 };
  drawFly(p.x + 6, p.y - 2, -.25, 1.2);
  addEventListener('resize', () => { cx.clearRect(0, 0, W, H); const q = arc ? arcPt(len) : p; drawFly(q.x + 6, q.y - 2, -.25, 1.2); });
  return;
 }
 let run = true, t0 = null, last = 0;
 new IntersectionObserver(e => { run = e[0].isIntersecting; if (run) requestAnimationFrame(loop); }, { threshold: 0 }).observe(hero);
 document.addEventListener('visibilitychange', () => { if (!document.hidden && run) requestAnimationFrame(loop); });
 const INTRO = 3400, DELAY = 700;
 let looping = false;
 function loop(now) {
  if (looping) return; looping = true;
  requestAnimationFrame(t => { looping = false; frame(t); });
 }
 function frame(now) {
  if (!run || document.hidden) return;
  if (t0 === null) t0 = now;
  const dt = Math.min(48, now - (last || now)) / 16.67; last = now;
  const el = now - t0, s = now / 1000;
  if (el < DELAY + INTRO && arc) {
   const p = Math.max(0, (el - DELAY) / INTRO), e = p < .5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
   const d = e * len, pt = arcPt(d), pt2 = arcPt(Math.min(len, d + 2));
   F.vx = (pt.x - F.x); F.vy = (pt.y - F.y);
   F.x = pt.x; F.y = pt.y - 3; F.ang = Math.atan2(pt2.y - pt.y, pt2.x - pt.x);
   arc.style.strokeDashoffset = len - d;
   if (el < DELAY) F.x = -60;
  } else {
   if (arc && arc.style.strokeDashoffset !== '0') arc.style.strokeDashoffset = 0;
   let tx = W * .52 + W * .34 * Math.sin(s * .093) + 46 * Math.sin(s * .61),
       ty = H * .4 + H * .25 * Math.sin(s * .141 + 1.2) + 28 * Math.cos(s * .47);
   const active = now - mouseT < 2600;
   if (active && mouse) {
    const ox = 70 * Math.cos(s * .7), oy = -50 + 26 * Math.sin(s * .9);
    tx = tx * .35 + (mouse.x + ox) * .65; ty = ty * .35 + (mouse.y + oy) * .65;
   }
   tx = Math.max(30, Math.min(W - 30, tx)); ty = Math.max(90, Math.min(H - 40, ty));
   F.vx += (tx - F.x) * .0032 * dt; F.vy += (ty - F.y) * .0032 * dt;
   const damp = Math.pow(.95, dt); F.vx *= damp; F.vy *= damp;
   const sp = Math.hypot(F.vx, F.vy), mx = 3.2; if (sp > mx) { F.vx *= mx / sp; F.vy *= mx / sp; }
   F.x += F.vx * dt; F.y += F.vy * dt;
   const ta = Math.atan2(F.vy, F.vx); let da = ta - F.ang; while (da > Math.PI) da -= 2 * Math.PI; while (da < -Math.PI) da += 2 * Math.PI;
   if (sp > .15) F.ang += da * .06 * dt;
  }
  trail.unshift({ x: F.x - Math.cos(F.ang) * 9 * S, y: F.y - Math.sin(F.ang) * 9 * S });
  if (trail.length > 64) trail.pop();
  if (Math.random() < .35 * dt) dust.push({ x: F.x - Math.cos(F.ang) * 10, y: F.y - Math.sin(F.ang) * 10, vx: (Math.random() - .5) * .3, vy: Math.random() * .25 + .05, l: 1, r: Math.random() * 1.2 + .5 });
  cx.clearRect(0, 0, W, H);
  cx.globalCompositeOperation = 'lighter'; cx.lineCap = 'round';
  for (let i = 1; i < trail.length; i++) {
   const k = 1 - i / trail.length;
   cx.strokeStyle = `rgba(232,196,128,${Math.pow(k, 1.6) * .55})`; cx.lineWidth = .4 + 2.2 * k * S;
   cx.beginPath(); cx.moveTo(trail[i - 1].x, trail[i - 1].y); cx.lineTo(trail[i].x, trail[i].y); cx.stroke();
  }
  for (let i = dust.length - 1; i >= 0; i--) {
   const p = dust[i]; p.x += p.vx * dt; p.y += p.vy * dt; p.l -= .012 * dt;
   if (p.l <= 0) { dust.splice(i, 1); continue; }
   cx.fillStyle = `rgba(255,222,160,${p.l * .7})`; cx.beginPath(); cx.arc(p.x, p.y, p.r * p.l, 0, 7); cx.fill();
  }
  cx.globalCompositeOperation = 'source-over';
  drawFly(F.x, F.y, F.ang, s);
  loop();
 }
 requestAnimationFrame(loop);
}
const startFly = () => { try { firefly(); } catch (e) { /* не мешаем странице */ } };
document.fonts && document.fonts.ready ? document.fonts.ready.then(startFly) : addEventListener('load', startFly);

/* ============ РАБОТЫ + ЛАЙТБОКС ============ */
const WORKS = [
 ['w-lips-08', 'lips'], ['w-brows-06', 'brows'], ['w-eyes-09', 'eyes'], ['w-face-01', 'result'],
 ['w-brows-01', 'brows'], ['w-lips-02', 'lips'], ['w-eyes-02', 'eyes'], ['w-lips-11', 'lips'],
 ['w-brows-03', 'brows'], ['w-eyes-03', 'eyes'], ['w-face-02', 'result'], ['w-lips-03', 'lips'],
 ['w-brows-05', 'brows'], ['w-eyes-07', 'eyes'], ['w-lips-04', 'lips'], ['w-face-03', 'result'],
 ['w-brows-07', 'brows'], ['w-eyes-01', 'eyes'], ['w-lips-06', 'lips'], ['client-y14', 'result'],
 ['w-brows-02', 'brows'], ['w-eyes-05', 'eyes'], ['w-lips-05', 'lips'], ['w-brows-04', 'brows'],
 ['w-eyes-04', 'eyes'], ['w-lips-09', 'lips'], ['w-eyes-06', 'eyes'], ['w-lips-12', 'lips'],
 ['w-eyes-08', 'eyes'], ['w-lips-13', 'lips'], ['w-eyes-10', 'eyes'], ['w-lips-01', 'lips'],
 ['w-eyes-11', 'eyes'], ['w-lips-07', 'lips'], ['w-lips-14', 'lips']
];
const CAT = { brows: 'Брови', lips: 'Губы', eyes: 'Веки', result: 'Результат' };
const altOf = (f, c) => f.startsWith('client') ? 'Клиентка студии после процедуры' : c === 'result' ? 'Результат перманентного макияжа, работа студии' : `Перманентный макияж: ${CAT[c].toLowerCase()}, работа студии`;
const grid = $('#worksGrid');
let LIMIT = innerWidth < 640 ? 8 : 12, curF = 'all', expanded = false;
if (grid) {
 const sz = (f) => f === 'client-y14' ? [1350, 1800] : [960, 1280];
 grid.innerHTML = WORKS.map(([f, c], i) => {
  const [w, h] = sz(f);
  return `<button class="wk" data-c="${c}" data-i="${i}" data-full="../ph/${f}.webp" data-cap="${CAT[c]} · ${f.startsWith('client') ? 'клиентка студии' : 'работа студии'}" aria-label="Открыть фото: ${CAT[c]}"><img src="../ph/${f}-s.webp" srcset="../ph/${f}-s.webp 600w, ../ph/${f}.webp ${w}w" sizes="(max-width:640px) 46vw, (max-width:1020px) 31vw, 282px" width="${w}" height="${h}" alt="${altOf(f, c)}" loading="lazy" decoding="async"><span class="t">${CAT[c]}</span></button>`;
 }).join('');
 const more = $('#worksMore');
 const counts = { all: WORKS.length }; WORKS.forEach(([, c]) => counts[c] = (counts[c] || 0) + 1);
 $$('.filters .chip').forEach(b => { const n = counts[b.dataset.f]; if (n) b.insertAdjacentHTML('beforeend', `<sup>${n}</sup>`); });
 const apply = (animate) => {
  const items = $$('.wk', grid); let shown = 0;
  const vis = items.filter(it => curF === 'all' || it.dataset.c === curF);
  items.forEach(it => { const ok = vis.includes(it) && (expanded || vis.indexOf(it) < LIMIT); it.classList.toggle('hide', !ok); if (ok) { shown++; if (animate && !RM) { it.classList.add('fade'); requestAnimationFrame(() => requestAnimationFrame(() => it.classList.remove('fade'))); } } });
  if (more) { more.hidden = expanded || vis.length <= LIMIT; more.querySelector('span').textContent = `Показать ещё ${vis.length - LIMIT}`; }
 };
 $$('.filters .chip').forEach(b => b.addEventListener('click', () => { $$('.filters .chip').forEach(x => x.setAttribute('aria-pressed', x === b)); curF = b.dataset.f; expanded = false; apply(true); }));
 more && more.addEventListener('click', () => { expanded = true; apply(true); });
 apply(false);
}

/* лайтбокс: любые [data-full] внутри [data-lb-group] */
let lb, lbImg, lbCap, lbList = [], lbI = 0, lbPrev = null;
function buildLB() {
 lb = document.createElement('div'); lb.className = 'lb'; lb.setAttribute('role', 'dialog'); lb.setAttribute('aria-modal', 'true'); lb.setAttribute('aria-label', 'Просмотр фото'); lb.inert = true;
 lb.innerHTML = `<button class="x" aria-label="Закрыть">${ICON.x}</button><button class="pv" aria-label="Предыдущее фото"><svg viewBox="0 0 24 24" aria-hidden="true" style="transform:rotate(180deg)"><path fill="none" stroke="currentColor" stroke-width="1.4" d="M4 12h16m-6-6 6 6-6 6"/></svg></button><figure><img alt=""></figure><button class="nx" aria-label="Следующее фото">${ICON.ar}</button><p class="cap"></p>`;
 document.body.appendChild(lb); lbImg = $('img', lb); lbCap = $('.cap', lb);
 $('.x', lb).onclick = closeLB; $('.pv', lb).onclick = () => stepLB(-1); $('.nx', lb).onclick = () => stepLB(1);
 lb.addEventListener('click', e => { if (e.target === lb || e.target.tagName === 'FIGURE') closeLB(); });
 let sx = null, sy = 0;
 lb.addEventListener('touchstart', e => { sx = e.touches[0].clientX; sy = e.touches[0].clientY; }, { passive: true });
 lb.addEventListener('touchend', e => { if (sx === null) return; const dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy; if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) stepLB(dx < 0 ? 1 : -1); sx = null; });
 lb.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeLB(); else if (e.key === 'ArrowRight') stepLB(1); else if (e.key === 'ArrowLeft') stepLB(-1);
  else if (e.key === 'Tab') trap(e, lb);
 });
}
function showLB() {
 const el = lbList[lbI]; lbImg.style.opacity = 0;
 const im = new Image(); im.src = el.dataset.full; im.decode ? im.decode().then(go, go) : (im.onload = go);
 function go() { lbImg.src = el.dataset.full; lbImg.alt = $('img', el) ? $('img', el).alt : ''; lbImg.style.opacity = 1; }
 lbCap.textContent = `${el.dataset.cap || ''}${el.dataset.cap ? ' · ' : ''}${lbI + 1} / ${lbList.length}${el.dataset.note ? ' · ' + el.dataset.note : ''}`;
}
function openLB(el) {
 if (!lb) buildLB();
 const g = el.closest('[data-lb-group]') || document;
 lbList = $$('[data-full]', g).filter(x => !x.classList.contains('hide')); lbI = Math.max(0, lbList.indexOf(el));
 lbPrev = document.activeElement; lb.inert = false; lb.classList.add('o'); document.documentElement.style.overflow = 'hidden'; showLB();
 setTimeout(() => $('.nx', lb).focus(), 50);
}
function closeLB() { lb.classList.remove('o'); lb.inert = true; document.documentElement.style.overflow = ''; lbPrev && lbPrev.focus(); }
function stepLB(d) { lbI = (lbI + d + lbList.length) % lbList.length; showLB(); }
document.addEventListener('click', e => { const el = e.target.closest('[data-full]'); if (el) { e.preventDefault(); openLB(el); } });

function trap(e, root) {
 const f = $$('a[href],button:not([disabled]),input:not([disabled]),textarea,select,[tabindex]:not([tabindex="-1"])', root).filter(x => x.offsetParent !== null || x === document.activeElement);
 if (!f.length) return; const first = f[0], lastEl = f[f.length - 1];
 if (e.shiftKey && document.activeElement === first) { e.preventDefault(); lastEl.focus(); }
 else if (!e.shiftKey && document.activeElement === lastEl) { e.preventDefault(); first.focus(); }
}

/* ============ ПРАЙС-МЕНЮ ============ */
const rowH = r => `<div class="mrow"><span class="nm">${r[0]}${r[2] ? `<small>${r[2]}</small>` : ''}</span><span class="dots" aria-hidden="true"></span><span class="pr">${rub(r[1])}</span></div>`;
const menuEl = $('#priceMenu');
if (menuEl) {
 const tabs = $$('.mtab');
 const panels = Object.keys(MASTERS).map(m => {
  const P = PRICE[m], M = MASTERS[m];
  return `<div class="mpanel" id="mp-${m}" role="tabpanel" aria-labelledby="mt-${m}" ${m === 'ek' ? '' : 'hidden'}>
  <div class="card-menu"><div class="mh"><span class="kick">Мастер · ${M.role}</span><h3 class="h3">Процедуры <em>${M.name === 'Екатерина' ? 'Екатерины' : M.name === 'Арина' ? 'Арины' : 'Лизы'}</em></h3><p>Время процедуры 1–2 часа · цена за процедуру, коррекция — отдельно</p></div>
  <div class="mcols c3"><div class="mgroup"><h4>Брови</h4>${P.brows.map(rowH).join('')}</div><div class="mgroup"><h4>Веки</h4>${P.eyes.map(rowH).join('')}</div>
  <div><div class="mgroup"><h4>Губы</h4>${P.lips.map(rowH).join('')}</div>${m === 'li' ? `<div class="mgroup"><h4>Исправление</h4>${rowH(['Удаление ремувером', 4000, 'за сеанс'])}</div>` : ''}</div></div>
  <div class="menu-note"><span><b>−10%</b> на первую процедуру для новых клиентов</span><span>Эскиз тенями перед процедурой — бесплатно</span></div></div>
  <div class="menu-sub"><div class="card-menu"><div class="mh"><span class="kick">Раздел II</span><h3 class="h3">Коррекция</h3><p>Главный этап ПМ — у мастера, который делал процедуру</p></div>${P.corr.map(rowH).join('')}</div>
  <div class="card-menu"><div class="mh"><span class="kick">Раздел III</span><h3 class="h3">Удаление и&nbsp;осветление</h3><p>Цена за сеанс · интервалы 1,5–2,5 месяца</p></div>${[['Удаление лазером', 5000, 'брови, губы'], ['Удаление ремувером', 6000, 'Лиза — 4 000 ₽'], ['Осветление', 5000, 'брови, губы'], ['Осветление / удаление век', 7000, 'с защитными шильдами'], ['Удаление тату', 'от 3 000 ₽']].map(rowH).join('')}</div>
  <div class="card-menu"><div class="mh"><span class="kick">Раздел IV</span><h3 class="h3">Особые процедуры</h3><p>Решаем сложные задачи</p></div>${[['Перекрытие старого ПМ', 'от 16 000 ₽', 'брови, губы, стрелка'], ['Камуфляж витилиго и шрамов', 10000, 'стоимость за 1 час'], ['Реконструкция ареолярно-сосково­го комплекса', 10000, 'стоимость за 1 час']].map(rowH).join('')}</div></div>
  </div>`;
 });
 menuEl.innerHTML = panels.join('');
 const select = (m, focus) => { tabs.forEach(t => { const on = t.dataset.m === m; t.setAttribute('aria-selected', on); t.tabIndex = on ? 0 : -1; if (on && focus) t.focus(); }); $$('.mpanel', menuEl).forEach(p => p.hidden = p.id !== 'mp-' + m); };
 tabs.forEach((t, i) => {
  t.addEventListener('click', () => select(t.dataset.m));
  t.addEventListener('keydown', e => { if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); const n = tabs[(i + (e.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length]; select(n.dataset.m, true); } });
 });
 document.addEventListener('click', e => { const a = e.target.closest('[data-price]'); if (a) { select(a.dataset.price); } });
}

/* ============ ВКЛАДКИ (уход и т.п.) ============ */
$$('[data-tabs]').forEach(tl => {
 const tabs = $$('[role="tab"]', tl);
 const sel = (t, f) => { tabs.forEach(x => { const on = x === t; x.setAttribute('aria-selected', on); x.tabIndex = on ? 0 : -1; const p = document.getElementById(x.getAttribute('aria-controls')); if (p) p.hidden = !on; }); f && t.focus(); };
 tabs.forEach((t, i) => { t.addEventListener('click', () => sel(t)); t.addEventListener('keydown', e => { if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); sel(tabs[(i + (e.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length], true); } }); });
});

/* ============ FAQ: плавное раскрытие ============ */
$$('.faq details').forEach(d => {
 const s = $('summary', d), a = $('.a', d);
 s.addEventListener('click', e => {
  if (RM) return; e.preventDefault();
  if (d.open) { const h = a.scrollHeight; a.animate([{ height: h + 'px', opacity: 1 }, { height: '0px', opacity: 0 }], { duration: 450, easing: 'cubic-bezier(.22,.61,.24,1)' }).onfinish = () => d.open = false; }
  else { d.open = true; const h = a.scrollHeight; a.animate([{ height: '0px', opacity: 0 }, { height: h + 'px', opacity: 1 }], { duration: 600, easing: 'cubic-bezier(.22,.61,.24,1)' }); }
 });
});

/* ============ ЭТАПЫ: луч света ============ */
const steps = $('.steps');
if (steps) {
 const beam = $('.beam', steps), st = $$('.step', steps);
 const upd = () => { const r = steps.getBoundingClientRect(), vh = innerHeight; const p = Math.min(1, Math.max(0, (vh * .62 - r.top) / r.height)); beam.style.height = (RM ? 100 : p * 100) + '%'; st.forEach(s => s.classList.toggle('lit', RM || s.getBoundingClientRect().top < vh * .62)); };
 addEventListener('scroll', () => requestAnimationFrame(upd), { passive: true }); addEventListener('resize', upd); upd();
}

/* ============ СЕРТИФИКАТ 3D ============ */
const gst = $('.gstage');
if (gst) {
 const ob = $('.gobj', gst); let tx = -16, ty = 10, cx2 = -16, cy2 = 10, raf = 0;
 const tick = () => { cx2 += (tx - cx2) * .08; cy2 += (ty - cy2) * .08; ob.style.setProperty('--ry', cx2.toFixed(2) + 'deg'); ob.style.setProperty('--rx', cy2.toFixed(2) + 'deg'); ob.style.setProperty('--sx', (50 + cx2 * 1.6) + '%'); if (Math.abs(tx - cx2) + Math.abs(ty - cy2) > .05) raf = requestAnimationFrame(tick); else raf = 0; };
 const kick = () => { if (!raf && !RM) raf = requestAnimationFrame(tick); };
 if (!RM && !TOUCH) {
  gst.addEventListener('pointermove', e => { const r = gst.getBoundingClientRect(); tx = ((e.clientX - r.left) / r.width - .5) * 36; ty = (.5 - (e.clientY - r.top) / r.height) * 22; kick(); });
  gst.addEventListener('pointerleave', () => { tx = -16; ty = 10; kick(); });
 }
 if (TOUCH) { const gio = new IntersectionObserver(es => es.forEach(e => gst.classList.toggle('open', e.intersectionRatio > .7)), { threshold: [0, .7, 1] }); gio.observe(gst); }
}

/* ============ КВИЗЫ ============ */
const QUIZ = {
 client: {
  title: 'Подбор процедуры',
  q: [
   ['Что хочется подчеркнуть?', [['brows', 'Брови', 'форма и густота'], ['lips', 'Губы', 'цвет и чёткий контур'], ['eyes', 'Взгляд', 'межресничка или стрелка'], ['old', 'Исправить старый ПМ', 'удалить, осветлить, перекрыть']]],
   ['Какой эффект вам ближе?', [['nat', 'Едва заметно', '«как будто так и было»'], ['soft', 'Мягкий макияж', 'аккуратно, но заметно'], ['bold', 'Выразительно', 'насыщеннее и графичнее']]],
   ['Что важнее в выборе мастера?', [['ek', 'Максимальный опыт', 'топ-мастер, 9+ лет'], ['ar', 'Баланс опыта и цены', 'мастер с опытом 4+ года'], ['li', 'Бережный бюджет', 'мастер студии, от 8 000 ₽']]]
  ],
  res(a) {
   const [z, eff, m] = a;
   const T = {
    brows: { nat: ['Волоски реализм', 'Авторская техника Екатерины «Гиперреализм»: волоски, которые сложно отличить от натуральных.', 'brows', 'Волоски реализм'], soft: ['Пудровое напыление', 'Мягкая дымка, будто брови слегка подкрашены тенями. Форма подбирается под архитектуру лица.', 'brows', 'Пудровое напыление'], bold: ['Пудровое напыление', 'Более насыщенная дымка и чёткая архитектура формы — плотность мастер подберёт на эскизе.', 'brows', 'Пудровое напыление'] },
    lips: { nat: ['Акварельная техника', 'Прозрачный прокрас в цвет губ: свежесть и ровный контур без эффекта помады.', 'lips', 'Акварельная техника'], soft: ['Губы 3D', 'Объёмное наполнение цветом с мягким переходом.', 'lips', 'Губы 3D'], bold: ['Помадная техника', 'Насыщенный цвет, эффект нанесённой помады.', 'lips', 'Помадная техника'] },
    eyes: { nat: ['Межресничка', 'Прокрашивание межресничного пространства: ресницы выглядят гуще, взгляд — выразительнее, без видимой стрелки.', 'eyes', 'Межресничка'], soft: ['Стрелка с растушёвкой', 'Дымчатая стрелка, мягкая, как растушёванный карандаш.', 'eyes', 'Стрелка с растушёвкой'], bold: ['Стрелка классическая', 'Чёткая графичная линия.', 'eyes', 'Стрелка классическая'] }
   };
   if (z === 'old') {
    const mm = m === 'ar' ? 'ar' : m;
    const pr = mm === 'li' ? 'удаление ремувером 4 000 ₽ за сеанс · перекрытие от 16 000 ₽' : mm === 'ar' ? 'перекрытие от 16 000 ₽' : 'удаление 5 000–6 000 ₽ за сеанс · перекрытие от 16 000 ₽';
    return { h: 'Консультация по <em>старому ПМ</em>', p: 'Сначала мастер оценит остаточный пигмент: возможно осветление или удаление лазером или ремувером, затем — перекрытие или новая работа.', tech: 'Удаление / перекрытие', m: mm, price: pr, book: (mm === 'ar' ? 'cover' : 'remove') + ':' + mm };
   }
   const [tech, p, k, name] = T[z][eff];
   let mm = m, note = '';
   let row = (PRICE[mm][k] || []).find(r => r[0] === name);
   if (!row) {
    if (mm === 'ar' && name === 'Стрелка с растушёвкой') { row = [name, '[цена уточняется]']; }
    else { note = ` Эту технику в студии выполняет Екатерина — подбор показан у неё.`; mm = 'ek'; row = PRICE.ek[k].find(r => r[0] === name); }
   }
   return { h: `<em>${tech}</em>`, p: p + note, tech, m: mm, price: rub(row[1]), book: `${k}:${mm}` };
  },
  foot: 'Это подсказка, а не диагноз: окончательно форму, цвет и технику подбираем на консультации с бесплатным эскизом тенями. Имеются противопоказания.',
  cta: 'Записаться'
 },
 school: {
  title: 'Подбор курса',
  q: [
   ['Ваш опыт сейчас?', [['zero', 'С нуля', 'пока не работала в бьюти'], ['beauty', 'Бьюти-мастер', 'брови, ресницы, визаж'], ['pm', 'Уже делаю ПМ', 'хочу вырасти']]],
   ['Что важнее всего?', [['all', 'Все зоны и сопровождение', 'чтобы уверенно стартовать'], ['one', 'Одна зона, быстрее', 'начать с одной услуги'], ['ind', 'Индивидуально с тренером', 'максимум практики и внимания']]],
   ['Какая зона интересна?', [['3', 'Все три', 'брови, губы, межресничка'], ['lips', 'Губы', ''], ['brows', 'Брови', '']]]
  ],
  res(a) {
   const R = (h, p, tech, price) => ({ h, p, tech, m: 'ek', price, book: 'school' });
   if (a[0] === 'pm' && a[2] === 'brows') return R('Курс <em>REALISM</em>', 'Волоски реализм и смешанная техника, тема перекрытий — для мастеров, которые хотят выйти на премиальный уровень.', 'REALISM · 10 дней', '[цена уточняется]');
   if (a[1] === 'ind') return R('Тариф <em>PLATINUM</em>', '80 дней индивидуального обучения, 9 моделей и 40 дней стажировки под личным контролем Екатерины.', 'PLATINUM · 80 дней', 'от 26 600 ₽/мес · 320 000 ₽');
   if (a[1] === 'one' || a[2] !== '3') {
    if (a[2] === 'lips') return R('Курс <em>LIPS</em>', 'Три техники губ на трёх моделях за 10 дней, межресничка — в подарок.', 'LIPS · 10 дней', '90 000 ₽');
    if (a[2] === 'brows') return a[0] === 'zero' ? R('Курс <em>BROWS 1</em>', 'Архитектура бровей и три техники на трёх моделях — спокойный старт с нуля.', 'BROWS 1 · 10 дней', '100 000 ₽') : R('Курс <em>BROWS 2</em>', 'Пять техник бровей, включая волоски реализм, — для тех, кто уже чувствует форму.', 'BROWS 2 · 16 дней', '170 000 ₽');
   }
   return a[0] === 'zero' ? R('Тариф <em>VIP</em>', 'Три зоны, урок по удалению ремувером, стартовый набор с аппаратом и 7 дней стажировки — всё, чтобы начать работать.', 'VIP · 30 дней', 'от 17 500 ₽/мес · 210 000 ₽') : R('Тариф <em>BASE</em>', 'Три зоны за 20 дней в группе 2–4 человека — чтобы добавить ПМ к своим услугам.', 'BASE · 20 дней', '110 000 ₽');
  },
  foot: 'Окончательно курс подберём на бесплатном уроке или консультации — с радостью ответим на все вопросы.',
  cta: 'Оставить заявку'
 }
};
$$('.quiz[data-quiz]').forEach(el => {
 const k = QUIZ[el.dataset.quiz]; let i = 0, a = [];
 const render = () => {
  if (i < k.q.length) {
   const [q, o] = k.q[i];
   el.innerHTML = `<div class="qstep"><div class="qtop"><span class="kick">${k.title} · ${i + 1}/${k.q.length}</span><div class="qbar" aria-hidden="true"><i style="width:${i / k.q.length * 100}%"></i></div></div><p class="qq" id="qq-${el.dataset.quiz}">${q}</p><div class="qopts" style="--n:${o.length === 4 ? 2 : o.length}" role="group" aria-labelledby="qq-${el.dataset.quiz}">${o.map(x => `<button type="button" data-v="${x[0]}">${x[1]}${x[2] ? `<small>${x[2]}</small>` : ''}</button>`).join('')}</div>${i ? '<button type="button" class="qback" data-back>← Назад</button>' : ''}</div>`;
   requestAnimationFrame(() => { const b = $('.qbar i', el); if (b) b.style.width = ((i + .5) / k.q.length * 100) + '%'; });
  } else {
   const r = k.res(a), M = MASTERS[r.m];
   el.innerHTML = `<div class="qstep qres"><div class="qtop"><span class="kick">Ваш результат</span><div class="qbar" aria-hidden="true"><i style="width:100%"></i></div></div><span class="small">Скорее всего, вам подойдёт</span><h3 class="h3">${r.h}</h3><p class="txt">${r.p}</p><div class="meta"><div><small>Техника</small><b>${r.tech}</b></div><div><small>${el.dataset.quiz === 'school' ? 'Тренер' : 'Мастер'}</small><b>${M.full}</b></div><div><small>Стоимость</small><b>${r.price}</b></div></div><p class="small" style="margin-bottom:24px">${k.foot}</p><div class="acts"><button type="button" class="btn btn-g" data-book="${r.book}">${k.cta} ${ICON.ar}</button><button type="button" class="qback" data-again>Пройти заново</button></div></div>`;
  }
 };
 el.addEventListener('click', e => {
  const b = e.target.closest('button[data-v]');
  if (b) { a.push(b.dataset.v); i++; render(); const f = $('button', el); f && f.focus({ preventScroll: true }); return; }
  if (e.target.closest('[data-back]')) { a.pop(); i--; render(); return; }
  if (e.target.closest('[data-again]')) { i = 0; a = []; render(); }
 });
 render();
});

/* ============ ЗАПИСЬ ============ */
const SERV = [
 { id: 'brows', g: 'Студия', t: 'Брови', s: 'пудровое напыление, волоски реализм', m: ['ek', 'ar', 'li'] },
 { id: 'lips', g: 'Студия', t: 'Губы', s: 'акварель, помадная техника, 3D', m: ['ek', 'ar', 'li'] },
 { id: 'eyes', g: 'Студия', t: 'Веки', s: 'межресничка, стрелки', m: ['ek', 'ar', 'li'] },
 { id: 'corr', g: 'Студия', t: 'Коррекция', s: 'обновление цвета и формы', m: ['ek', 'ar', 'li'] },
 { id: 'remove', g: 'Студия', t: 'Удаление или осветление', s: 'лазер или ремувер, ПМ и тату', m: ['ek', 'li'] },
 { id: 'cover', g: 'Студия', t: 'Перекрытие старого ПМ', s: 'брови, губы, стрелка · от 16 000 ₽', m: ['ek', 'ar', 'li'] },
 { id: 'camo', g: 'Студия', t: 'Камуфляж или ареола', s: 'витилиго, шрамы, реконструкция · 10 000 ₽/час', m: ['ek'] },
 { id: 'consult', g: 'Студия', t: 'Консультация и эскиз', s: 'эскиз тенями — бесплатно', m: ['ek', 'ar', 'li'] },
 { id: 'laser', g: 'Лазер', t: 'Лазерная эпиляция', s: 'Mayer Sapphire 808 нм · от 400 ₽', m: ['lz'] },
 { id: 'school', g: 'Академия', t: 'Обучение', s: 'тарифы BASE, VIP, PLATINUM и курсы по зонам', m: ['tr'] },
 { id: 'free', g: 'Академия', t: 'Бесплатный урок', s: 'знакомство и первые шаги на искусственной коже', m: ['tr'] },
 { id: 'model', g: 'Академия', t: 'Стать моделью', s: 'брови, губы, межресничка · 3 500 ₽', m: ['st'] }
];
const EXTRA_M = { lz: { name: 'Специалист по лазеру', role: 'медицинское образование, стаж от 7 лет' }, tr: { name: 'Екатерина Кухта', role: 'тренер, автор курса', img: 'm-ekaterina' }, st: { name: 'Ученица академии', role: 'под контролем тренера Екатерины' }, any: { name: 'Любой мастер', role: 'подберём по свободному времени' } };
const priceFor = (sid, m) => {
 if (['brows', 'lips', 'eyes', 'corr'].includes(sid)) { const v = minOf(m, sid); return v ? 'от ' + rub(v) : ''; }
 if (sid === 'remove') return m === 'li' ? rub(4000) + ' / сеанс' : 'от ' + rub(5000) + ' / сеанс';
 if (sid === 'cover') return 'от ' + rub(16000);
 if (sid === 'camo') return rub(10000) + ' / час';
 if (sid === 'consult') return 'бесплатно';
 if (sid === 'model') return rub(3500);
 if (sid === 'free') return 'бесплатно';
 return '';
};
const B = { s: null, m: null, d: null, t: null, cb: false, n: '', p: '', ch: 'Звонок', c: '', step: 0 };
let bk, bkBody, bkPrev = null;
const STEPS = ['Услуга', 'Мастер', 'Время', 'Контакты', 'Готово'];
const days = (() => { const r = [], wd = ['вс', 'пн', 'вт', 'ср', 'чт', 'пт', 'сб'], mo = ['января', 'февраля', 'марта', 'апреля', 'мая', 'июня', 'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря']; const t = new Date(); for (let i = 1; i <= 14; i++) { const d = new Date(t.getFullYear(), t.getMonth(), t.getDate() + i); r.push({ k: d.toISOString().slice(0, 10), w: wd[d.getDay()], n: d.getDate(), l: `${d.getDate()} ${mo[d.getMonth()]}, ${wd[d.getDay()]}` }); } return r; })();
const busy = (dk, t) => { let h = 0; for (const c of dk + t) h = (h * 31 + c.charCodeAt(0)) % 997; return h % 3 === 0; };
function buildBK() {
 bk = document.createElement('div'); bk.className = 'bk'; bk.inert = true;
 bk.innerHTML = `<div class="scrim" data-close></div><div class="panel" role="dialog" aria-modal="true" aria-labelledby="bkT">
 <div class="ph velvet"><span class="kick">Онлайн-запись · KUKHTA</span><h2 id="bkT">Запись <em>в студию</em></h2><button class="x" data-close aria-label="Закрыть запись">${ICON.x}</button>
 <div class="prog" aria-hidden="true">${STEPS.map(() => '<i></i>').join('')}</div><div class="prog-l" aria-hidden="true">${STEPS.map(s => `<span>${s}</span>`).join('')}</div></div>
 <div class="body" aria-live="polite"></div>
 <div class="foot-b2"><button type="button" class="back">${ICON.ar}Назад</button><button type="button" class="btn btn-d nextb">Далее ${ICON.ar}</button></div></div>`;
 document.body.appendChild(bk); bkBody = $('.body', bk);
 bk.addEventListener('click', e => {
  if (e.target.closest('[data-close]')) return closeBK();
  const o = e.target.closest('[data-s]'); if (o) { B.s = o.dataset.s; const sv = SERV.find(x => x.id === B.s); if (!sv.m.includes(B.m) && B.m !== 'any') B.m = null; if (sv.m.length === 1) B.m = sv.m[0]; go(1); return; }
  const m = e.target.closest('[data-m]'); if (m) { B.m = m.dataset.m; go(2); return; }
  const d = e.target.closest('[data-d]'); if (d) { B.d = d.dataset.d; B.t = null; B.cb = false; render(); return; }
  const t = e.target.closest('[data-t]'); if (t) { B.t = t.dataset.t; B.cb = false; render(); return; }
  const cb = e.target.closest('[data-cb]'); if (cb) { B.cb = !B.cb; if (B.cb) B.t = null; render(); return; }
  const ch = e.target.closest('[data-ch]'); if (ch) { B.ch = ch.dataset.ch; $$('[data-ch]', bk).forEach(x => x.setAttribute('aria-pressed', x === ch)); return; }
 });
 $('.back', bk).onclick = () => go(B.step - 1);
 $('.nextb', bk).onclick = next;
 bk.addEventListener('keydown', e => { if (e.key === 'Escape') closeBK(); else if (e.key === 'Tab') trap(e, $('.panel', bk)); });
 bk.addEventListener('input', e => { if (e.target.name) B[e.target.name] = e.target.value; if (e.target.name === 'p') { e.target.value = maskPhone(e.target.value); B.p = e.target.value; } e.target.closest('.fld') && e.target.closest('.fld').classList.remove('err'); });
}
const maskPhone = v => { let d = v.replace(/\D/g, ''); if (d.startsWith('8')) d = '7' + d.slice(1); if (!d.startsWith('7')) d = '7' + d; d = d.slice(0, 11); const p = d.slice(1); let r = '+7'; if (p.length) r += ' (' + p.slice(0, 3); if (p.length >= 3) r += ') ' + p.slice(3, 6); if (p.length >= 6) r += '-' + p.slice(6, 8); if (p.length >= 8) r += '-' + p.slice(8, 10); return r; };
function next() {
 if (B.step === 0 && !B.s) return hint('Выберите услугу');
 if (B.step === 1 && !B.m) return hint('Выберите мастера');
 if (B.step === 2 && !(B.d && B.t) && !B.cb) return hint('Выберите день и время или попросите перезвонить');
 if (B.step === 3) {
  const nf = $('[name="n"]', bk).closest('.fld'), pf = $('[name="p"]', bk).closest('.fld'), ag = $('#bkAgree', bk);
  let ok = true;
  if (!B.n.trim()) { nf.classList.add('err'); ok = false; }
  if (B.p.replace(/\D/g, '').length < 11) { pf.classList.add('err'); ok = false; }
  if (!ag.checked) { ag.closest('.agree').style.color = 'var(--terra)'; ok = false; }
  if (!ok) { const f = $('.fld.err input', bk) || ag; f.focus(); return; }
 }
 go(B.step + 1);
}
function hint(t) { let h = $('.hint', bkBody); if (!h) { h = document.createElement('p'); h.className = 'ph-note hint'; h.setAttribute('role', 'alert'); bkBody.appendChild(h); } h.textContent = t; h.scrollIntoView({ block: 'nearest', behavior: RM ? 'auto' : 'smooth' }); }
function go(n) { B.step = Math.max(0, Math.min(4, n)); render(true); }
const sName = () => (SERV.find(x => x.id === B.s) || {}).t || '—';
const mName = () => B.m ? (MASTERS[B.m] ? MASTERS[B.m].full : EXTRA_M[B.m].name) : '—';
const tName = () => B.cb ? 'Перезвоните, подберём время' : B.d ? `${days.find(x => x.k === B.d).l}, ${B.t}` : '—';
const summary = () => `<div class="sum"><div><span>Услуга</span><b>${sName()}</b></div><div><span>Мастер</span><b>${mName()}</b></div><div><span>Время</span><b>${tName()}</b></div>${priceFor(B.s, B.m) ? `<div><span>Стоимость</span><b>${priceFor(B.s, B.m)}</b></div>` : ''}</div>`;
function render(focus) {
 const st = B.step;
 $$('.prog i', bk).forEach((x, i) => x.classList.toggle('on', i <= st));
 $$('.prog-l span', bk).forEach((x, i) => x.classList.toggle('on', i === st));
 const back = $('.back', bk), nx = $('.nextb', bk);
 back.hidden = st === 0 || st === 4;
 nx.innerHTML = st === 3 ? `Записаться ${ICON.ar}` : st === 4 ? 'Готово' : `Далее ${ICON.ar}`;
 let h = '';
 if (st === 0) {
  let g = '';
  SERV.forEach(s => { if (s.g !== g) { g = s.g; h += `<p class="grp">${g}</p>`; } h += `<button type="button" class="opt" data-s="${s.id}" aria-pressed="${B.s === s.id}"><span><b>${s.t}</b><small>${s.s}</small></span>${ICON.ar.replace('<svg', '<svg style="width:18px;height:18px;flex:none;color:var(--goldink)"')}</button>`; });
  h = `<div class="stp"><h3>Какая услуга вас интересует?</h3>${h}</div>`;
 } else if (st === 1) {
  const sv = SERV.find(x => x.id === B.s), list = sv.m.length > 1 ? [...sv.m, 'any'] : sv.m;
  h = `<div class="stp"><h3>${sv.m.length > 1 ? 'Выберите мастера' : 'Кто проведёт процедуру'}</h3><p class="small" style="margin:-8px 0 20px">${sName()}${B.s === 'eyes' ? ' · стрелки у Екатерины, межресничка у всех мастеров' : ''}</p>${list.map(m => { const M = MASTERS[m] || EXTRA_M[m]; const img = M.img ? `<img src="../ph/${M.img}-s.webp" alt="" width="48" height="60" loading="lazy">` : `<span style="width:48px;height:60px;border-radius:24px 24px 6px 6px;flex:none;background:radial-gradient(closest-side,rgba(226,200,147,.6),rgba(194,160,106,.12));display:block"></span>`; return `<button type="button" class="opt" data-m="${m}" aria-pressed="${B.m === m}"><span class="l">${img}<span><b>${M.full || M.name}</b><small>${M.role}</small></span></span><span class="pr">${MASTERS[m] ? priceFor(B.s, m) : ''}</span></button>`; }).join('')}</div>`;
 } else if (st === 2) {
  if (!B.d) B.d = days[0].k;
  const T = ['10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00', '18:00'];
  h = `<div class="stp"><h3>Когда вам удобно?</h3><p class="small" style="margin:-8px 0 20px">Студия работает ежедневно с 10:00 до 20:00</p><div class="days" role="group" aria-label="День">${days.map(d => `<button type="button" class="day" data-d="${d.k}" aria-pressed="${B.d === d.k}" aria-label="${d.l}"><small>${d.w}</small><b>${d.n}</b></button>`).join('')}</div><div class="times" role="group" aria-label="Время">${T.map(t => `<button type="button" class="tm" data-t="${t}" aria-pressed="${B.t === t}" ${busy(B.d, t) ? 'disabled aria-label="' + t + ', занято"' : ''}>${t}</button>`).join('')}</div><button type="button" class="opt" data-cb aria-pressed="${B.cb}" style="margin-top:20px"><span><b>Не знаю точно</b><small>Администратор перезвонит и подберёт время</small></span></button><p class="small" style="margin-top:12px">Перенос менее чем за 24 часа — по предоплате 1 500 ₽.</p></div>`;
 } else if (st === 3) {
  h = `<div class="stp"><h3>Как с вами связаться?</h3>${summary()}<label class="fld">Имя<input name="n" autocomplete="name" value="${B.n.replace(/"/g, '&quot;')}" placeholder="Как к вам обращаться"><span class="e">Укажите имя</span></label><label class="fld">Телефон<input name="p" type="tel" inputmode="tel" autocomplete="tel" value="${B.p}" placeholder="+7 (___) ___-__-__"><span class="e">Укажите номер полностью</span></label><p class="fld" style="margin-bottom:8px">Удобный способ связи</p><div class="seg" role="group" aria-label="Способ связи">${['Звонок', 'Telegram', 'WhatsApp'].map(c => `<button type="button" data-ch="${c}" aria-pressed="${B.ch === c}">${c}</button>`).join('')}</div><label class="fld">Комментарий<textarea name="c" rows="3" placeholder="Например: делала ПМ раньше, хочу обновить">${B.c}</textarea></label><label class="agree"><input type="checkbox" id="bkAgree" checked> Соглашаюсь на обработку персональных данных</label></div>`;
 } else {
  h = `<div class="stp done"><div class="glow">${ICON.ok}</div><h3>Спасибо${B.n.trim() ? ', ' + B.n.trim().split(' ')[0].replace(/[<>&"]/g, '') : ''}!</h3><p>Администратор свяжется с вами${B.ch !== 'Звонок' ? ' в ' + B.ch : ' по телефону'}, чтобы подтвердить запись.</p><p class="ph-note">Это демо-версия сайта — заявка никуда не отправлена.</p>${summary()}<p class="small" style="margin-top:16px">Новым клиентам — скидка 10% на первую процедуру и бесплатный эскиз тенями.</p></div>`;
 }
 bkBody.innerHTML = h; bkBody.scrollTop = 0;
 if (focus) { const f = st === 3 ? $('[name="n"]', bkBody) : st === 4 ? nx : $('[aria-pressed="true"]', bkBody) || $('button,input', bkBody); f && f.focus({ preventScroll: true }); }
}
function openBK(pre) {
 if (!bk) buildBK();
 Object.assign(B, { s: null, m: null, d: null, t: null, cb: false, step: 0 });
 if (pre) { const [s, m] = pre.split(':'); if (SERV.find(x => x.id === s)) { B.s = s; const sv = SERV.find(x => x.id === s); if (m && sv.m.includes(m)) B.m = m; else if (sv.m.length === 1) B.m = sv.m[0]; B.step = B.m ? 2 : 1; } }
 bkPrev = document.activeElement; bk.inert = false; bk.classList.add('o');
 const sw = innerWidth - document.documentElement.clientWidth; document.documentElement.style.overflow = 'hidden'; document.body.style.paddingRight = sw ? sw + 'px' : '';
 if (document.body.classList.contains('menu-open')) setMenu(false), document.documentElement.style.overflow = 'hidden';
 render(false); setTimeout(() => { const f = $('[aria-pressed="true"]', bkBody) || $('button', bkBody); f && f.focus({ preventScroll: true }); }, 80);
}
function closeBK() { bk.classList.remove('o'); bk.inert = true; document.documentElement.style.overflow = ''; document.body.style.paddingRight = ''; bkPrev && bkPrev.focus && bkPrev.focus({ preventScroll: true }); }
document.addEventListener('click', e => { const t = e.target.closest('[data-book]'); if (t) { e.preventDefault(); openBK(t.dataset.book); } });
addEventListener('click', e => { if (bk && B.step === 4 && e.target.closest('.nextb')) closeBK(); }, true);
if (location.hash === '#book') setTimeout(() => openBK(''), 400);

/* ============ ИНЛАЙН-ФОРМА ============ */
$$('form.form-in').forEach(f => {
 const ph = $('[name="p"]', f); ph && ph.addEventListener('input', () => ph.value = maskPhone(ph.value));
 f.addEventListener('submit', e => {
  e.preventDefault();
  const n = $('[name="n"]', f), p = $('[name="p"]', f); let ok = true;
  [n, p].forEach(x => x.closest('.fld').classList.remove('err'));
  if (!n.value.trim()) { n.closest('.fld').classList.add('err'); ok = false; }
  if (p.value.replace(/\D/g, '').length < 11) { p.closest('.fld').classList.add('err'); ok = false; }
  if (!ok) { $('.fld.err input', f).focus(); return; }
  f.classList.add('sent'); const okEl = $('.ok', f); okEl.tabIndex = -1; okEl.focus();
 });
 $$('[data-course]').forEach(b => b.addEventListener('click', () => { const s = $('select', f); if (s) s.value = b.dataset.course; }));
});
})();

/* точный sizes по фактической ширине — чтобы на ретине грузилась нужная версия фото */
(function(){function fx(){document.querySelectorAll('img[srcset]').forEach(function(i){var w=i.getBoundingClientRect().width;if(w>0){var s=Math.ceil(w)+'px';if(i.sizes!==s)i.sizes=s}})}
var t;addEventListener('load',fx);addEventListener('resize',function(){clearTimeout(t);t=setTimeout(fx,200)});
if('IntersectionObserver'in window){var o=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){var w=e.target.getBoundingClientRect().width;if(w>0)e.target.sizes=Math.ceil(w)+'px'}})},{rootMargin:'400px'});document.querySelectorAll('img[srcset]').forEach(function(i){o.observe(i)})}})();
