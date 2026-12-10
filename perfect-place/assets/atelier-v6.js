/* ==========================================================================
   PERFECT PLACE STUDIO — FLAGSHIP v6 INTERACTIVE ENGINE
   Pure vanilla ES6 · Zero external CDN dependencies · 100% real studio data
   ========================================================================== */
(function () {
  'use strict';

  const REDUCED = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const FINE_PTR = window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  /* ========================================================================
     1. FLOATING EDITORIAL HEADER, SCROLL PROGRESS & CHAPTER TELEMETRY
     ======================================================================== */
  function initHeader() {
    const header = document.getElementById('v6Header');
    const progress = document.getElementById('v6Progress');
    const telIdx = document.getElementById('v6TelIdx');
    const telName = document.getElementById('v6TelName');

    const onScroll = () => {
      const y = window.scrollY || window.pageYOffset || 0;
      if (header) header.classList.toggle('is-scrolled', y > 24);
      if (progress) {
        const docH = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        progress.style.width = Math.min(100, Math.max(0, (y / docH) * 100)).toFixed(2) + '%';
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    // Live chapter telemetry on homepage
    const chapters = document.querySelectorAll('[data-chapter]');
    if (chapters.length && telIdx && telName && 'IntersectionObserver' in window) {
      const io = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = entry.target.getAttribute('data-chapter-idx') || '01';
            const label = entry.target.getAttribute('data-chapter') || 'ATELIER';
            telIdx.textContent = idx;
            telName.textContent = label;
          }
        });
      }, { rootMargin: '-38% 0px -48% 0px', threshold: 0 });
      chapters.forEach((el) => io.observe(el));
    }
  }

  /* ========================================================================
     2. FULL-SCREEN ATELIER CURTAIN MENU + LIVE PHOTOGRAPHIC MORPH
     ======================================================================== */
  function initCurtainMenu() {
    const header = document.getElementById('v6Header');
    const btn = document.getElementById('v6MenuBtn');
    const btnText = document.getElementById('v6MenuLabel');
    const curtain = document.getElementById('v6Curtain');
    if (!btn || !curtain) return;

    const list = curtain.querySelector('.v6-curtain__list');
    const links = curtain.querySelectorAll('.v6-curtain__link');
    const plates = curtain.querySelectorAll('.v6-curtain__plate');
    const capTitle = document.getElementById('v6CurtainCapTitle');
    const capSub = document.getElementById('v6CurtainCapSub');

    const showPlate = (key, title, sub) => {
      plates.forEach((img) => {
        img.classList.toggle('is-shown', img.getAttribute('data-plate') === key);
      });
      if (capTitle && title) capTitle.textContent = title;
      if (capSub && sub) capSub.textContent = sub;
    };

    const setOpen = (open) => {
      curtain.classList.toggle('is-open', open);
      curtain.setAttribute('aria-hidden', open ? 'false' : 'true');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      if (btnText) btnText.textContent = open ? 'CLOSE' : 'MENU';
      if (header) header.classList.toggle('is-curtain-open', open);
      document.body.classList.toggle('menu-open', open);
    };

    btn.addEventListener('click', () => {
      setOpen(!curtain.classList.contains('is-open'));
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && curtain.classList.contains('is-open')) {
        setOpen(false);
        btn.focus();
      }
    });

    if (list) {
      links.forEach((link) => {
        const activate = () => {
          list.classList.add('has-hover');
          links.forEach((l) => l.classList.toggle('is-active', l === link));
          showPlate(
            link.getAttribute('data-plate'),
            link.getAttribute('data-cap-title'),
            link.getAttribute('data-cap-sub')
          );
        };
        link.addEventListener('mouseenter', activate);
        link.addEventListener('focus', activate);
        link.addEventListener('click', () => setOpen(false));
      });
      list.addEventListener('mouseleave', () => {
        list.classList.remove('has-hover');
        links.forEach((l) => l.classList.remove('is-active'));
      });
    }
  }

  /* ========================================================================
     3. HERO OPTICAL APERTURE: PLATE SWITCHER + 808NM REFRACTION CANVAS
     ======================================================================== */
  function initHeroAperture() {
    const right = document.getElementById('v6HeroAperture');
    const plates = document.querySelectorAll('.v6-hero__plate');
    const tabs = document.querySelectorAll('.v6-plate-tab');

    if (plates.length && tabs.length) {
      let idx = 0;
      let timer = null;

      const setPlate = (n) => {
        idx = n % plates.length;
        plates.forEach((p, i) => p.classList.toggle('is-active', i === idx));
        tabs.forEach((t, i) => {
          t.classList.toggle('is-active', i === idx);
          t.setAttribute('aria-selected', i === idx ? 'true' : 'false');
        });
      };

      tabs.forEach((tab, i) => {
        tab.addEventListener('click', () => {
          setPlate(i);
          if (timer) clearInterval(timer);
        });
      });

      if (!REDUCED) {
        timer = setInterval(() => setPlate(idx + 1), 5600);
        if (right) {
          right.addEventListener('mouseenter', () => { if (timer) clearInterval(timer); });
        }
      }
    }

    // Whisper-delicate 808nm Optical Light Refraction Canvas
    const canvas = document.getElementById('v6OpticalCanvas');
    if (!canvas || REDUCED) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let w = 0, h = 0, raf = 0, running = true;
    let mx = 0.55, my = 0.42, tx = 0.55, ty = 0.42;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      w = Math.max(1, rect.width);
      h = Math.max(1, rect.height);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize, { passive: true });

    if (right) {
      right.addEventListener('mousemove', (e) => {
        const r = right.getBoundingClientRect();
        tx = (e.clientX - r.left) / Math.max(1, r.width);
        ty = (e.clientY - r.top) / Math.max(1, r.height);
      }, { passive: true });
    }

    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver((entries) => {
        running = entries[0].isIntersecting;
      }, { threshold: 0.02 });
      io.observe(canvas);
    }

    let t = 0;
    const draw = () => {
      raf = requestAnimationFrame(draw);
      if (!running) return;
      t += 0.008;
      mx += (tx - mx) * 0.045;
      my += (ty - my) * 0.045;

      ctx.clearRect(0, 0, w, h);

      // Specular champagne-gold optical lens glow
      const gx = (mx * 0.65 + 0.18 + Math.sin(t) * 0.05) * w;
      const gy = (my * 0.65 + 0.16 + Math.cos(t * 0.85) * 0.05) * h;
      const rad = Math.max(w, h) * 0.52;
      const g1 = ctx.createRadialGradient(gx, gy, 0, gx, gy, rad);
      g1.addColorStop(0, 'rgba(194, 160, 85, 0.22)');
      g1.addColorStop(0.38, 'rgba(255, 250, 240, 0.08)');
      g1.addColorStop(1, 'rgba(194, 160, 85, 0)');
      ctx.fillStyle = g1;
      ctx.fillRect(0, 0, w, h);

      // Subtle diagonal optical caustic ribbon
      ctx.save();
      ctx.translate(w * (0.25 + Math.sin(t * 0.6) * 0.12), h * 0.5);
      ctx.rotate(-0.42 + (mx - 0.5) * 0.12);
      const g2 = ctx.createLinearGradient(-w * 0.35, 0, w * 0.35, 0);
      g2.addColorStop(0, 'rgba(255,255,255,0)');
      g2.addColorStop(0.5, 'rgba(255,248,232,0.11)');
      g2.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = g2;
      ctx.fillRect(-w * 0.35, -h, w * 0.7, h * 2);
      ctx.restore();
    };
    draw();
  }

  /* ========================================================================
     4. SCREEN 3 — 808NM CLINICAL PRECISION TABS & CALIBRATION LINE
     ======================================================================== */
  function initClinicalTabs() {
    const tabs = document.querySelectorAll('.v6-ctab');
    const imgs = document.querySelectorAll('.v6-clinical__img');
    const dot = document.getElementById('v6CalibDot');
    const badge = document.getElementById('v6ClinicalBadge');
    if (!tabs.length) return;

    const positions = ['18%', '52%', '84%'];
    tabs.forEach((tab, i) => {
      tab.addEventListener('click', () => {
        tabs.forEach((t, j) => {
          t.classList.toggle('is-active', j === i);
          t.setAttribute('aria-expanded', j === i ? 'true' : 'false');
        });
        imgs.forEach((im, j) => im.classList.toggle('is-active', j === i));
        if (dot) dot.style.left = positions[i] || '50%';
        if (badge) {
          const txt = tab.getAttribute('data-badge');
          if (txt) badge.innerHTML = txt;
        }
      });
    });
  }

  /* ========================================================================
     5. SCREEN 4 — PINNED HORIZONTAL LOOKBOOK + HAIRLINE BEFORE/AFTER VEIL
     ======================================================================== */
  function initLookbook() {
    const wrap = document.getElementById('v6LookbookWrap');
    const track = document.getElementById('v6LookbookTrack');
    const fill = document.getElementById('v6LookbookFill');
    const counter = document.getElementById('v6LookbookCounter');
    if (!wrap || !track) return;

    const update = () => {
      if (window.innerWidth < 1024) {
        track.style.transform = '';
        return;
      }
      const rect = wrap.getBoundingClientRect();
      const totalScroll = Math.max(1, wrap.offsetHeight - window.innerHeight);
      const scrolled = Math.min(totalScroll, Math.max(0, -rect.top));
      const p = scrolled / totalScroll;

      const maxX = Math.max(0, track.scrollWidth - window.innerWidth + 48);
      track.style.transform = `translate3d(${(-p * maxX).toFixed(1)}px, 0, 0)`;

      if (fill) fill.style.width = `${Math.max(12, p * 100).toFixed(1)}%`;
      if (counter) {
        const plateNum = Math.min(5, Math.max(1, Math.round(p * 4) + 1));
        counter.innerHTML = `<span>0${plateNum}</span> / 05`;
      }
    };

    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update, { passive: true });
    update();

    // Hairline Before/After Veil inside Plate 02
    const veil = document.getElementById('v6PowderVeil');
    if (veil) {
      const after = veil.querySelector('.v6-veil__after');
      const bar = veil.querySelector('.v6-veil__bar');
      let dragging = false;

      const setPos = (clientX) => {
        const r = veil.getBoundingClientRect();
        const pct = Math.min(92, Math.max(8, ((clientX - r.left) / Math.max(1, r.width)) * 100));
        if (after) after.style.clipPath = `inset(0 0 0 ${pct.toFixed(2)}%)`;
        if (bar) bar.style.left = `${pct.toFixed(2)}%`;
      };

      veil.addEventListener('pointerdown', (e) => {
        dragging = true;
        veil.setPointerCapture(e.pointerId);
        setPos(e.clientX);
      });
      veil.addEventListener('pointermove', (e) => {
        if (dragging) setPos(e.clientX);
      });
      veil.addEventListener('pointerup', () => { dragging = false; });
      veil.addEventListener('pointercancel', () => { dragging = false; });
    }
  }

  /* ========================================================================
     6. SCREEN 5 — SESSION & HEALING TIMELINE SCRUBBER (UX MODULE A)
     ======================================================================== */
  function initTimelineScrubber() {
    const root = document.getElementById('v6Timeline');
    if (!root) return;

    const DATA = {
      laser: [
        {
          step: '01', label: 'Session 1',
          title: 'First Shed & Zero Downtime',
          copy: 'After your first MED808 Max 1200W visit with Sviatlana Bukouskaya, treated hairs gently shed over 10–14 days. Integrated sapphire cooling keeps skin calm so you return to normal life the same afternoon.',
          img: 'ph/laser-device.webp', cap: 'MED808 MAX 1200W · CLINICAL SUITE',
          f1k: 'Comfort', f1v: 'Warm quick snap',
          f2k: 'Shedding', f2v: 'Days 10–14',
          f3k: 'Downtime', f3v: 'Zero · Same-day return'
        },
        {
          step: '02', label: 'Session 3',
          title: '50–65% Finer, Slower Regrowth',
          copy: 'By your third visit (spaced 4–6 weeks apart), razor bumps and ingrown hairs fade dramatically. Regrowth becomes noticeably sparser, softer, and slower between appointments.',
          img: 'ph/laser-back-01.webp', cap: 'MID-COURSE PROGRESS · WOMEN & MEN',
          f1k: 'Reduction', f1v: '50–65% visibly finer',
          f2k: 'Ingrowns', f2v: 'Visibly cleared',
          f3k: 'Interval', f3v: 'Every 4–6 weeks'
        },
        {
          step: '03', label: 'Sessions 6–8',
          title: 'Full Course Smoothness (20% Off)',
          copy: 'Women complete 6 sessions (men 8 sessions for denser follicles) to catch every active growth cycle. Booking a full package saves 20% immediately — plus Afterpay, Affirm & Klarna are available.',
          img: 'ph/studio-04.webp', cap: 'FULL COURSE COMPLETION · 20% SAVINGS',
          f1k: 'Women’s Course', f1v: '6 Sessions (-20%)',
          f2k: 'Men’s Course', f2v: '8 Sessions (-20%)',
          f3k: 'Men’s Entry', f3v: '$0 Consult + Patch'
        },
        {
          step: '04', label: 'Year 1+',
          title: 'Single Yearly Touch-Up',
          copy: 'Once your initial course is complete, most Southampton clients need only one brief maintenance visit per year — freeing hundreds of hours and thousands of dollars compared to waxing.',
          img: 'ph/studio-01.webp', cap: 'LONG-TERM MAINTENANCE · SOUTHAMPTON PA',
          f1k: 'Maintenance', f1v: '1 visit / year',
          f2k: 'Daily Shaving', f2v: 'Eliminated',
          f3k: 'Supervision', f3v: 'Medical Director'
        }
      ],
      pmu: [
        {
          step: '01', label: 'Day 1',
          title: 'Custom Mapping & Soft Placement',
          copy: 'Iryna Sakharova maps your natural bone structure before placing a single drop of pigment. Using gentle machine-only Nano or Ombré Powder technique (never a microblading blade), skin stays intact without scarring.',
          img: 'ph/pmu-nano-01.webp', cap: 'DAY 1 · MACHINE-ONLY NANO BROWS',
          f1k: 'Consultation', f1v: '$0 (30 Min)',
          f2k: 'Method', f2v: 'Machine-Only (No Blade)',
          f3k: 'Look Day 1', f3v: 'Crisp & 25% warmer'
        },
        {
          step: '02', label: 'Days 5–7',
          title: 'Whisper-Light Flaking Phase',
          copy: 'Because machine shading avoids deep cuts, healing is remarkably quiet — light dry micro-flaking rather than heavy scabs. Keep the area clean and let pigment settle naturally.',
          img: 'ph/pmu-powder-01.webp', cap: 'DAYS 5–7 · GENTLE SURFACE RENEWAL',
          f1k: 'Downtime', f1v: 'Social-ready',
          f2k: 'Aftercare', f2v: 'Simple clean routine',
          f3k: 'Tone Shift', f3v: 'Softening into skin'
        },
        {
          step: '03', label: 'Weeks 4–6',
          title: 'True Healed Bloom + $100 Touch-Up',
          copy: 'At 4–8 weeks, the true soft, airy shade blooms back to the surface. Your perfecting touch-up ($100, billed separately) locks in symmetry and longevity for years.',
          img: 'ph/pmu-lips-02.webp', cap: 'HEALED WEEK 6 · UNFILTERED STUDIO LIGHT',
          f1k: 'Perfecting Visit', f1v: '$100 (4–8 wks)',
          f2k: 'Finish', f2v: 'Soft, zero marker look',
          f3k: 'Old PMU Fix', f3v: 'Laser/Salt Removal'
        },
        {
          step: '04', label: 'Years 1–2',
          title: 'Graceful Fade, Zero Gray or Red',
          copy: 'Curated modern pigments fade softly and evenly over 18–24 months instead of turning harsh blue-gray or salmon. Returning clients receive 10–30% off annual color refreshes.',
          img: 'ph/pmu-eyes-02.webp', cap: 'LONG-TERM HEALED · COLOR REFRESH -10–30%',
          f1k: 'Longevity', f1v: '1.5–2+ years',
          f2k: 'Color Shift', f2v: 'Zero harsh gray/red',
          f3k: 'Refresh Perk', f3v: '10–30% Off Returning'
        }
      ]
    };

    let mode = 'laser';
    let idx = 0;

    const modeBtns = root.querySelectorAll('[data-tmode]');
    const stepBtns = root.querySelectorAll('[data-tstep]');
    const imgEl = document.getElementById('v6TlImg');
    const capEl = document.getElementById('v6TlCap');
    const titleEl = document.getElementById('v6TlTitle');
    const copyEl = document.getElementById('v6TlCopy');
    const f1k = document.getElementById('v6TlF1k'), f1v = document.getElementById('v6TlF1v');
    const f2k = document.getElementById('v6TlF2k'), f2v = document.getElementById('v6TlF2v');
    const f3k = document.getElementById('v6TlF3k'), f3v = document.getElementById('v6TlF3v');

    const render = () => {
      const list = DATA[mode];
      const item = list[idx] || list[0];

      modeBtns.forEach((b) => b.classList.toggle('is-active', b.getAttribute('data-tmode') === mode));
      stepBtns.forEach((b, i) => {
        b.classList.toggle('is-active', i === idx);
        const s = list[i];
        if (s) {
          b.querySelector('small').textContent = s.step;
          b.querySelector('strong').textContent = s.label;
        }
      });

      if (imgEl) imgEl.src = item.img;
      if (capEl) capEl.textContent = item.cap;
      if (titleEl) titleEl.textContent = item.title;
      if (copyEl) copyEl.textContent = item.copy;
      if (f1k) f1k.textContent = item.f1k;
      if (f1v) f1v.textContent = item.f1v;
      if (f2k) f2k.textContent = item.f2k;
      if (f2v) f2v.textContent = item.f2v;
      if (f3k) f3k.textContent = item.f3k;
      if (f3v) f3v.textContent = item.f3v;
    };

    modeBtns.forEach((b) => b.addEventListener('click', () => {
      mode = b.getAttribute('data-tmode');
      idx = 0;
      render();
    }));

    stepBtns.forEach((b, i) => b.addEventListener('click', () => {
      idx = i;
      render();
    }));

    render();
  }

  /* ========================================================================
     7. SCREEN 6 — 5-YEAR LASER VS WAXING REAL-COST COMPARATOR (UX MODULE B)
     ======================================================================== */
  function initCostComparator() {
    const btns = document.querySelectorAll('[data-zone-idx]');
    if (!btns.length) return;

    const ZONES = [
      { name: 'Underarms (Women’s 6-Session)', laser: 317, wax: 1800, hrs: '95+ hrs', split: '$79.25' },
      { name: 'Brazilian + Underarms (6-Session)', laser: 864, wax: 5400, hrs: '160+ hrs', split: '$216.00' },
      { name: 'Essential: Full Legs + Braz + UA (6-Session)', laser: 1536, wax: 8700, hrs: '240+ hrs', split: '$384.00' },
      { name: 'Men’s Full Back (8-Session)', laser: 1273.60, wax: 4800, hrs: '120+ hrs', split: '$318.40' },
      { name: 'Full Body Women (6-Session)', laser: 1944, wax: 11400, hrs: '320+ hrs', split: '$486.00' }
    ];

    const fmt = (n) => Number.isInteger(n) ? '$' + n.toLocaleString('en-US') : '$' + n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

    const zTitle = document.getElementById('v6CmpTitle');
    const waxVal = document.getElementById('v6CmpWaxVal');
    const lasVal = document.getElementById('v6CmpLasVal');
    const waxBar = document.getElementById('v6CmpWaxBar');
    const lasBar = document.getElementById('v6CmpLasBar');
    const saveEl = document.getElementById('v6CmpSave');
    const splitEl = document.getElementById('v6CmpSplit');
    const hrsEl = document.getElementById('v6CmpHrs');

    const select = (i) => {
      const z = ZONES[i] || ZONES[0];
      btns.forEach((b, j) => b.classList.toggle('is-active', j === i));
      if (zTitle) zTitle.textContent = z.name;
      if (waxVal) waxVal.textContent = fmt(z.wax);
      if (lasVal) lasVal.textContent = fmt(z.laser);
      if (waxBar) waxBar.style.width = '100%';
      if (lasBar) lasBar.style.width = Math.max(12, Math.round((z.laser / z.wax) * 100)) + '%';
      if (saveEl) saveEl.textContent = fmt(Math.round(z.wax - z.laser));
      if (splitEl) splitEl.textContent = z.split + ' × 4';
      if (hrsEl) hrsEl.textContent = z.hrs;
    };

    btns.forEach((b, i) => b.addEventListener('click', () => select(i)));
    select(1); // Default: Brazilian + Underarms ($864) — #1 most booked combo
  }

  /* ========================================================================
     8. KINETIC SCROLL-VELOCITY RIBBON
     ======================================================================== */
  function initKineticRibbon() {
    const track = document.getElementById('v6RibbonTrack');
    if (!track || REDUCED) return;

    const update = () => {
      const rect = track.getBoundingClientRect();
      if (rect.bottom < -100 || rect.top > window.innerHeight + 100) return;
      const offset = (window.scrollY * 0.16) % 640;
      track.style.transform = `translate3d(${-offset.toFixed(1)}px, 0, 0)`;
    };
    window.addEventListener('scroll', update, { passive: true });
    update();
  }

  /* ========================================================================
     9. CURATED GOOGLE VOICES SWITCHER + 3-FIELD FREE CONSULTATION FORM
     ======================================================================== */
  function initVoicesAndForm() {
    const REVIEWS = [
      {
        quote: '“Cleanest studio I have ever stepped into. Sviatlana made my laser sessions completely comfortable and explained every step. Worth every single penny.”',
        author: 'Anton L', meta: '5.0 ★ Google · Verified Laser Client'
      },
      {
        quote: '“Iryna is a true perfectionist. She spent real time mapping my brows before starting and the healed Powder Brows look like my own hair — soft, balanced, never harsh.”',
        author: 'Nouara Rahmani', meta: '5.0 ★ Google · Verified PMU Client'
      },
      {
        quote: '“After years of waxing, switching to the MED808 Max diode laser here changed my routine completely. Zero razor burn and real results after just a few visits.”',
        author: 'Elnura Bayramova', meta: '5.0 ★ Google · Verified Laser Client'
      },
      {
        quote: '“I was nervous about Lip Blush looking too bright, but Iryna matched my natural undertone effortlessly. Everyone asks what lip gloss I wear — it’s just healed skin.”',
        author: 'Nikki Bracey', meta: '5.0 ★ Google · Verified Lip Blush Client'
      },
      {
        quote: '“Hospital-grade cleanliness, warm European hospitality, and transparent pricing. No sales pressure at all — just honest guidance on what suits your face.”',
        author: 'Julitza Vasquez', meta: '5.0 ★ Google · Verified Studio Client'
      },
      {
        quote: '“Did the free men’s laser consultation and patch test first — painless and fast. Halfway through my 8-session back package and already blown away by the reduction.”',
        author: 'Grigoriy Karpenkopf', meta: '5.0 ★ Google · Verified Men’s Laser Client'
      }
    ];

    const qText = document.getElementById('v6QuoteText');
    const qAuthor = document.getElementById('v6QuoteAuthor');
    const prev = document.getElementById('v6QuotePrev');
    const next = document.getElementById('v6QuoteNext');

    if (qText && qAuthor && prev && next) {
      let qi = 0;
      const show = (n) => {
        qi = (n + REVIEWS.length) % REVIEWS.length;
        const r = REVIEWS[qi];
        qText.textContent = r.quote;
        qAuthor.innerHTML = `${r.author} <span>${r.meta} · 0${qi + 1} / 0${REVIEWS.length}</span>`;
      };
      prev.addEventListener('click', () => show(qi - 1));
      next.addEventListener('click', () => show(qi + 1));
      show(0);
    }

    const form = document.getElementById('v6ConsultForm');
    const note = document.getElementById('v6ConsultNote');
    if (form && note) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = (form.querySelector('[name="name"]')?.value || '').trim();
        const interest = form.querySelector('[name="interest"]')?.value || 'your visit';
        note.style.color = '#211917';
        note.innerHTML = `<strong>Thank you${name ? ', ' + name : ''}.</strong> Your free consultation request for <em>${interest}</em> is ready — on the live site this routes directly to Iryna &amp; Sviatlana. You can also book instantly online or call <a href="tel:+14452147232" style="text-decoration:underline">(445) 214-7232</a>.`;
        form.reset();
      });
    }
  }

  /* ========================================================================
     10. CUSTOM LUXURY OPTICAL CURSOR (DESKTOP POINTER: FINE ONLY)
     ======================================================================== */
  function initOpticalCursor() {
    if (!FINE_PTR || REDUCED) return;

    const dot = document.createElement('div');
    dot.className = 'v6-cursor-dot';
    const ring = document.createElement('div');
    ring.className = 'v6-cursor-ring';
    document.body.appendChild(dot);
    document.body.appendChild(ring);

    let mx = -100, my = -100, rx = -100, ry = -100;
    let active = false;

    window.addEventListener('mousemove', (e) => {
      mx = e.clientX;
      my = e.clientY;
      dot.style.left = mx + 'px';
      dot.style.top = my + 'px';
      if (!active) {
        active = true;
        rx = mx;
        ry = my;
        document.body.classList.add('has-cursor');
      }
    }, { passive: true });

    document.addEventListener('mouseleave', () => {
      active = false;
      document.body.classList.remove('has-cursor');
    });

    const tick = () => {
      rx += (mx - rx) * 0.16;
      ry += (my - ry) * 0.16;
      ring.style.left = rx.toFixed(1) + 'px';
      ring.style.top = ry.toFixed(1) + 'px';
      requestAnimationFrame(tick);
    };
    tick();

    document.addEventListener('mouseover', (e) => {
      const target = e.target.closest('[data-cursor]');
      if (target) {
        ring.classList.add('is-lens');
        ring.textContent = target.getAttribute('data-cursor') || 'VIEW';
      } else {
        ring.classList.remove('is-lens');
        ring.textContent = '';
      }
    });
  }

  /* ========================================================================
     BOOT
     ======================================================================== */
  document.addEventListener('DOMContentLoaded', () => {
    initHeader();
    initCurtainMenu();
    initHeroAperture();
    initClinicalTabs();
    initLookbook();
    initTimelineScrubber();
    initCostComparator();
    initKineticRibbon();
    initVoicesAndForm();
    initOpticalCursor();
  });
})();
