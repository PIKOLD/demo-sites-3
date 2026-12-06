/* Gaevaya · подключение сайта к боту и системе сертификатов.
   Адрес сервера: window.GV_API (или <html data-api="...">). Пусто — сайт остаётся в демо-режиме.
   Подключение: <script src="gv-api.js"></script> ПОСЛЕ app.js и extras.js. */
(() => {
  const API = (window.GV_API || document.documentElement.dataset.api || '').replace(/\/$/, '');
  if (!API) return;
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const page = location.pathname.split('/').pop() || 'index.html';
  const digits = s => (s || '').replace(/\D/g, '');
  const post = (path, body) => fetch(API + path, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body), keepalive: true })
    .then(r => r.json().catch(() => ({})).then(j => (r.ok ? j : Promise.reject(j))));
  const txt = el => (el ? el.textContent.replace(/\s+/g, ' ').trim() : '');
  const labelOf = inp => { const l = inp.id && $(`label[for="${inp.id}"]`); return txt(l) || inp.placeholder || inp.name || inp.id || 'поле' };

  /* ---------- 1. Все формы с телефоном → заявка в Telegram ---------- */
  const kindOf = f => {
    const c = (f.className + ' ' + (f.closest('section,[id]') || {}).id).toLowerCase();
    if (/pvl|privil/.test(c)) return 'privilege';
    if (/book|slot/.test(c)) return 'booking';
    if (/qform|quiz|pick/.test(c)) return 'quiz';
    if (/^course-/.test(page)) return 'course';
    return 'lead';
  };
  document.addEventListener('submit', e => {
    const f = e.target;
    if (!(f instanceof HTMLFormElement) || f.closest('#gx') || f.classList.contains('ai-in')) return;
    const tel = $('input[type=tel]', f);
    if (!tel || digits(tel.value).length < 10) return;
    const nameEl = $('input[autocomplete=name]', f) || $('input[name=nm]', f) || $$('input:not([type=tel]):not([type=hidden])', f).find(i => /имя|name/i.test(labelOf(i) + i.id));
    const data = {};
    $$('input,textarea,select', f).forEach(i => { if (i === tel || i === nameEl || i.type === 'hidden' || i.type === 'submit') return; if ((i.type === 'checkbox' || i.type === 'radio') && !i.checked) return; if (i.value) data[labelOf(i)] = i.value });
    const sel = $$('.chip.sel,.opt.sel,.tl.sel,[aria-pressed=true]', f).map(txt).filter(Boolean);
    if (sel.length) data['Выбрано'] = sel.join(' · ');
    const qz = f.closest('#pick,.quiz,[data-quiz]');
    if (qz) { const pl = $$('.pl li', qz).map(li => txt(li)).filter(Boolean); if (pl.length) data['Ответы'] = pl.join(' | '); const rec = $('.rec b', qz); if (rec) data['Рекомендация'] = txt(rec) }
    const h = $('h1', document) || $('h2', f) || $('h3', f);
    post('/api/lead', { type: kindOf(f), name: nameEl ? nameEl.value.trim() : '', phone: tel.value.trim(), page, data: Object.assign({ 'Страница': txt(h) }, data) }).catch(() => {});
  }, true);

  /* ---------- 2. Чат на сайте: если гостья оставила телефон — заявка ---------- */
  document.addEventListener('submit', e => {
    const f = e.target;
    if (!f.classList || !f.classList.contains('ai-in')) return;
    const v = ($('input', f) || {}).value || '';
    if (digits(v).length < 10) return;
    const log = $$('.ai-log .ai-m:not(.ty)').slice(-8).map(m => (m.classList.contains('bot') ? 'Бот: ' : 'Гость: ') + txt(m)).join('\n');
    post('/api/lead', { type: 'chat', name: '', phone: v.trim(), page, data: { 'Переписка': log.slice(-1500) } }).catch(() => {});
  }, true);

  /* ---------- 3. Подарочный сертификат: настоящая оплата и выдача ---------- */
  const gx = $('#gx');
  if (!gx) return;
  // доставка: добавляем e-mail получателя и покупателя
  const dl = $('[data-dl]', gx);
  if (dl && !$('[data-gv-mail]', dl)) {
    const b = document.createElement('button'); b.type = 'button'; b.className = 'chip'; b.dataset.gvMail = '1'; b.textContent = 'E-mail получателю';
    dl.prepend(b);
    b.addEventListener('click', () => { $$('.chip', dl).forEach(x => x.classList.toggle('sel', x === b)); $$('.s-dl', gx).forEach(x => x.textContent = 'E-mail') });
  }
  const phWrap = $('#g-ph') && $('#g-ph').closest('.fld');
  if (phWrap && !$('#g-em')) {
    phWrap.insertAdjacentHTML('afterend', '<div class="fld" id="g-emwrap"><label for="g-em">E-mail получателя</label><input id="g-em" type="email" placeholder="name@mail.ru" autocomplete="off"></div><div class="fld"><label for="g-bem">Ваш e-mail для чека и копии</label><input id="g-bem" type="email" placeholder="для чека" autocomplete="email"></div>');
  }
  const emWrap = $('#g-emwrap');
  const dlNow = () => txt($('.chip.sel', dl)) || 'Telegram';
  const syncMail = () => { if (emWrap) emWrap.hidden = !/mail/i.test(dlNow()) };
  if (dl) dl.addEventListener('click', () => setTimeout(syncMail, 0)); syncMail();

  const rub = s => parseInt(digits(s), 10) || 0;
  const state = () => {
    const tl = $('.tl.sel', gx), d = $('.dz button.sel', gx), when = $('[data-when] .chip.sel', gx), occ = $('[data-occ] .chip.sel', gx);
    const tab = $('.seg .sel', gx), isSrv = tab && tab.dataset.tab === 'srv';
    const mode = dlNow();
    return {
      amount: tl ? rub(tl.dataset.am) : 10000,
      service: isSrv && tl ? tl.dataset.sv : '',
      design: d ? d.dataset.d : 'chrome',
      occasion: txt(occ),
      to: ($('#g-to') || {}).value || '', from: ($('#g-fr') || {}).value || '', message: ($('#g-ms') || {}).value || '',
      delivery: /mail/i.test(mode) ? 'email' : /telegram/i.test(mode) ? 'telegram' : 'link',
      delivery_label: mode,
      recipient_email: ($('#g-em') || {}).value || '', recipient_phone: ($('#g-ph') || {}).value || '',
      buyer_name: ($('#g-fr') || {}).value || '', buyer_phone: ($('#g-ph') || {}).value || '', buyer_email: ($('#g-bem') || {}).value || '',
      send_at: when && /дат/i.test(txt(when)) && $('#g-date').value ? $('#g-date').value : null,
      pay_method: txt($('[data-pay] .chip.sel', gx))
    };
  };
  const loadQR = () => window.qrcode ? Promise.resolve() : new Promise((ok, no) => { const s = document.createElement('script'); s.src = 'https://cdnjs.cloudflare.com/ajax/libs/qrcode-generator/1.4.4/qrcode.min.js'; s.onload = ok; s.onerror = no; document.head.append(s) });
  const drawQR = url => loadQR().then(() => {
    const q = window.qrcode(0, 'M'); q.addData(url); q.make();
    const n = q.getModuleCount(); let p = '';
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (q.isDark(y, x)) p += `M${x} ${y}h1v1h-1z`;
    $$('.qr', gx).forEach(svg => { svg.setAttribute('viewBox', `-1 -1 ${n + 2} ${n + 2}`); svg.innerHTML = `<rect x="-1" y="-1" width="${n + 2}" height="${n + 2}" fill="#fff"/><path d="${p}" fill="#2A1C16"/>` });
  }).catch(() => {});
  const certUrl = (c, k) => new URL(`cert.html?c=${encodeURIComponent(c)}&k=${encodeURIComponent(k)}`, location.href).href;
  const finish = (r, s) => {
    const url = certUrl(r.code, r.key);
    $$('.bk-no', gx).forEach(e => e.textContent = r.code);
    drawQR(url);
    const fin = $$('.gs', gx).pop(), p = fin && $('p.s', fin);
    if (p) {
      const share = r.tg_link || url, msg = encodeURIComponent(`Тебе подарок — сертификат в студию Beauty Home Евгении Гаевой 🎁 ${share}`);
      let how = s.delivery === 'email' ? `Письмо с сертификатом уйдёт на <b>${s.recipient_email}</b>${s.send_at ? ' ' + s.send_at.split('-').reverse().join('.') : ' сейчас'}.` :
        `Отправьте получателю ссылку: <a href="https://t.me/share/url?url=${encodeURIComponent(share)}" target="_blank" rel="noopener">в Telegram</a> · <a href="https://wa.me/${digits(s.recipient_phone)}?text=${msg}" target="_blank" rel="noopener">в WhatsApp</a>.`;
      p.innerHTML = `Номер <b>${r.code}</b>. ${how} <a href="${url}" target="_blank" rel="noopener">Открыть сертификат</a>${r.test ? ' · <i>тестовый режим: оплата не списывалась</i>' : ''}`;
    }
    const nx = $('.gx-nav .next', gx); if (nx) nx.click();
  };
  document.addEventListener('click', e => {
    const b = e.target.closest && e.target.closest('#gx .pay');
    if (!b) return;
    e.preventDefault(); e.stopImmediatePropagation();
    const s = state();
    if (s.delivery === 'email' && !/.+@.+\..+/.test(s.recipient_email)) { const i = $('#g-em'); alert('Укажите e-mail получателя (шаг 4)'); if (i) i.focus(); return }
    if (digits(s.buyer_phone).length < 10) { alert('Укажите телефон (шаг 4) — по нему мы найдём сертификат, если что-то пойдёт не так'); return }
    b.classList.add('paying'); const t = b.firstChild, old = t.textContent; t.textContent = 'Создаём платёж… ';
    post('/api/cert', s).then(r => {
      if (r.pay_url) { t.textContent = 'Переходим к оплате… '; location.href = r.pay_url; return }
      b.classList.remove('paying'); t.textContent = old; finish(r, s);
    }).catch(err => { b.classList.remove('paying'); t.textContent = old; alert((err && err.error) || 'Не получилось создать сертификат. Попробуйте ещё раз или напишите нам в Telegram.') });
  }, true);
})();
