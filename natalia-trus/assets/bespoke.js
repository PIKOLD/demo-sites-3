/* ==========================================================================
   Natalia Trus Studio — Shared Bespoke Interactive Modules (V1 & V2)
   1) Apple-style ENIGMA 2000W "5 Sessions" Live Progress Simulator
   2) 30-second Personalized Procedure Matcher Quiz
   3) Smooth Horizontal Rails (‹ ›)
   ========================================================================== */
(() => {
  'use strict';
  const D = window.NT;
  if (!D) return;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const tg = text => `https://t.me/${D.tgUser}?text=${encodeURIComponent(text)}`;

  /* ---------- 1. ENIGMA 2000W 5-Session Interactive Simulator ---------- */
  const sim = $('#ntSim');
  if (sim) {
    const STAGES = [
      {
        n: '01', pct: 80, pctText: '70–90%', classicPct: 22,
        title: 'После 1-го сеанса — вау-эффект сразу',
        desc: 'Мощность 2000 Вт и усиленный протокол ENIGMA убирают до 70–90% активных фолликулов уже после первого визита. На первый сеанс действует скидка −50%.',
        note: 'Подмышки с −50%: 2 500 ₽ вместо 5 000 ₽ · 35 мин',
        classicNote: 'Обычный лазер: ~20% эффекта, нужно ещё 11+ визитов'
      },
      {
        n: '02', pct: 90, pctText: 'до 90%', classicPct: 35,
        title: '2-й визит — закрепляем гладкость',
        desc: 'Отрастают только единичные спящие волоски — тонкие и мягкие. Бритва между процедурами практически не нужна.',
        note: 'Интервал подбирается индивидуально под цикл роста',
        classicNote: 'Обычный лазер: ~35% эффекта, регулярные визиты каждый месяц'
      },
      {
        n: '03', pct: 94, pctText: 'до 94%', classicPct: 48,
        title: '3-й визит — кожа ровная без вросших',
        desc: 'Пропадает раздражение после бритья и вросшие волоски. Усиленное контактное охлаждение делает сеанс комфортным даже на глубоком бикини.',
        note: 'Комфорт без ожогов — 3-й аппарат ENIGMA в России',
        classicNote: 'Обычный лазер: меньше половины пути курса'
      },
      {
        n: '04', pct: 97, pctText: 'до 97%', classicPct: 60,
        title: '4-й визит — точечная доработка',
        desc: 'Прорабатываем оставшиеся единичные фолликулы в фазе роста, чтобы результат закрепился на годы.',
        note: 'Экономия до 7 визитов и десятков часов в год',
        classicNote: 'Обычный лазер: впереди ещё 8+ процедур'
      },
      {
        n: '05', pct: 99, pctText: '2–3 года', classicPct: 70,
        title: '5-й финал — гладкость на 2–3 года',
        desc: 'Полный курс завершён за 5 процедур вместо 12–15. Эффект гладкой кожи сохраняется 2–3 года без ежемесячных визитов.',
        note: 'Сомневаетесь? Начните с бесплатной тест-зоны 10×10 см',
        classicNote: 'Обычный лазер: курс только на середине (7 из 12–15)'
      }
    ];

    const btns = $$('[data-sim]', sim);
    const arc = $('#simArc');
    const circ = 2 * Math.PI * 52;
    if (arc) { arc.style.strokeDasharray = circ; }

    function paint(idx) {
      const s = STAGES[idx] || STAGES[0];
      btns.forEach((b, i) => b.classList.toggle('on', i === idx));
      $('#simPct').textContent = s.pctText;
      $('#simTitle').textContent = s.title;
      $('#simDesc').textContent = s.desc;
      $('#simNote').textContent = s.note;
      $('#simClassicNote').textContent = s.classicNote;
      $('#simBarA').style.width = s.pct + '%';
      $('#simBarB').style.width = s.classicPct + '%';
      $('#simValA').textContent = s.pctText;
      $('#simValB').textContent = `~${s.classicPct}%`;
      if (arc) arc.style.strokeDashoffset = circ * (1 - s.pct / 100);
    }

    btns.forEach((b, i) => b.onclick = () => paint(i));
    paint(0);
  }

  /* ---------- 2. 30-Second Interactive Procedure Matcher Quiz ---------- */
  const qRoot = $('#ntQuiz');
  if (qRoot) {
    const state = { goal: '', exp: '' };
    const bodyEl = $('#qBody'), stepEl = $('#qStep'), barEl = $('#qBar'), backBtn = $('#qBack');

    const GOALS = [
      { id: 'laser', t: 'Гладкость на 2–3 года', s: 'Лазерная эпиляция ENIGMA 2000W' },
      { id: 'rf', t: 'Лифтинг и омоложение без операции', s: 'Микроигольчатый RF Morpheus 8' },
      { id: 'tattoo', t: 'Убрать старое тату или ПМ', s: 'Неодимовый LASTIK M-PRO / ремувер' },
      { id: 'wax', t: 'Быстрая депиляция или уход за лицом', s: 'Полимер от Чемпиона Мира / EVASION / ISOV' }
    ];
    const EXPS = [
      { id: 'first', t: 'Я у вас впервые — хочу скидку', s: 'Применим привилегию первого визита (−50% / −20%)' },
      { id: 'test', t: 'Хочу сначала попробовать без риска', s: 'Бесплатная тест-зона 10×10 см или консультация' },
      { id: 'morning', t: 'Могу приходить утром до 12:00', s: 'Действует скидка −10% на все услуги студии' },
      { id: 'regular', t: 'Уже знаю, что хочу — нужны окна', s: 'Подберём удобное время у Натальи или Александры' }
    ];

    function resultFor() {
      if (state.goal === 'laser' && state.exp === 'test') {
        return {
          badge: 'Идеальный старт · 0 ₽',
          title: 'Бесплатная тест-зона 10×10 см на ENIGMA 2000W',
          desc: '15 минут в студии: протестируете охлаждение манипулы на себе, оцените результат через 2 недели и спокойно решите про курс «5 сеансов» (со скидкой −50% на 1-й визит).',
          price: '0 ₽',
          sub: '15 мин + консультация мастера',
          href: 'prices.html#c-laser5'
        };
      }
      if (state.goal === 'laser') {
        return {
          badge: state.exp === 'first' ? 'Первый визит · −50%' : 'Хит студии · ENIGMA 2000W',
          title: 'Лазер по методу «5 сеансов»',
          desc: 'После 1-й процедуры уходит 70–90% волос, полный курс — всего 5 визитов, гладкость держится 2–3 года. Единственная студия с этой методикой в Долгопрудном.',
          price: state.exp === 'first' ? 'от 2 500 ₽' : 'от 5 000 ₽',
          sub: state.exp === 'first' ? 'подмышки со скидкой −50% (база 5 000 ₽)' : 'подмышки 5 000 ₽ · голени 8 000 ₽ · бикини 15 000 ₽',
          href: 'prices.html#c-laser5'
        };
      }
      if (state.goal === 'rf') {
        return {
          badge: state.exp === 'first' ? 'Первый визит · −20%' : 'Эффект до 3–4 лет',
          title: 'Микроигольчатый RF-лифтинг Morpheus 8',
          desc: 'Безоперационная подтяжка овала лица, век, шеи, декольте и тела. Запускает собственный коллаген, сглаживает рубцы и постакне.',
          price: state.exp === 'first' ? '17 600 ₽' : '22 000 ₽',
          sub: state.exp === 'first' ? 'лицо + веки со скидкой −20% (база 22 000 ₽)' : 'лицо + веки · 1 ч 30 мин',
          href: 'prices.html#c-morpheus'
        };
      }
      if (state.goal === 'tattoo') {
        return {
          badge: 'Q-Switch · моноимпульс',
          title: 'Удаление тату / ПМ на LASTIK M-PRO',
          desc: 'Один мощный импульс разрушает капсулу пигмента без перегрева, ожогов и рубцов. Также работаем ремувером для сложных оттенков.',
          price: 'от 1 500 ₽',
          sub: 'пробное удаление 1×1 см — 1 500 ₽ · ПМ бровей — 3 000 ₽',
          href: 'prices.html#c-tattoo'
        };
      }
      return {
        badge: state.exp === 'morning' ? 'Утро до 12:00 · −10%' : 'Чемпион Мира',
        title: 'Полимерная депиляция и уход EVASION / ISOV',
        desc: 'Скоростная работа полимерным воском без раздражения (женская и мужская) или эстетические чистки/пилинги и флэш-уход за лицом.',
        price: 'от 800 ₽',
        sub: 'подмышки 800 ₽ · бикини 2 500 ₽ · УЗ-чистка 4 500 ₽',
        href: 'prices.html#c-wax-w'
      };
    }

    function render(step) {
      backBtn.hidden = step === 1;
      barEl.style.width = (step / 3 * 100) + '%';
      stepEl.textContent = step < 3 ? `Шаг ${step} из 2` : 'Персональный подбор';
      if (step === 1) {
        bodyEl.innerHTML = `<h3 class="q-h">Какой результат вам нужен сейчас?</h3>
          <div class="q-opts">${GOALS.map(g => `<button type="button" class="q-opt" data-g="${g.id}"><b>${g.t}</b><span>${g.s}</span></button>`).join('')}</div>`;
        $$('[data-g]', bodyEl).forEach(b => b.onclick = () => { state.goal = b.dataset.g; render(2); });
      } else if (step === 2) {
        bodyEl.innerHTML = `<h3 class="q-h">Как вам комфортнее начать?</h3>
          <div class="q-opts">${EXPS.map(x => `<button type="button" class="q-opt" data-e="${x.id}"><b>${x.t}</b><span>${x.s}</span></button>`).join('')}</div>`;
        $$('[data-e]', bodyEl).forEach(b => b.onclick = () => { state.exp = b.dataset.e; render(3); });
      } else {
        const r = resultFor();
        const msg = `Здравствуйте! Прошла подбор на сайте Natalia Trus Studio:\n— Рекомендация: ${r.title} (${r.price})\nПодскажите, пожалуйста, ближайшие окна.`;
        bodyEl.innerHTML = `<div class="q-res">
          <span class="q-badge">${r.badge}</span>
          <h3 class="q-h">${r.title}</h3>
          <p class="q-desc">${r.desc}</p>
          <div class="q-foot">
            <div><b class="q-price">${r.price}</b><small>${r.sub}</small></div>
            <div style="display:flex;gap:10px;flex-wrap:wrap">
              <a class="q-cta-main" href="${D.yclients}" target="_blank" rel="noopener">Записаться в YCLIENTS</a>
              <a class="q-cta-sec" href="${tg(msg)}" target="_blank" rel="noopener">Уточнить в Telegram</a>
            </div>
          </div>
        </div>`;
      }
      backBtn.onclick = () => render(step === 3 ? 2 : 1);
    }
    render(1);
  }

  /* ---------- 3. Horizontal Smooth Rails (‹ ›) ---------- */
  $$('[data-rail]').forEach(nav => {
    const rail = document.getElementById(nav.dataset.rail);
    if (!rail) return;
    $$('button', nav).forEach(b => b.onclick = () => {
      const dir = +b.dataset.dir || 1;
      rail.scrollBy({ left: dir * Math.min(420, rail.clientWidth * 0.8), behavior: 'smooth' });
    });
  });
})();
