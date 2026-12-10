/* ==========================================================================
   Natalia Trus Studio — Flagship Motion, Lenis Smooth Scroll, GSAP Choreography,
   Menu Curtain, Magnetic Cursor, ENIGMA Zone Math, Fear-Filtered Voices,
   Concierge Drawer & 24/7 AI Admin
   ========================================================================== */
(() => {
  'use strict';
  const D = window.NT;
  if (!D) return;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const rub = n => new Intl.NumberFormat('ru-RU').format(Math.round(n)) + '\u00a0₽';
  const tg = text => `https://t.me/${D.tgUser}?text=${encodeURIComponent(text)}`;
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isV2 = !document.body.classList.contains('theme-light');
  const ph = p => (isV2 ? '../' : '') + p;

  /* ---------- 1. Preloader (00 -> 100, skipped with ?nopopup) ---------- */
  const ldr = $('#ntLdr');
  if (ldr) {
    if (RM || location.search.includes('nopopup') || sessionStorage.getItem('nt_fl_ldr')) {
      ldr.remove();
    } else {
      let n = 0;
      const numEl = $('#ldrNum'), barEl = $('#ldrBar');
      const iv = setInterval(() => {
        n = Math.min(100, n + Math.floor(14 + Math.random() * 18));
        if (numEl) numEl.textContent = String(n).padStart(2, '0');
        if (barEl) barEl.style.width = n + '%';
        if (n >= 100) {
          clearInterval(iv);
          try { sessionStorage.setItem('nt_fl_ldr', '1'); } catch {}
          setTimeout(() => ldr.classList.add('gone'), 180);
          setTimeout(() => ldr.remove(), 1200);
        }
      }, 65);
    }
  }

  /* ---------- 2. Lenis Smooth Inertia Scroll + GSAP ScrollTrigger ---------- */
  let lenis = null;
  if (window.Lenis && !RM) {
    lenis = new window.Lenis({ lerp: 0.085, smoothWheel: true });
    if (window.gsap && window.ScrollTrigger) {
      lenis.on('scroll', window.ScrollTrigger.update);
      window.gsap.ticker.add(time => lenis.raf(time * 1000));
      window.gsap.ticker.lagSmoothing(0);
    } else {
      const raf = t => { lenis.raf(t); requestAnimationFrame(raf); };
      requestAnimationFrame(raf);
    }
  }

  /* ---------- 3. Fullscreen Menu Curtain + Preview Swap ---------- */
  const menuTrig = $('#menuTrig');
  if (menuTrig) {
    menuTrig.onclick = () => {
      const open = document.body.classList.toggle('menu-open');
      if (lenis) open ? lenis.stop() : lenis.start();
    };
  }
  const cImgs = $$('#curtFrame img');
  $$('#curtNav a').forEach((a, i) => {
    a.onmouseenter = () => cImgs.forEach((im, k) => im.classList.toggle('on', k === i));
    a.onclick = () => { document.body.classList.remove('menu-open'); if (lenis) lenis.start(); };
  });

  /* ---------- 4. Magnetic Custom Cursor & Magnetic Buttons (Desktop) ---------- */
  if (!RM && matchMedia('(hover:hover)').matches && innerWidth > 960) {
    const dot = $('#curDot'), ring = $('#curRing');
    if (dot && ring) {
      let mx = innerWidth / 2, my = innerHeight / 2, rx = mx, ry = my;
      window.addEventListener('pointermove', e => {
        mx = e.clientX; my = e.clientY;
        dot.style.opacity = '1'; ring.style.opacity = '1';
        dot.style.left = mx + 'px'; dot.style.top = my + 'px';
      }, { passive: true });
      (function loop() {
        rx += (mx - rx) * 0.16; ry += (my - ry) * 0.16;
        ring.style.left = rx + 'px'; ring.style.top = ry + 'px';
        requestAnimationFrame(loop);
      })();
      $$('[data-cursor]').forEach(el => {
        el.addEventListener('pointerenter', () => { ring.textContent = el.dataset.cursor; ring.classList.add('big'); });
        el.addEventListener('pointerleave', () => { ring.textContent = ''; ring.classList.remove('big'); });
      });
    }

    $$('.mag').forEach(btn => {
      btn.addEventListener('pointermove', e => {
        const r = btn.getBoundingClientRect();
        const dx = (e.clientX - (r.left + r.width / 2)) * 0.28;
        const dy = (e.clientY - (r.top + r.height / 2)) * 0.28;
        btn.style.transform = `translate3d(${dx}px,${dy}px,0)`;
      });
      btn.addEventListener('pointerleave', () => { btn.style.transform = ''; });
    });
  }

  /* ---------- 5. GSAP Scroll Choreography + 3D Sculpture Sync + HUD Chapter ---------- */
  const CHAP_NAMES = ['01 / 06 · LIGHT', '02 / 06 · ENIGMA', '03 / 06 · ATELIER', '04 / 06 · FOUNDER', '05 / 06 · VOICES', '06 / 06 · CONCIERGE'];
  const chapText = $('#hudChapTxt'), chapBar = $('#hudChapBar');

  function updateHudProgress() {
    const max = Math.max(1, document.documentElement.scrollHeight - innerHeight);
    const p = Math.max(0, Math.min(1, scrollY / max));
    if (chapBar) chapBar.style.setProperty('--p', p.toFixed(3));
    const idx = Math.min(5, Math.floor(p * 6));
    if (chapText) chapText.textContent = CHAP_NAMES[idx];

    // Sync 3D sculpture position & rotation smoothly with scroll
    if (window.NT3D) {
      window.NT3D.rotOffset = p * Math.PI * 2.2;
      if (p < 0.18) { window.NT3D.x = 0.2; window.NT3D.scale = 1.0; }
      else if (p < 0.45) { window.NT3D.x = -1.6; window.NT3D.scale = 0.85; }
      else if (p < 0.82) { window.NT3D.x = 1.5; window.NT3D.scale = 0.78; }
      else { window.NT3D.x = 0; window.NT3D.scale = 1.12; }
    }

    // Dim 3D sculpture on Alabaster Interlude
    const inter = $('#secInterlude');
    if (inter) {
      const r = inter.getBoundingClientRect();
      document.body.classList.toggle('in-interlude', r.top < innerHeight * 0.55 && r.bottom > innerHeight * 0.35);
    }

    // Word-by-word manifesto lighting
    const mf = $('#manifTxt');
    if (mf) {
      const r = mf.getBoundingClientRect();
      const prog = Math.max(0, Math.min(1, (innerHeight * 0.85 - r.top) / (r.height + innerHeight * 0.25)));
      const ws = $$('.mw', mf);
      const lit = Math.floor(prog * (ws.length + 1));
      ws.forEach((w, i) => w.classList.toggle('lit', i < lit));
    }
  }
  window.addEventListener('scroll', updateHudProgress, { passive: true });
  updateHudProgress();

  // Horizontal Scroll Lookbook Pinning on Desktop (GSAP ScrollTrigger)
  if (window.gsap && window.ScrollTrigger && !RM) {
    window.gsap.registerPlugin(window.ScrollTrigger);
    const mm = window.gsap.matchMedia();
    mm.add('(min-width: 961px)', () => {
      const track = $('#lbTrack'), sec = $('#secLookbook'), bar = $('#lbBar');
      if (track && sec) {
        const dist = () => Math.max(0, track.scrollWidth - window.innerWidth + 80);
        window.gsap.to(track, {
          x: () => -dist(),
          ease: 'none',
          scrollTrigger: {
            trigger: sec,
            start: 'top top',
            end: () => '+=' + dist(),
            pin: true,
            scrub: 0.9,
            invalidateOnRefresh: true,
            onUpdate: self => { if (bar) bar.style.transform = `translateX(${self.progress * 400}%)`; }
          }
        });
      }
    });
  }

  /* ---------- 6. Swiss Counter Switcher (Screen 2) ---------- */
  const SWISS = [
    { idx: '01 / МОЩНОСТЬ ДИОДА', val: '2000W', lbl: '3-й европейский аппарат ENIGMA в России, единственный в Долгопрудном.' },
    { idx: '02 / ПОЛНЫЙ КУРС', val: '05', lbl: 'Сеансов вместо 12–15. 70–90% волос уходят после 1-го визита, гладкость 2–3 года.' },
    { idx: '03 / КОМФОРТ КОЖИ', val: '−10°C', lbl: 'Усиленное контактное охлаждение — комфортно даже на глубоком бикини.' }
  ];
  const swBtns = $$('[data-sw]');
  function setSw(i) {
    const s = SWISS[i] || SWISS[0];
    swBtns.forEach((b, k) => b.classList.toggle('on', k === i));
    $('#swIdx').textContent = s.idx;
    $('#swVal').textContent = s.val;
    $('#swLbl').textContent = s.lbl;
  }
  swBtns.forEach((b, i) => b.onclick = () => setSw(i));
  if (swBtns.length) setSw(0);

  /* ---------- 7. ENIGMA Zone Math Strip (Marketer Hook #2) ---------- */
  const MZ = {
    underarms: { n: 'Подмышки', l5: 5000, lc: 2000 },
    shins:     { n: 'Голени', l5: 8000, lc: 3000 },
    bikini:    { n: 'Глубокое бикини', l5: 15000, lc: 4000 },
    legs:      { n: 'Ноги полностью', l5: 16000, lc: 6400 }
  };
  let curMz = 'bikini';
  function paintMz() {
    const z = MZ[curMz];
    const first = Math.round(z.l5 * 0.5);
    $('#mzFirst').textContent = rub(first);
    $('#mzBase').textContent = `вместо ${rub(z.l5)} (−50% 1-й визит)`;
    $('#mzClassic').textContent = rub(z.lc);
    $('#mzTg').href = tg(`Здравствуйте! Хочу зафиксировать скидку −50% на 1-й визит ENIGMA «5 сеансов» (${z.n} — ${rub(first)}). Подскажите свободные окна.`);
  }
  $$('[data-mz]').forEach(b => b.onclick = () => {
    curMz = b.dataset.mz;
    $$('[data-mz]').forEach(x => x.classList.toggle('on', x === b));
    paintMz();
  });
  if ($('#mzFirst')) paintMz();

  /* ---------- 8. Academy Hover-Ledger Floating Preview ---------- */
  const lFloat = $('#ledgerFloat'), lFloatImg = lFloat ? $('img', lFloat) : null;
  $$('.ledger-row').forEach(row => {
    if (!lFloat || !lFloatImg) return;
    row.addEventListener('pointerenter', () => {
      lFloatImg.src = row.dataset.img;
      lFloat.classList.add('on');
    });
    row.addEventListener('pointerleave', () => lFloat.classList.remove('on'));
    row.addEventListener('pointermove', e => {
      lFloat.style.left = (e.clientX + 26) + 'px';
      lFloat.style.top = (e.clientY - 120) + 'px';
    });
    row.onclick = () => { location.href = 'school.html'; };
  });

  /* ---------- 9. Fear-Filtered Real Reviews (Marketer Hook #4) ---------- */
  const VOICES = [
    { f: 'pain', q: '«Пришла на бесплатную тест-зону ENIGMA 2000W, убедилась что охлаждение реально работает и не больно — сразу записалась на курс −50%.»', who: 'Гость Яндекс Карт', tag: 'ENIGMA · Тест-зона' },
    { f: 'first', q: '«Лучшая эпиляция, что я делала! После первого визита на метод 5 сеансов реально ушла почти вся растительность. Очень деликатно.»', who: 'Гость Яндекс Карт', tag: '5 сеансов · 1-й визит' },
    { f: 'steril', q: '«Наталья — профессионал с большой буквы. Идеальная чистота, крафт-пакеты вскрываются при тебе, всё подробно объясняют без навязывания.»', who: 'Гость Яндекс Карт', tag: 'Стерильность · 5,0 ★' },
    { f: 'pain', q: '«Очень боялась глубокого бикини, но прошло спокойно и быстро. Наталья умеет расположить к себе с первой минуты.»', who: 'Гость Яндекс Карт', tag: 'Полимер · Комфорт' },
    { f: 'first', q: '«После других студий ходила по 12 раз без толку, здесь на ENIGMA результат увидела через 2 недели после первого же сеанса.»', who: 'Гость Яндекс Карт', tag: 'ENIGMA 2000W' },
    { f: 'steril', q: '«Александра — невероятно аккуратный мастер. Сделала уход и брови — кожа сияет, атмосфера уютная и приватная.»', who: 'Гость Яндекс Карт', tag: 'Косметология · Брови' }
  ];
  const vGrid = $('#voiceGrid');
  function paintVoices(filter) {
    if (!vGrid) return;
    const list = filter === 'all' ? VOICES.slice(0, 3) : VOICES.filter(v => v.f === filter);
    vGrid.innerHTML = list.map(v => `<article class="voice-item"><p>${v.q}</p><footer><span>${v.who}</span><span>${v.tag}</span></footer></article>`).join('');
  }
  $$('[data-fear]').forEach(b => b.onclick = () => {
    $$('[data-fear]').forEach(x => x.classList.toggle('on', x === b));
    paintVoices(b.dataset.fear);
  });
  paintVoices('all');

  /* ---------- 10. Concierge Side Drawer & Finale Inline Form ---------- */
  const drBg = $('#drBg'), dr = $('#conciergeDrawer');
  const openDr = () => { drBg.classList.add('on'); dr.classList.add('on'); };
  const closeDr = () => { drBg.classList.remove('on'); dr.classList.remove('on'); };
  $$('[data-open-concierge]').forEach(b => b.onclick = openDr);
  if (drBg) drBg.onclick = closeDr;
  if ($('#drClose')) $('#drClose').onclick = closeDr;

  let finTopic = 'Бесплатный тест ENIGMA 10×10 (0 ₽)';
  $$('[data-ftopic]').forEach(b => b.onclick = () => {
    $$('[data-ftopic]').forEach(x => x.classList.toggle('on', x === b));
    finTopic = b.dataset.ftopic;
  });
  const finForm = $('#finForm');
  if (finForm) {
    finForm.onsubmit = e => {
      e.preventDefault();
      const nm = ($('#finName').value || '').trim();
      const phVal = ($('#finPhone').value || '').trim();
      if (nm.length < 2 || phVal.replace(/\D/g, '').length < 10) {
        $('#finErr').textContent = 'Укажите имя и корректный номер телефона';
        return;
      }
      $('#finErr').textContent = '';
      const msg = `Здравствуйте! Заявка с сайта Natalia Trus Studio:\n— Интересует: ${finTopic}\n— Имя: ${nm}\n— Телефон: ${phVal}`;
      $('#finDone').hidden = false;
      $('#finTg').href = tg(msg);
    };
  }

  /* ---------- 11. 24/7 AI Admin Widget (3 High-Conversion Scenarios) ---------- */
  const aiWin = $('#aiWin'), aiLog = $('#aiLog'), aiQr = $('#aiQr'), aiInp = $('#aiInp');
  let aiInit = false;
  const QR = ['Записаться на тест 0 ₽', 'Метод 5 сеансов (−50%)', 'Morpheus 8 (−20%)', 'Оплата и подготовка'];
  const say = (html, qrs) => {
    aiQr.innerHTML = '';
    setTimeout(() => {
      const d = document.createElement('div'); d.className = 'ai-m bot'; d.innerHTML = html;
      aiLog.appendChild(d); aiLog.scrollTop = 1e6;
      if (qrs) {
        aiQr.innerHTML = qrs.map(q => `<button type="button">${q}</button>`).join('');
        $$('button', aiQr).forEach(b => b.onclick = () => ask(b.textContent));
      }
    }, 260);
  };
  const ask = txt => {
    const u = document.createElement('div'); u.className = 'ai-m me'; u.textContent = txt;
    aiLog.appendChild(u); aiLog.scrollTop = 1e6;
    const t = txt.toLowerCase();
    if (/тест|0/.test(t)) return say(`<b>Тестовая зона 10×10 см — 0 ₽</b> (15 мин + консультация). Оцените охлаждение ENIGMA 2000W на себе! <a href="${D.yclients}" target="_blank" rel="noopener">Выбрать время в YCLIENTS</a>.`, ['Метод 5 сеансов (−50%)', 'Оплата и подготовка']);
    if (/5 сеанс|лазер|50/.test(t)) return say(`<b>ENIGMA 2000W «5 сеансов»:</b> 70–90% волос уходят после 1-го визита, гладкость 2–3 года. На 1-й визит <b>−50%</b>: подмышки 2 500 ₽, голени 4 000 ₽, бикини 7 500 ₽. <a href="prices.html">Открыть прайс</a>.`, ['Записаться на тест 0 ₽', 'Morpheus 8 (−20%)']);
    if (/morpheus|морфеус|20/.test(t)) return say(`<b>Morpheus 8:</b> безоперационный лифтинг до 3–4 лет. На 1-й визит <b>−20%</b>: лицо + веки 17 600 ₽ вместо 22 000 ₽. <a href="${D.yclients}" target="_blank" rel="noopener">Записаться</a>.`, QR);
    if (/оплат|подготов|налич/.test(t)) return say('За 24 часа до лазера сбрейте зону бритвой (без кремов и дезодоранта в день визита). Работаем по предварительной записи, <b>оплата наличными</b>. Адрес: Долгопрудный, Первомайская, 17.', QR);
    return say(`Подскажу по ENIGMA 2000W, Morpheus 8, полимеру, удалению тату LASTIK M-PRO и сертификатам. Запись 24/7: <a href="${D.yclients}" target="_blank" rel="noopener">YCLIENTS</a> или <a href="${D.tgChat}" target="_blank" rel="noopener">Telegram @${D.tgUser}</a>.`, QR);
  };
  $$('[data-toggle-ai]').forEach(b => b.onclick = () => {
    const on = aiWin.classList.toggle('on');
    if (on && !aiInit) { aiInit = true; say('Здравствуйте! Я ИИ-администратор <b>Natalia Trus Studio</b> (24/7). Выберите сценарий или задайте вопрос:', QR); }
  });
  if ($('#aiForm')) {
    $('#aiForm').onsubmit = e => { e.preventDefault(); const v = aiInp.value.trim(); if (!v) return; aiInp.value = ''; ask(v); };
  }
})();
