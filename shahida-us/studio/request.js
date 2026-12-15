(() => {
  'use strict';
  const {ru,groups} = window.SENSE;
  const t = (r,e) => ru ? r : e;
  const esc = s => String(s??'').replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
  const icon = d => '<svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.55"><path d="'+d+'"/></svg>';
  const arrow=icon('M4 12h16m-7-7 7 7-7 7'),ext=icon('M5 19 19 5M6 5h13v13'),chevron=icon('m6 9 6 6 6-6');
  const allItems = groups.flatMap(g=>g.items);
  const groupOf = key=>groups.find(g=>g.id===key||g.items.some(i=>i.id===key));
  const getItem = key=>allItems.find(i=>i.id===key);
  const opt = (id,text) => '<option value="'+esc(id)+'">'+esc(text)+'</option>';
  const select = (title,id,rows) => '<label class="rq-field"><span>'+title+'</span><select id="'+id+'">'+rows+'</select>'+chevron+'</label>';
  const names = {shakhida:t('Шахида','Shakhida'),baira:t('Баира','Baira')};
  const times = [t('Любое','Any time'),t('Утро','Morning'),t('День','Afternoon'),t('Вечер','Evening')];
  const consult=t('Бесплатная консультация','Free consultation');
  const promo=t('Уточнить скидку 20% на первую процедуру','Ask about 20% off the first treatment');
  const info=t('Демо. Заявка останется у вас, время не бронируется.','Preview only. Nothing is sent or booked.');
  function sheet(id,title,content) {
    const d=document.createElement('dialog');
    d.id=id;
    d.className='rq-sheet';
    d.setAttribute('aria-labelledby','rq-'+id);
    d.innerHTML='<div class="rq-bar"><h2 id="rq-'+id+'">'+title+'</h2><button type="button" class="rq-close" aria-label="'+t('Закрыть','Close')+'" autofocus>'+icon('m6 6 12 12M6 18 18 6')+'</button></div>'+content;
    document.body.append(d);
    d.querySelector('.rq-close').onclick=()=>d.close();
    d.addEventListener('click',e=>{
      if(e.target!==d)return;
      const b=d.getBoundingClientRect();
      if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)d.close();
    });
    return d;
  }
  function present(d) {
    for(const x of document.querySelectorAll('dialog[open]')) if(x!==d)x.close();
    if(!d.open)d.showModal();
    d.scrollTop=0;
  }
  const visit=sheet('visit',t('Ваш <em>визит</em>','Your <em>visit</em>'),
    '<div class="rq-panel" id="rq-plan">'+
      '<div class="rq-photo"><img alt=""><div><span id="rq-price"></span><strong id="rq-picked"></strong></div></div>'+
      '<p id="rq-reference" hidden></p>'+
      select(t('Направление','Category'),'rq-group',opt('',t('Помогите выбрать','Help me choose'))+groups.map(g=>opt(g.id,g.title)).join(''))+
      select(t('Процедура','Treatment'),'rq-service','')+
      '<div class="rq-pair">'+select(t('Специалист','Specialist'),'rq-staff',opt('',t('Любой','No preference'))+Object.entries(names).map(([k,v])=>opt(k,v)).join(''))+
      select(t('Язык','Language'),'rq-lang',opt('ru','Русский')+opt('en','English'))+'</div>'+
      '<p class="rq-hint" id="rq-restrict" hidden></p>'+
      '<fieldset><legend>'+t('Удобное время','Preferred time')+'</legend><div class="rq-times">'+times.map((s,i)=>'<label><input type="radio" name="rq-time" value="'+i+'"><span>'+s+'</span></label>').join('')+'</div></fieldset>'+
      '<label class="rq-offer"><input type="checkbox" id="rq-offer"><span>'+promo+'</span></label>'+
      '<button type="button" class="rq-primary" id="rq-review">'+t('Посмотреть заявку','Review request')+arrow+'</button>'+
      '<a id="rq-gift" hidden></a><p class="rq-hint rq-center">'+info+'</p></div>'+
    '<div class="rq-panel" id="rq-summary" hidden>'+
      '<p class="rq-lead">'+t('Скопируйте текст и отправьте его в WhatsApp студии. Время подтвердит администратор.','Copy your request and send it to the studio via WhatsApp. The team will confirm your time.')+'</p>'+
      '<div id="rq-request"></div>'+
      '<button type="button" id="rq-copy" class="rq-primary" aria-live="polite"></button>'+
      '<div class="rq-contacts"><a target="_blank" rel="noopener noreferrer" href="https://wa.me/19297817207">WhatsApp '+ext+'</a><a href="tel:+19297817207">+1 (929) 781-7207</a></div>'+
      '<button type="button" id="rq-edit">'+icon('M20 12H4m7-7-7 7 7 7')+t('Изменить выбор','Edit choices')+'</button>'+
      '<p class="rq-hint rq-center">'+info+'</p></div>');
  const el=n=>visit.querySelector('#rq-'+n);
  const group=el('group'),service=el('service'),staff=el('staff'),lang=el('lang');
  let source={};
  const available=(staffId,gId)=>!staffId||!gId||gId==='facials'||(staffId==='baira'?gId==='technology':gId!=='technology');
  function setChoices(key) {
    const g=groupOf(group.value);
    service.parentElement.hidden=!g;
    service.innerHTML=opt('',consult)+(g?g.items.map(i=>opt(i.id,i.name+' · '+i.price)).join(''):'');
    if(g?.items.some(i=>i.id===key))service.value=key;
    refresh();
  }
  function refresh() {
    const g=groupOf(group.value),it=getItem(service.value);
    for(const o of staff.options)o.disabled=!available(o.value,group.value);
    for(const o of group.options)o.disabled=!available(staff.value,o.value);
    el('restrict').hidden=!staff.value;
    el('restrict').textContent=t('Показаны направления выбранного специалиста. Для всех выберите «Любой».','To see all categories, choose “No preference” for specialist.');
    const img=visit.querySelector('.rq-photo img');
    img.src=(g||groups[0]).image;
    el('price').textContent=it?.price||t('Консультация','Consultation');
    el('picked').textContent=it?.name||g?.title||consult;
    const ref=el('reference');
    ref.hidden=!source.work||source.group!==group.value;
    ref.textContent=t('Пример из галереи · ','Studio example · ')+(source.work||'');
    const gift=el('gift');
    gift.hidden=!/^\$\d+$/.test(it?.price||'');
    if(!gift.hidden){
      gift.href='gift.html?amount='+it.price.slice(1);
      gift.textContent=t('Подарить сертификат на ','Create a gift card for ')+it.price;
    }
  }
  group.onchange=()=>setChoices('');
  service.onchange=staff.onchange=refresh;
  function reviewing(on){
    el('summary').hidden=!on;
    el('plan').hidden=on;
    visit.scrollTop=0;
  }
  window.requestVisit=({key='',staff:person='',offer=false,work='',ref=''}={})=>{
    const g=groupOf(key);
    source={group:g?.id||'',work,ref};
    group.value=source.group;
    staff.value=names[person]&&available(person,source.group)?person:'';
    lang.value=ru?'ru':'en';
    el('offer').checked=!!offer;
    visit.querySelector('input[type="radio"]').checked=true;
    setChoices(key);
    reviewing(false);
    present(visit);
  };
  el('edit').onclick=()=>{reviewing(false);group.focus({preventScroll:true})};
  const copyLabel=t('Скопировать заявку','Copy request');
  el('review').onclick=()=>{
    const g=groupOf(group.value),it=getItem(service.value);
    const time=+visit.querySelector('input[type="radio"]:checked').value;
    const lines=[t('Здравствуйте! Хочу записаться в Sense of Beauty.','Hello! I’d like to book a visit at Sense of Beauty.'),
      g?.title,it?it.name+' · '+it.price:consult,
      staff.value&&t('Специалист: ','Specialist: ')+names[staff.value],
      time?t('Удобное время: ','Preferred time: ')+times[time]:'',
      t('Язык: ','Language: ')+lang.selectedOptions[0].textContent,
      el('offer').checked&&t('Действует ли для меня скидка 20% на первую процедуру?','Does the 20% first-treatment offer apply to my visit?'),
      !el('reference').hidden&&el('reference').textContent,
      !el('reference').hidden&&source.ref];
    el('request').textContent=lines.filter(Boolean).join('\n');
    el('copy').textContent=copyLabel;
    reviewing(true);
    el('copy').focus({preventScroll:true});
  };
  el('copy').onclick=async()=>{
    try{
      await navigator.clipboard.writeText(el('request').textContent);
      el('copy').textContent=t('Заявка скопирована','Request copied');
    }catch{
      const range=document.createRange();range.selectNodeContents(el('request'));
      const s=window.getSelection();s.removeAllRanges();s.addRange(range);
      el('copy').textContent=t('Текст выделен. Нажмите «Копировать»','Text selected. Choose Copy');
    }
  };
  const menu=groups.map(g=>'<optgroup label="'+esc(g.title)+'">'+g.items.map(i=>opt(i.id,i.name)).join('')+'</optgroup>').join('');
  const compare=sheet('rq-compare',t('Сравнить <em>цены</em>','Compare <em>prices</em>'),
    '<div class="rq-panel">'+[1,2].map(n=>'<section class="rq-option">'+
      select(t('Процедура ','Treatment ')+n,'rq-pick'+n,menu)+
      '<div><img alt=""><div><strong></strong><span></span></div></div>'+
      '<button type="button">'+t('Выбрать для визита','Choose for my visit')+arrow+'</button></section>').join('')+
      '<p class="rq-hint">'+t('Обратите внимание на единицы расчёта. Итоговую стоимость подтвердит студия.','Check the pricing units. The studio will confirm the total cost.')+'</p></div>');
  const picks=[...compare.querySelectorAll('select')];
  function compareChange(){
    picks.forEach((pick,i)=>{
      for(const o of pick.options)o.disabled=o.value===picks[1-i].value;
      const it=getItem(pick.value),g=groupOf(pick.value);
      const block=pick.closest('section');
      block.querySelector('img').src=g.image;
      block.querySelector('strong').textContent=it.price;
      block.querySelector('span').textContent=it.name;
      block.querySelector('button').onclick=()=>window.requestVisit({key:it.id});
    });
  }
  picks.forEach(p=>p.onchange=compareChange);
  function compareOpen(key){
    const rows=groupOf(key)?.items||allItems;
    const first=getItem(key)||rows[0];
    picks[0].value=first.id;
    picks[1].value=(rows.find(i=>i.id!==first.id)||allItems.find(i=>i.id!==first.id)).id;
    compareChange();present(compare);
  }
  document.addEventListener('click',event=>{
    const b=event.target.closest('[data-book],[data-compare]');
    if(!b||event.defaultPrevented)return;
    event.preventDefault();
    if(b.hasAttribute('data-compare'))return compareOpen(b.dataset.compare);
    const {book,staff,work,ref}=b.dataset;
    window.requestVisit({key:book,offer:b.hasAttribute('data-offer'),staff,work,ref});
  });
})();
