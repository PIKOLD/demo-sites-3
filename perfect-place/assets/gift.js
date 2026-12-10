/* Perfect Place Studio — 100vh 3D Jewelry Gift Atelier Logic */
(function () {
  'use strict';

  const REDUCED = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const FINE_PTR = window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  const state = {
    tab: 0,
    val: '$250',
    sub: 'Redeemable for Laser, PMU & Studio Care',
    mat: 'silk',
    matLabel: 'White Silk',
    to: '',
    from: '',
    msg: 'Time set aside just for you — calm care, natural beauty, and effortless mornings.',
    del: 'digital'
  };

  document.addEventListener('DOMContentLoaded', () => {
    const tabs = Array.from(document.querySelectorAll('[data-gtab]'));
    const panels = Array.from(document.querySelectorAll('[data-gpanel]'));
    const card3d = document.getElementById('gaCard3d');
    const tilt = document.getElementById('gaTilt');
    const sleeve = document.getElementById('gaSleeve');
    const faces = card3d ? Array.from(card3d.querySelectorAll('.gface')) : [];
    const flipBtn = document.getElementById('gaFlip');

    const cVal = document.getElementById('gaVal');
    const cSub = document.getElementById('gaSub');
    const cTo = document.getElementById('gaTo');
    const cMsg = document.getElementById('gaMsg');
    const cFrom = document.getElementById('gaFrom');
    const sumEl = document.getElementById('gaSum');
    const sleeveTitle = document.getElementById('gaSleeveTitle');
    const sleeveSub = document.getElementById('gaSleeveSub');

    function sync() {
      document.body.setAttribute('data-mat', state.mat);
      if (cVal) cVal.textContent = state.val;
      if (cSub) cSub.textContent = state.sub;
      if (cTo) cTo.textContent = state.to ? 'For ' + state.to : 'Perfect Place Guest';
      if (cMsg) cMsg.textContent = '“' + (state.msg || 'Wishing you calm care and effortless beauty.') + '”';
      if (cFrom) cFrom.textContent = state.from ? 'From ' + state.from : 'Perfect Place Studio';

      faces.forEach((f) => {
        f.classList.remove('gface--silk', 'gface--espresso', 'gface--burgundy', 'gface--champagne');
        f.classList.add('gface--' + state.mat);
      });

      if (sumEl) {
        sumEl.innerHTML = `<b>${state.val}</b> ${state.matLabel} · ${state.del === 'studio' ? 'Wax-Sealed Studio Envelope' : 'Instant GlossGenius Digital'}`;
      }
      if (sleeveTitle) {
        sleeveTitle.textContent = state.del === 'studio' ? 'Wax-Sealed Silk Envelope' : 'Instant Digital Certificate';
      }
      if (sleeveSub) {
        sleeveSub.textContent = state.del === 'studio'
          ? 'Pickup at 260 Knowles Ave, Unit 116 · Southampton, PA'
          : 'Delivered via official GlossGenius portal in seconds';
      }
    }

    function setTab(idx) {
      state.tab = idx;
      tabs.forEach((t, i) => t.classList.toggle('is-on', i === idx));
      panels.forEach((p, i) => p.classList.toggle('is-on', i === idx));
      if (card3d) {
        card3d.classList.toggle('is-flipped', idx === 2);
        card3d.classList.toggle('is-tucked', idx === 3);
      }
      if (sleeve) sleeve.classList.toggle('is-show', idx === 3);
      sync();
    }

    tabs.forEach((t, i) => t.addEventListener('click', () => setTab(i)));
    document.querySelectorAll('[data-gnext]').forEach((b) => {
      b.addEventListener('click', () => setTab((state.tab + 1) % 4));
    });

    document.querySelectorAll('[data-val]').forEach((b) => {
      b.addEventListener('click', () => {
        document.querySelectorAll('[data-val]').forEach((x) => x.classList.remove('is-on'));
        b.classList.add('is-on');
        state.val = b.dataset.val;
        state.sub = b.dataset.sub || 'Redeemable for Laser, PMU & Studio Care';
        sync();
      });
    });

    document.querySelectorAll('[data-mat-pick]').forEach((b) => {
      b.addEventListener('click', () => {
        document.querySelectorAll('[data-mat-pick]').forEach((x) => x.classList.remove('is-on'));
        b.classList.add('is-on');
        state.mat = b.dataset.matPick;
        state.matLabel = b.dataset.matName;
        sync();
      });
    });

    document.querySelectorAll('[data-del-pick]').forEach((b) => {
      b.addEventListener('click', () => {
        document.querySelectorAll('[data-del-pick]').forEach((x) => x.classList.remove('is-on'));
        b.classList.add('is-on');
        state.del = b.dataset.delPick;
        sync();
      });
    });

    const inpTo = document.getElementById('gaInpTo');
    const inpFrom = document.getElementById('gaInpFrom');
    const inpMsg = document.getElementById('gaInpMsg');
    if (inpTo) inpTo.addEventListener('input', () => { state.to = inpTo.value.trim(); sync(); });
    if (inpFrom) inpFrom.addEventListener('input', () => { state.from = inpFrom.value.trim(); sync(); });
    if (inpMsg) inpMsg.addEventListener('input', () => { state.msg = inpMsg.value.trim(); sync(); });

    if (flipBtn && card3d) {
      flipBtn.addEventListener('click', () => card3d.classList.toggle('is-flipped'));
    }

    if (tilt && FINE_PTR && !REDUCED) {
      tilt.addEventListener('pointermove', (e) => {
        const r = tilt.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width;
        const py = (e.clientY - r.top) / r.height;
        tilt.style.transform = `rotateY(${((px - 0.5) * 20).toFixed(1)}deg) rotateX(${(-(py - 0.5) * 14).toFixed(1)}deg)`;
        tilt.querySelectorAll('.gface__shine').forEach((s) => {
          s.style.setProperty('--sx', (px * 100).toFixed(1) + '%');
          s.style.setProperty('--sy', (py * 100).toFixed(1) + '%');
        });
      });
      tilt.addEventListener('pointerleave', () => {
        tilt.style.transform = 'rotateY(0deg) rotateX(0deg)';
      });
    }

    setTab(0);
  });
})();
