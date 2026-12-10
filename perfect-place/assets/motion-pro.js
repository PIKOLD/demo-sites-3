/* Perfect Place Studio — V2 Luxury Motion, 3D Stage, Hardware Hotspots & Expanding Panels */
(function () {
  'use strict';

  const REDUCED = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const FINE_PTR = window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  /* 1. Scroll progress hairline + gentle editorial reveal */
  function initScrollChoreography() {
    const line = document.getElementById('scrollLine');
    if (line) {
      const update = () => {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        const pct = max > 0 ? Math.min(100, (window.scrollY / max) * 100) : 0;
        line.style.width = pct.toFixed(2) + '%';
      };
      window.addEventListener('scroll', update, { passive: true });
      update();
    }

    const els = document.querySelectorAll('[data-reveal]');
    if (!els.length) return;
    if (REDUCED || !('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('is-in'));
      return;
    }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) {
          en.target.classList.add('is-in');
          io.unobserve(en.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });
    els.forEach((el) => io.observe(el));
  }

  /* 2. Hero 3D Interactive Stage + Editorial Service Deck */
  function initHeroV2() {
    const stage = document.getElementById('edStage');
    const deck = document.getElementById('edDeck');
    if (!stage || !deck) return;

    const imgs = Array.from(stage.querySelectorAll('.ed-stage__img'));
    const pill = document.getElementById('edPill');
    const capTitle = document.getElementById('edCapTitle');
    const capSub = document.getElementById('edCapSub');
    const capBadge = document.getElementById('edCapBadge');
    const btns = Array.from(deck.querySelectorAll('button'));

    function select(i) {
      btns.forEach((b, idx) => {
        const on = idx === i;
        b.classList.toggle('is-on', on);
        b.setAttribute('aria-pressed', String(on));
      });
      imgs.forEach((im, idx) => im.classList.toggle('is-on', idx === i));
      const b = btns[i];
      if (!b) return;
      if (pill) pill.innerHTML = `<i></i>${b.dataset.pill || ''}`;
      if (capTitle) capTitle.textContent = b.dataset.title || '';
      if (capSub) capSub.textContent = b.dataset.sub || '';
      if (capBadge) capBadge.textContent = b.dataset.badge || '';
    }

    btns.forEach((b, i) => {
      b.addEventListener('click', () => select(i));
      if (FINE_PTR) b.addEventListener('mouseenter', () => select(i));
    });

    if (FINE_PTR && !REDUCED) {
      stage.addEventListener('pointermove', (e) => {
        const r = stage.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width;
        const py = (e.clientY - r.top) / r.height;
        stage.style.transform = `rotateY(${((px - 0.5) * 6).toFixed(2)}deg) rotateX(${(-(py - 0.5) * 4.5).toFixed(2)}deg)`;
        stage.style.setProperty('--mx', (px * 100).toFixed(1) + '%');
        stage.style.setProperty('--my', (py * 100).toFixed(1) + '%');
      });
      stage.addEventListener('pointerleave', () => {
        stage.style.transform = 'rotateY(0deg) rotateX(0deg)';
      });
    }
  }

  /* 3. MED808 Max 1200W Hardware Hotspot Inspector */
  const HW_DATA = [
    {
      metric: '1200W',
      title: 'MED808 Max Diode Energy',
      desc: 'FDA-cleared 808nm diode technology delivers calibrated pulse energy directly to active hair follicles across light-to-deep skin tones without damaging surrounding tissue.',
      s1k: 'System', s1v: 'MED808 Max 1200W',
      s2k: 'Clearance', s2v: 'FDA-Cleared Diode'
    },
    {
      metric: 'Cool Tip',
      title: 'Integrated Contact Cooling',
      desc: 'Continuous sapphire-style tip cooling numbs the skin surface milliseconds before each pulse, making Brazilian, underarm, and men’s back sessions calm and comfortable.',
      s1k: 'Comfort', s1v: 'Active surface cooling',
      s2k: 'Session Time', s2v: '15–65 min per zone'
    },
    {
      metric: 'MD Led',
      title: 'Medical Director Oversight',
      desc: 'Every laser protocol is performed by certified specialist Sviatlana Bukouskaya (medical background) under Medical Director supervision—never an uncalibrated salon rush.',
      s1k: 'Specialist', s1v: 'Sviatlana Bukouskaya',
      s2k: 'Men’s Consult', s2v: '$0 Consult + Test Patch'
    },
    {
      metric: '20% Off',
      title: '6 & 8-Session Course Economics',
      desc: 'Hair grows in staggered cycles. Women’s 6-session packages (from $216) and Men’s 8-session courses (from $313.60) lock in 20% savings plus Afterpay, Affirm, or Klarna eligibility.',
      s1k: 'Women’s Full Body', s1v: 'Save $486 on 6-Pkg',
      s2k: 'Men’s Full Torso', s2v: 'Save $638.40 on 8-Pkg'
    }
  ];

  function initHotspots() {
    const pins = Array.from(document.querySelectorAll('[data-hs]'));
    const navs = Array.from(document.querySelectorAll('[data-hnav]'));
    const metricEl = document.getElementById('hwMetric');
    const titleEl = document.getElementById('hwTitle');
    const descEl = document.getElementById('hwDesc');
    const s1k = document.getElementById('hwS1k');
    const s1v = document.getElementById('hwS1v');
    const s2k = document.getElementById('hwS2k');
    const s2v = document.getElementById('hwS2v');
    if (!pins.length || !metricEl) return;

    function activate(i) {
      const d = HW_DATA[i] || HW_DATA[0];
      pins.forEach((p, idx) => {
        p.classList.toggle('is-on', idx === i);
        p.setAttribute('aria-pressed', String(idx === i));
      });
      navs.forEach((n, idx) => {
        n.classList.toggle('is-on', idx === i);
        n.setAttribute('aria-pressed', String(idx === i));
      });
      metricEl.textContent = d.metric;
      titleEl.textContent = d.title;
      descEl.textContent = d.desc;
      if (s1k) s1k.textContent = d.s1k;
      if (s1v) s1v.textContent = d.s1v;
      if (s2k) s2k.textContent = d.s2k;
      if (s2v) s2v.textContent = d.s2v;
    }

    pins.forEach((p, i) => p.addEventListener('click', () => activate(i)));
    navs.forEach((n, i) => n.addEventListener('click', () => activate(i)));
  }

  /* 4. Expanding Luxury Fashion Panels */
  function initExpandingPanels() {
    const panels = Array.from(document.querySelectorAll('.exp-panel'));
    if (!panels.length) return;
    panels.forEach((panel, i) => {
      const open = () => {
        panels.forEach((p, idx) => {
          const on = idx === i;
          p.classList.toggle('is-on', on);
          p.setAttribute('aria-expanded', String(on));
        });
      };
      panel.addEventListener('click', open);
      if (FINE_PTR) panel.addEventListener('mouseenter', open);
    });
  }

  /* 5. Specular Foil Glare on 3D Gift Cards */
  function initGiftSheen() {
    if (!FINE_PTR || REDUCED) return;
    const tilt = document.getElementById('homeGiftTilt') || document.getElementById('atelierTilt');
    if (!tilt) return;
    tilt.addEventListener('pointermove', (e) => {
      const r = tilt.getBoundingClientRect();
      const x = ((e.clientX - r.left) / r.width) * 100;
      const y = ((e.clientY - r.top) / r.height) * 100;
      tilt.querySelectorAll('.gface__shine').forEach((s) => {
        s.style.setProperty('--sx', x.toFixed(1) + '%');
        s.style.setProperty('--sy', y.toFixed(1) + '%');
      });
    });
  }

  /* 6. Sync Savings Meter Bar with Laser Builder totals */
  function initSavingsMeterSync() {
    const pkgEl = document.getElementById('laserPkgTotal');
    const regEl = document.getElementById('laserRegTotal');
    const pkgBar = document.getElementById('meterPkgBar');
    const pkgVal = document.getElementById('meterPkgVal');
    const regVal = document.getElementById('meterRegVal');
    if (!pkgEl || !pkgBar) return;

    const sync = () => {
      const pTxt = pkgEl.textContent || '$0';
      const rTxt = (regEl.textContent || '$0').split(' ')[0];
      const pNum = parseFloat(pTxt.replace(/[^0-9.]/g, '')) || 0;
      const rNum = parseFloat(rTxt.replace(/[^0-9.]/g, '')) || 0;
      if (pkgVal) pkgVal.textContent = pTxt;
      if (regVal) regVal.textContent = rTxt;
      pkgBar.style.width = rNum > 0 ? Math.max(12, Math.round((pNum / rNum) * 100)) + '%' : '0%';
    };

    const obs = new MutationObserver(sync);
    obs.observe(pkgEl, { childList: true, characterData: true, subtree: true });
    sync();
  }

  /* 0. Premium Mega Menu & Scroll Shadow */
  function initMegaMenu() {
    const nav = document.querySelector('header.nav');
    if (nav) {
      const onScroll = () => nav.classList.toggle('is-scrolled', window.scrollY > 12);
      window.addEventListener('scroll', onScroll, { passive: true });
      onScroll();
    }

    const trigger = document.getElementById('megaTrigger');
    const wrap = document.getElementById('megaWrap');
    const panel = document.getElementById('megaPanel');
    if (!trigger || !panel) return;

    let timer = null;
    const open = () => {
      clearTimeout(timer);
      panel.classList.add('is-open');
      panel.setAttribute('aria-hidden', 'false');
      if (wrap) wrap.classList.add('is-open');
      trigger.setAttribute('aria-expanded', 'true');
    };
    const close = (delay = 140) => {
      clearTimeout(timer);
      timer = setTimeout(() => {
        panel.classList.remove('is-open');
        panel.setAttribute('aria-hidden', 'true');
        if (wrap) wrap.classList.remove('is-open');
        trigger.setAttribute('aria-expanded', 'false');
      }, delay);
    };

    if (FINE_PTR) {
      if (wrap) {
        wrap.addEventListener('mouseenter', open);
        wrap.addEventListener('mouseleave', () => close(160));
      }
      panel.addEventListener('mouseenter', open);
      panel.addEventListener('mouseleave', () => close(160));
    }
    trigger.addEventListener('click', (e) => {
      e.preventDefault();
      if (panel.classList.contains('is-open')) close(0);
      else open();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') close(0);
    });
    document.addEventListener('click', (e) => {
      if (!panel.contains(e.target) && (!wrap || !wrap.contains(e.target))) close(0);
    });
  }

  /* 1B. Full-Bleed 3-Column Hero Goal Switcher (Laser vs PMU) */
  function initTriHero() {
    const btns = Array.from(document.querySelectorAll('[data-htri-mode]'));
    const photos = Array.from(document.querySelectorAll('.htri-photo'));
    const tag = document.getElementById('htriTag');
    const capT = document.getElementById('htriCapT');
    const capS = document.getElementById('htriCapS');
    const capBtn = document.getElementById('htriCapBtn');
    const railTitle = document.getElementById('htriRailTitle');
    const offersEl = document.getElementById('htriOffers');
    if (!btns.length || !offersEl) return;

    const DATA = {
      laser: {
        tag: 'FDA-Cleared · MED808 Max 1200W',
        capT: 'Integrated Contact Cooling',
        capS: 'Women’s 6-session & Men’s 8-session courses · 20% off',
        capBtnTxt: 'Open Laser Calculator',
        capBtnHref: 'laser.html#laser-builder',
        rail: 'Top Laser Courses (20% Off)',
        items: [
          ['Brazilian + Underarms (6-Pkg)', 'Save $216 vs single visits', '$864', 'laser.html#laser-builder'],
          ['Essential Package (6-Pkg)', 'Full Legs + Brazilian + Underarms · Save $384', '$1,536', 'laser.html#laser-builder'],
          ['Men’s Back + Shoulders (8-Pkg)', 'Save $398.40 · Free Consult + Patch ($0)', '$1,593.60', 'laser.html#laser-builder'],
          ['Underarms Single / 6-Pkg', '20 min · Cooled diode tip', '$66 / $317', 'laser.html#laser-builder']
        ]
      },
      pmu: {
        tag: 'Machine-Only · Zero Microblading',
        capT: 'Natural Healed Precision',
        capS: 'Custom brow & lip mapping approved by you · $0 Consult',
        capBtnTxt: 'Take PMU Matcher Quiz',
        capBtnHref: 'pmu.html#pmu-quiz',
        rail: 'Signature PMU & Bundles',
        items: [
          ['Nano Brows (Hair Strokes)', 'Gentle digital machine · 120 min', '$600', 'pmu.html'],
          ['Ombré Powder Brows', 'Airbrushed finish for all skin types · 90 min', '$500', 'pmu.html'],
          ['Lip Blush Enhancement', 'Sheer watercolor custom tint · 120 min', '$500', 'pmu.html'],
          ['Powder Brows + Lip Blush Duo', 'Save $150 vs booking separately', '$850', 'prices.html']
        ]
      }
    };

    function setMode(m) {
      const d = DATA[m] || DATA.laser;
      btns.forEach((b) => {
        const on = b.dataset.htriMode === m;
        b.classList.toggle('is-on', on);
        b.setAttribute('aria-pressed', String(on));
      });
      photos.forEach((p) => p.classList.toggle('is-on', p.dataset.htriPhoto === m));
      if (tag) tag.innerHTML = `<i></i>${d.tag}`;
      if (capT) capT.textContent = d.capT;
      if (capS) capS.textContent = d.capS;
      if (capBtn) { capBtn.textContent = d.capBtnTxt; capBtn.href = d.capBtnHref; }
      if (railTitle) railTitle.textContent = d.rail;
      offersEl.innerHTML = d.items.map((it) => `
        <a class="htri-offer" href="${it[3]}">
          <span><b>${it[0]}</b><small>${it[1]}</small></span>
          <em>${it[2]}</em>
        </a>`).join('');
    }

    btns.forEach((b) => b.addEventListener('click', () => setMode(b.dataset.htriMode)));
    setMode('laser');
  }

  document.addEventListener('DOMContentLoaded', () => {
    initMegaMenu();
    initTriHero();
    initScrollChoreography();
    initHeroV2();
    initHotspots();
    initExpandingPanels();
    initGiftSheen();
    initSavingsMeterSync();
  });
})();
