(() => {
  'use strict';
  const ru = document.documentElement.lang.startsWith('ru');
  const t = (en, russian) => ru ? russian : en;
  const labels = new Map([...document.querySelectorAll('#group option')].map(o => [o.value, o.text]));
  // Snapshot the labels before the booking form narrows its own options.
  const catalog = new Map([...document.querySelectorAll('#treatment option[data-group]')].map(o => {
    const fields = o.text.split(' · ');
    const price = fields.length > 1 ? fields.pop() : '';
    return [o.value, {key: o.value, group: o.dataset.group, name: fields.join(' · '), price}];
  }));
  const routes = [
    ['facials', t('Explore skin care', 'Выбрать уход за лицом'),
      t('Which steps are included, and how long should I allow?', 'Что входит в уход и сколько времени запланировать на визит?'), [
      [t('Cleansing', 'Чистка'), [0, 1, 7]],
      [t('Hydration, collagen or sensitive skin', 'Увлажнение, коллаген или бережный уход'), [8, 9, 10]],
      [t('Peels and microneedling', 'Пилинги и микронидлинг'), [2, 3, 4]],
      [t('Facial massage', 'Массаж лица'), [5]],
      [t('Acne and post-acne care', 'Уход при акне и постакне'), [6]]
    ]],
    ['permanent-makeup', t('Explore permanent makeup', 'Выбрать перманентный макияж'),
      t('Can we preview the placement and shade before we start?', 'Можно ли заранее посмотреть эскиз и согласовать оттенок?'), [
      [t('Brows', 'Брови'), [0, 1, 9]],
      [t('Lips', 'Губы'), [6, 7, 10, 11, 12]],
      [t('Eyes', 'Веки'), [2, 3, 4, 5, 13]],
      [t('Scalp', 'Кожа головы'), [8]],
      [t('Beauty marks and freckles', 'Мушки и веснушки'), [14]]
    ]],
    ['technology', t('Compare device treatments', 'Сравнить аппаратные процедуры'),
      t('Which area does the price cover, and what would one visit cost?', 'На какую зону указана цена и сколько будет стоить один визит?'), [
      [t('Face, eyelids, neck or décolleté', 'Лицо, веки, шея и декольте'), [0, 1, 7, 10]],
      [t('Cleansing, carbon peel or CO₂', 'Чистка, карбоновый пилинг или CO₂'), [9, 5, 8]],
      [t('Scars and stretch marks', 'Рубцы и растяжки'), [2]],
      [t('Hair and scalp', 'Волосы и кожа головы'), [4]],
      [t('Nails and skin', 'Ногти и кожа'), [3]],
      [t('Laser tattoo or PMU removal', 'Удаление тату и перманента'), [6]]
    ]],
    ['injectables', t('Discuss injectables and IVs', 'Обсудить инъекции и капельницы'),
      t('Who would perform the procedure, and how is the total cost calculated?', 'Кто проводит процедуру и как рассчитывается итоговая стоимость?'), [
      [t('Botox, Dysport or fillers', 'Ботокс, Диспорт или филлеры'), [0, 1]],
      [t('Biorevitalization or mesotherapy', 'Биоревитализация или мезотерапия'), [2, 7]],
      [t('PRP or exosomes', 'PRP или экзосомы'), [3, 5]],
      [t('Other injections or IVs', 'Другие инъекции и капельницы'), [4, 6]]
    ]],
    ['permanent-makeup', t('Ask about camouflage or correction', 'Узнать о камуфляже или коррекции'),
      t('What information should I bring to the consultation?', 'Что стоит подготовить к первой консультации?'), [
      [t('Skin camouflage', 'Камуфляж кожи'), [16, 17, 18]],
      [t('Correction of previous work', 'Коррекция прежнего перманента'), [15]]
    ]]
  ];
  const paths = {
    next:'m9 5 7 7-7 7', close:'M5 5l14 14M5 19 19 5', back:'M20 12H4m7-7-7 7 7 7',
    go:'M3 12h17m-7-7 7 7-7 7', chat:'M21 11a9 8 0 0 1-12 7.6L3 21l1.4-5.7A9 8 0 1 1 21 11ZM8 10h8m-8 4h5'
  };
  function el(tag, name, text) {
    const n = document.createElement(tag);
    n.className = 'sm-' + name;
    if (text) n.textContent = text;
    return n;
  }
  function icon(key) {
    const node = el('span', 'icon');
    node.innerHTML = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' + paths[key] + '"/></svg>';
    return node;
  }
  function button(style, title, key, fn, price) {
    const item = el('button',style);
    item.type = 'button';
    if (key === 'back' || key === 'chat') item.append(icon(key));
    if (key === 'close') item.setAttribute('aria-label',title);
    else item.append(el('span','text',title));
    if (price) item.append(el('span','cost',price));
    if (key && key !== 'chat' && key !== 'back') item.append(icon(key));
    item.onclick = fn;
    return item;
  }
  const modal = el('dialog','modal');
  modal.id = 'sense-match';
  modal.setAttribute('aria-labelledby','sm-title');
  document.body.append(modal);
  let route, branch, choice;
  const back = () => {
    if (choice) choice = null;
    else if (branch) branch = null;
    else route = null;
    render();
  };
  const pick = item => { choice=item; render(); };
  const consult = () => pick({key:route?.[0] || '', name:t('Consultation','Консультация'), group:route?.[0]});
  function render() {
    const items = branch ? branch[1].map(i=>catalog.get(route[0]+'-'+i)).filter(Boolean) : [];
    const step = choice ? 4 : branch ? 3 : route ? 2 : 1;
    const bar = el('div','bar');
    if (route || choice) bar.append(button('back',t('Back','Назад'),'back',back));
    else bar.append(el('span','brand','Sense of Beauty'));
    bar.append(el('span','counter',choice ? t('Your choice','Ваш выбор') : t('Step ','Шаг ')+step+t(' of 3',' из 3')),button('close', t('Close','Закрыть'), 'close', () => modal.close()));
    const progress = el('div','progress');
    progress.setAttribute('aria-hidden','true');
    for(let i=1;i<=3;i++)progress.append(el('span', i<=step ? 'on' : 'off'));
    const body=el('div','body');
    const title=el('h2','title',choice?.name || (branch ? t('Choose a service','Выберите услугу') : route ? t('What interests you?','Что вас интересует?') : t('Where shall we start?','С чего начнём?')));
    title.id='sm-title';
    title.tabIndex=-1;
    const subtitle=choice ? labels.get(choice.group) : branch ? branch[0] : route?.[1];
    if(subtitle)body.append(el('div','crumb',subtitle));
    body.append(title);
    if(choice){
      if(choice.price){
        const row = el('div','price');
        row.append(el('span','caption',t('Studio price','По прайсу студии')),el('strong','amount',choice.price));
        body.append(row);
      }
      const card = el('div','card');
      card.append(el('div','tag',t('A question for your visit','Что спросить на встрече')),el('p','question',route?.[2] || t('What can we discuss at a first visit and how much does it cost?', 'Что можно обсудить на первой встрече и сколько стоит консультация?')));
      const book = button('submit',t('Plan my visit','Перейти к записи'),'go',()=>{
        modal.close();
        window.startVisit(choice.key);
      });
      const link = el('a','link',choice.group ? t('All services in this section','Все услуги направления') : t('Browse all prices','Посмотреть цены'));
      link.href = (choice.group || 'prices') + '.html';
      link.onclick=()=>modal.close();
      body.append(card,book,link);
    } else {
      const list=el('div','list');
      if (!route) routes.forEach(r=>list.append(button('row',r[1],'next',()=>{route=r; render()})));
      else if (!branch) route[3].forEach(b=>{
        if(b[1].some(i=>catalog.has(route[0]+'-'+i)))list.append(button('row', b[0],'next',()=>{
          if(b[1].length===1)pick(catalog.get(route[0]+'-'+b[1][0]));
          else {branch=b;render()}
        }));
      });
      else items.forEach(item=>list.append(button('row',item.name,'next',()=>pick(item),item.price)));
      body.append(list,button('consult', t('Not sure? Start with a consultation','Не уверены? Начните с консультации'),'chat',consult));
    }
    modal.replaceChildren(bar,progress,body);
    modal.scrollTop=0;
    if(modal.open)title.focus({preventScroll:true});
  }
  modal.addEventListener('click',event=>{
    if(event.target!==modal)return;
    const box=modal.getBoundingClientRect();
    if(event.clientX<box.left||event.clientX>box.right||event.clientY<box.top||event.clientY>box.bottom)modal.close();
  });
  document.querySelectorAll('[data-match]').forEach(trigger=>{
    trigger.setAttribute('aria-haspopup','dialog');
    trigger.setAttribute('aria-controls',modal.id);
    trigger.addEventListener('click',event=>{
      event.preventDefault();
      document.querySelector('dialog[open]')?.close();
      route=branch=choice=null;
      render();
      modal.showModal();
      modal.querySelector('h2').focus({preventScroll:true});
    });
  });
})();
