/* Диагностика кожи: короткий тест + интерактивная карта лица */
(function () {
  'use strict';
  const $ = (s, c) => (c || document).querySelector(s);
  const $$ = (s, c) => Array.from((c || document).querySelectorAll(s));
  const rub = n => Math.round(n).toLocaleString('ru-RU').replace(/\u00a0/g, ' ') + ' ₽';
  const card = $('.qz');
  if (!card) return;

  const RES = {
    dull: { label: 'Тусклый тон и усталость', title: 'Вернуть <em>свет</em>', text: 'Кожа выглядит серой не потому, что «постарела», а потому что замедлилось обновление и не хватает влаги. Начинаем с мягкого очищения, влаги и стимуляции обновления.', items: [['Биоревитализация, лицо', 6500], ['Аппаратный уход «Сияние»', 4000], ['Пилинг поверхностный', 2800]], rhythm: '3 визита за 6 недель, далее поддержка раз в 2–3 месяца' },
    lines: { label: 'Мимические морщины', title: 'Сохранить <em>мимику</em>', text: 'Задача — не стереть выражение лица, а снять гипертонус там, где он формирует залом. Работаем микродозами и оцениваем результат в движении.', items: [['Консультация врача', 1500], ['Ботулинотерапия, 1 зона', 4500], ['Биоревитализация, лицо', 6500]], rhythm: '1 визит, контроль через 14 дней' },
    acne: { label: 'Акне и постакне', title: 'Работать с <em>причиной</em>', text: 'Взрослое акне — это протокол, а не «просто прыщи». Сначала диагностика и снятие воспаления, потом — работа с постакне и рубцами.', items: [['Диагностическая консультация', 1500], ['Программа лечения акне, визит', 3000], ['Восстановление барьера', 3200]], rhythm: 'визиты по плану 3–6 месяцев' },
    dry: { label: 'Сухость и стянутость', title: 'Вернуть <em>комфорт</em>', text: 'Сухость почти всегда двусторонняя история: не хватает воды и повреждён барьер. Поэтому начинаем не с агрессивных процедур, а с восстановления.', items: [['Биоревитализация, лицо', 6500], ['Восстановление барьера', 3200], ['Skin Fitness 25+, старт', 3500]], rhythm: '2 визита с интервалом 3 недели' },
    pig: { label: 'Пигментация и неровный тон', title: 'Выровнять <em>тон</em>', text: 'Пигмент любит агрессию и яркое солнце. Работаем постепенно, с подготовкой и обязательным SPF 50 — иначе результат не удержится.', items: [['Пилинг поверхностный', 2800], ['Аппаратный уход «Сияние»', 4000], ['Skin Fitness 25+, старт', 3500]], rhythm: 'курс 3–4 процедуры осенью или зимой' },
    prev: { label: 'Профилактика 25+', title: 'Инвестиция в <em>ресурс</em>', text: 'Морщин ещё нет, но кожа уже получает солнце и стресс. Это лучший момент, чтобы заложить привычки, которые будут работать через десять лет.', items: [['Skin Fitness 25+, старт', 3500], ['Пилинг поверхностный', 2800], ['Биоревитализация, лицо', 6500]], rhythm: '4 визита в год + домашний протокол' }
  };
  const ADD = {
    31: [['Биостимуляторы, 1 процедура', 12000]],
    39: [['Биостимуляторы, 1 процедура', 12000], ['RF-лифтинг, лицо', 5500]],
    46: [['Биостимуляторы, 1 процедура', 12000], ['RF-лифтинг, лицо', 5500], ['Биоревитализация, шея и декольте', 8500]]
  };
  const AGE_LABEL = { 25: '25–30 лет', 31: '31–38 лет', 39: '39–45 лет', 46: '46+' };
  const state = { topic: 'dull', age: '31', sens: 'calm', goal: 'long' };
  const steps = $$('.qz__step');
  const bar = $('.qz__bar i');
  const counter = $('.qz__count');
  const nav = $('.qz__nav');
  const res = $('.qz__res');
  const total = steps.length;

  function show(i) {
    i = Math.max(0, Math.min(total - 1, i));
    state.step = i;
    steps.forEach((s, n) => s.hidden = n !== i);
    if (bar) bar.style.transform = 'scaleX(' + ((i + 1) / total) + ')';
    if (counter) counter.textContent = '0' + (i + 1) + ' / 0' + total;
    const next = $('[data-next]', card), prev = $('[data-prev]', card);
    if (next) next.disabled = false;
    if (prev) prev.style.visibility = i === 0 ? 'hidden' : 'visible';
  }
  function setOption(btn) {
    $$('.qz__opt[data-group="' + btn.dataset.group + '"]').forEach(b => b.setAttribute('aria-pressed', b === btn));
    state[btn.dataset.group] = btn.dataset.v;
  }
  $$('.qz__opt').forEach(b => b.addEventListener('click', () => setOption(b)));
  $('[data-next]').addEventListener('click', e => {
    e.preventDefault();
    if (state.step === total - 1) return result();
    show(state.step + 1);
  });
  $('[data-prev]').addEventListener('click', e => { e.preventDefault(); show(state.step - 1); });

  function result() {
    const base = RES[state.topic] || RES.dull;
    let items = base.items.slice();
    if (ADD[state.age] && state.topic !== 'acne') items = items.concat(ADD[state.age]);
    if (state.sens === 'sensitive') items.push(['Восстановление барьера', 3200]);
    if (state.goal === 'fast') items = items.slice(0, 3);
    if (state.goal === 'min') items = items.slice(0, 2);
    const seen = new Set();
    items = items.filter(it => { if (seen.has(it[0])) return false; seen.add(it[0]); return true; });
    const sum = items.reduce((a, i) => a + i[1], 0);
    const id = 'SE-' + new Date().getFullYear() + '-' + Math.floor(1000 + Math.random() * 9000);
    if (window.SEtrack) window.SEtrack('quiz_complete', { topic: state.topic, age: state.age });
    res.innerHTML = `
      <span class="tag">Паспорт кожи · ${id}</span>
      <h2>${base.title}</h2>
      <p style="color:var(--mut);font-size:14px;margin-top:6px">${base.label} · ${AGE_LABEL[state.age]}</p>
      <p style="margin-top:16px;color:var(--ink2);font-size:15px;line-height:1.6">${base.text}</p>
      <ul class="qz__list">${items.map((i, n) => `<li><span style="color:var(--ink)">${i[0]}</span><span>${n === 0 ? '' : 'от '}${rub(i[1])}</span></li>`).join('')}</ul>
      <div class="qz__sum"><span>Ориентир по бюджету</span><b>от ${rub(sum)}</b></div>
      <p style="font-size:12.5px;color:var(--mut);line-height:1.5;margin-top:12px">Ритм: ${base.rhythm}. Это ориентир, а не назначение: точный план — после осмотра врача.</p>
      <div class="qz__actions">
        <a class="btn" href="book.html"><span class="t"><i>Записаться на консультацию</i><i>Записаться на консультацию</i></span><span class="ic"><svg><use href="#ar"/></svg></span></a>
        <button class="btn btn--line" type="button" data-addall><span class="t"><i>Добавить в план визита</i><i>Добавить в план визита</i></span></button>
        <button class="btn btn--line" type="button" data-print><span class="t"><i>Распечатать</i><i>Распечатать</i></span></button>
      </div>
      <p class="qz__note">Подбор ориентировочный и не заменяет осмотр. Процедуры назначает только врач после консультации; имеются противопоказания.</p>`;
    steps.forEach(s => s.hidden = true);
    if (nav) nav.hidden = true;
    res.hidden = false;
    if (bar) { bar.style.transform = 'scaleX(1)'; bar.style.opacity = .35; }
    if (counter) counter.textContent = 'Готово';
    res.scrollIntoView({ behavior: 'smooth', block: 'center' });

    $('[data-addall]', res).addEventListener('click', function () {
      if (window.SE && window.SE.addPlan) {
        window.SE.addPlan(items.map((it, n) => ({ k: 'quiz-' + state.topic + '-' + n, n: it[0], p: it[1] })));
        this.querySelector('i').textContent = 'Добавлено ✓';
        this.querySelector('i+i') && (this.querySelector('i+i').textContent = 'Добавлено ✓');
      }
    });
    $('[data-print]', res).addEventListener('click', () => window.print());
  }

  /* карта лица: клик по зоне запускает тест с нужной темой */
  const map = { forehead: 'lines', eyes: 'dry', cheeks: 'acne', naso: 'lines', oval: 'prev', neck: 'dry' };
  $$('.spot').forEach(s => s.addEventListener('click', () => {
    const topic = map[s.dataset.z] || 'dull';
    state.topic = topic;
    const opt = $('.qz__opt[data-group="topic"][data-v="' + topic + '"]');
    if (opt) setOption(opt);
    $$('.spot').forEach(x => x.setAttribute('aria-pressed', false));
    s.setAttribute('aria-pressed', true);
    show(0);
    $('.qz').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }));
  show(0);
})();
