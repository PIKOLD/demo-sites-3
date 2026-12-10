/* Perfect Place Studio — 6-Step 3D Gift Atelier Logic */
(function () {
  'use strict';

  const REDUCED = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const FINE_PTR = window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  const state = {
    step: 1,
    to: '',
    kind: 'amount',
    valueLabel: '$250',
    valueSub: 'Redeemable for Laser, PMU & Studio Care',
    finish: 'silk',
    finishLabel: 'White Silk',
    msg: 'Time set aside just for you — calm care, natural beauty, and effortless mornings.',
    from: '',
    delivery: 'digital',
    deliveryLabel: 'Instant Digital Card (GlossGenius)'
  };

  const CATALOG = {
    amount: [
      { v: '$50', s: 'Studio credit · lashes, brows, or sugaring' },
      { v: '$100', s: 'Covers PMU touch-up or laser zone visit' },
      { v: '$250', s: 'Most popular · laser visits or beauty trio' },
      { v: '$500', s: 'Covers Ombré Powder Brows or Lip Blush' }
    ],
    pmu: [
      { v: 'Ombré Powder Brows · $500', s: 'Soft airbrushed shading · 90 min (by Iryna)' },
      { v: 'Nano Brows · $600', s: 'Ultra-fine machine hair strokes · 120 min' },
      { v: 'Lip Blush · $500', s: 'Natural watercolor lip enhancement · 120 min' },
      { v: 'Lash Lift + Brow Lamination · $195', s: '90-min natural lift & brow styling bundle' },
      { v: 'Personal Makeup Lesson · $300', s: '2-hour 1-on-1 mastery session with Maria' }
    ],
    laser: [
      { v: 'Underarms 6-Pkg · $317', s: 'Women’s MED808 Max diode course (Save $79)' },
      { v: 'Brazilian + Underarms 6-Pkg · $864', s: 'Women’s most booked duo course (Save $216)' },
      { v: 'Essential 6-Pkg · $1,536', s: 'Full Legs + Brazilian + Underarms (Save $384)' },
      { v: "Men's Back + Shoulders 8-Pkg · $1,593.60", s: "Men’s 8-session diode course (Save $398.40)" }
    ]
  };

  const scenes = Array.from(document.querySelectorAll('.gscene'));
  const prog = document.getElementById('gProg');
  const stepLbl = document.getElementById('gStepLbl');
  const card3d = document.getElementById('atelierCard3d');
  const tilt = document.getElementById('atelierTilt');
  const faces = card3d ? Array.from(card3d.querySelectorAll('.gface')) : [];
  const envEl = document.getElementById('atelierEnv');
  const envText = document.getElementById('atelierEnvText');

  const cardTo = document.getElementById('cTo');
  const cardVal = document.getElementById('cVal');
  const cardSub = document.getElementById('cSub');
  const cardMsg = document.getElementById('cMsg');
  const cardFrom = document.getElementById('cFrom');
  const flipBtn = document.getElementById('atelierFlip');

  function syncCard() {
    if (cardTo) cardTo.textContent = state.to ? 'For ' + state.to : 'Perfect Place Guest';
    if (cardVal) cardVal.textContent = state.valueLabel;
    if (cardSub) cardSub.textContent = state.valueSub;
    if (cardMsg) cardMsg.textContent = '“' + (state.msg || 'Wishing you calm care and effortless beauty.') + '”';
    if (cardFrom) cardFrom.textContent = state.from ? 'From ' + state.from : 'Perfect Place Studio';

    faces.forEach((f) => {
      f.classList.remove('gface--silk', 'gface--espresso', 'gface--burgundy', 'gface--champagne');
      f.classList.add('gface--' + state.finish);
    });

    const map = {
      1: state.to || 'Guest',
      2: state.valueLabel,
      3: state.finishLabel,
      4: state.from || 'Custom note',
      5: state.delivery === 'digital' ? 'Digital' : 'Studio Seal'
    };
    document.querySelectorAll('#recapStrip li').forEach((li) => {
      const i = parseInt(li.getAttribute('data-ri'), 10);
      li.classList.toggle('is-cur', i === state.step);
      const b = li.querySelector('b');
      if (b) b.textContent = map[i] || '—';
    });

    if (envEl) {
      envEl.classList.toggle('is-active', state.step >= 5);
    }
    if (envText) {
      envText.textContent = state.delivery === 'studio'
        ? 'White silk envelope sealed with burgundy & gold wax — pickup at 260 Knowles Ave, Unit 116'
        : 'Instant digital certificate delivered via GlossGenius — redeemable immediately';
    }

    const recapDl = document.getElementById('finalRecap');
    if (recapDl) {
      recapDl.innerHTML = `
        <dt>Recipient</dt><dd>${state.to || 'Open Guest Name'}</dd>
        <dt>Gift Selection</dt><dd>${state.valueLabel}</dd>
        <dt>Card Finish</dt><dd>${state.finishLabel} with Thin Gold Foil</dd>
        <dt>Personal Note</dt><dd>${state.msg.slice(0, 72)}${state.msg.length > 72 ? '…' : ''}</dd>
        <dt>Delivery</dt><dd>${state.deliveryLabel}</dd>`;
    }
  }

  function goStep(n) {
    state.step = Math.max(1, Math.min(6, n));
    scenes.forEach((sc) => {
      sc.classList.toggle('is-active', parseInt(sc.getAttribute('data-step'), 10) === state.step);
    });
    if (prog) prog.style.width = ((state.step / 6) * 100) + '%';
    if (stepLbl) stepLbl.textContent = `Step 0${state.step} / 06`;
    if (card3d) {
      card3d.classList.toggle('is-flipped', state.step === 4);
      card3d.classList.toggle('is-sealed', state.step === 6 && state.delivery === 'studio');
    }
    if (flipBtn) {
      flipBtn.textContent = (card3d && card3d.classList.contains('is-flipped')) ? 'Show Front' : 'Flip Card 3D';
    }
    syncCard();
  }

  function renderValueOpts() {
    const box = document.getElementById('valueOpts');
    if (!box) return;
    const list = CATALOG[state.kind] || CATALOG.amount;
    box.innerHTML = list.map((item) => `
      <button type="button" class="g-opt" data-val="${item.v}" data-sub="${item.s}" aria-pressed="${state.valueLabel === item.v}">
        <span><b>${item.v}</b><span>${item.s}</span></span>
        <em>Select</em>
      </button>`).join('');
    box.querySelectorAll('.g-opt').forEach((b) => {
      b.addEventListener('click', () => {
        state.valueLabel = b.getAttribute('data-val');
        state.valueSub = b.getAttribute('data-sub');
        renderValueOpts();
        syncCard();
      });
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    const toInput = document.getElementById('inpTo');
    if (toInput) {
      toInput.addEventListener('input', () => {
        state.to = toInput.value.trim();
        syncCard();
      });
    }
    document.querySelectorAll('[data-qto]').forEach((b) => {
      b.addEventListener('click', () => {
        state.to = b.getAttribute('data-qto');
        if (toInput) toInput.value = state.to;
        syncCard();
      });
    });

    document.querySelectorAll('[data-vkind]').forEach((b) => {
      b.addEventListener('click', () => {
        state.kind = b.getAttribute('data-vkind');
        document.querySelectorAll('[data-vkind]').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
        const first = CATALOG[state.kind][0];
        state.valueLabel = first.v;
        state.valueSub = first.s;
        renderValueOpts();
        syncCard();
      });
    });

    const customAmt = document.getElementById('inpCustomAmt');
    if (customAmt) {
      customAmt.addEventListener('input', () => {
        const num = customAmt.value.replace(/[^0-9]/g, '');
        if (num) {
          state.valueLabel = '$' + parseInt(num, 10).toLocaleString('en-US');
          state.valueSub = 'Custom Perfect Place Studio Gift Amount';
          syncCard();
        }
      });
    }

    document.querySelectorAll('[data-mat]').forEach((b) => {
      b.addEventListener('click', () => {
        state.finish = b.getAttribute('data-mat');
        state.finishLabel = b.getAttribute('data-mat-lbl');
        document.querySelectorAll('[data-mat]').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
        syncCard();
      });
    });

    const msgInput = document.getElementById('inpMsg');
    const fromInput = document.getElementById('inpFrom');
    if (msgInput) {
      msgInput.addEventListener('input', () => {
        state.msg = msgInput.value.trim();
        syncCard();
      });
    }
    if (fromInput) {
      fromInput.addEventListener('input', () => {
        state.from = fromInput.value.trim();
        syncCard();
      });
    }
    document.querySelectorAll('[data-qmsg]').forEach((b) => {
      b.addEventListener('click', () => {
        state.msg = b.textContent.trim();
        if (msgInput) msgInput.value = state.msg;
        syncCard();
      });
    });

    document.querySelectorAll('[data-del]').forEach((b) => {
      b.addEventListener('click', () => {
        state.delivery = b.getAttribute('data-del');
        state.deliveryLabel = b.getAttribute('data-del-lbl');
        document.querySelectorAll('[data-del]').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
        syncCard();
      });
    });

    document.querySelectorAll('[data-next]').forEach((b) => b.addEventListener('click', () => goStep(state.step + 1)));
    document.querySelectorAll('[data-prev]').forEach((b) => b.addEventListener('click', () => goStep(state.step - 1)));

    if (flipBtn && card3d) {
      flipBtn.addEventListener('click', () => {
        card3d.classList.toggle('is-flipped');
        flipBtn.textContent = card3d.classList.contains('is-flipped') ? 'Show Front' : 'Flip Card 3D';
      });
    }

    if (tilt && FINE_PTR && !REDUCED) {
      tilt.addEventListener('pointermove', (e) => {
        const r = tilt.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        tilt.style.transform = `rotateY(${(x * 18).toFixed(1)}deg) rotateX(${(-y * 12).toFixed(1)}deg)`;
      });
      tilt.addEventListener('pointerleave', () => {
        tilt.style.transform = 'rotateY(0deg) rotateX(0deg)';
      });
    }

    const reserveBtn = document.getElementById('reserveEnvBtn');
    const reserveStatus = document.getElementById('reserveStatus');
    if (reserveBtn && reserveStatus) {
      reserveBtn.addEventListener('click', () => {
        const ref = 'PP-GIFT-' + Math.floor(1000 + Math.random() * 9000);
        reserveStatus.hidden = false;
        reserveStatus.innerHTML = `<b>Gift Design Saved (${ref})</b><br>For live instant payment and digital delivery, continue directly on <a href="https://perfectplacestudio.glossgenius.com/shop/gift-cards" target="_blank" rel="noopener" style="color:var(--accent);text-decoration:underline">GlossGenius Gift Cards</a>, or call <a href="tel:+14452147232" style="color:var(--accent)">(445) 214-7232</a> for wax-sealed studio envelope pickup.`;
      });
    }

    renderValueOpts();
    goStep(1);
  });
})();
