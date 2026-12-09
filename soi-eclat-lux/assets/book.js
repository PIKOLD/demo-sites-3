/* Онлайн-запись: 4 шага, демо-слоты, ICS в календарь */
(function () {
  'use strict';
  const $ = (s, c) => (c || document).querySelector(s);
  const $$ = (s, c) => Array.from((c || document).querySelectorAll(s));
  const root = $('.bk');
  if (!root) return;
  const rub = n => Math.round(n).toLocaleString('ru-RU').replace(/\u00a0/g, ' ') + ' ₽';
  const state = { service: '', price: 0, doctor: 'любой врач', date: null, time: '', name: '', phone: '', comment: '' };
  const steps = $$('[data-bstep]');
  const tabs = $$('.bk__steps span');
  const DAYS = ['вс', 'пн', 'вт', 'ср', 'чт', 'пт', 'сб'];
  const MONTHS = ['января', 'февраля', 'марта', 'апреля', 'мая', 'июня', 'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря'];
  let first = true;

  function show(n) {
    state.step = n;
    steps.forEach(s => s.hidden = +s.dataset.bstep !== n);
    tabs.forEach((t, i) => {
      t.classList.toggle('on', i === n);
      t.classList.toggle('done', i < n);
    });
    const nav = $('.bk__card .qz__nav');
    if (nav) nav.hidden = n === 4;
    renderSum();
    if (!first) $('.bk').scrollIntoView({ behavior: 'smooth', block: 'start' });
    first = false;
  }
  function renderSum() {
    $('#sumService').textContent = state.service || 'не выбрана';
    $('#sumDoctor').textContent = state.doctor || 'любой врач';
    $('#sumWhen').textContent = state.date ? state.date.d + ' ' + MONTHS[state.date.m] + (state.time ? ', ' + state.time : '') : 'не выбрано';
    $('#sumPrice').textContent = state.price ? 'от ' + rub(state.price) : '—';
    const btn = $('#bnext');
    if (btn) btn.disabled = !canNext();
  }
  function canNext() {
    if (state.step === 0) return !!state.service;
    if (state.step === 1) return !!state.doctor;
    if (state.step === 2) return !!(state.date && state.time);
    return true;
  }

  /* шаг 0: услуга */
  $$('[data-s]', root).forEach(b => b.addEventListener('click', () => {
    $$('[data-s]', root).forEach(x => x.setAttribute('aria-pressed', x === b));
    state.service = b.dataset.s;
    state.price = +b.dataset.p || 0;
    renderSum();
  }));
  /* шаг 1: врач */
  $$('[data-doc]', root).forEach(b => b.addEventListener('click', () => {
    $$('[data-doc]', root).forEach(x => x.setAttribute('aria-pressed', x === b));
    state.doctor = b.dataset.doc;
    renderSum();
  }));

  /* шаг 2: дата и время */
  const days = $('#bdays'), slots = $('#bslots');
  const today = new Date();
  let d0 = new Date(today.getFullYear(), today.getMonth(), today.getDate() + 1);
  for (let i = 0; i < 14; i++) {
    const d = new Date(d0.getFullYear(), d0.getMonth(), d0.getDate() + i);
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'bk__day';
    b.innerHTML = '<small>' + DAYS[d.getDay()] + '</small><b>' + d.getDate() + '</b><small>' + MONTHS[d.getMonth()].slice(0, 3) + '</small>';
    b.disabled = d.getDay() === 0;
    b.setAttribute('aria-pressed', 'false');
    b.addEventListener('click', () => {
      state.date = { d: d.getDate(), m: d.getMonth(), y: d.getFullYear(), label: DAYS[d.getDay()] };
      state.time = '';
      $$('.bk__day', days).forEach(x => x.setAttribute('aria-pressed', x === b));
      renderSlots(d);
      renderSum();
    });
    days.appendChild(b);
  }
  function hash(n) { let x = Math.sin(n) * 10000; return x - Math.floor(x); }
  function renderSlots(d) {
    slots.innerHTML = '';
    const seed = d.getFullYear() * 10000 + (d.getMonth() + 1) * 100 + d.getDate();
    ['10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00', '18:00', '19:00'].forEach((t, i) => {
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'bk__slot'; b.textContent = t;
      b.disabled = hash(seed + i * 7) < .38;
      b.setAttribute('aria-pressed', 'false');
      b.addEventListener('click', () => {
        state.time = t;
        $$('.bk__slot', slots).forEach(x => x.setAttribute('aria-pressed', x === b));
        renderSum();
      });
      slots.appendChild(b);
    });
    const hint = $('#bslothint');
    if (hint) hint.textContent = 'Свободное время на ' + d.getDate() + ' ' + MONTHS[d.getMonth()] + ' — выберите удобное';
  }

  /* шаг 3: контакты */
  const name = $('#bname'), phone = $('#bphone'), comment = $('#bcomment'), cons = $('#bcons');
  if (name) name.addEventListener('input', () => { state.name = name.value.trim(); });
  if (phone) phone.addEventListener('input', () => {
    let v = phone.value.replace(/[^\d+]/g, '');
    if (v && v[0] === '8') v = '+7' + v.slice(1);
    phone.value = v;
    state.phone = v;
  });
  if (comment) comment.addEventListener('input', () => state.comment = comment.value.trim());

  $$('[data-bnext]').forEach(b => b.addEventListener('click', e => {
    e.preventDefault();
    if (!canNext()) return;
    if (state.step === 3) return submit();
    show(state.step + 1);
  }));
  $$('[data-bprev]').forEach(b => b.addEventListener('click', e => { e.preventDefault(); show(state.step - 1); }));

  function submit() {
    if (!state.name || state.name.length < 2) { name && name.focus(); return; }
    if ((state.phone || '').replace(/\D/g, '').length < 10) { phone && phone.focus(); return; }
    if (cons && !cons.checked) { cons.focus(); return; }
    $('#doneText').innerHTML = 'Записываем: <b>' + state.service + '</b><br>' + state.date.d + ' ' + MONTHS[state.date.m] + ', ' + state.time + ' · ' + state.doctor + '<br>Мы позвоним на ' + state.phone + ', чтобы подтвердить время.';
    if (window.SEtrack) window.SEtrack('booking_submit', { service: state.service, doctor: state.doctor, date: state.date.d, time: state.time });
    show(4);
    buildIcs();
  }
  function buildIcs() {
    const d = state.date;
    const [hh, mm] = (state.time || '10:00').split(':').map(Number);
    const start = new Date(d.y, d.m, d.d, hh, mm);
    const end = new Date(start.getTime() + 40 * 60000);
    const fmt = x => x.getFullYear() + String(x.getMonth() + 1).padStart(2, '0') + String(x.getDate()).padStart(2, '0') + 'T' + String(x.getHours()).padStart(2, '0') + String(x.getMinutes()).padStart(2, '0') + '00';
    const ics = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Soi Eclat//Booking//RU', 'BEGIN:VEVENT',
      'UID:' + Date.now() + '@soi-eclat', 'DTSTAMP:' + fmt(new Date()), 'DTSTART:' + fmt(start), 'DTEND:' + fmt(end),
      'SUMMARY:Soi Éclat — ' + state.service, 'LOCATION:Саратов, ул. Московская, 00', 'DESCRIPTION:Врач: ' + state.doctor, 'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
    const a = $('#bics');
    if (a) {
      a.href = 'data:text/calendar;charset=utf-8,' + encodeURIComponent(ics);
      a.download = 'soi-eclat-' + d.d + '-' + (d.m + 1) + '.ics';
      a.hidden = false;
    }
  }

  /* предзаполнение из URL и плана визита */
  const params = new URLSearchParams(location.search);
  const svc = params.get('service');
  if (svc) {
    const b = $$('[data-s]', root).find(x => x.dataset.s.toLowerCase() === svc.toLowerCase()) ||
      $$('[data-s]', root).find(x => x.dataset.s.toLowerCase().indexOf(svc.toLowerCase()) >= 0);
    if (b) b.click();
  }
  renderSum();
  show(0);
})();
