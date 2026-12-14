/* Заявки и цели. Сохраняем только метки наших объявлений в рамках вкладки.
   Не передаём в Метрику данные форм, телефоны, тексты чата или ключи сертификатов. */
(() => {
  const params = new URLSearchParams(location.search);
  const sourceKey = 'gv_direct_v1';
  let ad = '';
  try {
    if (params.has('utm_source') || params.has('yclid')) {
      sessionStorage.removeItem(sourceKey);
      if (params.get('utm_source') === 'yandex' && params.get('utm_medium') === 'cpc') {
        ad = [params.get('utm_campaign'), params.get('utm_content')].join('/');
        if (/^(pmu|school)_\d{1,15}\/(brows|lips|eyes|base|magnum|pro3d)_\d{1,15}$/.test(ad)) sessionStorage.setItem(sourceKey, ad);
        else ad = '';
      }
    } else ad = sessionStorage.getItem(sourceKey) || '';
  } catch {}
  if (ad) document.querySelector('.demo')?.remove();
  // Переход из поиска сразу к #pm пропускает основную кнопку в шапке прайса.
  const group = /^pmu_\d+\/(brows|lips|eyes)_\d+$/.exec(ad)?.[1];
  const intro = document.querySelector('#pm aside p');
  if (group && intro && location.hash === '#pm') {
    const service = {brows:'ПМ бровей', lips:'ПМ губ', eyes:'Межресничка'}[group];
    const row = [...document.querySelectorAll('#pm .plist li')].find(li => li.querySelector('span')?.textContent === service);
    const booking = document.querySelector('.phero .cta a.btn-lime')?.cloneNode(true);
    if (booking && row) {
      const price = document.createElement('strong');
      price.style.cssText = 'display:block;margin:16px 0 10px;font-size:17px';
      price.textContent = service + ' · ' + row.querySelector('b').textContent;
      booking.classList.add('btn-sm');
      intro.after(price, booking);
    }
  }
  const id = Number(window.GV_METRIKA_ID);
  if (Number.isSafeInteger(id) && id > 0) {
    window.ym = window.ym || function () { (window.ym.a = window.ym.a || []).push(arguments) };
    window.ym.l = Date.now();
    const tag = document.createElement('script');
    tag.async = true; tag.src = 'https://mc.yandex.ru/metrika/tag.js?id=' + id;
    document.head.append(tag);
    window.ym(id, 'init', {webvisor: false, clickmap: false, trackLinks: false, accurateTrackBounce: true});
  }
  const goal = name => {
    try { if (id > 0 && window.ym) window.ym(id, 'reachGoal', name) } catch {}
  };
  document.addEventListener('click', e => {
    if (e.target.closest('[data-book],a[href^="https://dikidi.net/"]:not(.xp-slot)')) goal('gv_booking_click');
  }, true);
  const sendLead = async body => {
    if (ad) body.data['Источник рекламы'] = 'Яндекс Директ · ' + ad;
    const r = await fetch(window.GV_API.replace(/\/$/, '') + '/api/lead', {
      method: 'POST', headers: {'Content-Type':'application/json'}, body: JSON.stringify(body), keepalive: true
    });
    const result = await r.json();
    if (!r.ok || !result.ok || !result.id) throw result;
    goal(({course:'gv_course', quiz:'gv_school_quiz', offer:'gv_offer', chat:'gv_chat', cert_req:'gv_gift_request'})[body.type] || 'gv_contact');
    return result;
  };
/* ---------- 0. Спецпредложение (карта привилегий): после формы — готовое сообщение в WhatsApp/Telegram + заявка в отчётность ---------- */
(() => {
  const API = (window.GV_API || document.documentElement.dataset.api || '').replace(/\/$/, '');
  const STUDIO = { wa: '79271180003', tg: 'https://t.me/+79271180003' };
  const KEY = 'bh_privilege_v1', SENT = 'bh_privilege_lead';
  const read = k => { try { return JSON.parse(localStorage.getItem(k) || 'null') } catch (e) { return null } };
  const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)) } catch (e) {} };
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, x => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[x]));
  const post = (path, body) => fetch(API + path, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body), keepalive: true }).then(r => r.json());
  const css = `.gv-send{margin:16px 0 6px;padding:16px;border-radius:18px;background:rgba(214,243,59,.12);border:1px solid rgba(214,243,59,.45)}
.gv-send b.t{display:block;font:800 15px/1.25 Unbounded,Manrope,sans-serif;margin-bottom:4px}
.gv-send p{margin:0 0 12px;font-size:13px;opacity:.8}
.gv-send .row{display:grid;grid-template-columns:1fr 1fr;gap:8px}
.gv-send a{display:flex;align-items:center;justify-content:center;gap:8px;min-height:48px;border-radius:99px;font:800 14px Manrope,sans-serif;text-decoration:none;color:#fff;transition:transform .2s}
.gv-send a:hover{transform:translateY(-2px)}
.gv-send .wa{background:#25D366}.gv-send .tg{background:#2AABEE}
.gv-send a.ok::after{content:" ✓"}
.gv-send small{display:block;margin-top:8px;font-size:12px;opacity:.7;min-height:1em}`;

  let lead = read(SENT);                       // {code, id, k}
  const ensureLead = s => {
    if (!API || (lead && lead.code === s.code)) return Promise.resolve(lead);
    const offer = (document.querySelector('.pvl-card-val') || {}).textContent || '';
    lead = { code: s.code };                    // не дублируем заявку при повторном открытии
    return sendLead({ type: 'offer', name: s.name, phone: s.phone, page: location.pathname.split('/').pop() || 'index.html',
      data: { 'Предложение': ('Карта привилегий ' + offer).trim(), 'Код карты': s.code, 'Дата рождения': s.birth ? s.birth.split('-').reverse().join('.') : '' } })
      .then(r => { if (r && r.ok) { lead = { code: s.code, id: r.id, k: r.k }; save(SENT, lead) } return lead }).catch(() => { lead = null; return null });
  };
  const mark = ch => ensureLead(read(KEY) || {}).then(l => { if (API && l && l.id) post('/api/lead/mark', { id: l.id, k: l.k, channel: ch }).catch(() => {}) });

  const message = s => {
    const offer = ((document.querySelector('.pvl-card-val') || {}).textContent || '').trim();
    return ['Здравствуйте! Хочу воспользоваться спецпредложением — картой привилегий' + (offer ? ' ' + offer : '') + ' на первый визит.',
      'Имя: ' + s.name, 'Телефон: ' + s.phone, 'Код карты: ' + s.code, s.birth ? 'Дата рождения: ' + s.birth.split('-').reverse().join('.') : '',
      'Подскажите, пожалуйста, свободное время для записи.'].filter(Boolean).join('\n');
  };

  const inject = () => {
    const done = document.getElementById('pvlDone'), s = read(KEY);
    if (!done || done.hidden || !s || !s.code) return;
    ensureLead(s).then(result => {
      if (result?.id) done.querySelectorAll('p').forEach(p => {
        if (p.dataset.gvPending) { delete p.dataset.gvPending; p.textContent = 'Заявка принята. Администратор свяжется с вами.'; }
      });
    });
    let box = done.querySelector('.gv-send');
    if (!box) {
      if (!document.getElementById('gv-send-css')) { const st = document.createElement('style'); st.id = 'gv-send-css'; st.textContent = css; document.head.append(st) }
      box = document.createElement('div'); box.className = 'gv-send';
      const anchor = done.querySelector('.pvl-balance') || done.querySelector('.pvl-code');
      (anchor || done.firstElementChild).insertAdjacentElement('afterend', box);
      // в демо-тексте «номер никуда не отправляется» — заменяем, если сервер подключён
      if (API) done.querySelectorAll('p').forEach(p => { if (/никуда не отправляется/.test(p.textContent)) { p.dataset.gvPending = '1'; p.textContent = 'Сохраните код и отправьте сообщение администратору.' } });
    }
    const text = message(s);
    box.innerHTML = `<b class="t">Отправьте заявку администратору</b><p>Сообщение уже готово — выберите, где вам удобнее переписываться:</p>
      <div class="row"><a class="wa" href="https://wa.me/${STUDIO.wa}?text=${encodeURIComponent(text)}" target="_blank" rel="noopener" data-ch="whatsapp">WhatsApp</a>
      <a class="tg" href="${STUDIO.tg}" target="_blank" rel="noopener" data-ch="telegram">Telegram</a></div><small></small>`;
    box.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
      a.classList.add('ok'); mark(a.dataset.ch);
      if (a.dataset.ch === 'telegram') {
        const note = box.querySelector('small');
        (navigator.clipboard ? navigator.clipboard.writeText(text) : Promise.reject()).then(() => { note.textContent = 'Текст скопирован — вставьте его в чат Telegram.' })
          .catch(() => { note.innerHTML = 'Скопируйте текст: <br>' + esc(text).replace(/\n/g, '<br>') });
      }
    }));
  };
  const start = () => {
    const done = document.getElementById('pvlDone');
    if (!done) return false;
    new MutationObserver(inject).observe(done, { attributes: true, attributeFilter: ['hidden'] });
    inject();
    return true;
  };
  if (!start()) { let n = 0; const t = setInterval(() => { if (start() || ++n > 20) clearInterval(t) }, 300) }
})();

