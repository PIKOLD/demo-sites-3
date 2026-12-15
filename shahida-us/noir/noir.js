(() => {
  if (matchMedia('(hover:hover) and (prefers-reduced-motion:no-preference)').matches) {
    document.querySelectorAll('.sculpture').forEach(link => {
      const artwork=link.querySelector('img');
      link.addEventListener('pointermove', event => {
        const box = link.getBoundingClientRect();
        const nx=(event.clientX-box.left)/box.width-.5;
        const ny=(event.clientY-box.top)/box.height-.5;
        artwork.style.transform='rotateY('+(nx*24)+'deg) rotateX('+(-ny*20)+'deg) rotateZ('+(nx*13)+'deg)';
      }, {passive:true});
      link.addEventListener('pointerleave',()=>artwork.style.removeProperty('transform'));
    });
  }
  const search = document.getElementById('find');
  const target = document.querySelector('[data-switch]');
  const table = document.querySelector('.table');
  const ru = document.documentElement.lang === 'ru';
  const topics = {
    'permanent-makeup': [
      ['Brows','Брови',[0,1,9]],
      ['Lips','Губы',[6,7,10,11,12]],
      ['Eyes','Веки',[2,3,4,5,13]],
      ['Camouflage','Камуфляж',[16,17,18]],
      ['Other','Другое',[8,14,15]]
    ],
    facials:[
      ['Cleansing','Чистка',[0,1,7]],
      ['Peels','Пилинги',[2,3]],
      ['Facials','Уход',[6,8,9,10]],
      ['Other','Другое',[4,5]]
    ],
    technology:[
      ['Lifting','Лифтинг',[0,1,7,10]],
      ['Laser','Лазер',[5,6]],
      ['Skin and hair','Кожа и волосы',[2,3,4,8,9]]
    ],
    injectables:[
      ['Botox & fillers','Ботокс и филлеры',[0,1]],
      ['IVs','Капельницы',[6]],
      ['Other','Другое',[2,3,4,5,7]]
    ]
  };
  if (!search && table && topics[table.id]) {
    const controls=document.createElement('div');
    controls.className='refine';
    controls.setAttribute('role','group');
    controls.setAttribute('aria-label',ru?'Показать процедуры':'Show treatments');
    const groups=[['All','Все',null],...topics[table.id]];
    const entries=[...table.querySelectorAll('button[data-visit]')];
    const heading=table.querySelector('h2');
    const buttons=groups.map(([en,rus,ids],i)=>{
      const btn=document.createElement('button');
      btn.type='button';
      btn.textContent=ru?rus:en;
      btn.setAttribute('aria-pressed',String(i===0));
      btn.onclick=()=>{
        buttons.forEach(b=>b.setAttribute('aria-pressed',String(b===btn)));
        entries.forEach(e=>e.hidden=!!ids&&!ids.includes(Number(e.dataset.visit.split('-').pop())));
        table.querySelectorAll('.subhead').forEach(h=>h.hidden=!!ids);
        const note=table.querySelector('.footnote');
        if(note)note.hidden=!!ids&&!ids.includes(5);
      };
      controls.append(btn);
      return btn;
    });
    heading.after(controls);
  }
})();
