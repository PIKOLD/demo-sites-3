/* ==========================================================================
   Natalia Trus Studio — Fullscreen 100vh 3D Gift Atelier Engine
   Intro ghost card -> 6 cinematic steps -> 4-phase velvet envelope packing
   -> Telegram @trusnatalya prefilled order
   ========================================================================== */
(() => {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const fmt = n => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '\u00a0') + '\u00a0₽';
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const TG = 'trusnatalya';

  const PROC = [
    ['l5-under', 'Лазер «5 сеансов» · Подмышки', 5000],
    ['l5-legs', 'Лазер «5 сеансов» · Голени', 8000],
    ['l5-bik', 'Лазер «5 сеансов» · Глубокое бикини', 15000],
    ['m8-face', 'RF-лифтинг Morpheus 8 · Лицо + веки', 22000],
    ['flash', 'Флэш-уход за лицом (на выход)', 6000],
    ['photo3', 'Фотоомоложение лица (3 сеанса)', 18000],
    ['wax-set', 'Полимерная депиляция · Комплекс', 5500]
  ];
  const COURSES = [
    ['WAX-МИКС', 'Базовый курс депиляции с нуля', 25000],
    ['СКОРОСТЬ ALL', 'Полимер ложкой: все зоны', 25000],
    ['СКОРОСТЬ BODY', 'Полимер ложкой: обширные зоны', 17000],
    ['БИКИНИ 15 МИН', 'Интенсив «Идеальное бикини»', 8000]
  ];
  const SUMS = [3000, 5000, 10000, 15000, 22000, 35000];
  const DEL = {
    online: 'Онлайн в Telegram (мгновенно)',
    studio: 'В студии, в чёрном конверте (Первомайская, 17)',
    date: 'Отложенная отправка к дате праздника'
  };
  const DES = {
    velvet: 'Obsidian Velvet',
    silk: 'Pearl Silk',
    champagne: 'Champagne',
    graphite: 'Graphite Noir'
  };

  const st = { to: '', rel: false, type: '', sum: 0, proc: '', course: '', des: 'velvet', msg: '', from: '', del: '' };
  const body = document.body;
  const card = $('#card'), tilt = $('#tilt');
  const faces = $$('.face', card);
  const scenes = $$('.scene');
  let cur = -1, busy = false, lastVal = '', cnt = 0, typeT = 0;

  const el = {
    to: $('.c-to'), lbl: $('.c-lbl'), val: $('.c-val'), no: $('.c-no'),
    msg: $('.c-msg'), from: $('.c-from'), prog: $('.gprog i'), step: $('.gstep')
  };
  [el.to, el.lbl, el.val].forEach(e => e.classList.add('pz'));

  /* ---------- Card Render ---------- */
  function value() {
    if (st.type === 'sum' && st.sum) return { l: 'Номинал на любые услуги', v: fmt(st.sum), t: 0 };
    if (st.type === 'proc' && st.proc) {
      const p = PROC.find(x => x[0] === st.proc);
      return p ? { l: 'Процедура в студии', v: p[1], t: 1 } : null;
    }
    if (st.type === 'course' && st.course) {
      const c = COURSES.find(x => x[0] === st.course);
      return c ? { l: 'Школа Натальи Трус', v: 'Курс «' + c[0] + '»', t: 1 } : null;
    }
    return null;
  }
  function price() {
    if (st.type === 'sum') return st.sum;
    if (st.type === 'proc') { const p = PROC.find(x => x[0] === st.proc); return p ? p[2] : 0; }
    if (st.type === 'course') { const c = COURSES.find(x => x[0] === st.course); return c ? c[2] : 0; }
    return 0;
  }
  function drawTo() {
    if (st.to) {
      el.to.innerHTML = '<small>Для</small>' + esc(st.to);
      el.to.classList.add('on');
    } else el.to.classList.remove('on');
  }
  function countTo(n) {
    cancelAnimationFrame(cnt);
    const t0 = performance.now();
    (function f(t) {
      const k = Math.min(1, (t - t0) / 680);
      const e = 1 - Math.pow(1 - k, 3);
      el.val.textContent = fmt(Math.round((n * e) / 100) * 100);
      if (k < 1) cnt = requestAnimationFrame(f);
      else el.val.textContent = fmt(n);
    })(t0);
  }
  function drawVal() {
    const v = value();
    if (!v) { el.val.classList.remove('on'); el.lbl.classList.remove('on'); lastVal = ''; return; }
    el.lbl.textContent = v.l;
    el.lbl.classList.add('on');
    el.val.classList.toggle('txt', !!v.t);
    if (v.v !== lastVal) {
      if (!v.t && !RM) countTo(st.sum); else el.val.textContent = v.v;
      el.val.classList.remove('on'); void el.val.offsetWidth; el.val.classList.add('on');
      lastVal = v.v;
    }
  }
  function drawDes() {
    faces.forEach(f => { f.className = f.className.replace(/\bd-\w+/, 'd-' + st.des); });
    card.classList.remove('sweep'); void card.offsetWidth; card.classList.add('sweep');
    clearTimeout(drawDes.t);
    drawDes.t = setTimeout(() => card.classList.remove('sweep'), 1100);
  }
  function drawMsg(anim) {
    clearTimeout(typeT);
    el.from.textContent = st.from ? '— ' + st.from : '';
    if (!anim || RM) { el.msg.textContent = st.msg; return; }
    const s = st.msg; let i = 0; el.msg.innerHTML = '';
    (function f() {
      i++;
      el.msg.innerHTML = esc(s.slice(0, i)) + (i < s.length ? '<span class="cur"></span>' : '');
      if (i < s.length) typeT = setTimeout(f, 22);
    })();
  }

  /* ---------- Bottom 5-Step Strip ---------- */
  const strip = $$('#strip li');
  const short = (s, n) => s.length > n ? s.slice(0, n - 1) + '…' : s;
  function drawStrip() {
    const v = value();
    const vals = [
      st.to || (cur > 1 ? 'Без имени' : ''),
      v ? short(v.v, 18) : '',
      cur >= 3 ? DES[st.des] : '',
      st.msg ? '«' + short(st.msg, 18) + '»' : (cur > 4 ? 'Без слов' : ''),
      DEL[st.del] ? DEL[st.del].split(' ')[0] : ''
    ];
    strip.forEach((li, i) => {
      const b = $('b', li), t = vals[i] || '—';
      if (b.textContent !== t) { b.textContent = t; b.classList.remove('pop'); void b.offsetWidth; b.classList.add('pop'); }
      li.classList.toggle('done', !!vals[i] && cur !== i + 1);
      li.classList.toggle('cur', cur === i + 1);
    });
  }
  setInterval(drawStrip, 250);

  /* ---------- Dust Particles & 3D Pointer Tilt ---------- */
  const dust = $('.dust');
  if (dust && !RM) {
    for (let i = 0; i < 18; i++) {
      const p = document.createElement('i');
      p.style.left = (14 + Math.random() * 72) + '%';
      p.style.top = (28 + Math.random() * 62) + '%';
      p.style.setProperty('--t', (10 + Math.random() * 10) + 's');
      p.style.setProperty('--dl', (-Math.random() * 20) + 's');
      p.style.setProperty('--dx', (Math.random() * 60 - 30) + 'px');
      dust.appendChild(p);
    }
  }
  if (!RM && matchMedia('(hover:hover)').matches) {
    const frontShine = $('.face.front .shine');
    $('.stage').addEventListener('pointermove', e => {
      if (body.classList.contains('fin')) return;
      const r = tilt.getBoundingClientRect();
      let x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      x = Math.max(-0.3, Math.min(1.3, x)); y = Math.max(-0.3, Math.min(1.3, y));
      tilt.style.transform = `rotateY(${(x - 0.5) * 15}deg) rotateX(${(0.5 - y) * 11}deg)`;
      frontShine.style.setProperty('--sx', x * 100 + '%');
      frontShine.style.setProperty('--sy', y * 100 + '%');
    });
    $('.stage').addEventListener('pointerleave', () => { tilt.style.transform = ''; });
  }

  /* ---------- Scene Transitions ---------- */
  function go(n) {
    if (busy || n === cur || n < 0 || n > 7) return;
    busy = true;
    const out = scenes[cur], inn = scenes[n];
    function show() {
      if (out) out.classList.remove('on', 'out');
      inn.classList.add('on'); cur = n; body.dataset.s = n; busy = false;
      enter(n);
      const f = $('input:not([type=checkbox]),textarea', inn);
      if (f && matchMedia('(hover:hover)').matches) setTimeout(() => f.focus({ preventScroll: true }), 420);
      if (innerWidth <= 900 && n > 0) scrollTo({ top: 0, behavior: RM ? 'auto' : 'smooth' });
    }
    if (out && !RM) { out.classList.add('out'); setTimeout(show, 300); } else show();
    el.prog.style.width = (n / 7 * 100) + '%';
    el.step.textContent = n === 0 ? '' : n === 7 ? 'Готово' : `Шаг ${n} из 6`;
  }
  function enter(n) {
    if (n >= 1 && card.classList.contains('ghost')) { card.classList.remove('ghost'); card.classList.add('born'); }
    if (n === 0 && !card.classList.contains('ghost')) { card.classList.add('ghost'); card.classList.remove('born'); }
    card.classList.toggle('flip', n === 4);
    if (n === 4 && st.msg) drawMsg(false);
    if (n === 6) recap();
  }
  function next() {
    if (cur === 1) { st.to = $('#g-to').value.trim(); drawTo(); }
    if (cur === 4) { st.msg = $('#g-msg').value.trim(); st.from = $('#g-from').value.trim(); }
    go(cur + 1);
  }
  document.addEventListener('click', e => {
    const t = e.target.closest('[data-next],[data-skip],[data-back],[data-finish],[data-again]');
    if (!t) return;
    if (t.hasAttribute('data-next')) next();
    else if (t.hasAttribute('data-skip')) { $('#g-to').value = ''; st.to = ''; drawTo(); go(2); }
    else if (t.hasAttribute('data-back')) go(cur - 1);
    else if (t.hasAttribute('data-finish')) finish();
    else if (t.hasAttribute('data-again')) location.reload();
  });
  document.addEventListener('keydown', e => {
    if (e.key !== 'Enter' || e.shiftKey || e.target.tagName === 'TEXTAREA' || e.target.tagName === 'BUTTON') return;
    const b = $('[data-next]:not([disabled]),[data-finish]', scenes[cur]);
    if (b) { e.preventDefault(); b.click(); }
  });

  /* Scene 1: Recipient */
  $('#g-to').addEventListener('input', function () { st.to = this.value.trim(); st.rel = false; drawTo(); qto(); });
  function qto() { $$('#g-qto button').forEach(b => b.setAttribute('aria-pressed', st.rel && b.dataset.to === st.to)); }
  $('#g-qto').addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    st.to = b.dataset.to; st.rel = true; $('#g-to').value = st.to; drawTo(); qto();
  });

  /* Scene 2: Inside */
  const sub = $('#g-sub'), n2 = $('[data-next]', scenes[2]);
  const press = (box, btn) => $$('button', box).forEach(b => b.setAttribute('aria-pressed', b === btn));
  const ready2 = () => { n2.disabled = !price(); };
  $('#g-type').addEventListener('click', function (e) {
    const b = e.target.closest('button'); if (!b) return;
    press(this, b);
    if (st.type === b.dataset.v) return;
    st.type = b.dataset.v; st.sum = 0; st.proc = ''; st.course = '';
    buildSub(); drawVal(); ready2();
  });
  function buildSub() {
    let h = '';
    if (st.type === 'sum') {
      h = '<div class="lbl">Выберите номинал</div><div class="ch">' +
        SUMS.map(s => `<button type="button" data-k="${s}">${fmt(s)}</button>`).join('') +
        '</div><div class="own"><input class="inp" id="g-own" inputmode="numeric" placeholder="Своя сумма"><span>от 3 000 ₽</span></div>';
    } else if (st.type === 'proc') {
      h = '<div class="lbl">Выберите процедуру</div><div class="ch full">' +
        PROC.map(p => `<button type="button" data-k="${p[0]}"><span>${esc(p[1])}</span><em>${fmt(p[2])}</em></button>`).join('') + '</div>';
    } else if (st.type === 'course') {
      h = '<div class="lbl">Курс у Чемпиона Мира Натальи Трус</div><div class="ch full">' +
        COURSES.map(c => `<button type="button" data-k="${c[0]}"><span>${esc(c[1])}<small>${esc(c[0])}</small></span><em>${fmt(c[2])}</em></button>`).join('') + '</div>';
    }
    sub.innerHTML = '<div class="sub-in">' + h + '</div>';
    const own = $('#g-own');
    if (own) own.addEventListener('input', function () {
      const v = parseInt(this.value.replace(/\D/g, ''), 10) || 0;
      this.value = v ? String(v).replace(/\B(?=(\d{3})+(?!\d))/g, ' ') : '';
      $$('.ch button', sub).forEach(b => b.setAttribute('aria-pressed', 'false'));
      st.sum = v >= 3000 ? Math.min(v, 500000) : 0; drawVal(); ready2();
    });
  }
  sub.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    press(b.parentNode, b);
    const k = b.dataset.k;
    if (st.type === 'sum') { st.sum = +k; const o = $('#g-own'); if (o) o.value = ''; }
    else if (st.type === 'proc') st.proc = k;
    else if (st.type === 'course') st.course = k;
    drawVal(); ready2();
  });

  /* Scene 3: Material */
  $('#g-des').addEventListener('click', function (e) {
    const b = e.target.closest('button'); if (!b) return;
    press(this, b); st.des = b.dataset.v; drawDes();
  });

  /* Scene 4: Words */
  const msgI = $('#g-msg');
  msgI.addEventListener('input', function () { st.msg = this.value.trim(); drawMsg(false); });
  $('#g-from').addEventListener('input', function () { st.from = this.value.trim(); drawMsg(false); });
  $('#g-msg-q').addEventListener('click', function (e) {
    const b = e.target.closest('button'); if (!b) return;
    msgI.value = b.textContent; st.msg = b.textContent; press(this, b); drawMsg(true);
  });

  /* Scene 5: Delivery */
  const n5 = $('[data-next]', scenes[5]);
  $('#g-del').addEventListener('click', function (e) {
    const b = e.target.closest('button'); if (!b) return;
    press(this, b); st.del = b.dataset.v; n5.disabled = false;
  });

  /* Scene 6: Recap & Contacts */
  const no = 'NT-2026-' + String(Math.floor(1000 + Math.random() * 9000));
  function recap() {
    const v = value();
    const rows = [
      ['Для', st.to || 'Без имени'],
      ['Внутри', v ? v.v : '—'],
      ['Отделка', DES[st.des]],
      ['Вручение', DEL[st.del] || '—'],
      ['Итого', fmt(price())]
    ];
    $('#g-sum').innerHTML = rows.map(r => `<div><span>${r[0]}</span><b>${esc(r[1])}</b></div>`).join('');
    if (el.no.textContent.includes('·')) { el.no.textContent = '№ ' + no; el.no.classList.add('stamp'); }
  }
  const tel = $('#g-tel');
  tel.addEventListener('input', function () {
    let d = this.value.replace(/\D/g, '');
    if (d[0] === '8') d = '7' + d.slice(1);
    if (d && d[0] !== '7') d = '7' + d;
    d = d.slice(0, 11);
    let o = d ? '+7' : '';
    if (d.length > 1) o += ' (' + d.slice(1, 4);
    if (d.length >= 4) o += ')';
    if (d.length > 4) o += ' ' + d.slice(4, 7);
    if (d.length > 7) o += '-' + d.slice(7, 9);
    if (d.length > 9) o += '-' + d.slice(9, 11);
    this.value = o;
  });

  function sparks() {
    const s = $('.seal');
    for (let i = 0; i < 18; i++) {
      const p = document.createElement('i'); p.className = 'spark';
      const a = Math.random() * Math.PI * 2, d = 60 + Math.random() * 120;
      p.style.left = (s.offsetLeft + s.offsetWidth / 2 - 3) + 'px';
      p.style.top = (s.offsetTop + s.offsetHeight / 2 - 3) + 'px';
      p.style.setProperty('--dx', Math.cos(a) * d + 'px');
      p.style.setProperty('--dy', Math.sin(a) * d + 'px');
      p.style.animationDelay = (Math.random() * 0.15) + 's';
      s.parentNode.appendChild(p);
      setTimeout(() => p.remove(), 2000);
    }
  }

  function finish() {
    const er = $('.err', scenes[6]), nm = $('#g-name').value.trim(), d = tel.value.replace(/\D/g, '');
    if (!nm) { er.textContent = 'Как к вам обращаться?'; $('#g-name').focus(); return; }
    if (d.length < 11) { er.textContent = 'Проверьте номер телефона'; tel.focus(); return; }
    if (!$('#g-ok').checked) { er.textContent = 'Нужно согласие на обработку данных'; return; }
    er.textContent = '';

    const v = value();
    const tgText = `Здравствуйте! Оформляю подарочный сертификат Natalia Trus Studio:\n— Номер: № ${no}\n— Для: ${st.to || 'без имени'}\n— Внутри: ${v ? v.v : ''} (${fmt(price())})\n— Отделка: ${DES[st.des]}\n— Вручение: ${DEL[st.del]}${st.msg ? '\n— Пожелание: ' + st.msg : ''}${st.from ? '\n— От кого: ' + st.from : ''}\n— Контакт: ${nm}, ${tel.value}`;
    $('#g-tg').href = `https://t.me/${TG}?text=${encodeURIComponent(tgText)}`;
    $('#g-fin').innerHTML = `Сертификат <b>№ ${no}</b> готов и упакован в фирменный конверт. Нажмите кнопку ниже — откроется Telegram с полным описанием для администратора.`;

    card.classList.remove('flip'); tilt.style.transform = '';
    $('.env-front').innerHTML = `<span class="env-name">${esc(st.to ? (st.rel ? 'Для ' + st.to : st.to) : 'С любовью')}</span>`;
    body.classList.add('fin'); go(7);

    const seq = RM ? [0, 0, 0, 0] : [200, 1450, 2600, 3400];
    setTimeout(() => body.classList.add('fin1'), seq[0]);
    setTimeout(() => body.classList.add('fin2'), seq[1]);
    setTimeout(() => body.classList.add('fin3'), seq[2]);
    setTimeout(() => { body.classList.add('fin4'); if (!RM) sparks(); }, seq[3]);
  }

  /* Start on Scene 0 (Ghost Intro) */
  card.classList.add('ghost');
  go(0);
})();
