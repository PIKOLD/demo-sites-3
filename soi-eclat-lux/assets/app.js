/* Soi Éclat · v3 — общий слой: движение, меню, план визита, чат */
(function () {
  'use strict';
  const $ = (s, c) => (c || document).querySelector(s);
  const $$ = (s, c) => Array.from((c || document).querySelectorAll(s));
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(hover:hover) and (pointer:fine)').matches;
  const hasG = !!(window.gsap && window.ScrollTrigger);
  const mobile = () => innerWidth <= 820;
  const AR = '<svg><use href="#ar"/></svg>';
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  { const mf0 = document.querySelector('[data-words]'); if (mf0) mf0.innerHTML = mf0.textContent.trim().split(/\s+/).map(w => '<span class="w' + (w.includes('*') ? ' g' : '') + '">' + esc(w.replace(/\*/g, '')) + '</span>').join(' '); }
  const rub = n => Math.round(n).toLocaleString('ru-RU').replace(/\u00a0/g, ' ') + ' ₽';
  if (hasG) gsap.registerPlugin(ScrollTrigger);

  /* ---------- smooth scroll ---------- */
  let lenis = null;
  if (false) { // нативная прокрутка — быстрее и привычнее
    lenis = new Lenis({ duration: 1.1, easing: t => Math.min(1, 1.001 - Math.pow(2, -10 * t)), smoothWheel: true });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(t => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
  }
  function goTo(target) {
    const el = typeof target === 'string' ? $(target) : target;
    if (!el) return;
    if (lenis) lenis.scrollTo(el, { offset: -70, duration: 1.2 });
    else el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
  }
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href^="#"]');
    if (!a || a.hasAttribute('data-book') || a.getAttribute('href').length < 2) return;
    const el = $(a.getAttribute('href'));
    if (!el) return;
    e.preventDefault();
    closeMenu(); closeMega();
    goTo(a.getAttribute('href') === '#top' ? document.body : el);
  });

  /* ---------- header ---------- */
  const hd = $('#hd');
  const heroEl = $('.hero');
  let lastY = scrollY, ticking = false;
  function onScroll() {
    const y = scrollY;
    if (hd) {
      hd.classList.toggle('is-hidden', y > lastY && y > 360 && !document.documentElement.classList.contains('menu-open') && !document.documentElement.classList.contains('mega-open'));
      if (heroEl) {
        const solid = y > heroEl.offsetHeight - 90;
        hd.classList.toggle('is-solid', solid);
        hd.classList.toggle('on-dark', !solid);
      }
    }
    lastY = y; ticking = false;
  }
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  onScroll();

  /* ---------- mega menu ---------- */
  const mega = $('#mega');
  const megaBtn = $('[data-mega]');
  let megaTimer;
  function openMega() {
    if (!mega || mobile()) return;
    clearTimeout(megaTimer);
    mega.classList.add('open'); mega.setAttribute('aria-hidden', 'false');
    megaBtn.setAttribute('aria-expanded', 'true');
    document.documentElement.classList.add('mega-open');
  }
  function closeMega() {
    if (!mega) return;
    clearTimeout(megaTimer);
    mega.classList.remove('open'); mega.setAttribute('aria-hidden', 'true');
    megaBtn.setAttribute('aria-expanded', 'false');
    document.documentElement.classList.remove('mega-open');
  }
  if (mega && megaBtn) {
    megaBtn.addEventListener('pointerenter', () => { if (fine) openMega(); });
    megaBtn.addEventListener('click', e => {
      if (mobile()) return;
      if (!mega.classList.contains('open')) { e.preventDefault(); openMega(); }
      else closeMega();
    });
    megaBtn.addEventListener('focus', () => { if (fine) openMega(); });
    [megaBtn, mega].forEach(el => {
      el.addEventListener('pointerleave', () => { if (fine) megaTimer = setTimeout(closeMega, 180); });
      el.addEventListener('pointerenter', () => clearTimeout(megaTimer));
    });
    mega.addEventListener('click', e => { if (e.target.closest('a')) closeMega(); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') closeMega(); });
    document.addEventListener('click', e => {
      if (mega.classList.contains('open') && !e.target.closest('#mega') && !e.target.closest('[data-mega]')) closeMega();
    });
  }

  /* ---------- mobile menu ---------- */
  const burger = $('.burger');
  function closeMenu() {
    document.documentElement.classList.remove('menu-open');
    if (burger) { burger.setAttribute('aria-expanded', 'false'); burger.setAttribute('aria-label', 'Открыть меню'); }
    if (lenis) lenis.start();
    document.documentElement.style.overflow = '';
  }
  if (burger) {
    burger.addEventListener('click', () => {
      const open = document.documentElement.classList.toggle('menu-open');
      burger.setAttribute('aria-expanded', open);
      burger.setAttribute('aria-label', open ? 'Закрыть меню' : 'Открыть меню');
      document.documentElement.style.overflow = open ? 'hidden' : '';
      if (lenis) open ? lenis.stop() : lenis.start();
    });
    $$('.mm a').forEach(a => a.addEventListener('click', closeMenu));
  }

  /* ---------- split lines ---------- */
  function splitLines(el) {
    const tmp = document.createElement('div');
    tmp.innerHTML = el.innerHTML.trim();
    const words = [];
    (function walk(node, wrap) {
      Array.from(node.childNodes).forEach(n => {
        if (n.nodeType === 3) {
          n.textContent.split(/(\s+)/).forEach(w => {
            if (!w) return;
            if (/^\s+$/.test(w)) words.push({ sp: true });
            else words.push({ t: w, wrap });
          });
        } else if (n.nodeType === 1) walk(n, n.tagName.toLowerCase());
      });
    })(tmp, null);
    el.innerHTML = words.map(w => w.sp ? ' ' : '<span class="wd" style="display:inline-block">' + (w.wrap ? '<' + w.wrap + '>' + esc(w.t) + '</' + w.wrap + '>' : esc(w.t)) + '</span>').join('');
    const lines = []; let cur = null, top = null;
    $$('.wd', el).forEach(s => {
      const y = s.offsetTop;
      if (top === null || Math.abs(y - top) > 4) { cur = []; lines.push(cur); top = y; }
      cur.push(s.innerHTML);
    });
    el.innerHTML = lines.map(l => '<span class="ln"><span>' + l.join(' ') + '</span></span>').join('');
    return $$('.ln>span', el);
  }

  /* ---------- home intro ---------- */
  const pre0 = $('.pre'); if (pre0) pre0.style.display = 'none'; // без заставки
  const pre = null;
  function intro() {
    const h1 = $('.hero .h1');
    if (!hasG || reduce || !h1) { if (pre) pre.remove(); return; }
    const short = document.documentElement.classList.contains('pre-short');
    const tl = gsap.timeline();
    if (pre) {
      const ring = $('.ring', pre), mono = $$('.mono', pre), n = $('.pre__n', pre), o = { v: 0 };
      tl.to(ring, { strokeDashoffset: 0, duration: short ? .5 : 1.2, ease: 'power2.inOut' }, 0)
        .to(mono, { opacity: 1, duration: .5, stagger: .14 }, short ? .1 : .3)
        .to(o, { v: 100, duration: short ? .5 : 1.2, ease: 'power2.inOut', onUpdate: () => n.textContent = String(Math.round(o.v)).padStart(3, '0') }, 0)
        .to(pre, { clipPath: 'inset(0 0 100% 0)', duration: .9, ease: 'expo.inOut' }, short ? .7 : 1.5)
        .set(pre, { display: 'none' });
      try { sessionStorage.setItem('se_pre', '1'); } catch (e) {}
    }
    const at = pre ? (short ? 1 : 1.85) : 0;
    tl.from('.hero__c', { opacity: 0, y: 12, duration: .8, ease: 'power2.out' }, 0);
  }

  /* ---------- scroll effects ---------- */
  function scrollFx() {
    // спокойная страница: без масок строк, параллакса и «проявления» слов
    $$('[data-words] .w').forEach(w => w.style.opacity = 1);
    if (true) return;
    $$('[data-split]').forEach(el => {
      if (el.closest('.hero')) return;
      const l = splitLines(el);
      gsap.from(l, { yPercent: 115, duration: 1.2, ease: 'expo.out', stagger: .07, scrollTrigger: { trigger: el, start: 'top 88%', once: true } });
    });
    $$('[data-reveal]').forEach(el => {
      const img = $('img', el);
      gsap.fromTo(el, { clipPath: 'inset(14% 0% 14% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.4, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 90%', once: true } });
      if (img) gsap.fromTo(img, { scale: 1.18 }, { scale: 1, duration: 1.7, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 90%', once: true } });
    });
    $$('[data-up]').forEach((el, i) => gsap.from(el, { y: 28, opacity: 0, duration: 1, ease: 'expo.out', delay: (i % 3) * .06, scrollTrigger: { trigger: el, start: 'top 93%', once: true } }));
    $$('[data-par]').forEach(el => {
      const v = +el.dataset.par;
      gsap.fromTo(el, { yPercent: -v }, { yPercent: v, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true } });
    });
    if ($('.hero__media')) {
      gsap.to('.hero__media', { yPercent: 16, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
      gsap.to('.hero__c', { yPercent: -10, opacity: .25, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
    }
    const mf = $('[data-words]');
    if (mf) {
      const ws = $$('.w', mf);
      gsap.to(ws, { opacity: 1, stagger: .05, ease: 'none', scrollTrigger: { trigger: mf, start: 'top 80%', end: 'bottom 50%', scrub: .6 } });
    }
    const mq = $('.mq__t');
    if (mq) {
      mq.innerHTML += mq.innerHTML;
      let x = 0, dir = -1, boost = 0, w = 0;
      const measure = () => w = mq.scrollWidth / 2;
      measure(); addEventListener('resize', measure);
      ScrollTrigger.create({ onUpdate: s => { dir = s.direction === 1 ? -1 : 1; boost = Math.min(Math.abs(s.getVelocity()) / 180, 8); } });
      gsap.ticker.add(() => { x += dir * (.5 + boost); boost *= .92; if (x < -w) x += w; if (x > 0) x -= w; mq.style.transform = 'translate3d(' + x + 'px,0,0)'; });
    }
    if (false) { // без захвата прокрутки и налезающих карточек
      const cards = $$('.dir');
      cards.forEach((c, i) => {
        const next = cards[i + 1]; if (!next) return;
        gsap.to(c, { scale: .94, ease: 'none', scrollTrigger: { trigger: next, start: 'top bottom', end: 'top 120px', scrub: true } });
        const dim = $('.dir__dim', c);
        if (dim) gsap.to(dim, { opacity: .4, ease: 'none', scrollTrigger: { trigger: next, start: 'top bottom', end: 'top 120px', scrub: true } });
      });
      if ($('.path__pin')) {
        const track = $('.path__track'), pin = $('.path__pin');
        const dist = () => Math.max(0, track.scrollWidth - innerWidth);
        gsap.to(track, { x: () => -dist(), ease: 'none', scrollTrigger: { trigger: pin, start: 'center center', end: () => '+=' + dist(), pin: true, scrub: .8, invalidateOnRefresh: true } });
        gsap.to('.path__bar i', { scaleX: 1, ease: 'none', scrollTrigger: { trigger: pin, start: 'center center', end: () => '+=' + dist(), scrub: .8, invalidateOnRefresh: true } });
      }
    }
    $$('.qt').forEach((el, i) => gsap.from(el, { y: 30, opacity: 0, duration: 1, ease: 'expo.out', delay: i * .05, scrollTrigger: { trigger: '.quick', start: 'top 92%', once: true } }));
  }

  /* ---------- cursor & magnetic ---------- */
  if (false) { // без «магнитных» кнопок и своего курсора
    $$('[data-mag]').forEach(b => {
      const qx = gsap.quickTo(b, 'x', { duration: .5, ease: 'power3.out' }), qy = gsap.quickTo(b, 'y', { duration: .5, ease: 'power3.out' });
      b.addEventListener('pointermove', e => { const r = b.getBoundingClientRect(); qx((e.clientX - r.left - r.width / 2) * .16); qy((e.clientY - r.top - r.height / 2) * .24); });
      b.addEventListener('pointerleave', () => { qx(0); qy(0); });
    });
    const cur = $('.cur');
    if (cur) {
      const label = $('span', cur), cx = gsap.quickTo(cur, 'x', { duration: .35, ease: 'power3.out' }), cy = gsap.quickTo(cur, 'y', { duration: .35, ease: 'power3.out' });
      addEventListener('pointermove', e => {
        cur.classList.add('on'); cx(e.clientX); cy(e.clientY);
        const t = e.target.closest && e.target.closest('[data-cursor]');
        if (t) { label.textContent = t.dataset.cursor; cur.classList.add('big'); } else cur.classList.remove('big');
        cur.classList.toggle('light', !!(e.target.closest && e.target.closest('.dark,.bg-mocha,.hero,.ft,.phead,.cta-band,.mm')));
      });
      document.addEventListener('pointerleave', () => cur.classList.remove('on'));
    }
  }

  /* ---------- faq ---------- */
  $$('.qa details').forEach(d => {
    const s = $('summary', d);
    s.addEventListener('click', e => {
      e.preventDefault();
      if (d.open) { d.classList.remove('op'); setTimeout(() => d.open = false, reduce ? 0 : 400); }
      else { d.open = true; requestAnimationFrame(() => requestAnimationFrame(() => d.classList.add('op'))); }
    });
  });

  /* ---------- plan (план визита) ---------- */
  const planEl = $('#plan');
  let plan = [];
  try { plan = JSON.parse(localStorage.getItem('se_plan_v3') || '[]'); } catch (e) { plan = []; }
  const planHas = k => plan.some(x => x.k === k);
  function syncPlan() {
    try { localStorage.setItem('se_plan_v3', JSON.stringify(plan)); } catch (e) {}
    const sum = plan.reduce((a, x) => a + (+x.p || 0), 0);
    if (planEl) {
      const t = $('.plan__t', planEl);
      if (t) t.innerHTML = '<span class="plan__n">' + plan.length + '</span>План визита · <b>от ' + rub(sum) + '</b>';
      planEl.classList.toggle('on', plan.length > 0);
    }
    $$('.add').forEach(b => {
      const on = planHas(b.dataset.k);
      b.setAttribute('aria-pressed', on);
      const name = b.dataset.n || '';
      b.setAttribute('aria-label', (on ? 'Убрать из плана: ' : 'Добавить в план визита: ') + name);
    });
  }
  document.addEventListener('click', e => {
    const b = e.target.closest('.add');
    if (!b) return;
    e.preventDefault();
    const i = plan.findIndex(x => x.k === b.dataset.k);
    if (i >= 0) plan.splice(i, 1);
    else plan.push({ k: b.dataset.k, n: b.dataset.n || '', p: +b.dataset.p || 0 });
    syncPlan();
  });
  syncPlan();
  window.SE = {
    addPlan(items) {
      (items || []).forEach(it => {
        if (!planHas(it.k)) plan.push({ k: it.k, n: it.n, p: +it.p || 0 });
      });
      syncPlan();
    },
    getPlan: () => plan.slice(),
    openChat
  };
  const psend = $('#psend');
  if (psend) psend.addEventListener('click', e => {
    e.preventDefault();
    if (!plan.length) return;
    const list = plan.map(x => '• ' + x.n).join('\n');
    const sum = plan.reduce((a, x) => a + (+x.p || 0), 0);
    openChat('План визита: ' + plan.length + ' поз., от ' + rub(sum), 'План визита:\n' + list + '\n\nХочу уточнить стоимость и записаться.');
  });

  /* ---------- chat ---------- */
  const fab = document.createElement('button');
  fab.className = 'fab';
  fab.innerHTML = '<span class="av">É</span><span class="lbl">Записаться онлайн</span>';
  fab.setAttribute('aria-label', 'Открыть чат записи');
  const ch = document.createElement('div');
  ch.className = 'chat'; ch.setAttribute('role', 'dialog'); ch.setAttribute('aria-label', 'Чат с администратором'); ch.setAttribute('aria-hidden', 'true');
  ch.innerHTML = '<div class="chat__top"><span class="av">É</span><div><b>Администратор Soi Éclat</b><small>● обычно отвечаем сразу</small></div><button type="button" aria-label="Закрыть чат">×</button></div>' +
    '<div class="chat__body" aria-live="polite" data-lenis-prevent></div><div class="chat__opts"></div>' +
    '<form class="chat__in" hidden><input aria-label="Ваш ответ" maxlength="40"><button type="button" aria-label="Отправить" data-send><svg width="16" height="16"><use href="#ar"/></svg></button></form>' +
    '<p class="chat__note">Не отправляйте в чат сведения о здоровье — их лучше обсудить с врачом лично. Демо-режим: заявка никуда не уходит.</p>';
  document.body.appendChild(fab); document.body.appendChild(ch);
  const body = $('.chat__body', ch), opts = $('.chat__opts', ch), form = $('.chat__in', ch), inp = $('input', form);
  const st = {}; let started = false, onInput = null, lastFocus = null;
  const scrollBody = () => body.scrollTop = body.scrollHeight;
  function me(t) { const m = document.createElement('div'); m.className = 'msg me'; m.textContent = t; body.appendChild(m); scrollBody(); }
  function bot(t, cb) {
    const ty = document.createElement('div'); ty.className = 'typing'; ty.innerHTML = '<i></i><i></i><i></i>'; body.appendChild(ty); scrollBody();
    setTimeout(() => {
      ty.remove(); const m = document.createElement('div'); m.className = 'msg bot'; m.innerHTML = t; body.appendChild(m); scrollBody();
      if (cb) cb();
    }, Math.min(950, 280 + t.length * 5));
  }
  function choose(list, cb) {
    opts.innerHTML = ''; form.hidden = true;
    list.forEach(o => {
      const b = document.createElement('button'); b.type = 'button'; b.textContent = o;
      b.onclick = () => { opts.innerHTML = ''; me(o); cb(o); };
      opts.appendChild(b);
    });
  }
  function ask(ph, type, cb) {
    opts.innerHTML = ''; form.hidden = false; inp.value = ''; inp.placeholder = ph; inp.type = type;
    inp.autocomplete = type === 'tel' ? 'tel' : 'given-name';
    onInput = cb; setTimeout(() => inp.focus(), 60);
  }
  form.addEventListener('submit', e => {
    e.preventDefault();
    const v = inp.value.trim();
    if (!v) return;
    if (onInput) { const cb = onInput; onInput = null; cb(v); }
  });
  const TOPICS = ['Тусклый тон', 'Морщины и мимика', 'Акне и постакне', 'Сухость', 'Пигментация', 'Профилактика 25+', 'Подарочный сертификат', 'Свой вопрос'];
  const FAQ = {
    'Сколько стоит консультация?': 'Консультация врача — 1 500 ₽. На ней врач осмотрит кожу, составит план и смету: дальше без сюрпризов.',
    'Это больно?': 'Большинство процедур проходят комфортно, при необходимости — с аппликационной анестезией. Врач заранее расскажет об ощущениях.',
    'Можно при беременности?': 'Большинство инъекционных и аппаратных процедур при беременности и ГВ противопоказаны. Врач подберёт безопасный уход.',
    'Где вы находитесь?': 'Саратов, ул. Московская, 00 (демо-адрес). Работаем Пн–Сб, 10:00–20:00. Схему проезда пришлём при записи.',
    'Есть ли рассрочка?': 'Оплата по этапам: вы платите за каждый визит. Курс можно разделить на 2–3 платежа — обсудим на консультации.'
  };
  function start(topic) {
    if (started && !topic) return;
    started = true; body.innerHTML = ''; st.t = {}; st.topic = topic || '';
    bot('Здравствуйте! Я администратор Soi Éclat.<br>Помогу записаться к врачу или отвечу на вопрос.', () => {
      if (topic) return exp();
      bot('Что хочется изменить в коже?', () => choose(TOPICS, o => { if (o === 'Свой вопрос') return faq(); st.topic = o; exp(); }));
    });
  }
  function faq() {
    bot('Конечно. Выберите вопрос:', () => choose(Object.keys(FAQ), k => {
      bot(FAQ[k], () => bot('Записать вас на консультацию?', () => choose(['Да, записаться', 'Ещё вопрос'], o => o === 'Ещё вопрос' ? faq() : (st.topic = st.topic || 'Консультация', exp()))));
    }));
  }
  function exp() {
    bot('Поняла. Вы раньше были у косметолога?', () => choose(['Да, бывала', 'Нет, впервые'], o => {
      const t = o[0] === 'Н' ? 'Тогда начнём с консультации: врач осмотрит кожу, расскажет о вариантах и противопоказаниях. 30–40 минут, без спешки.' : 'Хорошо. Врач учтёт прошлые процедуры и составит план с их учётом.';
      bot(t, () => bot('Когда вам удобно прийти?', () => choose(['Утром', 'Днём', 'Вечером', 'В субботу'], w => { st.t.when = w; nm(); })));
    }));
  }
  function nm() { bot('Как к вам обращаться?', () => ask('Ваше имя', 'text', v => { me(v); st.t.name = v; form.hidden = true; ph(); })); }
  function ph() {
    bot('Приятно познакомиться, ' + esc(st.t.name) + '! Чтобы перезвонить, нужен номер. Подтвердите <a href="docs.html#consent" target="_blank" rel="noopener">согласие на обработку персональных данных</a> — имя и телефон, только для записи.', () => choose(['Даю согласие', 'Не сейчас'], c => {
      if (c === 'Не сейчас') return bot('Хорошо! Тогда позвоните нам: ' + 'Пн–Сб, 10:00–20:00. Будем рады.', () => choose(['Начать заново'], () => { started = false; start(); }));
      bot('Спасибо! Оставьте номер — перезвоним и подберём точное время.', () => ask('+7 (___) ___-__-__', 'tel', v => {
        if (v.replace(/\D/g, '').length < 10) { inp.value = ''; inp.placeholder = 'Нужно 10–11 цифр'; return; }
        me(v); form.hidden = true; done();
      }));
    }));
  }
  function done() {
    bot('Готово, записала:<br>• ' + esc(st.topic || 'Консультация') + '<br>• ' + esc((st.t.when || 'по договорённости').toLowerCase()) + '<br>Перезвоним в рабочее время. До встречи в Soi Éclat!', () => {
      bot('<span style="color:var(--mut);font-size:13px">Это демо: заявка никуда не уходит. На рабочем сайте она сразу придёт администратору в Telegram, а ИИ-администратор предложит свободное время.</span>', () => choose(['Начать заново'], () => { started = false; start(); }));
    });
  }
  function openChat(topic, prefill) {
    lastFocus = document.activeElement;
    ch.classList.add('open'); ch.setAttribute('aria-hidden', 'false'); fab.classList.add('off');
    if (planEl) planEl.classList.add('chat-on');
    if (prefill) { started = false; body.innerHTML = ''; bot('Здравствуйте! Вижу ваш план визита. Уточню детали у администратора — а пока подскажите, когда удобно прийти?', () => { me(prefill); choose(['Утром', 'Днём', 'Вечером', 'В субботу'], w => { st.topic = 'План визита'; st.t.when = w; nm(); }); }); started = true; }
    else { started = false; start(topic); }
    setTimeout(() => $('.chat__top button', ch).focus(), 60);
  }
  function closeChat() {
    ch.classList.remove('open'); ch.setAttribute('aria-hidden', 'true'); fab.classList.remove('off');
    if (planEl) planEl.classList.remove('chat-on');
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  fab.addEventListener('click', () => openChat());
  $('.chat__top button', ch).addEventListener('click', closeChat);
  document.addEventListener('keydown', e => { if (e.key === 'Escape') { closeChat(); closeMenu(); closeMega(); } });
  document.addEventListener('click', e => {
    const a = e.target.closest('[data-book]');
    if (!a) return;
    e.preventDefault(); closeMenu(); closeMega();
    openChat(a.dataset.book || undefined);
  });
  function fabState() {
    const hero = $('.hero');
    const inHero = hero ? scrollY < hero.offsetHeight * .5 : false;
    fab.classList.toggle('in-hero', inHero && !ch.classList.contains('open'));
    if (planEl) { planEl.classList.toggle('in-hero', inHero); planEl.classList.toggle('chat-on', ch.classList.contains('open')); }
  }
  addEventListener('scroll', fabState, { passive: true }); fabState();

  /* ---------- go ---------- */
  function go() { intro(); scrollFx(); if (hasG) ScrollTrigger.refresh(); }
  if (document.fonts && document.fonts.ready) {
    let done1 = false;
    const f = () => { if (done1) return; done1 = true; go(); };
    document.fonts.ready.then(f); setTimeout(f, 2200);
  } else go();
})();
