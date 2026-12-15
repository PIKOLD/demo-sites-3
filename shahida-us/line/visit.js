(() => {
  'use strict';
  const id = name => document.getElementById(name);
  const banner = id('firstVisit'), first = id('first'), treatment = id('treatment');
  if (!banner || !first || !treatment || id('firstVisitDialog')) return;
  const ru = document.documentElement.lang.startsWith('ru');
  const t = (en, rus) => ru ? rus : en;
  const arrow = '<svg width="22" height="22" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12h16m-7-7 7 7-7 7"/></svg>';
  const escape = value => String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
  // Reuse the complete price list before the appointment form narrows its options.
  const catalog = [...treatment.options].filter(o => o.dataset.group).map(o => {
    const parts = o.text.split(' · ');
    const price = parts.length > 1 ? parts.pop() : '';
    return {key:o.value, group:o.dataset.group, label:escape(parts.join(' · ')), price:escape(price)};
  });
  const groups = [
    ['facials', t('Facial care','Уход за лицом'), 0],
    ['permanent-makeup', t('Permanent makeup','Перманентный макияж'), 6],
    ['technology', t('Device treatments','Аппаратные процедуры'), 0],
    ['injectables', t('Injectables','Инъекции'), 2]
  ].map(([key,label,index]) => ({
    key, label,
    items: catalog.filter(item => item.group === key),
    sample: catalog.find(item => item.key === key + '-' + index)
  }));
  const caption = t('First visit','Первый визит');
  const terms = t('Ask the studio if this offer is still available and which treatments qualify.', 'Уточните в студии, действует ли предложение и на какие процедуры оно распространяется.');
  const question = t('Does the 20% first-treatment discount apply to my visit?', 'Действует ли для меня скидка 20% на первую процедуру?');
  const lines = Array.from({length:29}, (_, i) =>
    '<path d="M' + (138+i*4.2) + ' -8C' + (372-i*1.8) + ' ' + (66-i*3) + ' ' + (50+i*2) + ' ' + (119+i*1.8) + ' ' + (176+i*6) + ' 222"/>'
  ).join('');
  const artwork = '<div class="fv-art" aria-hidden="true"><div class="fv-stock"><div class="fv-card">'+
    '<svg viewBox="0 0 344 206" fill="none" stroke="currentColor" stroke-width=".7" preserveAspectRatio="none">'+lines+'</svg>'+
    '<span>Sense <i>of</i> Beauty</span><strong>20<span>%</span></strong><small>Brooklyn &nbsp; NYC</small></div></div></div>';
  banner.setAttribute('aria-labelledby','fvHeading');
  banner.innerHTML = '<div class="wrap fv-layout"><div class="fv-copy"><span class="fv-tag">'+caption+'</span>'+
    '<h2 id="fvHeading">'+t('20% off your first treatment','Скидка 20% на первую процедуру')+'</h2>'+
    '<p>'+terms+'</p><button type="button" class="fv-cta" data-first>'+t('Check the offer','Уточнить условия')+arrow+'</button></div>'+artwork+'</div>';
  const box = document.createElement('dialog');
  box.id = 'firstVisitDialog';
  box.setAttribute('aria-labelledby','fvQuestion');
  box.innerHTML = '<div class="fv-top"><button type="button" class="fv-back" hidden>'+arrow+t('Back','Назад')+'</button>'+
    '<div class="fv-step"></div><button type="button" class="fv-close" aria-label="'+t('Close','Закрыть')+'"><svg width="21" height="21" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M5 5l14 14M5 19L19 5"/></svg></button></div>'+
    '<div class="fv-panel"><h2 id="fvQuestion" tabindex="-1"></h2><p id="fvExplain"></p><div class="fv-options"></div></div>';
  document.body.append(box);
  const part = selector => box.querySelector(selector);
  const back = part('.fv-back'), title = id('fvQuestion'), text = id('fvExplain'), options = part('.fv-options');
  const reset = () => { box.scrollTop = 0; title.focus({preventScroll:true}); };
  const consultation = key => '<button type="button" class="fv-consult" data-fv-key="'+key+'">'+t('Start with a consultation','Начать с консультации')+arrow+'</button>';
  function showGroups() {
    back.hidden = true;
    part('.fv-step').textContent = caption + '   /   1 ' + t('of','из') + ' 2';
    title.textContent = t('Which service interests you?', 'Что вас интересует?');
    text.textContent = t('Examples show regular prices. Ask the studio to confirm the 20% offer before you book.', 'Для примера указаны цены без скидки. Условия акции 20% нужно подтвердить в студии.');
    options.innerHTML = groups.map(({label,key,sample}) =>
      '<button type="button" data-fv-group="'+key+'"><span><b>'+label+'</b>'+
      (sample ? '<small>'+sample.label+' · '+sample.price+'</small>' : '') + '</span>'+arrow+'</button>'
    ).join('') + consultation('general');
    reset();
  }
  function showGroup(group) {
    back.hidden = false;
    part('.fv-step').textContent = '2 ' + t('of','из') + ' 2';
    title.textContent = group.label;
    text.textContent = t('Choose a treatment or a consultation. Your request will include a question about the 20% offer.', 'Выберите процедуру или консультацию. Добавим в заявку вопрос о скидке 20%.');
    options.innerHTML = consultation(group.key) + group.items.map(item =>
      '<button type="button" data-fv-key="'+item.key+'"><span>'+item.label+'</span><b class="fv-rate">'+item.price+'</b>'+arrow+'</button>'
    ).join('');
    reset();
  }
  document.querySelectorAll('[data-first]').forEach(trigger => {
    trigger.setAttribute('aria-haspopup','dialog');
    trigger.setAttribute('aria-controls',box.id);
    trigger.addEventListener('click', e => {
      e.preventDefault();
      document.querySelector('dialog[open]')?.close();
      box.showModal();
      const group = groups.find(g=>g.key===(trigger.dataset.interest||document.body.dataset.category));
      if(group)showGroup(group);else showGroups();
    });
  });
  part('.fv-close').onclick = () => box.close();
  back.onclick = showGroups;
  box.addEventListener('click', e => {
    if (e.target === box) {
      const r = box.getBoundingClientRect();
      if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) box.close();
    }
    const button = e.target.closest('button');
    if (!button) return;
    const group = groups.find(g => g.key === button.dataset.fvGroup);
    if (group) showGroup(group);
    if (button.dataset.fvKey) {
      box.close();
      first.checked = true;
      // The current form reads the label on review, so unchecking still removes the question.
      first.parentElement.replaceChildren(first, document.createTextNode(question));
      window.startVisit(button.dataset.fvKey);
    }
  });
  if (matchMedia('(hover:hover) and (prefers-reduced-motion:no-preference)').matches) {
    const art = banner.querySelector('.fv-art');
    art.addEventListener('pointermove', e => {
      const bounds = art.getBoundingClientRect();
      art.style.setProperty('--fv-x', (0.5-(e.clientY-bounds.top)/bounds.height)*16+'deg');
      art.style.setProperty('--fv-y', ((e.clientX-bounds.left)/bounds.width-0.5)*24+'deg');
    }, {passive:true});
    art.onpointerleave = () => {art.style.removeProperty('--fv-x');art.style.removeProperty('--fv-y')};
  }
})();
