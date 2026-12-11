/* ==========================================================================
   PERFECT PLACE STUDIO — FLAGSHIP v7 INTERACTIVE STUDIO ENGINE
   100% Real GlossGenius & Wix Studio Data · Zero External JS Dependencies
   ========================================================================== */
(function () {
  'use strict';

  const BOOK_URL = 'https://perfectplacestudio.glossgenius.com/services';
  const PKGS_URL = 'https://perfectplacestudio.glossgenius.com/shop/packages';
  const PMU_CONSULT = 'https://perfectplacestudio.glossgenius.com/book?service_token=1000f-c4818548-bd6b-4fc6-b200-164726737861';
  const MEN_CONSULT = 'https://perfectplacestudio.glossgenius.com/book?service_token=1000f-bf23dde6-eca3-47ed-beac-172c75d5a2b6';

  const REDUCED = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const FINE_PTR = window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  const fmt = (n) => {
    const r = Math.round(n * 100) / 100;
    return Number.isInteger(r)
      ? '$' + r.toLocaleString('en-US')
      : '$' + r.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  };

  /* ========================================================================
     1. SESSION PRELOADER CURTAIN
     ======================================================================== */
  function initPreloader() {
    const pl = document.getElementById('ppPreloader');
    if (!pl) return;
    if (REDUCED || sessionStorage.getItem('pp_v7_pl')) {
      pl.remove();
      return;
    }
    sessionStorage.setItem('pp_v7_pl', '1');
    setTimeout(() => {
      pl.classList.add('is-done');
      setTimeout(() => pl.remove(), 980);
    }, 520);
  }

  /* ========================================================================
     2. HEADER, PROGRESS BAR, MOBILE MENU & FLOATING THUMB DOCK
     ======================================================================== */
  function initChrome() {
    const hdr = document.getElementById('ppHdr');
    const bar = document.getElementById('ppScrollBar');
    const mbar = document.getElementById('ppMbar');
    const burger = document.getElementById('ppBurger');
    const mmenu = document.getElementById('ppMmenu');

    const onScroll = () => {
      const y = window.scrollY || 0;
      if (hdr) hdr.classList.toggle('is-scrolled', y > 16);
      if (bar) {
        const dh = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        bar.style.width = Math.min(100, (y / dh) * 100).toFixed(2) + '%';
      }
      if (mbar) mbar.classList.toggle('is-shown', y > 360);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    if (burger && mmenu) {
      const setOpen = (open) => {
        burger.classList.toggle('is-open', open);
        burger.setAttribute('aria-expanded', open ? 'true' : 'false');
        mmenu.classList.toggle('is-open', open);
        mmenu.setAttribute('aria-hidden', open ? 'false' : 'true');
        document.body.classList.toggle('no-scroll', open);
      };
      burger.addEventListener('click', () => setOpen(!mmenu.classList.contains('is-open')));
      mmenu.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => setOpen(false)));
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && mmenu.classList.contains('is-open')) setOpen(false);
      });
    }
  }

  /* ========================================================================
     3. LIVE EASTERN TIME STUDIO STATUS
     ======================================================================== */
  function initLiveHours() {
    try {
      const now = new Date();
      const parts = new Intl.DateTimeFormat('en-US', {
        timeZone: 'America/New_York',
        weekday: 'short',
        hour: 'numeric',
        minute: 'numeric',
        hour12: false
      }).formatToParts(now);
      const map = {};
      parts.forEach((p) => { map[p.type] = p.value; });
      const day = map.weekday;
      const mins = parseInt(map.hour, 10) * 60 + parseInt(map.minute, 10);

      let isOpen = false;
      let text = '';
      if (day === 'Sun') {
        text = 'Closed Sunday · Opens Mon 9:00 AM ET';
      } else if (day === 'Sat') {
        if (mins >= 540 && mins < 1020) {
          isOpen = true;
          text = 'Open today until 5:00 PM ET · Southampton, PA';
        } else {
          text = mins < 540 ? 'Opens today at 9:00 AM ET' : 'Closed now · Opens Mon 9:00 AM ET';
        }
      } else {
        if (mins >= 540 && mins < 1140) {
          isOpen = true;
          text = 'Open today until 7:00 PM ET · Southampton, PA';
        } else {
          text = mins < 540 ? 'Opens today at 9:00 AM ET' : (day === 'Fri' ? 'Closed now · Opens Sat 9:00 AM ET' : 'Closed now · Opens tomorrow 9:00 AM ET');
        }
      }
      document.querySelectorAll('[data-open-text]').forEach((el) => { el.textContent = text; });
      document.querySelectorAll('[data-open-dot]').forEach((el) => {
        el.style.background = isOpen ? '#2f9656' : '#c2554b';
      });
    } catch (e) {}
  }

  /* ========================================================================
     4. HERO STUDIO FOCUS SWITCHER + 3D ARCH TILT
     ======================================================================== */
  function initHeroStage() {
    const slides = document.querySelectorAll('.hero__slide');
    const btns = document.querySelectorAll('.hfocus-btn');
    const arch = document.getElementById('ppHeroArch');
    if (slides.length && btns.length) {
      let cur = 0;
      let timer = null;
      const modes = ['laser', 'pmu', 'lips', 'studio'];
      const setSlide = (idx) => {
        cur = idx % slides.length;
        slides.forEach((s, i) => s.classList.toggle('is-active', i === cur));
        btns.forEach((b, i) => b.classList.toggle('is-active', i === cur));
        if (typeof window.ppHero3dFocus === 'function') {
          window.ppHero3dFocus(modes[cur] || 'laser');
        }
      };
      btns.forEach((b, i) => b.addEventListener('click', () => {
        setSlide(i);
        if (timer) clearInterval(timer);
      }));
      if (!REDUCED) {
        timer = setInterval(() => setSlide(cur + 1), 5400);
      }
    }

    if (arch && FINE_PTR && !REDUCED) {
      const parent = arch.parentElement;
      parent.addEventListener('mousemove', (e) => {
        const r = parent.getBoundingClientRect();
        const nx = ((e.clientX - r.left) / r.width - 0.5) * 2;
        const ny = ((e.clientY - r.top) / r.height - 0.5) * 2;
        arch.style.transform = `rotateY(${(nx * 4.5).toFixed(2)}deg) rotateX(${(-ny * 4.5).toFixed(2)}deg)`;
      }, { passive: true });
      parent.addEventListener('mouseleave', () => { arch.style.transform = ''; });
    }
  }

  /* ========================================================================
     5. SCROLL-LIT BRAND MANIFESTO (KUKHTA / KD-CODE DNA)
     ======================================================================== */
  function initManifesto() {
    const el = document.getElementById('ppManifestoText');
    if (!el) return;

    // Wrap text nodes inside words while preserving <em> tags
    const wrapNode = (node) => {
      if (node.nodeType === 3) {
        const frag = document.createDocumentFragment();
        node.textContent.split(/(\s+)/).forEach((part) => {
          if (!part) return;
          if (/^\s+$/.test(part)) {
            frag.appendChild(document.createTextNode(part));
          } else {
            const sp = document.createElement('span');
            sp.className = 'w';
            sp.textContent = part;
            frag.appendChild(sp);
          }
        });
        node.parentNode.replaceChild(frag, node);
      } else if (node.nodeType === 1) {
        [...node.childNodes].forEach(wrapNode);
      }
    };
    wrapNode(el);

    const words = [...el.querySelectorAll('.w')];
    if (REDUCED) {
      words.forEach((w) => w.classList.add('is-lit'));
      return;
    }

    const update = () => {
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const k = Math.min(1, Math.max(0, (vh * 0.84 - r.top) / (r.height + vh * 0.34)));
      const litCount = Math.round(k * words.length);
      words.forEach((w, i) => w.classList.toggle('is-lit', i < litCount));
    };
    window.addEventListener('scroll', update, { passive: true });
    update();
  }

  /* ========================================================================
     6. 5-YEAR LASER VS WAXING REAL-COST COMPARATOR
     ======================================================================== */
  function initCostComparator() {
    const btns = document.querySelectorAll('[data-cmp-idx]');
    if (!btns.length) return;
    const ZONES = [
      { name: 'Underarms (Women’s 6-Session)', laser: 317, wax: 1800, hrs: '95+ hrs', split: '$79.25' },
      { name: 'Brazilian + Underarms (6-Session)', laser: 864, wax: 5400, hrs: '160+ hrs', split: '$216.00' },
      { name: 'Essential: Full Legs + Braz + UA', laser: 1536, wax: 8700, hrs: '240+ hrs', split: '$384.00' },
      { name: 'Men’s Full Back (8-Session)', laser: 1273.60, wax: 4800, hrs: '120+ hrs', split: '$318.40' },
      { name: 'Full Body Women (6-Session)', laser: 1944, wax: 11400, hrs: '320+ hrs', split: '$486.00' }
    ];

    const title = document.getElementById('cmpTitle');
    const waxV = document.getElementById('cmpWaxVal');
    const lasV = document.getElementById('cmpLasVal');
    const lasB = document.getElementById('cmpLasBar');
    const sav = document.getElementById('cmpSave');
    const spl = document.getElementById('cmpSplit');
    const hrs = document.getElementById('cmpHrs');

    const pick = (i) => {
      const z = ZONES[i] || ZONES[1];
      btns.forEach((b, j) => b.classList.toggle('is-active', j === i));
      if (title) title.textContent = z.name;
      if (waxV) waxV.textContent = fmt(z.wax);
      if (lasV) lasV.textContent = fmt(z.laser);
      if (lasB) lasB.style.width = Math.max(12, Math.round((z.laser / z.wax) * 100)) + '%';
      if (sav) sav.textContent = fmt(Math.round(z.wax - z.laser));
      if (spl) spl.textContent = z.split + ' × 4';
      if (hrs) hrs.textContent = z.hrs;
    };
    btns.forEach((b, i) => b.addEventListener('click', () => pick(i)));
    pick(1);
  }

  /* ========================================================================
     7. DUAL INTERACTIVE STUDIO BUILDER (LASER CALCULATOR + 30-SEC PMU QUIZ)
     ======================================================================== */
  function initStudioBuilder() {
    const tabBtns = document.querySelectorAll('[data-btab]');
    const panes = document.querySelectorAll('[data-bpane]');
    if (tabBtns.length) {
      tabBtns.forEach((btn) => btn.addEventListener('click', () => {
        const k = btn.getAttribute('data-btab');
        tabBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
        panes.forEach((p) => { p.hidden = p.getAttribute('data-bpane') !== k; });
      }));
    }

    // Laser Calculator (100% Real GlossGenius Prices)
    const LASER_DATA = {
      women: {
        sessions: 6,
        label: 'Women’s 6-Session Course (-20%)',
        zones: [
          { id: 'w-ua', name: 'Underarms', single: 66, pkg: 317, def: true },
          { id: 'w-br', name: 'Brazilian', single: 132, pkg: 634, def: true },
          { id: 'w-fl', name: 'Full Legs', single: 215, pkg: 1032 },
          { id: 'w-hl', name: 'Half Legs', single: 125, pkg: 600 },
          { id: 'w-fa', name: 'Full Arms', single: 130, pkg: 624 },
          { id: 'w-ul', name: 'Upper Lip / Chin', single: 45, pkg: 216 },
          { id: 'w-es', name: 'Essential Bundle (Legs+Braz+UA)', single: 320, pkg: 1536 },
          { id: 'w-fb', name: 'Full Body (Women)', single: 405, pkg: 1944 }
        ]
      },
      men: {
        sessions: 8,
        label: 'Men’s 8-Session Course (-20%)',
        zones: [
          { id: 'm-bk', name: 'Full Back', single: 199, pkg: 1273.60, def: true },
          { id: 'm-bs', name: 'Back + Shoulders', single: 249, pkg: 1593.60 },
          { id: 'm-ch', name: 'Chest + Abs', single: 219, pkg: 1401.60 },
          { id: 'm-cl', name: 'Clean Neck / Beard Line', single: 119, pkg: 761.60 },
          { id: 'm-er', name: 'Ears / Nose', single: 49, pkg: 313.60 },
          { id: 'm-ft', name: 'Full Torso (Back+Chest+Abs)', single: 399, pkg: 2553.60 }
        ]
      }
    };

    let gender = 'women';
    const zGrid = document.getElementById('ppLaserZones');
    const gBtns = document.querySelectorAll('[data-lgender]');
    const rTotal = document.getElementById('ppRecTotal');
    const rSub = document.getElementById('ppRecSub');
    const rSave = document.getElementById('ppRecSave');
    const rRows = document.getElementById('ppRecRows');
    const rConsult = document.getElementById('ppRecConsult');

    const recalc = () => {
      if (!zGrid) return;
      const cfg = LASER_DATA[gender];
      const checked = [...zGrid.querySelectorAll('input:checked')].map((i) => cfg.zones[parseInt(i.value, 10)]);
      const sumPkg = checked.reduce((a, z) => a + z.pkg, 0);
      const sumSingleCourse = checked.reduce((a, z) => a + z.single * cfg.sessions, 0);
      const savings = Math.max(0, sumSingleCourse - sumPkg);

      if (rTotal) rTotal.textContent = fmt(sumPkg);
      if (rSub) rSub.textContent = checked.length
        ? `${cfg.label} · ${fmt(sumPkg / 4)} × 4 with Afterpay / Klarna`
        : 'Select one or more zones to calculate your 20%-off course';
      if (rSave) {
        rSave.innerHTML = checked.length
          ? `Package saves <strong>${fmt(savings)}</strong> vs. paying per visit (${fmt(sumPkg / cfg.sessions)} / session).`
          : 'All 6-session &amp; 8-session laser courses automatically include <strong>20% savings</strong>.';
      }
      if (rRows) {
        rRows.innerHTML = checked.length
          ? checked.map((z) => `<li><span>${z.name} (${cfg.sessions}×)</span><strong>${fmt(z.pkg)}</strong></li>`).join('')
          : '<li><span>No zones selected yet</span><strong>$0</strong></li>';
      }
      if (rConsult) {
        const names = checked.map((z) => z.name).join(', ') || 'Laser Course';
        rConsult.setAttribute('data-open-drawer', `Laser Package (${names}) — ${fmt(sumPkg)}`);
      }
    };

    const renderZones = () => {
      if (!zGrid) return;
      const cfg = LASER_DATA[gender];
      gBtns.forEach((b) => b.classList.toggle('is-active', b.getAttribute('data-lgender') === gender));
      zGrid.innerHTML = cfg.zones.map((z, idx) => `
        <label class="zcheck">
          <input type="checkbox" value="${idx}" ${z.def ? 'checked' : ''}>
          <span class="zcheck__info">
            <strong>${z.name}</strong>
            <small>Single ${fmt(z.single)} · ${cfg.sessions}-session -20%</small>
          </span>
          <span class="zcheck__price">${fmt(z.pkg)}</span>
        </label>
      `).join('');
      zGrid.querySelectorAll('input').forEach((inp) => inp.addEventListener('change', recalc));
      recalc();
    };

    gBtns.forEach((b) => b.addEventListener('click', () => {
      gender = b.getAttribute('data-lgender');
      renderZones();
    }));
    renderZones();

    // 30-Second PMU Technique Matcher Quiz
    const qWrap = document.getElementById('ppPmuQuiz');
    if (qWrap) {
      const state = { zone: '', skin: '', prev: '' };
      const STEPS = [
        {
          key: 'zone',
          q: 'Which feature would you like to enhance?',
          opts: [
            { v: 'brows', t: 'Brows', d: 'Natural hair strokes or soft shaded definition' },
            { v: 'lips', t: 'Lips (Lip Blush)', d: 'Sheer watercolor tint & balanced lip border' },
            { v: 'eyes', t: 'Lash Line / Eyeliner', d: 'Whisper-thin fullness between lashes' },
            { v: 'fix', t: 'Correct or Remove Old PMU', d: 'Faded gray, salmon, or older microblading' }
          ]
        },
        {
          key: 'skin',
          q: 'What finish feels most like you?',
          opts: [
            { v: 'strokes', t: 'Feathered Hair-Like Strokes', d: 'Ultra-natural bare-face look (normal/dry skin)' },
            { v: 'powder', t: 'Soft Airy Brow Powder', d: 'Polished mist that lasts on oily/mature skin' },
            { v: 'combo', t: 'Best of Both (Combo)', d: 'Hair strokes at the front, soft shading through tail' },
            { v: 'fresh', t: 'Sheer Natural Flush', d: 'Effortless color with clear balm or subtle liner' }
          ]
        }
      ];

      let step = 0;
      const renderQuiz = () => {
        if (step < STEPS.length) {
          const s = STEPS[step];
          const pct = step === 0 ? 35 : 72;
          qWrap.innerHTML = `
            <div class="quiz-progress"><i style="width:${pct}%"></i></div>
            <p class="eyebrow" style="margin-bottom:8px">Question ${step + 1} of ${STEPS.length}</p>
            <h3 style="font-family:var(--f-serif);font-size:clamp(22px,2.4vw,30px);margin:0 0 6px">${s.q}</h3>
            <div class="quiz-opts">
              ${s.opts.map((o) => `
                <button type="button" class="qopt" data-qval="${o.v}">
                  <strong>${o.t}</strong>
                  <span>${o.d}</span>
                </button>
              `).join('')}
            </div>
          `;
          qWrap.querySelectorAll('.qopt').forEach((btn) => btn.addEventListener('click', () => {
            state[s.key] = btn.getAttribute('data-qval');
            if (state.zone === 'lips' || state.zone === 'eyes' || state.zone === 'fix') {
              step = STEPS.length;
            } else {
              step++;
            }
            renderQuiz();
          }));
        } else {
          let rec = {
            title: 'Nano Brows (Machine Hair Strokes)',
            price: '$600',
            sub: '4–8 wk touch-up $100 separate · $0 30-min consult first',
            img: 'ph/pmu-nano-01.webp',
            why: 'Iryna uses a whisper-gentle digital nano needle instead of a cutting blade — delivering crisp, organic hair strokes with minimal trauma and zero scarring.'
          };
          if (state.zone === 'fix') {
            rec = {
              title: 'PMU Laser or Chemical Removal',
              price: '$120–$150',
              sub: 'Chemical/Salt $120 · Laser Removal $150 per session',
              img: 'ph/pmu-removal-01.webp',
              why: 'Before placing new pigment over older gray or reddish brows, lifting saturated tone ensures your new work heals clean, soft, and true-to-color.'
            };
          } else if (state.zone === 'lips') {
            rec = {
              title: 'Watercolor Lip Blush',
              price: '$500',
              sub: 'Bundle with Powder Brows for $850 (save $150)',
              img: 'ph/pmu-lips-02.webp',
              why: 'Custom-blended lip pigment restores youthful symmetry and a sheer healthy flush — wakes up fresh with just clear balm.'
            };
          } else if (state.zone === 'eyes') {
            rec = {
              title: 'Lash Line Enhancement / Soft Eyeliner',
              price: '$350–$500',
              sub: 'Lash Liner $350 · Soft Shaded Eyeliner $500',
              img: 'ph/pmu-eyes-02.webp',
              why: 'Pigment placed strictly along the lash roots makes eyes look awake and lashes denser without heavy eyeliner wings.'
            };
          } else if (state.skin === 'powder') {
            rec = {
              title: 'Ombré Powder Brows',
              price: '$500',
              sub: 'Bundle Powder + Lips + Liner $1,100 (save $250)',
              img: 'ph/pmu-powder-01.webp',
              why: 'Airy pixel shading heals like soft brow shadow — ideal for all skin types including oily and mature skin, fading gracefully over 18–24 months.'
            };
          } else if (state.skin === 'combo') {
            rec = {
              title: 'Combo Brows (Nano + Powder)',
              price: '$550',
              sub: '4–8 wk touch-up $100 separate · $0 30-min consult',
              img: 'ph/pmu-powder-03.webp',
              why: 'Delicate machine hair strokes at the brow front melt seamlessly into soft shaded fullness through the arch and tail.'
            };
          }

          qWrap.innerHTML = `
            <div class="quiz-progress"><i style="width:100%"></i></div>
            <div class="quiz-result">
              <img src="${rec.img}" width="480" height="640" alt="${rec.title}">
              <div>
                <p class="eyebrow eyebrow--burgundy" style="margin-bottom:8px">Recommended For You</p>
                <h3 style="font-family:var(--f-serif);font-size:clamp(22px,2.4vw,30px);margin:0 0 8px">${rec.title}</h3>
                <p style="margin:0 0 14px;color:var(--ink-2)">${rec.why}</p>
                <div style="font-family:var(--f-serif);font-size:26px;font-weight:600;color:var(--burgundy);margin-bottom:4px">${rec.price}</div>
                <div style="font-size:13px;color:var(--muted);margin-bottom:20px">${rec.sub}</div>
                <div style="display:flex;flex-wrap:wrap;gap:10px">
                  <a class="btn btn--primary btn--sm" href="${PMU_CONSULT}" target="_blank" rel="noopener">Book $0 30-Min Consult</a>
                  <button type="button" class="btn btn--ghost btn--sm" data-open-drawer="${rec.title} (${rec.price})">Ask Iryna a Question</button>
                  <button type="button" class="btn btn--ghost btn--sm" id="ppQuizRestart">Start Over</button>
                </div>
              </div>
            </div>
          `;
          document.getElementById('ppQuizRestart')?.addEventListener('click', () => {
            step = 0;
            renderQuiz();
          });
        }
      };
      renderQuiz();
    }
  }

  /* ========================================================================
     8. PORTFOLIO RAIL FILTER + NATIVE <dialog> LIGHTBOX
     ======================================================================== */
  function initPortfolioRail() {
    const fbtns = document.querySelectorAll('[data-pfilter]');
    const cards = document.querySelectorAll('.wcard');
    const lb = document.getElementById('ppLightbox');
    const lbImg = document.getElementById('ppLbImg');
    const lbTitle = document.getElementById('ppLbTitle');
    const lbSub = document.getElementById('ppLbSub');
    const lbClose = document.getElementById('ppLbClose');

    fbtns.forEach((b) => b.addEventListener('click', () => {
      const cat = b.getAttribute('data-pfilter');
      fbtns.forEach((x) => x.classList.toggle('is-active', x === b));
      cards.forEach((c) => {
        const match = cat === 'all' || c.getAttribute('data-pcat') === cat;
        c.classList.toggle('is-hidden', !match);
      });
    }));

    if (lb && lbImg) {
      cards.forEach((c) => c.addEventListener('click', () => {
        const img = c.querySelector('img');
        lbImg.src = img?.src || '';
        lbImg.alt = img?.alt || '';
        if (lbTitle) lbTitle.textContent = c.querySelector('strong')?.textContent || '';
        if (lbSub) lbSub.textContent = c.querySelector('.wcard__meta span')?.textContent || '';
        lb.showModal();
      }));
      lbClose?.addEventListener('click', () => lb.close());
      lb.addEventListener('click', (e) => { if (e.target === lb) lb.close(); });
    }
  }

  /* ========================================================================
     9. TIMELINE SCRUBBER + REAL .ICS CALENDAR REMINDER GENERATOR
     ======================================================================== */
  function initTimeline() {
    const root = document.getElementById('ppTimeline');
    if (!root) return;

    const DATA = {
      laser: [
        { s: '01', l: 'Session 1', img: 'ph/laser-device.webp', cap: 'MED808 MAX 1200W · DAY 1', t: 'First Shed & Same-Day Comfort', c: 'Active sapphire contact cooling keeps skin calm throughout your visit with Sviatlana Bukouskaya. Treated hairs gently shed over days 10–14 with zero downtime.' },
        { s: '02', l: 'Session 3', img: 'ph/laser-back-01.webp', cap: 'WEEKS 10–14 · MID-COURSE', t: '50–65% Finer & Fewer Ingrowns', c: 'By session 3 (spaced every 4–6 weeks), razor burn and ingrown hairs fade dramatically while regrowth turns visibly finer and slower.' },
        { s: '03', l: 'Sessions 6–8', img: 'ph/studio-04.webp', cap: 'FULL COURSE · 20% SAVINGS', t: 'Long-Term Smoothness Complete', c: 'Women complete 6 visits (men 8 visits for denser hair) to catch every growth cycle. Full packages save 20% and qualify for Afterpay/Klarna.' },
        { s: '04', l: 'Year 1+', img: 'ph/studio-01.webp', cap: 'ANNUAL MAINTENANCE', t: 'One Brief Yearly Touch-Up', c: 'Most Bucks County clients maintain silky-smooth results with just one quick visit per year — saving thousands vs. waxing.' }
      ],
      pmu: [
        { s: '01', l: 'Day 1', img: 'ph/pmu-nano-01.webp', cap: 'MACHINE-ONLY · ZERO BLADES', t: 'Custom Mapping & Crisp Tone', c: 'Iryna maps your natural symmetry before placing a single drop of pigment via digital machine (never blade microblading). Tone starts ~25% warmer on Day 1.' },
        { s: '02', l: 'Days 5–7', img: 'ph/pmu-powder-01.webp', cap: 'GENTLE RENEWAL', t: 'Whisper-Light Flaking', c: 'Because skin is never sliced, healing stays social-ready with only soft micro-flaking rather than heavy scabs.' },
        { s: '03', l: 'Weeks 4–6', img: 'ph/pmu-lips-02.webp', cap: 'HEALED BLOOM + $100 TOUCH-UP', t: 'True Soft Shade Blooms', c: 'Your healed natural undertone settles softly into the skin. Your 4–8 week perfecting visit ($100, billed separately) locks in balance.' },
        { s: '04', l: 'Years 1–2', img: 'ph/pmu-eyes-02.webp', cap: 'GRACEFUL FADE · -10–30% REFRESH', t: 'Clean Fade, Zero Harsh Gray', c: 'Modern balanced pigments fade softly over 18–24 months. Returning clients receive 10–30% off refresh appointments.' }
      ]
    };

    let mode = 'laser', idx = 0;
    const mBtns = root.querySelectorAll('[data-tmode]');
    const sBtns = root.querySelectorAll('[data-tstep]');
    const img = document.getElementById('ppTlImg');
    const cap = document.getElementById('ppTlCap');
    const title = document.getElementById('ppTlTitle');
    const copy = document.getElementById('ppTlCopy');

    const render = () => {
      const list = DATA[mode];
      const it = list[idx] || list[0];
      mBtns.forEach((b) => b.classList.toggle('is-active', b.getAttribute('data-tmode') === mode));
      sBtns.forEach((b, i) => {
        b.classList.toggle('is-active', i === idx);
        b.querySelector('small').textContent = list[i].s;
        b.querySelector('strong').textContent = list[i].l;
      });
      if (img) img.src = it.img;
      if (cap) cap.textContent = it.cap;
      if (title) title.textContent = it.t;
      if (copy) copy.textContent = it.c;
    };

    mBtns.forEach((b) => b.addEventListener('click', () => { mode = b.getAttribute('data-tmode'); idx = 0; render(); }));
    sBtns.forEach((b, i) => b.addEventListener('click', () => { idx = i; render(); }));
    render();

    // Download .ics Touch-Up / Next Session Reminder (DEMO-PM-CODE & Kukhta craft detail!)
    const icsBtn = document.getElementById('ppIcsBtn');
    if (icsBtn) {
      icsBtn.addEventListener('click', () => {
        const dt = new Date(Date.now() + 35 * 86400000);
        const ymd = dt.toISOString().slice(0, 10).replace(/-/g, '');
        const summary = mode === 'laser'
          ? 'Perfect Place Studio — Next MED808 Max Laser Session'
          : 'Perfect Place Studio — 5-Week PMU Touch-Up Window ($100)';
        const ics = [
          'BEGIN:VCALENDAR',
          'VERSION:2.0',
          'PRODID:-//Perfect Place Studio//Southampton PA//EN',
          'BEGIN:VEVENT',
          `DTSTART;VALUE=DATE:${ymd}`,
          `SUMMARY:${summary}`,
          'LOCATION:260 Knowles Ave, Unit 116, Southampton, PA 18966',
          'DESCRIPTION:Book online via GlossGenius: https://perfectplacestudio.glossgenius.com/services or call (445) 214-7232.',
          'END:VEVENT',
          'END:VCALENDAR'
        ].join('\r\n');
        const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = `perfect-place-${mode}-reminder.ics`;
        a.click();
        URL.revokeObjectURL(a.href);
      });
    }
  }

  /* ========================================================================
     10. DARK SENSORY STUDIO TOUR SLIDER (MIELE 4fr/8fr DNA)
     ======================================================================== */
  function initStudioTour() {
    const slides = document.querySelectorAll('.tour-slide');
    const prev = document.getElementById('tourPrev');
    const next = document.getElementById('tourNext');
    const capT = document.getElementById('tourCapTitle');
    const capN = document.getElementById('tourCapNum');
    if (!slides.length) return;

    const META = [
      { n: '01 / 04 · SOUTHAMPTON, PA', t: 'Pure White Reception & Welcome Desk' },
      { n: '02 / 04 · CLINICAL LASER SUITE', t: 'MED808 Max 1200W Diode Laser Suite' },
      { n: '03 / 04 · PMU ATELIER', t: 'Natural Daylight Permanent Makeup Suite' },
      { n: '04 / 04 · STERILE PROTOCOLS', t: 'Hospital-Grade Hygiene & Single-Use Cartridges' }
    ];
    let i = 0;
    const go = (n) => {
      i = (n + slides.length) % slides.length;
      slides.forEach((s, j) => s.classList.toggle('is-active', j === i));
      if (capN) capN.textContent = META[i].n;
      if (capT) capT.textContent = META[i].t;
    };
    prev?.addEventListener('click', () => go(i - 1));
    next?.addEventListener('click', () => go(i + 1));
    go(0);
  }

  /* ========================================================================
     11. GLOBAL SLIDE-OVER CONSULTATION / QUICK BOOKING DRAWER + FORMS
     ======================================================================== */
  function initDrawerAndForms() {
    const bg = document.getElementById('ppDrawerBg');
    const drawer = document.getElementById('ppDrawer');
    const closeBtn = document.getElementById('ppDrawerClose');
    const ctxEl = document.getElementById('ppDrawerContext');
    const svcInput = document.getElementById('drService');
    const form = document.getElementById('ppDrawerForm');
    const msg = document.getElementById('ppDrawerMsg');

    const setOpen = (open, svcLabel) => {
      if (!drawer || !bg) return;
      bg.classList.toggle('is-open', open);
      drawer.classList.toggle('is-open', open);
      drawer.setAttribute('aria-hidden', open ? 'false' : 'true');
      document.body.classList.toggle('no-scroll', open);
      if (open && svcLabel) {
        if (ctxEl) ctxEl.textContent = svcLabel;
        if (svcInput) svcInput.value = svcLabel;
      }
    };

    document.addEventListener('click', (e) => {
      const trg = e.target.closest('[data-open-drawer]');
      if (trg) {
        e.preventDefault();
        setOpen(true, trg.getAttribute('data-open-drawer') || 'Free Studio Consultation');
      }
    });

    closeBtn?.addEventListener('click', () => setOpen(false));
    bg?.addEventListener('click', () => setOpen(false));
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && drawer?.classList.contains('is-open')) setOpen(false);
    });

    const wireForm = (f, out) => {
      if (!f || !out) return;
      f.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = (f.querySelector('[name="name"]')?.value || '').trim();
        out.style.color = '#211917';
        out.innerHTML = `<strong>Request received${name ? ', ' + name : ''}.</strong> On the live site this routes directly to Iryna &amp; Sviatlana within 2 business hours. Want an exact time right now? <a href="${BOOK_URL}" target="_blank" rel="noopener" style="color:#980808;text-decoration:underline;font-weight:600">Book on GlossGenius →</a>`;
        f.reset();
      });
    };

    wireForm(form, msg);
    wireForm(document.getElementById('ppConsultForm'), document.getElementById('ppConsultNote'));
  }

  document.addEventListener('DOMContentLoaded', () => {
    initPreloader();
    initChrome();
    initLiveHours();
    initHeroStage();
    initManifesto();
    initCostComparator();
    initStudioBuilder();
    initPortfolioRail();
    initTimeline();
    initStudioTour();
    initDrawerAndForms();
  });
})();
