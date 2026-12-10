/* ==========================================================================
   3D Motion Gift Certificate Engine (Step-by-step Wizard + Particles + Envelope)
   ========================================================================== */
(() => {
  const root = document.getElementById('ntGift3D');
  if (!root || !window.NT) return;
  const $ = (s, r = root) => r.querySelector(s);
  const $$ = (s, r = root) => [...r.querySelectorAll(s)];

  const st = {
    step: 0,
    occ: 'День рождения',
    am: '10\u00a0000\u00a0₽',
    srv: 'Номинал на любые услуги студии',
    mat: 'obs',
    mname: 'Чёрный бархат',
    to: '',
    from: '',
    msg: 'Пусть каждый день дарит ощущение лёгкости, гладкости и уверенности.',
    dl: 'В Telegram',
    code: 'NT-2026-' + String(Math.floor(1000 + Math.random() * 9000))
  };

  const card = $('#g3Card'), tilt = $('#g3Tilt'), vp = $('#g3Viewport'), env = $('#g3Env');
  const panes = $$('.g3-pane'), steps = $$('#g3Steps li');
  const prev = $('#g3Prev'), next = $('#g3Next'), cnt = $('#g3StepCount'), nav = $('#g3Nav');

  function sync() {
    card.className = 'g3-card m-' + st.mat + (card.classList.contains('flip') ? ' flip' : '') + (card.classList.contains('packed') ? ' packed' : '');
    $$('[data-g="occ"]').forEach(e => e.textContent = st.occ);
    $$('[data-g="am"]').forEach(e => e.textContent = st.am);
    $$('[data-g="srv"]').forEach(e => e.textContent = st.srv);
    $$('[data-g="mat"]').forEach(e => e.textContent = st.mname);
    $$('[data-g="to"]').forEach(e => e.textContent = st.to || 'Для особенной');
    $$('[data-g="from"]').forEach(e => e.textContent = st.from ? 'от ' + st.from : '');
    $$('[data-g="msg"]').forEach(e => e.textContent = st.msg || 'С любовью и заботой');
    $$('[data-g="dl"]').forEach(e => e.textContent = st.dl);
    $('#g3Code').textContent = st.code;
  }

  function go(i) {
    st.step = Math.max(0, Math.min(5, i));
    panes.forEach((p, k) => p.classList.toggle('on', k === st.step));
    steps.forEach((s, k) => {
      s.classList.toggle('on', k === st.step);
      s.classList.toggle('ok', k < st.step);
    });
    prev.style.visibility = st.step > 0 && st.step < 5 ? 'visible' : 'hidden';
    next.style.display = st.step >= 4 ? 'none' : '';
    nav.style.display = st.step === 5 ? 'none' : 'flex';
    cnt.textContent = `Шаг ${Math.min(st.step + 1, 5)} / 5`;

    // Auto 3D flip on Step 4 (message), unflip on earlier steps, pack into envelope on Step 6!
    if (st.step === 5) {
      card.classList.add('packed');
      setTimeout(() => env.classList.add('show'), 260);
    } else {
      card.classList.remove('packed');
      env.classList.remove('show');
      card.classList.toggle('flip', st.step === 3);
    }
    sync();
  }

  steps.forEach((s, k) => s.onclick = () => { if (k < 5) go(k); });
  prev.onclick = () => go(st.step - 1);
  next.onclick = () => go(st.step + 1);
  $('#g3Flip').onclick = () => { if (st.step < 5) card.classList.toggle('flip'); };

  // Step 1: Occasion
  $$('[data-occ]').forEach(b => b.onclick = () => {
    $$('[data-occ]').forEach(x => x.classList.remove('on'));
    b.classList.add('on');
    st.occ = b.dataset.occ;
    sync();
  });

  // Step 2: Mode + Amount/Service
  $$('[data-mode]').forEach(b => b.onclick = () => {
    $$('[data-mode]').forEach(x => x.classList.remove('on'));
    b.classList.add('on');
    $('#g3PaneSum').hidden = b.dataset.mode !== 'sum';
    $('#g3PaneSrv').hidden = b.dataset.mode !== 'srv';
  });
  $$('.g3-am').forEach(b => b.onclick = () => {
    $$('.g3-am').forEach(x => x.classList.remove('on'));
    b.classList.add('on');
    st.am = b.dataset.am;
    st.srv = b.dataset.srv;
    sync();
  });

  // Step 3: Material
  $$('[data-mat]').forEach(b => b.onclick = () => {
    $$('[data-mat]').forEach(x => x.classList.remove('on'));
    b.classList.add('on');
    st.mat = b.dataset.mat;
    st.mname = b.dataset.mname;
    sync();
  });

  // Step 4: Sign & message
  $('#g3To').oninput = e => { st.to = e.target.value.trim(); sync(); };
  $('#g3From').oninput = e => { st.from = e.target.value.trim(); sync(); };
  $('#g3Msg').oninput = e => { st.msg = e.target.value.trim(); sync(); };
  $$('[data-preset]').forEach(b => b.onclick = () => {
    $('#g3Msg').value = b.textContent.trim();
    st.msg = $('#g3Msg').value;
    sync();
  });

  // Step 5: Delivery
  $$('[data-dl]').forEach(b => b.onclick = () => {
    $$('[data-dl]').forEach(x => x.classList.remove('on'));
    b.classList.add('on');
    st.dl = b.dataset.dl;
    sync();
  });

  $('#g3Finish').onclick = () => {
    const phone = ($('#g3Phone').value || '').trim();
    const dt = ($('#g3Date').value || '').trim();
    const msg = `Здравствуйте! Хочу оформить подарочный сертификат в Natalia Trus Studio:\n— Повод: ${st.occ}\n— Подарок: ${st.srv} (${st.am})\n— Отделка карты: ${st.mname}\n— Кому: ${st.to || 'без имени'}${st.from ? ' (от ' + st.from + ')' : ''}\n— Пожелание: ${st.msg}\n— Доставка: ${st.dl}${dt ? ' (' + dt + ')' : ''}\n— Код: ${st.code}${phone ? '\n— Телефон: ' + phone : ''}`;
    $('#g3FinalCode').textContent = st.code;
    $('#g3TgBtn').href = `https://t.me/${window.NT.tgUser}?text=${encodeURIComponent(msg)}`;
    go(5);
  };
  $('#g3Reset').onclick = () => {
    st.code = 'NT-2026-' + String(Math.floor(1000 + Math.random() * 9000));
    go(0);
  };

  // Interactive 3D tilt + glare
  vp.addEventListener('pointermove', e => {
    if (st.step === 5) return;
    const r = vp.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
    tilt.style.transform = `rotateX(${(.5 - y) * 24}deg) rotateY(${(x - .5) * 30}deg)`;
    $$('.g3-glare', card).forEach(g => {
      g.style.setProperty('--mx', (x * 100) + '%');
      g.style.setProperty('--my', (y * 100) + '%');
    });
  });
  vp.addEventListener('pointerleave', () => { tilt.style.transform = ''; });

  // Deterministic QR SVG
  (() => {
    const n = 21; let h = '';
    const f = (x, y) => { h += `<rect x="${x}" y="${y}" width="7" height="7"/><rect x="${x+1}" y="${y+1}" width="5" height="5" fill="#fff"/><rect x="${x+2}" y="${y+2}" width="3" height="3"/>`; };
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
      const inF = (x < 8 && y < 8) || (x > 12 && y < 8) || (x < 8 && y > 12);
      if (!inF && ((x * 19 + y * 29 + 3) % 7 < 3)) h += `<rect x="${x}" y="${y}" width="1" height="1"/>`;
    }
    f(0, 0); f(14, 0); f(0, 14);
    $('#g3Qr').innerHTML = `<g fill="#141416">${h}</g>`;
  })();

  // Ambient champagne-silver dust particles on canvas
  const cv = $('#g3Particles');
  if (cv && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const ctx = cv.getContext('2d');
    let W = 0, H = 0;
    const pts = Array.from({ length: 28 }, () => ({
      x: Math.random(), y: Math.random(), r: 0.9 + Math.random() * 1.9,
      vx: (Math.random() - .5) * 0.00025, vy: -0.00015 - Math.random() * 0.00035,
      a: 0.2 + Math.random() * 0.55
    }));
    const resize = () => { W = cv.width = cv.offsetWidth; H = cv.height = cv.offsetHeight; };
    resize(); addEventListener('resize', resize);
    const loop = () => {
      ctx.clearRect(0, 0, W, H);
      pts.forEach(p => {
        p.x = (p.x + p.vx + 1) % 1;
        p.y = (p.y + p.vy + 1) % 1;
        ctx.beginPath();
        ctx.arc(p.x * W, p.y * H, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(228,215,200,${p.a})`;
        ctx.fill();
      });
      requestAnimationFrame(loop);
    };
    requestAnimationFrame(loop);
  }

  go(0);
})();