(() => {
  const API = (window.GV_API || document.documentElement.dataset.api || '').replace(/\/$/, '');
  if (!API) return;
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const page = location.pathname.split('/').pop() || 'index.html';
  if (/^course-/.test(page) && params.get('payment') === 'return') {
    const note = document.createElement('p');
    note.className = 'lead';
    note.setAttribute('role', 'status');
    note.textContent = 'Статус платежа проверьте в ЮKassa. Если деньги списались, повторно оплачивать не нужно. Студия свяжется с вами после подтверждения.';
    $('#apply form')?.before(note);
  }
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
  document.addEventListener('submit', async e => {
    const f = e.target;
    if (!(f instanceof HTMLFormElement) || f.closest('#gx') || f.closest('#pvl') || f.classList.contains('ai-in')) return;
    const tel = $('input[type=tel]', f);
    if (!tel) return;
    e.preventDefault();
    if (f.dataset.sending) return;
    if (digits(tel.value).length < 10) { tel.focus(); tel.setCustomValidity('Проверьте номер телефона'); tel.reportValidity(); tel.oninput = () => tel.setCustomValidity(''); return }

    const nameEl = $('input[autocomplete=name]', f) || $('input[name=nm]', f) || $$('input:not([type=tel]):not([type=hidden])', f).find(i => /имя|name/i.test(labelOf(i) + i.id));
    const data = {};
    $$('input,textarea,select', f).forEach(i => { if (i.name === "tariff") { if (i.checked) data["Формат обучения"] = i.value; return } if (i === tel || i === nameEl || i.type === 'hidden' || i.type === 'submit') return; if ((i.type === 'checkbox' || i.type === 'radio') && !i.checked) return; if (i.value) data[labelOf(i)] = i.value });
    const sel = $$('.chip.sel,.opt.sel,.tl.sel,[aria-pressed=true]', f).map(txt).filter(Boolean);
    if (sel.length) data['Выбрано'] = sel.join(' · ');
    const qz = f.closest('#pick,.quiz,[data-quiz]');
    if (qz) { const pl = $$('.pl li', qz).map(li => txt(li)).filter(Boolean); if (pl.length) data['Ответы'] = pl.join(' | '); const rec = $('.rec b', qz); if (rec) data['Рекомендация'] = txt(rec) }
    const h = $('h1', document) || $('h2', f) || $('h3', f);
    const button = e.submitter || $('button:not([type=button])', f);
    f.dataset.sending = '1';
    if (button) button.disabled = true;
    try {
      await sendLead({type: kindOf(f), name: nameEl ? nameEl.value.trim() : '', phone: tel.value.trim(), page, data: Object.assign({'Страница': txt(h)}, data)});
      f.classList.add('sent');
      f.dispatchEvent(new Event('gv-request-saved'));
    } catch (err) {
      alert(err?.error || 'Не получили подтверждение заявки. Проверьте связь или позвоните в студию.');
    } finally {
      delete f.dataset.sending;
      if (button) button.disabled = false;
    }
  }, true);

  /* ---------- 2. Чат на сайте: если гостья оставила телефон — заявка ---------- */
  document.addEventListener('submit', e => {
    const f = e.target;
    if (!f.classList || !f.classList.contains('ai-in')) return;
    const v = ($('input', f) || {}).value || '';
    if (digits(v).length < 10) return;
    const log = $$('.ai-log .ai-m:not(.ty)').slice(-8).map(m => (m.classList.contains('bot') ? 'Бот: ' : 'Гость: ') + txt(m)).join('\n');
    sendLead({ type: 'chat', name: '', phone: v.trim(), page, data: { 'Переписка': log.slice(-1500) } }).catch(() => {});
  }, true);

  /* ---------- 3. Подарочный сертификат: настоящая оплата и выдача ---------- */
  const gx = $('#gx');
  if (!gx) return;
  const button = $('.pay', gx);
  const online = window.GV_CERT_CHECKOUT === true;
  const payLabel = online ? 'Оплатить онлайн' : 'Оставить заявку';
  button.firstChild.textContent = payLabel;
  button.disabled = false;
  if (online) {
    $('.gs .pay + .note', gx).textContent = 'Способ оплаты выберете на странице ЮKassa. После оплаты вернитесь в студию по ссылке на этой странице.';
  }
  function unlock() {
    button.disabled = false; button.classList.remove('paying'); button.firstChild.textContent = payLabel;
    $('.gx-nav .back', gx).disabled = false;
  }
  window.addEventListener('pageshow', e => { if (e.persisted) unlock() });
  button.addEventListener('click', async () => {
    if (button.disabled) return;
    const tile = $('[data-pane]:not([hidden]) .tl.sel', gx);
    if (!tile) return alert('Выберите подарок на первом шаге');
    const amount = Number(digits(tile.dataset.am));
    const service = tile.closest('[data-pane]').dataset.pane === 'srv' ? tile.dataset.sv : '';
    const phone = $('#g-ph').value.trim();
    const name = $('#g-fr').value.trim();
    const delivery = txt($('[data-dl] .sel', gx));
    const date = $('#g-dwrap').hidden ? '' : $('#g-date').value;
    const design = $('.dz button.sel', gx)?.dataset.d || 'chrome';
    const occasion = txt($('[data-occ] .sel', gx));
    button.disabled = true; button.classList.add('paying');
    $('.gx-nav .back', gx).disabled = true;
    button.firstChild.textContent = online ? 'Создаём платёж…' : 'Отправляем…';
    try {
      if (!online) {
        await sendLead({type:'cert_req', page, name, phone, data:{
          'Подарок': service || 'Номинал', 'Сумма': amount + ' ₽', 'Доставка': delivery,
          'Дата': date || 'После оплаты', 'Дизайн': design, 'Повод': occasion,
          'Кому': $('#g-to').value, 'Поздравление': $('#g-ms').value
        }});
        gx.dispatchEvent(new Event('gv-request-saved'));
        return;
      }
      const health = await fetch(API + '/health', {cache:'no-store'}).then(r => r.json());
      if (!health.checkout_live || health.test_mode !== false || !health.yookassa) throw {error:'Оплата временно недоступна. Свяжитесь со студией.'};
      const r = await post('/api/cert', {amount, service, design, occasion, to: $('#g-to').value, from:name,
        message:$('#g-ms').value, buyer_name:name, buyer_phone:phone, delivery:'link',
        delivery_label:delivery, send_at:date || null});
      if (!r.ok || r.test || r.status !== 'pending' || !r.pay_url || new URL(r.pay_url).protocol !== 'https:') throw {};
      goal('gv_checkout');
      location.assign(r.pay_url);
    } catch (err) {
      unlock();
      alert(err?.error || 'Не удалось подтвердить оформление. Проверьте связь или позвоните в студию.');
    }
  });
})();
})();
