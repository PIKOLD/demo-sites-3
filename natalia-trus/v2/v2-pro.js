/* ==========================================================================
   Natalia Trus Studio V2 — Bespoke Noir Silk Interactive Engine
   1) Apple Keynote Hardware Hotspots (ENIGMA 2000W)
   2) 2-Year Smoothness & Budget Comparator
   3) Expanding Luxury Fashion Accordion Panels
   ========================================================================== */
(() => {
  'use strict';
  const D = window.NT;
  if (!D) return;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const rub = n => new Intl.NumberFormat('ru-RU').format(Math.round(n)) + '\u00a0₽';
  const tg = text => `https://t.me/${D.tgUser}?text=${encodeURIComponent(text)}`;

  /* ---------- 1. Apple Keynote Hardware Hotspots ---------- */
  const PINS = [
    {
      tag: '01 · Европейская мощность',
      metric: '2000 Вт',
      title: '3-й аппарат ENIGMA 2000W в России',
      desc: 'Единственная студия в Долгопрудном с таким классом мощности. Импульс точно прогревает фолликул, не затрагивая кожу — поэтому курс сокращается до 5 визитов.'
    },
    {
      tag: '02 · Комфорт на деликатных зонах',
      metric: '−10 °C',
      title: 'Усиленное контактное охлаждение манипулы',
      desc: 'Крио-наконечник охлаждает кожу в момент вспышки — процедура проходит комфортно даже на глубоком бикини и подмышках без ожогов.'
    },
    {
      tag: '03 · Авторский протокол',
      metric: '70–90%',
      title: 'Волос уходит уже после 1-го сеанса',
      desc: 'После полного курса из 5 процедур гладкая кожа сохраняется 2–3 года. На первый визит действует скидка −50%.'
    },
    {
      tag: '04 · Без риска перед курсом',
      metric: '0 ₽',
      title: 'Бесплатная тестовая зона 10×10 см',
      desc: 'Приходите на 15 минут: проверите ощущения охлаждения на себе, получите консультацию мастера и оцените результат через 2 недели.'
    }
  ];
  const pinBtns = $$('[data-pin]');
  const navBtns = $$('[data-pnav]');
  function setPin(i) {
    const p = PINS[i] || PINS[0];
    pinBtns.forEach((b, k) => b.classList.toggle('on', k === i));
    navBtns.forEach((b, k) => b.classList.toggle('on', k === i));
    $('#hwTag').textContent = p.tag;
    $('#hwMetric').textContent = p.metric;
    $('#hwTitle').textContent = p.title;
    $('#hwDesc').textContent = p.desc;
  }
  pinBtns.forEach((b, i) => b.onclick = () => setPin(i));
  navBtns.forEach((b, i) => b.onclick = () => setPin(i));
  if (pinBtns.length) setPin(0);

  /* ---------- 2. Unique 2-Year Smoothness & Savings Comparator ---------- */
  const Z = {
    underarms: { n: 'Подмышки', p: 5000, min: 35 },
    bikini:    { n: 'Глубокое бикини', p: 15000, min: 50 },
    shins:     { n: 'Голени', p: 8000, min: 40 },
    legs:      { n: 'Ноги полностью', p: 16000, min: 70 },
    arms:      { n: 'Руки до локтя', p: 8000, min: 45 }
  };
  const picked = new Set(['underarms', 'bikini']);
  const zBtns = $$('[data-y2z]');

  function paintY2() {
    if (!picked.size) picked.add('underarms');
    let base1 = 0, mins = 0;
    const names = [];
    picked.forEach(k => { base1 += Z[k].p; mins += Z[k].min; names.push(Z[k].n); });
    const first50 = Math.round(base1 * 0.5);
    const hoursSaved = Math.round(((14 - 5) * mins) / 60);
    $('#y2First').textContent = rub(first50);
    $('#y2FirstBase').textContent = `вместо ${rub(base1)} (−50% на 1-й визит)`;
    $('#y2Hours').textContent = `~${Math.max(4, hoursSaved)} ч`;
    $('#y2Tg').href = tg(`Здравствуйте! Посчитала 2-летний курс ENIGMA «5 сеансов» (${names.join(', ')}). Первый визит со скидкой −50%: ${rub(first50)}. Подскажите окна.`);
    zBtns.forEach(b => b.classList.toggle('on', picked.has(b.dataset.y2z)));
  }
  zBtns.forEach(b => b.onclick = () => {
    const k = b.dataset.y2z;
    if (picked.has(k) && picked.size > 1) picked.delete(k);
    else picked.add(k);
    paintY2();
  });
  if (zBtns.length) paintY2();

  /* ---------- 3. Expanding Luxury Fashion Accordion Panels ---------- */
  const panels = $$('.exp-panel');
  panels.forEach(p => {
    const open = () => panels.forEach(x => x.classList.toggle('on', x === p));
    p.onclick = open;
    p.onmouseenter = open;
  });
})();
