/* Расчёт ведётся в календарных днях. На сервер ничего не уходит. */
(() => {
  'use strict';
  const el = id => document.getElementById(id);
  const arrival = el('arrival');
  const nights = el('nights');
  const guests = el('guests');
  const options = Array.from(document.querySelectorAll('.extras input'));
  const scenes = Array.from(document.querySelectorAll('[data-scene]'));
  const questions = [
    'Можно ли подготовить банный чан и сколько это стоит?',
    'Каковы условия пользования беседкой?',
    'Мы с питомцем. Какие условия проживания с ним?',
    'Едем на машине. Как заехать на парковку?'
  ];
  const plans = [
    [2,13,'Хотим приехать вдвоём.','Свет у кровати в спальне'],
    [3,7,'Планируем семейную поездку.','Обеденный стол у окна'],
    [4,10,'Едем с друзьями.','Гостиная с диваном'],
    [2,1,'','Зимнее крыльцо шале']
  ];
  const fmt = new Intl.DateTimeFormat('ru-RU', { timeZone:'UTC', day:'numeric', month:'long', year:'numeric' });
  const current = new Intl.DateTimeFormat('sv-SE', {timeZone:'Asia/Yekaterinburg'});
  let selected = 0;

  function select(i, resetGuests) {
    selected = i;
    scenes.forEach((button,k) => button.setAttribute('aria-pressed', String(k === i)));
    if (resetGuests && i !== 3) guests.value = plans[i][0];
    const pic = document.querySelector('.scenePic img');
    pic.src = 'photos/p' + plans[i][1] + '-m.jpg';
    pic.alt = plans[i][3];
  }
  function refresh() {
    arrival.min = current.format(new Date());
    let error = '';
    const length = nights.valueAsNumber;
    const people = guests.valueAsNumber;
    if (!nights.validity.valid || !length) error = 'Укажите от 1 до 365 ночей. О более долгой поездке спросите хозяев напрямую.';
    else if (!guests.validity.valid || !people) error = 'Укажите число гостей от 1 до 8.';
    else if (arrival.value && (!arrival.validity.valid || arrival.valueAsDate.getUTCFullYear() > 9998)) {
      error = 'Проверьте дату заезда. Выберите сегодня или более поздний день.';
    }
    if (!error && ((selected === 0 && people !== 2) || (selected < 3 && people === 1))) select(3,false);
    el('problem').textContent = error;
    document.querySelectorAll('[data-inc]').forEach(b => {
      const field = b.parentNode.querySelector('input');
      b.disabled = b.dataset.inc === '1' ? +field.value >= +field.max : +field.value <= +field.min;
    });
    let dates = 'Даты пока не выбраны.';
    el('departure').textContent = 'После выбора даты';
    if (!error && arrival.value) {
      const end = arrival.valueAsDate;
      end.setUTCDate(end.getUTCDate() + length);
      el('departure').textContent = fmt.format(end);
      dates = 'Заезд — ' + fmt.format(arrival.valueAsDate) + '\nВыезд — ' + fmt.format(end);
    }
    const text = [
      'Здравствуйте! Интересует шале Wow Village.',
      plans[selected][2],
      dates,
      'Ночей — ' + length + ', гостей — ' + people + '.',
      ...questions.filter((_,i) => options[i].checked),
      el('note').value.trim(),
      arrival.value ? 'Свободен ли дом на эти даты? Подскажите стоимость, время заезда и выезда.' : 'Какие даты свободны? Подскажите стоимость, время заезда и выезда.'
    ].filter(Boolean).join('\n');
    el('message').textContent = error ? 'Уточните параметры поездки, чтобы собрать запрос.' : text;
    el('copyMsg').disabled = Boolean(error);
    el('copyMsg').dataset.copy = error ? '' : text;
    for (const [id,base] of [['tg','https://t.me/wowvillage_ekb'],['wa','https://wa.me/79120516222']]) {
      const link = el(id);
      link.setAttribute('aria-disabled', String(Boolean(error)));
      if (error) link.removeAttribute('href');
      else link.href = base + '?text=' + encodeURIComponent(text);
    }
  }
  scenes.forEach((button,i) => button.addEventListener('click', () => {
    select(i,true);
    refresh();
  }));
  document.querySelectorAll('[data-inc]').forEach(b => b.addEventListener('click', () => {
    const field = b.parentNode.querySelector('input');
    const next = (parseInt(field.value, 10) || 0) + Number(b.dataset.inc);
    field.value = Math.min(+field.max, Math.max(+field.min, next));
    refresh();
  }));
  document.querySelector('.settings').addEventListener('input', refresh);
  window.addEventListener('pageshow', refresh);
  const scene = Number(new URLSearchParams(location.search).get('scene'));
  select(plans[scene] ? scene : 0,true);
  refresh();
})();
