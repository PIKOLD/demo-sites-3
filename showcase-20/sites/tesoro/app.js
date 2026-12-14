/* Tesoro · 14.12.2026 */
(() => {
  'use strict';
  const $ = (s, scope = document) => scope.querySelector(s);
  const all = (s, scope = document) => [...scope.querySelectorAll(s)];
  const num = n => String(n).padStart(2, '0');
  const photos = new Map(gallery.map(item => [item.id, item]));
  const source = id => 'photo/p' + id + '.jpg';
  const taskNames = ['Проектирование', 'Дорожки и отмостки', 'Газон', 'Посадка растений', 'Обрезка деревьев', 'Освещение', 'Автополив'];
  const brief = $('.brief-wrap');
  const quick = $('.quick');
  function showShortcut() {
    if (!quick) return;
    const bottom = $('footer').getBoundingClientRect().top;
    quick.hidden = (!selected.length && !tasks.length) || scrollY < 300 || bottom < innerHeight + 32;
    $('span',quick).textContent = selected.length ? 'К брифу · фото ' + selected.length : 'К брифу';
  }
  if (quick) addEventListener('scroll',showShortcut,{passive:true});
  const viewer = $('.viewer');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  let timer;
  function notify(text) {
    const box = $('.toast');
    box.textContent = text;
    box.classList.add('show');
    clearTimeout(timer);
    timer = setTimeout(() => box.classList.remove('show'), 2600);
  }

  // Фото и задачи сохраняются между визитами. Заметки — только до закрытия вкладки.
  const shelfKey = 'tesoro.samara.selection.1';
  const draftKey = 'tesoro.samara.notes.1';
  const read = (storage, key) => {
    try { return JSON.parse(window[storage].getItem(key)) || {}; }
    catch { return {}; }
  };
  const ids = (list, valid) => Array.isArray(list) ? [...new Set(list.filter(valid))] : [];
  let selected, tasks, draft, temporary = false;
  function restore() {
    let state = read('localStorage', shelfKey);
    const query = new URLSearchParams(location.search);
    if (query.has('pick')) {
      state = { selected: query.get('pick').split('.').filter(Boolean).map(Number),
        tasks:(query.get('jobs') || '').split('.').filter(Boolean).map(Number) };
    }
    selected = ids(state.selected, i => photos.has(i));
    tasks = ids(state.tasks, i => Number.isInteger(i) && taskNames[i]);
    draft = read('sessionStorage', draftKey);
    if (typeof draft !== 'object' || Array.isArray(draft)) draft = {};
    if (!draft.notes || typeof draft.notes !== 'object') draft.notes = {};
  }
  function store() {
    try {
      localStorage.setItem(shelfKey, JSON.stringify({selected,tasks}));
      sessionStorage.setItem(draftKey, JSON.stringify(draft));
    } catch {
      if (!temporary) notify('Хранилище недоступно. Скачайте бриф перед уходом.');
      temporary = true;
    }
    // При заблокированном хранилище переносим только номера работ и фото.
    if (temporary) {
      all('a[href*=".html"]').forEach(link => {
        const u = new URL(link.href);
        u.searchParams.set('pick', selected.join('.'));
        u.searchParams.set('jobs', tasks.join('.'));
        link.setAttribute('href', u.pathname.split('/').pop() + u.search + u.hash);
      });
    }
  }
  restore();
  function sync() {
    $('.count').textContent = selected.length;
    $('.saved').classList.toggle('has-items', !!selected.length);
    $('.saved').setAttribute('aria-label', 'Моя подборка, фото: ' + selected.length);
    all('[data-save]').forEach(button => {
      const id = Number(button.dataset.save);
      const on = selected.includes(id);
      const verb = on ? 'Убрать из подборки' : 'В подборку';
      button.setAttribute('aria-pressed',String(on));
      button.setAttribute('aria-label',(on ? 'Убрать' : 'Сохранить') + ' «' + photos.get(id).name + '»');
      button.title = on ? 'Убрать из подборки' : 'Сохранить в подборку';
      if ($('span', button)) $('span', button).textContent = verb;
    });
    all('[data-task]').forEach(button => {
      const on = tasks.includes(Number(button.dataset.task));
      button.setAttribute('aria-pressed',String(on));
      $('use',button).setAttribute('href',on ? '#i-check' : '#i-plus');
    });
    if (quick) showShortcut();
    if (brief) summarize();
  }
  function toggle(list,id) {
    const pos = list.indexOf(id);
    if (pos >= 0) list.splice(pos,1);
    else list.push(id);
    return pos < 0;
  }
  function putPhoto(img, id) {
    if (img.getAttribute('src') === source(id)) return;
    img.src = source(id);
    img.alt = photos.get(id).alt;
    if (!reduce.matches) img.animate([{opacity:.7,transform:'scale(1.025)'},{opacity:1,transform:'scale(1)'}],{duration:520,easing:'ease-out'});
  }
  // Оглавление и страницы направлений
  const menu = $('#contents');
  const trigger = $('.menu-open');
  trigger.onclick = () => {
    menu.showModal();
    trigger.setAttribute('aria-expanded','true');
  };
  menu.addEventListener('close', () => trigger.setAttribute('aria-expanded','false'));
  all('[data-close]').forEach(b => b.onclick = () => b.closest('dialog').close());
  all('dialog').forEach(d => d.addEventListener('click', e => {
    if (e.target !== d) return;
    const r = d.getBoundingClientRect();
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) d.close();
  }));
  all('#contents [data-cover],[data-preview]').forEach(link => {
    function show() {
      if (innerWidth <= 740) return;
      const image = link.dataset.cover ? $('.menu-art img') : $('.work-photo img');
      putPhoto(image, Number(link.dataset.cover || link.dataset.preview));
    }
    link.addEventListener('mouseenter',show);
    link.addEventListener('focus',show);
  });
  function swipe(node, fn) {
    let start;
    node.addEventListener('touchstart', e => { start = e.touches.length === 1 ? e.touches[0] : null; }, {passive:true});
    node.addEventListener('touchend', e => {
      if (!start || e.touches.length) return;
      const dx = start.clientX - e.changedTouches[0].clientX;
      const dy = start.clientY - e.changedTouches[0].clientY;
      if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)*1.6) fn(Math.sign(dx));
      start = null;
    }, {passive:true});
  }
  const cover = $('.cover');
  if (cover) {
    const tabs = all('[data-tab]');
    let active = 0;
    function turnCover(n) {
      active = (n + tabs.length) % tabs.length;
      const id = Number(tabs[active].dataset.tab);
      tabs.forEach((button,i) => button.setAttribute('aria-pressed', String(i===active)));
      $('.folio span').textContent = num(active+1);
      putPhoto($('.open-art img'),id);
      $('.art-title span').textContent = photos.get(id).name;
      $('.open-art').setAttribute('aria-label','Рассмотреть фото «'+photos.get(id).name+'»');
      all('[data-open]',cover).forEach(b => b.dataset.open = id);
      $('[data-save]',cover).dataset.save = id;
      sync();
    }
    tabs.forEach((button,i) => button.onclick = () => turnCover(i));
    all('[data-cover]',cover).forEach(b => b.onclick = () => turnCover(active+Number(b.dataset.cover)));
    swipe($('.open-art'),delta => turnCover(active+delta));
  }

  let sequence = [], current;
  function showPhoto(id) {
    current = id;
    const {name,text} = photos.get(id);
    putPhoto($('.viewer-img img'),id);
    $('#viewer-count').textContent = 'Фото № ' + num(gallery.indexOf(photos.get(id))+1) +
      (sequence.length < gallery.length ? '   ·   ' + (sequence.indexOf(id)+1) + ' из ' + sequence.length : '   /   ' + gallery.length);
    $('h2',viewer).textContent = name;
    $('p',viewer).textContent = text;
    $('[data-save]',viewer).dataset.save = id;
    $('.controls',viewer).hidden = sequence.length < 2;
    sync();
    if (!viewer.open) viewer.showModal();
    viewer.scrollTop = 0;
  }
  if (viewer) {
    function next(delta) {
      showPhoto(sequence[(sequence.indexOf(current)+delta+sequence.length)%sequence.length]);
    }
    all('[data-turn]',viewer).forEach(b => b.onclick = () => next(Number(b.dataset.turn)));
    viewer.addEventListener('keydown', e => {
      if (e.key === 'ArrowLeft') next(-1);
      if (e.key === 'ArrowRight') next(1);
    });
    swipe($('.viewer-img img'),next);
  }
  all('[data-filter]').forEach(button => button.onclick = () => {
    const val = button.dataset.filter;
    all('[data-filter]').forEach(b => b.setAttribute('aria-pressed',String(b===button)));
    $('.album').classList.toggle('filtered',val !== 'all');
    all('.album .tile').forEach(el => el.hidden = val !== 'all' && val !== el.dataset.group);
  });
  document.addEventListener('click',e => {
    const button = e.target.closest('[data-open],[data-save],[data-task]');
    if (!button) return;
    if (button.dataset.open) {
      sequence = brief ? [...selected] : $('.album') ?
        all('.album .tile:not([hidden]) [data-open]').map(b => Number(b.dataset.open)) :
        gallery.map(p => p.id);
      showPhoto(Number(button.dataset.open));
      return;
    }
    if (button.dataset.save) {
      const id = Number(button.dataset.save);
      const added = toggle(selected,id);
      if (!added) delete draft.notes[id];
      if (brief) {
        if (viewer.open && !added) viewer.close();
        renderChoices();
        if (!viewer.open) {
          const focus = added ? $('.choice:last-child [data-open]') : $('.choice [data-open], .empty:not([hidden]) button');
          focus?.focus({preventScroll:true});
        }
      }
      if (!viewer.open) notify(added ? 'Снимок в подборке' : 'Снимок убран из подборки');
    } else {
      const added = toggle(tasks,Number(button.dataset.task));
      if (!brief) notify(added ? 'Задача добавлена в бриф' : 'Задача убрана из брифа');
    }
    store();
    sync();
  });

  // Личный текст никогда не подставляется через innerHTML.
  function renderChoices() {
    const box = $('.choices');
    box.replaceChildren();
    $('.empty').hidden = selected.length > 0;
    for (const id of selected) {
      const item = photos.get(id);
      const line = document.createElement('div');
      line.className = 'choice';
      line.innerHTML = '<button type="button" data-open="'+id+'"><img src="'+source(id)+'" alt="'+item.alt+'"></button>'+
        '<label>'+item.name+'<input type="text" maxlength="100" placeholder="Что нравится на фото?"></label>'+
        '<button class="circle" data-save="'+id+'"><svg class="ic" aria-hidden="true" viewBox="0 0 24 24"><use href="#i-close"/></svg></button>';
      const input = $('input',line);
      input.value = draft.notes[id] || '';
      input.oninput = () => { draft.notes[id] = input.value; store(); summarize(); };
      box.append(line);
    }
  }
  function summarize() {
    const lines = ['Здравствуйте! Хочу обсудить с Tesoro ландшафтный дизайн участка.'];
    const area = $('#area').value.trim();
    const place = $('#place').value.trim();
    const wishes = $('#wish').value.trim();
    if (place) lines.push('Участок — '+place+'.');
    if (area) lines.push('Площадь — '+area+' сот.');
    if (tasks.length) lines.push('Интересует: '+tasks.map(i => taskNames[i].toLowerCase()).join(', ')+'.');
    const overview = lines.slice(1);
    if (wishes) overview.push(wishes);
    $('.paper-copy').dataset.info = overview.join('\n');
    if (selected.length) {
      lines.push('\nИдеи из альбома Tesoro:');
      for (const id of selected) {
        const note = (draft.notes[id] || '').trim();
        const photo = photos.get(id);
        lines.push('№ '+num(gallery.indexOf(photo)+1)+' «'+photo.name+'»'+(note ? ' — '+note : ''));
      }
    }
    if (wishes) lines.push('\n'+wishes);
    lines.push('\nКак лучше начать?');
    const text = lines.join('\n');
    $('.summary').textContent = text;
    const link = $('.wa');
    const url = 'https://wa.me/79879495209?text='+encodeURIComponent(text.toWellFormed ? text.toWellFormed() : text);
    const long = url.length > 4000;
    link.href = long ? 'https://wa.me/79879495209' : url;
    $('.preview p').textContent = long ? 'Бриф длинный. Скопируйте его выше и вставьте в чат вручную. Снимки не прикрепляются.' :
      'В сообщение войдут названия и номера выбранных фото. Снимки не прикрепляются. Нажать «Отправить» нужно в самом WhatsApp.';
  }
  function loadBrief() {
    renderChoices();
    for (const key of ['place','area','wish']) {
      const field = $('#'+key);
      field.value = draft[key] || '';
      field.oninput = () => {
        if (key==='area') field.value = field.value.replace(/[^\d,.]/g,'').replace(/^([0-9]*[,.][0-9]*)[,.].*/,'$1');
        draft[key] = field.value;
        store(); summarize();
      };
    }
  }
  if (brief) {
    loadBrief();
    $('.copy').onclick = async () => {
      const summary = $('.summary');
      try {
        await navigator.clipboard.writeText(summary.textContent);
        notify('Текст скопирован');
      } catch {
        const range = document.createRange();
        range.selectNodeContents(summary);
        const selection = getSelection();
        selection.removeAllRanges();
        selection.addRange(range);
        if (document.execCommand('copy')) notify('Текст скопирован');
        else notify('Текст выделен. Скопируйте его вручную.');
      }
    };
    $('.download').onclick = () => {
      const a = document.createElement('a');
      a.href = URL.createObjectURL(new Blob(['\ufeff',$('.summary').textContent], {type:'text/plain;charset=utf-8'}));
      a.download = 'Tesoro-brief.txt';
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href),1500);
    };
    function printLayout() {
      const paper = $('.paper-copy');
      paper.replaceChildren();
      function make(parent,tag,text) {
        const el = document.createElement(tag);
        if (text) el.textContent = text;
        parent.append(el);
        return el;
      }
      const pages = [selected.slice(0, 4)];
      for (let i=4; i<selected.length; i+=4) pages.push(selected.slice(i,i+4));
      pages.forEach((ids,index) => {
        const spread = make(paper,'section');
        const head = make(spread,'div');
        head.className = 'print-head';
        head.append($('.brand').cloneNode(true));
        make(head,'span','Бриф для дизайнера    /    '+num(index+1)+' — '+num(pages.length));
        if (!index) {
          make(spread,'h1','Мой сад');
          make(spread,'p',paper.dataset.info.replace(/\s*\n\s*/g,'\n') || 'Идеи для разговора о ландшафтном дизайне');
        }
        const grid = make(spread,'div');
        grid.className='print-grid' + (ids.length<=2?' few':'');
        ids.forEach(id => {
          const photo=photos.get(id);
          const card=make(grid,'div');
          const img=make(card,'img');
          img.src=source(id); img.alt=photo.alt;
          make(card,'strong',num(gallery.indexOf(photo)+1)+'  /  '+photo.name);
          make(card,'p',draft.notes[id]);
        });
        make(spread,'small','Tesoro   ·   Самара   ·   +7 987 949-52-09');
      });
    }
    addEventListener('beforeprint', printLayout);
    $('.print').onclick = async () => {
      printLayout();
      await Promise.all(all('.paper-copy img').map(img => img.decode().catch(()=>{})));
      window.print();
    };
    $('.reset').onclick = () => $('#reset').showModal();
    $('.confirm').onclick = () => {
      selected=[]; tasks=[]; draft={notes:{}};
      store(); loadBrief(); sync();
      $('#reset').close();
      notify('Бриф очищен');
    };
  }
  function refresh() {
    if (temporary) return;
    restore();
    if (brief) loadBrief();
    sync();
  }
  window.addEventListener('pageshow',e => { if (e.persisted) refresh(); });
  window.addEventListener('storage', e => { if (e.key===shelfKey) refresh(); });
  sync();

  // Движение ограничено фотографиями и заключительной строкой.
  if (!reduce.matches) {
    const reveal = new IntersectionObserver(entries => {
      entries.forEach(({target,isIntersecting}) => {
        if (!isIntersecting) return;
        target.classList.add('seen');
        reveal.unobserve(target);
      });
    },{threshold:.12});
    all('[data-develop]').forEach(node => reveal.observe(node));
    const phrase = $('[data-highlight]');
    if (phrase) {
      const start = phrase.firstChild;
      const fragment = document.createDocumentFragment();
      start.textContent.trim().split(/\s+/).forEach(word => {
        const part = document.createElement('span');
        part.textContent = word;
        fragment.append(part,' ');
      });
      start.replaceWith(fragment);
      const parts = all('span',phrase);
      function shade() {
        const t = (innerHeight-phrase.getBoundingClientRect().top)/(innerHeight*.46);
        parts.forEach((part,i) => part.style.color = t > i/parts.length ? '' : 'var(--soft)');
      }
      addEventListener('scroll',shade,{passive:true});
      shade();
    }
  }
})();



