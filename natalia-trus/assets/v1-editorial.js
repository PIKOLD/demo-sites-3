/* ==========================================================================
   Natalia Trus Studio V1 — Bespoke Editorial Interactive Engine
   1) Hero Interactive Direction Switcher (instant photo + copy swap)
   2) Unique 3-in-1 Body Zone Comparator (Laser 5 vs Classic vs Polymer)
   3) Equipment Lab + Interactive LASTIK M-PRO Tattoo Size Estimator
   4) Sticky Scrollytelling Studio Chapters
   ========================================================================== */
(() => {
  'use strict';
  const D = window.NT;
  if (!D) return;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const rub = n => new Intl.NumberFormat('ru-RU').format(Math.round(n)) + '\u00a0₽';
  const tg = text => `https://t.me/${D.tgUser}?text=${encodeURIComponent(text)}`;

  /* ---------- 1. Hero Direction Switcher ---------- */
  const heroDeck = $$('#edDeck button');
  const heroImgs = $$('#edStage img');
  const HERO_META = [
    { b: 'Наталья Трус · ENIGMA 2000W', s: 'Чемпион Мира · метод «5 сеансов»', t: '−50% 1-й визит' },
    { b: 'RF-лифтинг Morpheus 8', s: 'Омоложение лица, век и тела до 3–4 лет', t: '−20% 1-й визит' },
    { b: 'Полимерная депиляция', s: 'Авторская скоростная техника без раздражения', t: 'от 800 ₽' },
    { b: 'PERMANENT LASTIK M-PRO', s: 'Q-Switch моноимпульс без ожогов и рубцов', t: 'от 1 500 ₽' }
  ];
  heroDeck.forEach((btn, idx) => {
    const activate = () => {
      heroDeck.forEach((b, i) => b.classList.toggle('on', i === idx));
      heroImgs.forEach((im, i) => im.classList.toggle('on', i === idx));
      const m = HERO_META[idx];
      $('#edCapB').textContent = m.b;
      $('#edCapS').textContent = m.s;
      $('#edCapT').textContent = m.t;
    };
    btn.onclick = activate;
    btn.onmouseenter = activate;
  });

  /* ---------- 2. Unique 3-in-1 Body Zone Comparator ---------- */
  const ZONES = {
    underarms: { name: 'Подмышки', l5: 5000, l5d: '35 мин', lc: 2000, lcd: '20 мин', wax: 800, waxM: 1000, waxd: '15 мин' },
    bikini:    { name: 'Глубокое бикини', l5: 15000, l5d: '50 мин', lc: 4000, lcd: '30 мин', wax: 2500, waxM: 4000, waxd: '25 мин' },
    shins:     { name: 'Голени', l5: 8000, l5d: '40 мин', lc: 3000, lcd: '30 мин', wax: 1900, waxM: 2500, waxd: '30 мин' },
    legs:      { name: 'Ноги полностью', l5: 16000, l5d: '1 ч 10 мин', lc: 6400, lcd: '50 мин', wax: 4000, waxM: 5000, waxd: '45 мин' },
    arms:      { name: 'Руки до локтя', l5: 8000, l5d: '45 мин', lc: 2500, lcd: '25 мин', wax: 1400, waxM: 2000, waxd: '25 мин' },
    face:      { name: 'Лицо (зона)', l5: 3000, l5d: '20 мин', lc: 1500, lcd: '15 мин', wax: 600, waxM: 1500, waxd: '15 мин' }
  };
  let curZone = 'bikini', isFirst = true, isMen = false;

  function renderZones() {
    const z = ZONES[curZone];
    const mult = isMen ? 1.2 : 1;
    const l5Base = Math.round(z.l5 * mult);
    const l5Fin = isFirst ? Math.round(l5Base * 0.5) : l5Base;
    const lcBase = Math.round(z.lc * mult);
    const waxFin = isMen ? z.waxM : z.wax;

    $('#zcL5Price').innerHTML = isFirst ? `<b>${rub(l5Fin)}</b><s>${rub(l5Base)}</s>` : `<b>${rub(l5Base)}</b>`;
    $('#zcL5Dur').textContent = z.l5d;
    $('#zcL5Tg').href = tg(`Здравствуйте! Интересует лазер «5 сеансов» (${z.name}, ${isMen ? 'муж.' : 'жен.'}) — ${rub(l5Fin)}. Подскажите окна.`);

    $('#zcLcPrice').innerHTML = `<b>${rub(lcBase)}</b>`;
    $('#zcLcDur').textContent = z.lcd;
    $('#zcLcTg').href = tg(`Здравствуйте! Интересует классический лазер (${z.name}, ${isMen ? 'муж.' : 'жен.'}) — ${rub(lcBase)}. Подскажите окна.`);

    $('#zcWxPrice').innerHTML = `<b>${rub(waxFin)}</b>`;
    $('#zcWxDur').textContent = z.waxd;
    $('#zcWxTg').href = tg(`Здравствуйте! Интересует полимерная депиляция (${z.name}, ${isMen ? 'муж.' : 'жен.'}) — ${rub(waxFin)}. Подскажите окна.`);
  }
  $$('[data-zone]').forEach(b => b.onclick = () => {
    curZone = b.dataset.zone;
    $$('[data-zone]').forEach(x => x.classList.toggle('on', x === b));
    renderZones();
  });
  $('#ztFirst').onclick = function () { isFirst = !isFirst; this.classList.toggle('on', isFirst); renderZones(); };
  $('#ztMen').onclick = function () { isMen = !isMen; this.classList.toggle('on', isMen); renderZones(); };
  renderZones();

  /* ---------- 3. Equipment Lab & LASTIK Tattoo Sizer ---------- */
  const labTabs = $$('#labTabs button');
  const labCards = $$('.lab-card');
  labTabs.forEach((b, i) => b.onclick = () => {
    labTabs.forEach((x, k) => x.classList.toggle('on', k === i));
    labCards.forEach((c, k) => c.classList.toggle('on', k === i));
  });

  // Morpheus 8 zone selector
  const mBtns = $$('[data-m8]');
  mBtns.forEach(b => b.onclick = () => {
    mBtns.forEach(x => x.classList.toggle('on', x === b));
    const base = +b.dataset.m8;
    const fin = Math.round(base * 0.8);
    $('#m8Fin').textContent = rub(fin);
    $('#m8Base').textContent = rub(base);
    $('#m8ZoneName').textContent = b.textContent.trim();
  });

  // LASTIK M-PRO interactive tattoo sizer (verified YCLIENTS prices!)
  const TAT_TIERS = [
    { lbl: '1×1 см (пробный)', px: 58, p: 1500, d: '30 мин' },
    { lbl: 'до 5×5 см', px: 96, p: 3000, d: '30 мин' },
    { lbl: 'до 10×10 см', px: 136, p: 5000, d: '40 мин' },
    { lbl: 'до 12×12 см', px: 168, p: 7500, d: '45 мин' },
    { lbl: 'до 15×15 см', px: 204, p: 11000, d: '60 мин' }
  ];
  const tatRange = $('#tatRange');
  if (tatRange) {
    const paintTat = () => {
      const t = TAT_TIERS[+tatRange.value] || TAT_TIERS[1];
      const sq = $('#tatSq');
      sq.style.width = t.px + 'px';
      sq.style.height = t.px + 'px';
      $('#tatLbl').textContent = t.lbl;
      $('#tatPrice').textContent = rub(t.p);
      $('#tatDur').textContent = `Ориентировочно ${t.d} · Q-Switch моноимпульс`;
      $('#tatTg').href = tg(`Здравствуйте! Хочу удалить тату на LASTIK M-PRO (размер ${t.lbl}, ориентировочно ${rub(t.p)}). Можно прислать фото для оценки?`);
    };
    tatRange.oninput = paintTat;
    paintTat();
  }

  /* ---------- 4. Sticky Scrollytelling Chapters ---------- */
  const chs = $$('.story-ch');
  const sImgs = $$('#storySticky img');
  const setCh = idx => {
    chs.forEach((c, i) => c.classList.toggle('on', i === idx));
    sImgs.forEach((im, i) => im.classList.toggle('on', i === idx));
  };
  chs.forEach((c, i) => { c.onclick = () => setCh(i); c.onmouseenter = () => setCh(i); });
})();
