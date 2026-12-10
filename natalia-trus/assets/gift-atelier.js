/* ==========================================================================
   Natalia Trus Studio — Original 100vh 3D Gift Atelier Engine
   Centerpiece Velvet Sleeve + Sliding 3D Card + Floating Bottom Dock
   ========================================================================== */
(() => {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const TG = 'trusnatalya';

  const st = {
    tab: 0,
    mode: 'sum',
    amount: '10 000 ₽',
    srv: 'Номинал на любые услуги студии',
    mat: 'velvet',
    matName: 'Чёрный бархат',
    to: '',
    from: '',
    msg: 'Пусть каждый день дарит лёгкость, гладкость и уверенность.',
    del: 'В Telegram (мгновенно)',
    phone: '',
    code: 'NT-2026-' + String(Math.floor(1000 + Math.random() * 9000))
  };

  const rig = $('#gaRig'), card = $('#gaCard'), scene = $('#gaScene');
  const tabs = $$('#gaTabs button'), panes = $$('.ga-pane');

  function sync() {
    document.body.dataset.mat = st.mat;
    card.className = 'ga-card m-' + st.mat + (card.classList.contains('flipped') ? ' flipped' : '');
    $$('[data-ga="amt"]').forEach(e => e.textContent = st.amount);
    $$('[data-ga="srv"]').forEach(e => e.textContent = st.srv);
    $$('[data-ga="to"]').forEach(e => e.textContent = st.to || 'Для особенной');
    $$('[data-ga="from"]').forEach(e => e.textContent = st.from ? 'от ' + st.from : 'Natalia Trus Studio');
    $$('[data-ga="msg"]').forEach(e => e.textContent = st.msg || 'Тёплый подарок красоты и заботы.');
    $$('[data-ga="del"]').forEach(e => e.textContent = st.del);
    $$('[data-ga="code"]').forEach(e => e.textContent = st.code);
  }

  function setTab(i) {
    st.tab = Math.max(0, Math.min(3, i));
    document.body.classList.toggle('packed', false);
    tabs.forEach((t, idx) => t.classList.toggle('on', idx === st.tab));
    panes.forEach((p, idx) => p.classList.toggle('on', idx === st.tab));
    if (st.tab === 2) card.classList.add('flipped');
    else card.classList.remove('flipped');
    $('#gaNextBtn').textContent = st.tab < 3 ? 'Далее →' : 'Упаковать в конверт ✦';
    $('#gaNextBtn').hidden = false;
    $('#gaTgBtn').hidden = true;
    $('#gaDoneMsg').hidden = true;
  }

  tabs.forEach((t, idx) => t.onclick = () => setTab(idx));

  /* Step 1: Sum or Service */
  $$('[data-mode]').forEach(b => b.onclick = () => {
    st.mode = b.dataset.mode;
    $$('[data-mode]').forEach(x => x.classList.toggle('on', x === b));
    $('#gaSumList').hidden = st.mode !== 'sum';
    $('#gaSrvList').hidden = st.mode !== 'srv';
  });
  $$('[data-pick-amt]').forEach(b => b.onclick = () => {
    $$('[data-pick-amt]').forEach(x => x.classList.remove('on'));
    b.classList.add('on');
    st.amount = b.dataset.pickAmt;
    st.srv = b.dataset.pickSrv;
    sync();
  });

  /* Step 2: Material */
  $$('[data-pick-mat]').forEach(b => b.onclick = () => {
    $$('[data-pick-mat]').forEach(x => x.classList.remove('on'));
    b.classList.add('on');
    st.mat = b.dataset.pickMat;
    st.matName = b.dataset.matName;
    sync();
  });

  /* Step 3: Message */
  $('#gaTo').oninput = e => { st.to = e.target.value.trim(); sync(); };
  $('#gaFrom').oninput = e => { st.from = e.target.value.trim(); sync(); };
  $('#gaMsg').oninput = e => { st.msg = e.target.value.trim(); sync(); };
  $$('[data-qmsg]').forEach(b => b.onclick = () => {
    $('#gaMsg').value = b.textContent.trim();
    st.msg = b.textContent.trim();
    sync();
  });

  /* Step 4: Delivery & Pack */
  $$('[data-pick-del]').forEach(b => b.onclick = () => {
    $$('[data-pick-del]').forEach(x => x.classList.remove('on'));
    b.classList.add('on');
    st.del = b.dataset.pickDel;
    sync();
  });
  $('#gaPhone').oninput = e => { st.phone = e.target.value.trim(); };

  $('#gaNextBtn').onclick = () => {
    if (st.tab < 3) { setTab(st.tab + 1); return; }
    // Pack into velvet sleeve!
    card.classList.remove('flipped');
    rig.style.transform = '';
    document.body.classList.add('packed');
    const txt = `Здравствуйте! Хочу оформить подарочный сертификат Natalia Trus Studio:\n— Номер: ${st.code}\n— Подарок: ${st.srv} (${st.amount})\n— Оформление: ${st.matName}\n— Кому: ${st.to || 'без имени'}${st.from ? ' (от ' + st.from + ')' : ''}\n— Пожелание: ${st.msg}\n— Вручение: ${st.del}${st.phone ? '\n— Телефон: ' + st.phone : ''}`;
    $('#gaTgBtn').href = `https://t.me/${TG}?text=${encodeURIComponent(txt)}`;
    $('#gaNextBtn').hidden = true;
    $('#gaTgBtn').hidden = false;
    $('#gaDoneMsg').hidden = false;
  };

  /* Flip & Theme toggle */
  $('#gaFlipBtn').onclick = () => {
    document.body.classList.remove('packed');
    card.classList.toggle('flipped');
  };
  const themeBtn = $('#gaThemeBtn');
  if (themeBtn) {
    themeBtn.onclick = () => {
      const d = document.body.classList.toggle('dark');
      themeBtn.textContent = d ? '☀ Светлый зал' : '☾ Тёмный бархат';
    };
  }

  /* 3D Interactive Pointer Orbit */
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
    scene.addEventListener('pointermove', e => {
      if (document.body.classList.contains('packed')) return;
      const r = scene.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width;
      const y = (e.clientY - r.top) / r.height;
      rig.style.transform = `rotateY(${(x - 0.5) * 24}deg) rotateX(${(0.5 - y) * 16}deg)`;
      $$('.ga-glare', card).forEach(g => {
        g.style.setProperty('--mx', (x * 100) + '%');
        g.style.setProperty('--my', (y * 100) + '%');
      });
    });
    scene.addEventListener('pointerleave', () => { rig.style.transform = ''; });
  }

  /* Procedural crisp QR */
  (function drawQr() {
    const svg = $('#gaQr'); if (!svg) return;
    const n = 21; let h = '';
    const f = (x, y) => { h += `<rect x="${x}" y="${y}" width="7" height="7"/><rect x="${x+1}" y="${y+1}" width="5" height="5" fill="#fff"/><rect x="${x+2}" y="${y+2}" width="3" height="3"/>`; };
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
      const inF = (x < 8 && y < 8) || (x > 12 && y < 8) || (x < 8 && y > 12);
      if (!inF && ((x * 19 + y * 29 + 5) % 7 < 3)) h += `<rect x="${x}" y="${y}" width="1" height="1"/>`;
    }
    f(0, 0); f(14, 0); f(0, 14);
    svg.innerHTML = `<g fill="#161518">${h}</g>`;
  })();

  sync();
  setTab(0);
})();
