/* Perfect Place Studio — Interactive Modules
   100% Real GlossGenius & Wix Data (Southampton, PA)
*/
(function () {
  'use strict';

  const BOOK_URL = 'https://perfectplacestudio.glossgenius.com/services';
  const PACKAGES_URL = 'https://perfectplacestudio.glossgenius.com/shop/packages';
  const PMU_CONSULT_URL = 'https://perfectplacestudio.glossgenius.com/book?service_token=1000f-c4818548-bd6b-4fc6-b200-164726737861';
  const MEN_CONSULT_URL = 'https://perfectplacestudio.glossgenius.com/book?service_token=1000f-bf23dde6-eca3-47ed-beac-172c75d5a2b6';

  const REDUCED = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const FINE_PTR = window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  const fmt = (n) => {
    const rounded = Math.round(n * 100) / 100;
    return Number.isInteger(rounded)
      ? '$' + rounded.toLocaleString('en-US')
      : '$' + rounded.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  };

  /* =========================================================
     1. LIVE EASTERN TIME STUDIO STATUS
     ========================================================= */
  function initHours() {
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
      const day = map.weekday; // Mon, Tue, Wed, Thu, Fri, Sat, Sun
      const mins = parseInt(map.hour, 10) * 60 + parseInt(map.minute, 10);

      let isOpen = false;
      let text = '';
      if (day === 'Sun') {
        text = 'Closed Sunday · Opens Mon 9:00 AM ET';
      } else if (day === 'Sat') {
        if (mins >= 540 && mins < 1020) {
          isOpen = true;
          text = 'Open today until 5:00 PM ET · Southampton, PA';
        } else if (mins < 540) {
          text = 'Opens today at 9:00 AM ET · Southampton, PA';
        } else {
          text = 'Closed now · Opens Mon 9:00 AM ET';
        }
      } else {
        if (mins >= 540 && mins < 1140) {
          isOpen = true;
          text = 'Open today until 7:00 PM ET · Southampton, PA';
        } else if (mins < 540) {
          text = 'Opens today at 9:00 AM ET · Southampton, PA';
        } else {
          text = day === 'Fri'
            ? 'Closed now · Opens Sat 9:00 AM ET'
            : 'Closed now · Opens tomorrow 9:00 AM ET';
        }
      }

      document.querySelectorAll('[data-open-text]').forEach((el) => { el.textContent = text; });
      document.querySelectorAll('[data-open-dot]').forEach((el) => {
        el.classList.toggle('is-open', isOpen);
      });

      const dayGroup = day === 'Sun' ? 'sun' : (day === 'Sat' ? 'sat' : 'wk');
      document.querySelectorAll('[data-day-row]').forEach((el) => {
        if (el.getAttribute('data-day-row') === dayGroup) {
          el.classList.add('is-today');
        }
      });
    } catch (e) {
      // Fallback text already rendered in HTML
    }
  }

  /* =========================================================
     2. MOBILE NAV SHEET & STICKY ACTION BAR
     ========================================================= */
  function initNav() {
    const toggle = document.getElementById('navToggle');
    const sheet = document.getElementById('msheet');
    if (toggle && sheet) {
      const close = () => {
        toggle.setAttribute('aria-expanded', 'false');
        sheet.classList.remove('is-open');
        sheet.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
      };
      toggle.addEventListener('click', () => {
        const open = toggle.getAttribute('aria-expanded') === 'true';
        if (open) {
          close();
        } else {
          toggle.setAttribute('aria-expanded', 'true');
          sheet.classList.add('is-open');
          sheet.setAttribute('aria-hidden', 'false');
          document.body.style.overflow = 'hidden';
        }
      });
      sheet.querySelectorAll('a').forEach((a) => a.addEventListener('click', close));
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && sheet.classList.contains('is-open')) close();
      });
    }

    const bar = document.getElementById('actionbar');
    const heroCta = document.getElementById('heroPrimaryCta');
    if (bar && heroCta && 'IntersectionObserver' in window) {
      bar.classList.add('is-hidden');
      const io = new IntersectionObserver((entries) => {
        const heroVisible = entries[0].isIntersecting;
        bar.classList.toggle('is-hidden', heroVisible);
      }, { threshold: 0.1 });
      io.observe(heroCta);
    }
  }

  /* =========================================================
     3. HERO EDITORIAL 3D PERSPECTIVE FRAME & SLIDE TABS
     ========================================================= */
  function initHeroShowcase() {
    const frame = document.getElementById('heroFrame');
    if (!frame) return;

    const slides = Array.from(frame.querySelectorAll('.hero-frame__slide'));
    const tabs = Array.from(frame.querySelectorAll('.hero-tab'));
    tabs.forEach((tab, idx) => {
      tab.addEventListener('click', () => {
        tabs.forEach((t, i) => t.setAttribute('aria-pressed', String(i === idx)));
        slides.forEach((s, i) => s.classList.toggle('is-active', i === idx));
      });
    });

    if (FINE_PTR && !REDUCED) {
      frame.addEventListener('pointermove', (e) => {
        const r = frame.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        frame.style.transform = `rotateY(${(x * 5).toFixed(2)}deg) rotateX(${(-y * 4).toFixed(2)}deg)`;
      });
      frame.addEventListener('pointerleave', () => {
        frame.style.transform = 'rotateY(0deg) rotateX(0deg)';
      });
    }
  }

  /* =========================================================
     4. INTERACTIVE LASER PACKAGE BUILDER (EXACT GLOSSGENIUS)
     ========================================================= */
  const LASER_DATA = {
    women: {
      sessions: 6,
      discountLabel: '6-Session Course · 20% Off',
      consultUrl: BOOK_URL,
      zones: [
        { id: 'w-lip', name: 'Upper Lip / Nose / Chin', min: 15, single: 50, pkg: 240 },
        { id: 'w-areola', name: 'Areola', min: 20, single: 45, pkg: 216 },
        { id: 'w-underarms', name: 'Underarms', min: 20, single: 66, pkg: 317 },
        { id: 'w-lowarms', name: 'Lower Arms', min: 35, single: 75, pkg: 360 },
        { id: 'w-bikiniline', name: 'Bikini Line', min: 25, single: 77, pkg: 370 },
        { id: 'w-bikini', name: 'Bikini', min: 30, single: 99, pkg: 475 },
        { id: 'w-lowlegs', name: 'Lower Legs', min: 50, single: 100, pkg: 480 },
        { id: 'w-fullarms', name: 'Full Arms', min: 50, single: 100, pkg: 480 },
        { id: 'w-brazilian', name: 'Brazilian', min: 35, single: 132, pkg: 634 },
        { id: 'w-fullface', name: 'Full Face', min: 35, single: 145, pkg: 696 },
        { id: 'w-bikini-ua', name: 'Bikini + Underarms', min: 45, single: 150, pkg: 720 },
        { id: 'w-braz-ua', name: 'Brazilian + Underarms', min: 50, single: 180, pkg: 864 },
        { id: 'w-fulllegs', name: 'Full Legs', min: 65, single: 180, pkg: 864 },
        { id: 'w-essential', name: 'Essential Package', sub: 'Full Legs + Brazilian + Underarms', min: 95, single: 320, pkg: 1536 },
        { id: 'w-fullbody', name: 'Full Body', min: 125, single: 405, pkg: 1944 }
      ]
    },
    men: {
      sessions: 8,
      discountLabel: '8-Session Course · 20% Off',
      consultUrl: MEN_CONSULT_URL,
      zones: [
        { id: 'm-ears', name: 'Ears', min: 25, single: 49, pkg: 313.6 },
        { id: 'm-underarms', name: 'Underarms', min: 20, single: 79, pkg: 505.6 },
        { id: 'm-neck', name: 'Neck', min: 25, single: 85, pkg: 544 },
        { id: 'm-shoulders', name: 'Shoulders', min: 35, single: 85, pkg: 544 },
        { id: 'm-chest', name: 'Chest', min: 35, single: 99, pkg: 633.6 },
        { id: 'm-stomach', name: 'Stomach', min: 35, single: 99, pkg: 633.6 },
        { id: 'm-lowback', name: 'Lower Back', min: 35, single: 99, pkg: 633.6 },
        { id: 'm-cleanline', name: 'Clean Line', sub: 'Beard line + neck', min: 30, single: 119, pkg: 761.6 },
        { id: 'm-fullarms', name: 'Full Arms', min: 50, single: 129, pkg: 825.6 },
        { id: 'm-chest-stom', name: 'Chest + Stomach', min: 50, single: 179, pkg: 1145.6 },
        { id: 'm-fullback', name: 'Full Back', min: 50, single: 199, pkg: 1273.6 },
        { id: 'm-fulllegs', name: 'Full Legs', min: 65, single: 219, pkg: 1401.6 },
        { id: 'm-back-sh', name: 'Back + Shoulders', min: 60, single: 249, pkg: 1593.6 },
        { id: 'm-torso', name: 'Full Torso', sub: 'Full back, shoulders, chest & stomach', min: 100, single: 399, pkg: 2553.6 }
      ]
    }
  };

  function initLaserBuilder() {
    const grid = document.getElementById('laserZones');
    if (!grid) return;

    let mode = 'women';
    const selected = {
      women: new Set(['w-braz-ua']),
      men: new Set(['m-back-sh'])
    };

    const modeBtns = document.querySelectorAll('[data-laser-mode]');
    const listEl = document.getElementById('laserSelectedList');
    const badgeEl = document.getElementById('laserCourseBadge');
    const singleEl = document.getElementById('laserSingleTotal');
    const regEl = document.getElementById('laserRegTotal');
    const saveEl = document.getElementById('laserSaveTotal');
    const pkgEl = document.getElementById('laserPkgTotal');
    const bnplEl = document.getElementById('laserBnpl');
    const consultBtn = document.getElementById('laserConsultLink');
    const sendPlanBtn = document.getElementById('laserSendPlan');

    function renderZones() {
      const cfg = LASER_DATA[mode];
      grid.innerHTML = cfg.zones.map((z) => {
        const isSel = selected[mode].has(z.id);
        return `
          <button type="button" class="zone-btn" data-zid="${z.id}" aria-pressed="${isSel}">
            <span>
              <span class="zone-btn__name">${z.name}</span>
              <span class="zone-btn__sub">${z.sub ? z.sub + ' · ' : ''}${z.min} min</span>
            </span>
            <span class="zone-btn__price">
              <b>${fmt(z.single)}</b>
              <small>${cfg.sessions}-pkg ${fmt(z.pkg)}</small>
            </span>
          </button>`;
      }).join('');

      grid.querySelectorAll('.zone-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          const id = btn.getAttribute('data-zid');
          if (selected[mode].has(id)) selected[mode].delete(id);
          else selected[mode].add(id);
          renderZones();
          renderSummary();
        });
      });
    }

    function renderSummary() {
      const cfg = LASER_DATA[mode];
      const chosen = cfg.zones.filter((z) => selected[mode].has(z.id));
      badgeEl.textContent = cfg.discountLabel;

      if (consultBtn) {
        consultBtn.href = cfg.consultUrl;
        consultBtn.textContent = mode === 'men'
          ? 'Book Free Men’s Consult + Patch ($0)'
          : 'Book Single Session on GlossGenius';
      }

      if (!chosen.length) {
        listEl.innerHTML = '<li class="summary-empty">Select one or more treatment zones on the left to calculate your course savings.</li>';
        singleEl.textContent = '$0';
        regEl.textContent = '$0';
        saveEl.textContent = '$0';
        pkgEl.textContent = '$0';
        bnplEl.textContent = 'Afterpay, Affirm, or Klarna available for eligible packages.';
        return;
      }

      listEl.innerHTML = chosen.map((z) => `
        <li>
          <span>${z.name} <small style="color:var(--muted)">(${z.min} min)</small></span>
          <span class="nowrap">
            ${fmt(z.pkg)}
            <button type="button" data-remove="${z.id}" aria-label="Remove ${z.name}">×</button>
          </span>
        </li>`).join('');

      listEl.querySelectorAll('[data-remove]').forEach((b) => {
        b.addEventListener('click', () => {
          selected[mode].delete(b.getAttribute('data-remove'));
          renderZones();
          renderSummary();
        });
      });

      const singleSum = chosen.reduce((a, z) => a + z.single, 0);
      const regSum = singleSum * cfg.sessions;
      const pkgSum = chosen.reduce((a, z) => a + z.pkg, 0);
      const saveSum = Math.max(0, regSum - pkgSum);
      const minSum = chosen.reduce((a, z) => a + z.min, 0);
      const perVisit = pkgSum / cfg.sessions;

      singleEl.textContent = `${fmt(singleSum)} · ~${minSum} min`;
      regEl.textContent = `${fmt(regSum)} (${cfg.sessions} visits)`;
      saveEl.textContent = `−${fmt(saveSum)}`;
      pkgEl.textContent = fmt(pkgSum);
      bnplEl.textContent = `≈ ${fmt(perVisit)} per session · Eligible for Afterpay, Affirm, or Klarna (4 × ${fmt(pkgSum / 4)}, approval varies).`;
    }

    modeBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        mode = btn.getAttribute('data-laser-mode');
        modeBtns.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
        renderZones();
        renderSummary();
      });
    });

    if (sendPlanBtn) {
      sendPlanBtn.addEventListener('click', () => {
        const cfg = LASER_DATA[mode];
        const chosen = cfg.zones.filter((z) => selected[mode].has(z.id));
        const names = chosen.map((z) => z.name).join(', ') || 'Laser consultation';
        const pkgSum = chosen.reduce((a, z) => a + z.pkg, 0);
        prefillConsultation(
          mode === 'men' ? "Men's Laser Hair Removal" : "Women's Laser Hair Removal",
          `${mode === 'men' ? "Men's 8-session" : "Women's 6-session"} laser plan: ${names} (est. package ${fmt(pkgSum)}).`
        );
      });
    }

    renderZones();
    renderSummary();
  }

  /* =========================================================
     5. INTERACTIVE PMU TECHNIQUE MATCHER QUIZ
     ========================================================= */
  function initPmuQuiz() {
    const body = document.getElementById('quizBody');
    const prog = document.getElementById('quizProg');
    const stepLbl = document.getElementById('quizStepLbl');
    const imgEl = document.getElementById('quizImg');
    const noteEl = document.getElementById('quizNote');
    if (!body) return;

    const state = { step: 0, area: '', finish: '', history: '' };

    const RECS = {
      powder: {
        title: 'Ombré Powder Brows',
        price: '$500',
        duration: '90 min',
        img: 'ph/pmu-powder-01.webp',
        alt: 'Ombre Powder Brows healed natural result at Perfect Place Studio',
        desc: 'Soft, airbrushed gradient shading — lighter at the fronts and defined through the tail. Ideal for all skin types, including oily or mature skin, fading gently over 1–2 years.',
        tip: 'Touch-up appointment at 4–8 weeks is a separate service ($100 · 60 min).'
      },
      nano: {
        title: 'Nano Brows (Machine Hair Strokes)',
        price: '$600',
        duration: '120 min',
        img: 'ph/pmu-nano-01.webp',
        alt: 'Nano Brows ultra-fine machine hair strokes by Iryna Sakharova',
        desc: 'Ultra-fine hair-like strokes created with a precision digital machine — gentler on skin than traditional blade microblading, without blurred strokes or texture trauma.',
        tip: 'Touch-up appointment at 4–8 weeks is a separate service ($100 · 90 min).'
      },
      combo: {
        title: 'Combo Ombré + Nano Brows',
        price: '$550',
        duration: '120 min',
        img: 'ph/pmu-nano-02.webp',
        alt: 'Combo Ombre and Nano Brows result at Perfect Place Studio',
        desc: 'Natural machine hair strokes at the brow head seamlessly blended into soft powder shading through the arch and tail for balanced fullness.',
        tip: 'Touch-up appointment at 4–8 weeks is a separate service ($100 · 90 min).'
      },
      lips: {
        title: 'Lip Blush',
        price: '$500',
        duration: '120 min',
        img: 'ph/pmu-lips-01.webp',
        alt: 'Lip Blush natural color enhancement by Iryna Sakharova',
        desc: 'Delicate machine shading that revives pale or uneven lip tone, softly defines the natural border, and heals to a sheer, effortless everyday tint.',
        tip: 'Lip Blush touch-up at 4–8 weeks is $100 (90 min). Bring 2–3 reference shade photos.'
      },
      lashliner: {
        title: 'Lash Liner Enhancement',
        price: '$350',
        duration: '90 min',
        img: 'ph/pmu-eyes-01.webp',
        alt: 'Lash Liner subtle permanent eyeliner at Perfect Place Studio',
        desc: 'Micro-pigment placed strictly between the natural lashes so your lash line looks denser and your eyes brighter—even with zero makeup.',
        tip: 'Touch-up at 4–8 weeks is $100 (60 min). Contact lenses must be removed for the appointment.'
      },
      softliner: {
        title: 'Soft Eyeliner',
        price: '$500',
        duration: '150 min',
        img: 'ph/pmu-eyes-02.webp',
        alt: 'Soft Eyeliner permanent makeup work at Perfect Place Studio',
        desc: 'Customized lash-line definition with soft shaded lifting tailored to your exact eye shape and eyelid fold so the line never disappears when your eyes open.',
        tip: 'Touch-up at 4–8 weeks is $100 (90 min). Designed specifically for your lid anatomy.'
      },
      laserrem: {
        title: 'Laser PMU Removal (Face — 1 Zone)',
        price: '$150',
        duration: '30 min',
        img: 'ph/pmu-removal-01.webp',
        alt: 'Healed eyebrow laser removal progress after session one at Perfect Place Studio',
        desc: 'Skin-safe targeted laser lightening for old gray, blue, or saturated brow tattoo before creating fresh natural brows. Always starts with an honest assessment.',
        tip: 'Certain cosmetic pigments can temporarily oxidize darker before clearing—Iryna explains every stage during your free consultation.'
      },
      chemrem: {
        title: 'PMU Removal — Chemical & Salt Method',
        price: '$120',
        duration: '60 min',
        img: 'ph/pmu-removal-02.webp',
        alt: 'Eyebrow tattoo lightening and removal consultation at Perfect Place Studio',
        desc: 'Non-laser pigment lifting method suited for specific warm/light tones or stubborn areas where laser is not the ideal first step.',
        tip: 'Book a free 30-minute consultation so Iryna can evaluate your pigment depth in person.'
      }
    };

    function updateVisual(src, alt, noteHtml) {
      if (imgEl && src) {
        imgEl.src = src;
        imgEl.alt = alt;
      }
      if (noteEl && noteHtml) noteEl.innerHTML = noteHtml;
    }

    function render() {
      if (state.step === 0) {
        prog.style.width = '33%';
        stepLbl.textContent = 'Step 01 / 03';
        updateVisual(
          'ph/pmu-powder-01.webp',
          'Natural permanent makeup brows by Iryna Sakharova in Southampton PA',
          '<b>Why a technique match matters:</b> Iryna has worked in beauty for over 20 years and no longer uses blade microblading — every PMU service uses gentle digital machine precision.'
        );
        body.innerHTML = `
          <h3 class="quiz-q">Which area are you considering?</h3>
          <p class="quiz-hint">Select one to narrow down the cleanest technique for your skin.</p>
          <div class="quiz-opts">
            <button type="button" class="quiz-opt" data-area="brows"><b>Eyebrows</b><span>Nano hair strokes, Ombré Powder, or Combo shading</span></button>
            <button type="button" class="quiz-opt" data-area="lips"><b>Lips</b><span>Soft Lip Blush color & subtle contour balance</span></button>
            <button type="button" class="quiz-opt" data-area="eyes"><b>Eyeliner</b><span>Invisible Lash Liner or Soft shaded eyeliner</span></button>
            <button type="button" class="quiz-opt" data-area="removal"><b>Old PMU Correction</b><span>Lighten or remove gray, blue, red, or dated brows</span></button>
          </div>`;
        body.querySelectorAll('[data-area]').forEach((b) => {
          b.addEventListener('click', () => {
            state.area = b.getAttribute('data-area');
            state.step = 1;
            render();
          });
        });
      } else if (state.step === 1) {
        prog.style.width = '66%';
        stepLbl.textContent = 'Step 02 / 03';
        let q = 'What healed finish feels most like you?';
        let opts = [];
        if (state.area === 'brows') {
          opts = [
            { v: 'powder', t: 'Soft Powdered Finish', d: 'Airbrushed brow makeup effect, ideal for all skin types ($500)' },
            { v: 'nano', t: 'Fine Realistic Hair Strokes', d: 'Gentle machine Nano Brows that mimic natural hairs ($600)' },
            { v: 'combo', t: 'Hair Strokes + Soft Tail', d: 'Best of both: airy fronts with defined arches ($550)' }
          ];
        } else if (state.area === 'lips') {
          q = 'What is your primary goal for your lips?';
          opts = [
            { v: 'lips', t: 'Fresh Everyday Tint', d: 'Sheer watercolor blush that replaces daily lipstick ($500)' },
            { v: 'lips', t: 'Revive Pale Tone & Symmetry', d: 'Restore soft definition lost naturally over time ($500)' }
          ];
        } else if (state.area === 'eyes') {
          q = 'How subtle or defined should your eye line be?';
          opts = [
            { v: 'lashliner', t: 'Ultra-Subtle Lash Density', d: 'Pigment nestled strictly inside the lash root ($350)' },
            { v: 'softliner', t: 'Soft Shaded Eyeliner', d: 'Tailored to hooded or open lids for gentle lift ($500)' }
          ];
        } else {
          q = 'What best describes your previous brow pigment?';
          opts = [
            { v: 'laserrem', t: 'Dark, Gray, or Blue-Toned', d: 'Targeted Laser PMU Removal to clear cool/deep saturation ($150)' },
            { v: 'chemrem', t: 'Warm, Light, or Sensitive Area', d: 'Gentle Chemical & Salt Method lifting ($120)' }
          ];
        }
        body.innerHTML = `
          <h3 class="quiz-q">${q}</h3>
          <p class="quiz-hint">Every shape and shade is mapped and approved by you before we begin.</p>
          <div class="quiz-opts">
            ${opts.map((o) => `<button type="button" class="quiz-opt" data-fin="${o.v}"><b>${o.t}</b><span>${o.d}</span></button>`).join('')}
          </div>
          <div class="quiz-nav"><button type="button" class="quiz-back" id="qBack">← Back</button></div>`;
        body.querySelectorAll('[data-fin]').forEach((b) => {
          b.addEventListener('click', () => {
            state.finish = b.getAttribute('data-fin');
            state.step = 2;
            render();
          });
        });
        body.querySelector('#qBack').addEventListener('click', () => { state.step = 0; render(); });
      } else if (state.step === 2) {
        prog.style.width = '90%';
        stepLbl.textContent = 'Step 03 / 03';
        body.innerHTML = `
          <h3 class="quiz-q">Have you had PMU in this area before?</h3>
          <p class="quiz-hint">Previous pigment determines whether we can work directly or lighten first.</p>
          <div class="quiz-opts">
            <button type="button" class="quiz-opt" data-hist="virgin"><b>No — First Time</b><span>Virgin skin, ready for custom mapping & color selection</span></button>
            <button type="button" class="quiz-opt" data-hist="faded"><b>Yes — Lightly Faded</b><span>Past work is soft or 1–2+ years old (may qualify for refresh)</span></button>
            <button type="button" class="quiz-opt" data-hist="dark"><b>Yes — Dark or Discolored</b><span>Old gray, red, or dense shape that needs evaluation first</span></button>
          </div>
          <div class="quiz-nav"><button type="button" class="quiz-back" id="qBack">← Back</button></div>`;
        body.querySelectorAll('[data-hist]').forEach((b) => {
          b.addEventListener('click', () => {
            state.history = b.getAttribute('data-hist');
            state.step = 3;
            render();
          });
        });
        body.querySelector('#qBack').addEventListener('click', () => { state.step = 1; render(); });
      } else {
        prog.style.width = '100%';
        stepLbl.textContent = 'Your Match';
        const rec = RECS[state.finish] || RECS.powder;
        const caution = state.history === 'dark' && state.area !== 'removal'
          ? `<p style="margin:12px 0 0;padding:12px 14px;background:#fff;border-left:2px solid var(--accent);font-size:14.5px;color:var(--ink);"><b>Honest studio note:</b> Because you have dark or discolored previous pigment, Iryna will check during your <b>Free 30-Min Consultation</b> whether 1–2 lightening sessions ($120–$150) are needed first so your new ${rec.title} heals clean and natural.</p>`
          : (state.history === 'faded' && state.area !== 'removal'
            ? `<p style="margin:12px 0 0;padding:12px 14px;background:#fff;border-left:2px solid var(--gold);font-size:14.5px;color:var(--ink);"><b>Returning or faded PMU:</b> Returning studio clients receive <b>10%–30% off</b> Color Refresh sessions depending on time elapsed.</p>`
            : '');

        updateVisual(rec.img, rec.alt, `<b>${rec.title}</b> — ${rec.tip}`);
        body.innerHTML = `
          <div class="quiz-result-box">
            <span class="eyebrow eyebrow--accent" style="margin-bottom:8px">Recommended Technique</span>
            <h3 class="quiz-q" style="margin-bottom:10px">${rec.title}</h3>
            <p style="margin:0;font-size:15.5px;color:var(--ink-2)">${rec.desc}</p>
            ${caution}
            <div class="quiz-result-meta">
              <div><small>Initial Session</small><b>${rec.price}</b></div>
              <div><small>Appointment Time</small><b>${rec.duration}</b></div>
              <div><small>Consultation</small><b style="color:var(--accent)">$0 · 30 min</b></div>
            </div>
            <div class="btn-row">
              <a class="btn btn--primary" href="${PMU_CONSULT_URL}" target="_blank" rel="noopener">Book Free PMU Consult ($0)</a>
              <button type="button" class="btn btn--secondary" id="quizToForm">Request Callback</button>
            </div>
          </div>
          <div class="quiz-nav">
            <button type="button" class="quiz-back" id="quizRestart">↺ Start Over</button>
            <a class="text-link" href="care.html">Read Pre-Care & Healing Guide</a>
          </div>`;
        body.querySelector('#quizRestart').addEventListener('click', () => {
          state.step = 0; state.area = ''; state.finish = ''; state.history = '';
          render();
        });
        body.querySelector('#quizToForm').addEventListener('click', () => {
          prefillConsultation(
            'Free Permanent Makeup Consultation ($0)',
            `PMU Matcher result: ${rec.title} (${rec.price}). Prior PMU: ${state.history}.`
          );
        });
      }
    }

    render();
  }

  /* =========================================================
     6. FULL INTERACTIVE PRICE MENU + SEARCH + VISIT ESTIMATOR
     ========================================================= */
  const SERVICES = [
    // Women's Laser
    { id: 'wl-1', cat: 'laser-w', name: 'Upper Lip / Nose / Chin (Laser)', min: 15, price: 50, pkg: '6-Pkg $240 (Save $60)' },
    { id: 'wl-2', cat: 'laser-w', name: 'Areola (Laser)', min: 20, price: 45, pkg: '6-Pkg $216 (Save $54)' },
    { id: 'wl-3', cat: 'laser-w', name: 'Underarms (Laser)', min: 20, price: 66, pkg: '6-Pkg $317 (Save $79)' },
    { id: 'wl-4', cat: 'laser-w', name: 'Lower Arms (Laser)', min: 35, price: 75, pkg: '6-Pkg $360 (Save $90)' },
    { id: 'wl-5', cat: 'laser-w', name: 'Bikini Line (Laser)', min: 25, price: 77, pkg: '6-Pkg $370 (Save $92)' },
    { id: 'wl-6', cat: 'laser-w', name: 'Bikini (Laser)', min: 30, price: 99, pkg: '6-Pkg $475 (Save $119)' },
    { id: 'wl-7', cat: 'laser-w', name: 'Lower Legs (Laser)', min: 50, price: 100, pkg: '6-Pkg $480 (Save $120)' },
    { id: 'wl-8', cat: 'laser-w', name: 'Full Arms (Laser)', min: 50, price: 100, pkg: '6-Pkg $480 (Save $120)' },
    { id: 'wl-9', cat: 'laser-w', name: 'Brazilian (Laser)', min: 35, price: 132, pkg: '6-Pkg $634 (Save $158)' },
    { id: 'wl-10', cat: 'laser-w', name: 'Full Face (Laser)', min: 35, price: 145, pkg: '6-Pkg $696 (Save $174)' },
    { id: 'wl-11', cat: 'laser-w', name: 'Bikini + Underarms (Laser)', min: 45, price: 150, pkg: '6-Pkg $720 (Save $180)' },
    { id: 'wl-12', cat: 'laser-w', name: 'Brazilian + Underarms (Laser)', min: 50, price: 180, pkg: '6-Pkg $864 (Save $216)' },
    { id: 'wl-13', cat: 'laser-w', name: 'Full Legs (Laser)', min: 65, price: 180, pkg: '6-Pkg $864 (Save $216)' },
    { id: 'wl-14', cat: 'laser-w', name: 'Essential Package (Full Legs + Brazilian + Underarms)', min: 95, price: 320, pkg: '6-Pkg $1,536 (Save $384)' },
    { id: 'wl-15', cat: 'laser-w', name: 'Full Body (Laser)', min: 125, price: 405, pkg: '6-Pkg $1,944 (Save $486)' },

    // Men's Laser
    { id: 'ml-0', cat: 'laser-m', name: "Men's Free Consult + Test Patch", min: 20, price: 0, sub: 'Complimentary skin & hair assessment' },
    { id: 'ml-1', cat: 'laser-m', name: "Men's Laser — Ears", min: 25, price: 49, pkg: '8-Pkg $313.60 (Save $78.40)' },
    { id: 'ml-2', cat: 'laser-m', name: "Men's Laser — Underarms", min: 20, price: 79, pkg: '8-Pkg $505.60 (Save $126.40)' },
    { id: 'ml-3', cat: 'laser-m', name: "Men's Laser — Neck", min: 25, price: 85, pkg: '8-Pkg $544 (Save $136)' },
    { id: 'ml-4', cat: 'laser-m', name: "Men's Laser — Shoulders", min: 35, price: 85, pkg: '8-Pkg $544 (Save $136)' },
    { id: 'ml-5', cat: 'laser-m', name: "Men's Laser — Chest", min: 35, price: 99, pkg: '8-Pkg $633.60 (Save $158.40)' },
    { id: 'ml-6', cat: 'laser-m', name: "Men's Laser — Stomach", min: 35, price: 99, pkg: '8-Pkg $633.60 (Save $158.40)' },
    { id: 'ml-7', cat: 'laser-m', name: "Men's Laser — Lower Back", min: 35, price: 99, pkg: '8-Pkg $633.60 (Save $158.40)' },
    { id: 'ml-8', cat: 'laser-m', name: "Men's Laser — Clean Line (Beard Line + Neck)", min: 30, price: 119, pkg: '8-Pkg $761.60 (Save $190.40)' },
    { id: 'ml-9', cat: 'laser-m', name: "Men's Laser — Full Arms", min: 50, price: 129, pkg: '8-Pkg $825.60 (Save $206.40)' },
    { id: 'ml-10', cat: 'laser-m', name: "Men's Laser — Chest + Stomach", min: 50, price: 179, pkg: '8-Pkg $1,145.60 (Save $286.40)' },
    { id: 'ml-11', cat: 'laser-m', name: "Men's Laser — Full Back", min: 50, price: 199, pkg: '8-Pkg $1,273.60 (Save $318.40)' },
    { id: 'ml-12', cat: 'laser-m', name: "Men's Laser — Full Legs", min: 65, price: 219, pkg: '8-Pkg $1,401.60 (Save $350.40)' },
    { id: 'ml-13', cat: 'laser-m', name: "Men's Laser — Back + Shoulders", min: 60, price: 249, pkg: '8-Pkg $1,593.60 (Save $398.40)' },
    { id: 'ml-14', cat: 'laser-m', name: "Men's Laser — Full Torso", min: 100, price: 399, sub: 'Full back, lower back, shoulders, chest & stomach', pkg: '8-Pkg $2,553.60 (Save $638.40)' },

    // Permanent Makeup
    { id: 'pm-0', cat: 'pmu', name: 'Free Permanent Makeup Consultation', min: 30, price: 0, sub: 'Shape mapping, color review & technique recommendation' },
    { id: 'pm-1', cat: 'pmu', name: 'Nano Brows (Machine Hair Strokes)', min: 120, price: 600, sub: 'Touch-up at 4–8 weeks: $100 (90 min)' },
    { id: 'pm-2', cat: 'pmu', name: 'Combo Ombré + Nano Brows', min: 120, price: 550, sub: 'Touch-up at 4–8 weeks: $100 (90 min)' },
    { id: 'pm-3', cat: 'pmu', name: 'Ombré Powder Brows', min: 90, price: 500, sub: 'Touch-up at 4–8 weeks: $100 (60 min)' },
    { id: 'pm-4', cat: 'pmu', name: 'Lip Blush', min: 120, price: 500, sub: 'Touch-up at 4–8 weeks: $100 (90 min)' },
    { id: 'pm-5', cat: 'pmu', name: 'Lash Liner Enhancement', min: 90, price: 350, sub: 'Touch-up at 4–8 weeks: $100 (60 min)' },
    { id: 'pm-6', cat: 'pmu', name: 'Soft Eyeliner', min: 150, price: 500, sub: 'Touch-up at 4–8 weeks: $100 (90 min)' },
    { id: 'pm-7', cat: 'pmu', name: 'PMU Touch-Up (4–8 Weeks)', min: 60, price: 100, sub: 'Separate follow-up session for brows, lips, or eyeliner' },
    { id: 'pm-8', cat: 'pmu', name: 'Special Bundle: Powder Brows + Lip Blush', min: 180, price: 850, sub: '$1,000 separately · Save $150' },
    { id: 'pm-9', cat: 'pmu', name: 'Special Bundle: Powder Brows + Lips + Lash Liner', min: 240, price: 1100, sub: '$1,350 separately · Save $250' },

    // PMU Refresh & Removal
    { id: 'rm-1', cat: 'removal', name: 'Nano Brows Refresh — Up to 1 Year (30% Off)', min: 120, price: 420, sub: '1–1.5 yr $450 · 1.5–2 yr $480 · 2+ yr $540' },
    { id: 'rm-2', cat: 'removal', name: 'Ombré / Powder Brows Refresh — Up to 1 Year (30% Off)', min: 90, price: 350, sub: '1–1.5 yr $375 · 1.5–2 yr $400 · 2+ yr $450' },
    { id: 'rm-3', cat: 'removal', name: 'Soft Eyeliner Refresh — Up to 1 Year (30% Off)', min: 70, price: 350, sub: '1–1.5 yr $375 · 1.5–2 yr $400 · 2+ yr $450' },
    { id: 'rm-4', cat: 'removal', name: 'PMU Removal — Chemical & Salt Method (1 Session)', min: 60, price: 120 },
    { id: 'rm-5', cat: 'removal', name: 'Laser PMU Removal — Face (1 Zone)', min: 30, price: 150 },
    { id: 'rm-6', cat: 'removal', name: 'Small Body Tattoo Removal (1×1 Inch)', min: 15, price: 120 },
    { id: 'rm-7', cat: 'removal', name: 'Medium Body Tattoo Removal (2×2 Inch)', min: 60, price: 200 },
    { id: 'rm-8', cat: 'removal', name: 'Large Tattoo Removal (3×3 Inch)', min: 15, price: 280 },

    // Brows & LED Lashes
    { id: 'bl-1', cat: 'lashes', name: 'Lash Lift + Brow Lamination Bundle', min: 90, price: 195, sub: '$220 separately · Save $25' },
    { id: 'bl-2', cat: 'lashes', name: 'Brow Lamination (Shape & Tint Included)', min: 60, price: 110 },
    { id: 'bl-3', cat: 'lashes', name: 'Lash Lift (Eyelash Lamination)', min: 70, price: 110 },
    { id: 'bl-4', cat: 'lashes', name: 'Organic Brow — Full Reconstruct & Style', min: 60, price: 120, sub: 'Reconstruction only: $80 (40 min)' },
    { id: 'bl-5', cat: 'lashes', name: 'Combo Eyebrows + Eyelash (Tinting & Shaping)', min: 65, price: 70, sub: 'Brow Tint & Shape $55 · Shaping $35 · Lash Tint $25' },
    { id: 'bl-6', cat: 'lashes', name: 'Botox For Eyebrows', min: 15, price: 35 },
    { id: 'bl-7', cat: 'lashes', name: 'Waxing / Thread Facial Hair', min: 15, price: 15 },
    { id: 'bl-8', cat: 'lashes', name: 'LED Classic Eyelash Extensions (Full Set)', min: 120, price: 135, sub: 'Refills: 2 wk $70 · 3 wk $85 · 4 wk $100' },
    { id: 'bl-9', cat: 'lashes', name: 'LED Effects Mascara Lashes (Full Set)', min: 120, price: 145, sub: 'Refills: 2 wk $75 · 3 wk $90 · 4 wk $105' },
    { id: 'bl-10', cat: 'lashes', name: 'LED 2D Hybrid Eyelash Extensions (Full Set)', min: 150, price: 155, sub: 'Refills: 2 wk $80 · 3 wk $95 · 4 wk $110' },
    { id: 'bl-11', cat: 'lashes', name: 'LED 3D Volume Eyelash Extensions (Full Set)', min: 180, price: 170, sub: 'Refills: 2 wk $90 · 3 wk $100 · 4 wk $120' },
    { id: 'bl-12', cat: 'lashes', name: 'LED Mega Volume Eyelash Extensions (Full Set)', min: 180, price: 190, sub: 'Refills: 2 wk $100 · 3 wk $120 · 4 wk $145' },

    // Makeup & Lessons
    { id: 'mk-1', cat: 'makeup', name: 'Nude Makeup (with Maria)', min: 60, price: 150 },
    { id: 'mk-2', cat: 'makeup', name: 'Evening Makeup (with Maria)', min: 75, price: 180 },
    { id: 'mk-3', cat: 'makeup', name: 'Nude Makeup + Hairstyle', min: 90, price: 230 },
    { id: 'mk-4', cat: 'makeup', name: 'Evening Makeup + Hairstyle', min: 120, price: 260 },
    { id: 'mk-5', cat: 'makeup', name: 'Personal Makeup Mastery (1-on-1 Lesson)', min: 120, price: 300, sub: 'Bring your own makeup bag — build a tailored everyday routine' },

    // Sugar Waxing
    { id: 'sg-1', cat: 'sugaring', name: 'Upper Lip / Back Neck / Sideburn (Sugaring)', min: 15, price: 15, sub: 'Stomach Strips or Fingers/Toes: $10' },
    { id: 'sg-2', cat: 'sugaring', name: 'Armpits / Butt Cheeks (Sugaring)', min: 20, price: 25 },
    { id: 'sg-3', cat: 'sugaring', name: 'Full Belly or Full Back (Sugaring)', min: 20, price: 30 },
    { id: 'sg-4', cat: 'sugaring', name: 'Upper or Lower Arm (Sugaring)', min: 30, price: 35, sub: 'Full Arm: $45 (40 min)' },
    { id: 'sg-5', cat: 'sugaring', name: 'Bikini Line (Sugaring)', min: 20, price: 40, plus: true, sub: 'Bikini SPA add-on: $15 (15 min)' },
    { id: 'sg-6', cat: 'sugaring', name: 'Upper or Lower Legs (Sugaring)', min: 25, price: 40 },
    { id: 'sg-7', cat: 'sugaring', name: 'Full Face Sugaring (No Brows)', min: 20, price: 45 },
    { id: 'sg-8', cat: 'sugaring', name: 'Brazilian (Sugaring)', min: 30, price: 55, plus: true },
    { id: 'sg-9', cat: 'sugaring', name: "Men's Back (Sugaring)", min: 30, price: 60 },
    { id: 'sg-10', cat: 'sugaring', name: 'Full Legs (Sugaring)', min: 35, price: 60 },
    { id: 'sg-11', cat: 'sugaring', name: 'Full Body (Sugaring)', min: 120, price: 165, plus: true }
  ];

  function initPriceMenu() {
    const listEl = document.getElementById('priceList');
    const searchEl = document.getElementById('priceSearch');
    const tabs = document.querySelectorAll('[data-pcat]');
    const bagList = document.getElementById('visitBagList');
    const bagTotal = document.getElementById('visitBagTotal');
    const bagTime = document.getElementById('visitBagTime');
    const bagSend = document.getElementById('visitBagSend');
    if (!listEl) return;

    let activeCat = 'laser-w';
    const bag = new Set();

    function renderRows() {
      const q = (searchEl ? searchEl.value : '').trim().toLowerCase();
      const filtered = SERVICES.filter((s) => {
        if (q) {
          return s.name.toLowerCase().includes(q) ||
            (s.sub && s.sub.toLowerCase().includes(q)) ||
            (s.pkg && s.pkg.toLowerCase().includes(q));
        }
        return s.cat === activeCat;
      });

      if (!filtered.length) {
        listEl.innerHTML = '<div style="padding:28px 0;color:var(--muted);font-style:italic;font-family:var(--f-serif)">No matching treatments found. Try “Brows”, “Brazilian”, “Lip Blush”, or “Back”.</div>';
        return;
      }

      listEl.innerHTML = filtered.map((s) => {
        const added = bag.has(s.id);
        const priceTxt = s.price === 0 ? 'Free' : (fmt(s.price) + (s.plus ? '+' : ''));
        return `
          <div class="price-row">
            <div>
              <div class="price-row__name">${s.name}</div>
              <span class="price-row__sub">${s.min} min${s.sub ? ' · ' + s.sub : ''}</span>
            </div>
            <div class="price-row__val">
              ${priceTxt}
              ${s.pkg ? `<span class="price-row__pkg">${s.pkg}</span>` : ''}
            </div>
            <button type="button" class="price-add" data-add="${s.id}" aria-pressed="${added}" aria-label="${added ? 'Remove' : 'Add'} ${s.name}">
              ${added ? '✓' : '+'}
            </button>
          </div>`;
      }).join('');

      listEl.querySelectorAll('[data-add]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const id = btn.getAttribute('data-add');
          if (bag.has(id)) bag.delete(id);
          else bag.add(id);
          renderRows();
          renderBag();
        });
      });
    }

    function renderBag() {
      const items = SERVICES.filter((s) => bag.has(s.id));
      if (!items.length) {
        bagList.innerHTML = '<li class="summary-empty">Tap + next to any service to estimate your visit total and time.</li>';
        bagTotal.textContent = '$0';
        bagTime.textContent = '0 min';
        return;
      }
      bagList.innerHTML = items.map((s) => `
        <li>
          <span>${s.name}</span>
          <span class="nowrap">
            ${s.price === 0 ? 'Free' : fmt(s.price)}
            <button type="button" data-bag-rm="${s.id}" aria-label="Remove ${s.name}">×</button>
          </span>
        </li>`).join('');

      bagList.querySelectorAll('[data-bag-rm]').forEach((b) => {
        b.addEventListener('click', () => {
          bag.delete(b.getAttribute('data-bag-rm'));
          renderRows();
          renderBag();
        });
      });

      const sum = items.reduce((a, s) => a + s.price, 0);
      const mins = items.reduce((a, s) => a + s.min, 0);
      const hasPlus = items.some((s) => s.plus);
      bagTotal.textContent = fmt(sum) + (hasPlus ? '+' : '');
      bagTime.textContent = mins >= 60 ? `${Math.floor(mins / 60)}h ${mins % 60 ? (mins % 60) + 'm' : ''}`.trim() : `${mins} min`;
    }

    tabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        activeCat = tab.getAttribute('data-pcat');
        if (searchEl) searchEl.value = '';
        tabs.forEach((t) => t.setAttribute('aria-selected', String(t === tab)));
        renderRows();
      });
    });

    if (searchEl) {
      searchEl.addEventListener('input', renderRows);
    }

    if (bagSend) {
      bagSend.addEventListener('click', () => {
        const items = SERVICES.filter((s) => bag.has(s.id));
        const desc = items.length
          ? 'Visit estimate: ' + items.map((s) => `${s.name} (${s.price === 0 ? 'Free' : fmt(s.price)})`).join(', ')
          : 'General appointment inquiry.';
        prefillConsultation('General Consultation / Multi-Service Visit', desc);
      });
    }

    renderRows();
    renderBag();
  }

  /* =========================================================
     7. PORTFOLIO FILTER & KEYBOARD LIGHTBOX
     ========================================================= */
  function initGallery() {
    const filterBtns = document.querySelectorAll('[data-gfilter]');
    const items = Array.from(document.querySelectorAll('.gal-item'));
    const lb = document.getElementById('lightbox');
    if (!items.length || !lb) return;

    const lbImg = document.getElementById('lbImg');
    const lbCap = document.getElementById('lbCap');
    const lbClose = document.getElementById('lbClose');
    const lbPrev = document.getElementById('lbPrev');
    const lbNext = document.getElementById('lbNext');

    let visible = items.slice();
    let idx = 0;

    filterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const f = btn.getAttribute('data-gfilter');
        filterBtns.forEach((b) => b.setAttribute('aria-selected', String(b === btn)));
        items.forEach((it) => {
          const match = f === 'all' || it.getAttribute('data-gcat') === f;
          it.hidden = !match;
        });
        visible = items.filter((it) => !it.hidden);
      });
    });

    function show(i) {
      if (!visible.length) return;
      idx = (i + visible.length) % visible.length;
      const el = visible[idx];
      lbImg.src = el.getAttribute('data-full');
      lbImg.alt = el.getAttribute('data-cap');
      lbCap.textContent = el.getAttribute('data-cap');
    }

    function open(el) {
      visible = items.filter((it) => !it.hidden);
      idx = Math.max(0, visible.indexOf(el));
      show(idx);
      lb.classList.add('is-open');
      lb.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
      lbClose.focus();
    }

    function close() {
      lb.classList.remove('is-open');
      lb.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    }

    items.forEach((el) => el.addEventListener('click', () => open(el)));
    lbClose.addEventListener('click', close);
    lbPrev.addEventListener('click', () => show(idx - 1));
    lbNext.addEventListener('click', () => show(idx + 1));
    lb.addEventListener('click', (e) => { if (e.target === lb) close(); });
    document.addEventListener('keydown', (e) => {
      if (!lb.classList.contains('is-open')) return;
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowLeft') show(idx - 1);
      if (e.key === 'ArrowRight') show(idx + 1);
    });
  }

  /* =========================================================
     8. HOMEPAGE 3D GIFT CARD PREVIEW
     ========================================================= */
  function initGiftPreview() {
    const tilt = document.getElementById('homeGiftTilt');
    const card = document.getElementById('homeGift3d');
    const valEl = document.getElementById('homeGiftVal');
    const flipBtn = document.getElementById('homeGiftFlip');
    if (!tilt || !card) return;

    const faces = card.querySelectorAll('.gface');
    const finishBtns = document.querySelectorAll('[data-gfinish]');
    const amtBtns = document.querySelectorAll('[data-gamt]');

    finishBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const f = btn.getAttribute('data-gfinish');
        finishBtns.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
        faces.forEach((face) => {
          face.classList.remove('gface--silk', 'gface--espresso', 'gface--burgundy', 'gface--champagne');
          face.classList.add('gface--' + f);
        });
      });
    });

    amtBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const amt = btn.getAttribute('data-gamt');
        amtBtns.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
        if (valEl) valEl.textContent = amt;
      });
    });

    if (flipBtn) {
      flipBtn.addEventListener('click', () => {
        card.classList.toggle('is-flipped');
        flipBtn.textContent = card.classList.contains('is-flipped') ? 'Show Front' : 'Flip Card 3D';
      });
    }

    if (FINE_PTR && !REDUCED) {
      tilt.addEventListener('pointermove', (e) => {
        const r = tilt.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        tilt.style.transform = `rotateY(${(x * 16).toFixed(1)}deg) rotateX(${(-y * 12).toFixed(1)}deg)`;
      });
      tilt.addEventListener('pointerleave', () => {
        tilt.style.transform = 'rotateY(0deg) rotateX(0deg)';
      });
    }
  }

  /* =========================================================
     9. FRICTIONLESS CONSULTATION FORM
     ========================================================= */
  function prefillConsultation(serviceLabel, noteText) {
    const contact = document.getElementById('contact');
    const sel = document.getElementById('cService');
    const note = document.getElementById('cNote');
    if (sel) {
      const opt = Array.from(sel.options).find((o) => o.value === serviceLabel || o.text === serviceLabel);
      if (opt) sel.value = opt.value;
    }
    if (note && noteText) note.value = noteText;
    if (contact) contact.scrollIntoView({ behavior: REDUCED ? 'auto' : 'smooth' });
    const nameInput = document.getElementById('cName');
    if (nameInput) setTimeout(() => nameInput.focus(), 420);
  }

  function initConsultForm() {
    const form = document.getElementById('consultForm');
    if (!form) return;

    const nameEl = document.getElementById('cName');
    const contactEl = document.getElementById('cContact');
    const serviceEl = document.getElementById('cService');
    const errName = document.getElementById('errName');
    const errContact = document.getElementById('errContact');
    const statusEl = document.getElementById('consultStatus');

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      errName.textContent = '';
      errContact.textContent = '';

      let ok = true;
      if (!nameEl.value.trim() || nameEl.value.trim().length < 2) {
        errName.textContent = 'Please enter your name.';
        ok = false;
      }
      const cVal = contactEl.value.trim();
      if (!cVal || cVal.length < 6) {
        errContact.textContent = 'Please enter a US phone number or email address.';
        ok = false;
      }
      if (!ok) {
        (!nameEl.value.trim() ? nameEl : contactEl).focus();
        return;
      }

      const code = 'PP-' + Math.floor(1000 + Math.random() * 9000);
      statusEl.hidden = false;
      statusEl.innerHTML = `
        <b>Request Preview Ready (${code})</b><br>
        Thank you, ${nameEl.value.trim()}. Your inquiry for <b>${serviceEl.value}</b> has been formatted.<br>
        <span style="color:var(--muted);font-size:13.5px;display:block;margin-top:6px">
          Demo Mode: on the live studio website, this form sends an instant private alert to Iryna's owner notification bot while you can also lock in an exact time directly via
          <a href="${BOOK_URL}" target="_blank" rel="noopener" style="color:var(--accent);text-decoration:underline">GlossGenius Online Booking</a>.
        </span>`;
      form.reset();
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    initHours();
    initNav();
    initHeroShowcase();
    initLaserBuilder();
    initPmuQuiz();
    initPriceMenu();
    initGallery();
    initGiftPreview();
    initConsultForm();
  });
})();
