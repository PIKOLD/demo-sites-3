/* ==========================================================================
   PERFECT PLACE STUDIO — 100vh 3D GIFT ATELIER CHOREOGRAPHY (v7)
   ========================================================================== */
(function () {
  'use strict';

  const state = {
    step: 0, // 0=intro, 1=recipient, 2=value, 3=material, 4=note, 5=seal
    to: 'Sarah',
    amount: 250,
    exp: 'Custom Studio Credit',
    mat: 'silk',
    note: 'Wishing you effortless mornings & pure self-care at Perfect Place Studio.',
    from: 'With love',
    delivery: 'GlossGenius Digital',
    flipped: false
  };

  const MAT_NAMES = {
    silk: 'Ivory Silk',
    espresso: 'Espresso Noir',
    bordeaux: 'Bordeaux Velvet',
    gold: 'Brushed Gold'
  };

  const card = document.getElementById('gaCard3d');
  const stage = document.getElementById('gaOrbitWrap');
  const env = document.getElementById('gaEnv');
  const sparks = document.getElementById('gaSparks');
  const prog = document.getElementById('gaProgFill');
  const stepTxt = document.getElementById('gaStepTxt');
  const panes = document.querySelectorAll('.ga-pane');
  const recaps = document.querySelectorAll('.ga-recap__item');

  const cardVal = document.getElementById('gaCardVal');
  const cardExp = document.getElementById('gaCardExp');
  const cardTo = document.getElementById('gaCardTo');
  const backMsg = document.getElementById('gaBackMsg');
  const backFrom = document.getElementById('gaBackFrom');
  const envTo = document.getElementById('gaEnvTo');
  const envVal = document.getElementById('gaEnvVal');

  // Spawn 16 rising champagne-gold dust motes
  const dustHost = document.getElementById('gaDust');
  if (dustHost) {
    for (let i = 0; i < 16; i++) {
      const d = document.createElement('i');
      d.style.left = (6 + Math.random() * 88).toFixed(1) + '%';
      d.style.setProperty('--d', (7 + Math.random() * 7).toFixed(1) + 's');
      d.style.setProperty('--dl', (-Math.random() * 10).toFixed(1) + 's');
      dustHost.appendChild(d);
    }
  }

  // Animated easing counter for dollar value
  let displayedVal = 250;
  function animateAmount(target) {
    const start = displayedVal;
    const t0 = performance.now();
    const dur = 420;
    const tick = (now) => {
      const p = Math.min(1, (now - t0) / dur);
      const e = 1 - Math.pow(1 - p, 3);
      displayedVal = Math.round(start + (target - start) * e);
      if (cardVal) cardVal.textContent = '$' + displayedVal.toLocaleString('en-US');
      if (p < 1) requestAnimationFrame(tick);
      else if (envVal) envVal.textContent = '$' + target.toLocaleString('en-US');
    };
    requestAnimationFrame(tick);
  }

  function triggerSweep() {
    if (!card) return;
    card.classList.remove('is-sweeping');
    void card.offsetWidth;
    card.classList.add('is-sweeping');
  }

  function burstSparks() {
    if (!sparks) return;
    sparks.innerHTML = '';
    for (let i = 0; i < 18; i++) {
      const a = (Math.PI * 2 * i) / 18 + (Math.random() - 0.5) * 0.25;
      const dist = 54 + Math.random() * 64;
      const s = document.createElement('i');
      s.style.setProperty('--tx', (Math.cos(a) * dist).toFixed(1) + 'px');
      s.style.setProperty('--ty', (Math.sin(a) * dist).toFixed(1) + 'px');
      sparks.appendChild(s);
    }
  }

  function syncCard() {
    if (card) {
      card.dataset.amount = String(state.amount);
      card.dataset.description = [state.exp, MAT_NAMES[state.mat], state.delivery].join(' · ');
    }
    document.body.setAttribute('data-mat', state.mat);
    if (cardTo) cardTo.textContent = state.to || 'Someone Special';
    if (cardExp) cardExp.textContent = state.exp;
    if (backMsg) backMsg.textContent = `“${state.note}”`;
    if (backFrom) backFrom.textContent = state.from ? `— ${state.from}` : 'Perfect Place Studio';
    if (envTo) envTo.textContent = `For ${state.to || 'Someone Special'}`;
    if (envVal) envVal.textContent = '$' + state.amount.toLocaleString('en-US');

    // Update 5-step storyboard recap strip
    const vals = [
      state.to || '—',
      '$' + state.amount,
      MAT_NAMES[state.mat],
      state.note ? 'Engraved' : '—',
      state.step === 5 ? state.delivery : '—'
    ];
    recaps.forEach((el, i) => {
      el.classList.toggle('is-cur', i + 1 === state.step);
      const st = el.querySelector('strong');
      if (st) st.textContent = vals[i];
    });
  }

  function setStep(n) {
    state.step = Math.max(0, Math.min(5, n));
    panes.forEach((p) => p.classList.toggle('is-on', parseInt(p.getAttribute('data-step'), 10) === state.step));
    if (prog) prog.style.width = ((state.step / 5) * 100) + '%';
    if (stepTxt) stepTxt.textContent = state.step === 0 ? 'Gift Atelier' : `Step ${state.step} of 5`;

    // Auto-flip card on Step 4 (Personal Note)
    state.flipped = state.step === 4;
    if (card) {
      card.classList.toggle('is-flipped', state.flipped);
      card.classList.remove('is-tucked');
    }

    // Reset or trigger 4-stage 3D Envelope Packaging Finale on Step 5
    if (env) {
      env.classList.remove('is-visible', 'is-closed', 'is-sealed');
      if (state.step === 5) {
        setTimeout(() => card?.classList.add('is-tucked'), 120);
        setTimeout(() => env.classList.add('is-visible'), 360);
        setTimeout(() => env.classList.add('is-closed'), 780);
        setTimeout(() => {
          env.classList.add('is-sealed');
          burstSparks();
        }, 1220);
      }
    }
    syncCard();
  }

  // Pointer 3D tilt + radial glare
  if (stage && card && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    stage.addEventListener('mousemove', (e) => {
      if (state.flipped || state.step === 5) return;
      const r = stage.getBoundingClientRect();
      const nx = ((e.clientX - r.left) / r.width - 0.5) * 2;
      const ny = ((e.clientY - r.top) / r.height - 0.5) * 2;
      card.style.transform = `rotateY(${(nx * 9).toFixed(2)}deg) rotateX(${(-ny * 7).toFixed(2)}deg)`;
      const sx = (((e.clientX - r.left) / r.width) * 100).toFixed(1) + '%';
      const sy = (((e.clientY - r.top) / r.height) * 100).toFixed(1) + '%';
      card.style.setProperty('--sx', sx);
      card.style.setProperty('--sy', sy);
    }, { passive: true });
    stage.addEventListener('mouseleave', () => {
      if (!state.flipped) card.style.transform = '';
    });
  }

  // Flip button
  document.getElementById('gaFlipBtn')?.addEventListener('click', () => {
    if (state.step === 5) return;
    state.flipped = !state.flipped;
    card?.classList.toggle('is-flipped', state.flipped);
  });

  // Navigation buttons
  document.querySelectorAll('[data-go]').forEach((b) => {
    b.addEventListener('click', () => setStep(parseInt(b.getAttribute('data-go'), 10)));
  });

  // Step 1: Recipient input & quick chips
  const toInput = document.getElementById('gaToInput');
  toInput?.addEventListener('input', () => { state.to = toInput.value.trim() || 'Someone Special'; syncCard(); });
  document.querySelectorAll('[data-to-chip]').forEach((c) => c.addEventListener('click', () => {
    state.to = c.getAttribute('data-to-chip');
    if (toInput) toInput.value = state.to;
    syncCard();
  }));

  // Step 2: Value & Experience chips
  const valInput = document.getElementById('gaValInput');
  document.querySelectorAll('[data-val-chip]').forEach((c) => c.addEventListener('click', () => {
    document.querySelectorAll('[data-val-chip]').forEach((x) => x.classList.remove('is-on'));
    c.classList.add('is-on');
    state.amount = parseInt(c.getAttribute('data-val-chip'), 10) || 250;
    state.exp = c.getAttribute('data-exp-label') || 'Custom Studio Credit';
    if (valInput) valInput.value = state.amount;
    animateAmount(state.amount);
    syncCard();
  }));
  valInput?.addEventListener('input', () => {
    const v = Math.max(25, Math.min(5000, parseInt(valInput.value, 10) || 50));
    state.amount = v;
    state.exp = 'Custom Studio Credit';
    animateAmount(v);
    syncCard();
  });

  // Step 3: Material Swatches
  document.querySelectorAll('[data-mat-pick]').forEach((m) => m.addEventListener('click', () => {
    document.querySelectorAll('[data-mat-pick]').forEach((x) => x.classList.remove('is-on'));
    m.classList.add('is-on');
    state.mat = m.getAttribute('data-mat-pick');
    syncCard();
    triggerSweep();
  }));

  // Step 4: Note & Sender
  const noteInput = document.getElementById('gaNoteInput');
  const fromInput = document.getElementById('gaFromInput');
  noteInput?.addEventListener('input', () => { state.note = noteInput.value.trim() || 'Wishing you effortless mornings & pure self-care.'; syncCard(); });
  fromInput?.addEventListener('input', () => { state.from = fromInput.value.trim(); syncCard(); });
  document.querySelectorAll('[data-note-chip]').forEach((c) => c.addEventListener('click', () => {
    state.note = c.getAttribute('data-note-chip');
    if (noteInput) noteInput.value = state.note;
    syncCard();
  }));

  // Step 5: Delivery choice
  document.querySelectorAll('[data-deliv]').forEach((c) => c.addEventListener('click', () => {
    document.querySelectorAll('[data-deliv]').forEach((x) => x.classList.remove('is-on'));
    c.classList.add('is-on');
    state.delivery = c.getAttribute('data-deliv');
    syncCard();
  }));

  setStep(0);
})();
