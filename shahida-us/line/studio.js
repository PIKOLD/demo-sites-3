'use strict';
const $ = id => document.getElementById(id);
const menu=$('nav'), visit=$('visit'), group=$('group'), treatment=$('treatment');
const procedures=Array.from(treatment.options);
function updateProcedures(){
  treatment.replaceChildren(...procedures.filter(o=>!o.dataset.group || o.dataset.group===group.value));
  treatment.selectedIndex=0;
}
function review(on){
  $('steps').hidden=on;
  $('summary').hidden=!on;
  if(on){
    const chosen=[group,treatment,$('language')].map(el=>el.selectedOptions[0].text);
    if(!$('visualRef').hidden)chosen.push($('visualRef').textContent);
    if($('first').checked)chosen.push($('first').parentElement.textContent);
    $('request').textContent=chosen.join('\n');
  }
}
function show(dialog){
  document.querySelector('dialog[open]')?.close();
  dialog.showModal();
  dialog.scrollTop=0;
}
document.querySelectorAll('dialog').forEach(d=>{
  d.addEventListener('click',e=>{
    if(e.target.closest('[data-close],a')) d.close();
    if(e.target===d){
      const box=d.getBoundingClientRect();
      if(e.clientX<box.left||e.clientX>box.right||e.clientY<box.top||e.clientY>box.bottom)d.close();
    }
  });
});
$('ask').onclick=()=>show($('help'));
group.onchange=()=>{updateProcedures();$('visualRef').hidden=true};
treatment.addEventListener('change',()=>{$('visualRef').hidden=true});
window.startVisit=(key='',resume=false)=>{
  if(resume && !key && group.value!=='general'){review(false);show(visit);return}
  $('visualRef').hidden=true;
  group.value=key.replace(/-\d+$/,'')||'general';
  updateProcedures();
  if(key && procedures.some(o=>o.value===key))treatment.value=key;
  review(false);
  show(visit);
};
document.querySelectorAll('[data-visit]').forEach(button=>button.onclick=()=>window.startVisit(button.dataset.visit,button.matches('header *, .dock *, footer *, #nav *')));
$('review').onclick=()=>{review(true);$('change').focus()};
$('change').onclick=()=>{review(false);group.focus()};
function setLanguageLink(){
  const a=document.querySelector('[data-switch]');
  a.hash=location.hash;
}
setLanguageLink();
addEventListener('hashchange',setLanguageLink);
document.querySelectorAll('[data-help]').forEach(b=>b.onclick=()=>show($('help')));
const photos=Array.from(document.querySelectorAll('.gallery a'));
if(photos.length){
 const modal=$('photo'),status=modal.querySelector('[role=status]');
 let position=0;
 function display(i){
  position=i;
  const source=photos[i], img=new Image();
  const ru=document.documentElement.lang==='ru';
  $('photoTitle').textContent=source.textContent.trim()+' · '+(i+1)+' / '+photos.length;
  modal.querySelector('a').href=source.href;
  status.textContent=ru?'Загружаем фото студии…':'Loading studio photo…';
  img.alt=source.textContent;
  img.referrerPolicy='no-referrer';
  img.onload=()=>{if(img.isConnected)status.textContent=''};
  img.onerror=()=>{if(img.isConnected){status.textContent=ru?'Фото не загрузилось. Откройте оригинал.':'Photo unavailable. Try the original.';img.remove()}};
  $('frame').replaceChildren(img);
  img.src=source.querySelector('img').src;
 }
 photos.forEach((a,i)=>a.onclick=e=>{
  if(e.metaKey||e.ctrlKey||e.shiftKey)return;
  e.preventDefault();display(i);show(modal);
 });
 $('nextPhoto').onclick=()=>display((position+1)%photos.length);
 $('bookPhoto').onclick=()=>{
  const selected=photos[position];
  window.startVisit('permanent-makeup');
  const box=$('visualRef');
  box.hidden=false;
  box.replaceChildren(selected.querySelector('img').cloneNode(),(document.documentElement.lang==='ru'?'Пример из галереи · ':'Gallery reference · ')+selected.textContent.trim());
 };
 modal.onclose=()=>$('frame').replaceChildren();
}
if($('focusarea')){
 const ru=document.documentElement.lang==='ru', t=(a,b)=>ru?b:a;
 const area=$('focusarea'), expand=$('expand');
 const tables=[...document.querySelectorAll('.table')];
 const labels=[...document.querySelectorAll('.gallery a')];
 const preview=$('openFeature');
 let extended=false,selected=0;
 const reset=()=>{extended=false; $('find').oninput();};
 const redraw=()=>{
  preview.querySelector('img').src=labels[selected].querySelector('img').src;
  preview.querySelector('img').alt=labels[selected].textContent.trim();
  labels.forEach((a,i)=>a.setAttribute('aria-pressed',String(i===selected)));
 };
 preview.onclick=()=>{labels[selected].onclick(new MouseEvent('click',{cancelable:true}))};
 labels.forEach((a,i)=>{
  a.setAttribute('role','button');
  a.addEventListener('click',e=>{
    if(e.ctrlKey||e.metaKey||e.shiftKey)return;
    if(i===selected)return;
    e.stopImmediatePropagation();e.preventDefault();selected=i;redraw();
  },true);
 });
 redraw();
 area.value='facials';
 for(const el of tables)if(location.hash==='#'+el.id)area.value=el.id;
 area.onchange=()=>{$('find').value='';reset()};
 $('find').addEventListener('input',()=>extended=false);
 $('compare').setAttribute('aria-expanded','false');
 expand.onclick=()=>{
   extended=!extended;
   $('find').oninput();
   if(!extended)$('services').scrollIntoView({block:'start'});
 };
 window.smallList=term=>{
  const limit=extended?15:5;
  let total=0;
  for(const table of tables){
    if(!term&&table.id!==area.value){table.hidden=true;continue}
    const hits=[...table.querySelectorAll('button:not([hidden])')];
    hits.forEach(row=>{row.hidden=++total>limit});
    table.hidden=!hits.some(row=>!row.hidden);
    table.querySelectorAll('.subhead').forEach(h=>h.hidden=!!term||h.nextElementSibling.hidden);
    const note=table.querySelector('.footnote');
    if(note)note.hidden=table.querySelector('[data-visit="technology-5"]').hidden;
  }
  expand.hidden=total<=5;
  expand.setAttribute('aria-expanded',String(extended));
  expand.textContent=extended?t('Show less','Свернуть'):t('Show more treatments','Показать ещё процедуры');
  if(total>15&&extended){
    expand.textContent=t('Open all prices','Открыть весь прайс');
    expand.onclick=()=>{location.assign('prices.html')};
  }
  if(!extended)expand.onclick=()=>{extended=true;$('find').oninput()};
  if(extended&&total<=15)expand.onclick=()=>{extended=false;$('find').oninput();$('services').scrollIntoView()};
 };
}

const search=$('find');
if(search){
 const clean=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/ё/g,'е').replace(/[-·/]/g,' ').trim();
 const status=document.querySelector('.count'),clear=$('clear');
 const tableRows=Array.from(document.querySelectorAll('.table button'));
 const localized=document.documentElement.lang==='ru';
 const langLink=document.querySelector('[data-switch]');
 const categories=document.querySelector('.brief .cats');
 function filter(){
  const term=clean(search.value);
  let count=0;
  for(const row of tableRows){
    const haystack=clean(row.textContent+' '+row.dataset.keys);
    row.hidden=!term.split(/\s+/).every(w=>haystack.includes(w));
    if(!row.hidden)count++;
  }
  for(const section of document.querySelectorAll('.table')){
    section.hidden=!section.querySelector('button:not([hidden])');
    section.querySelectorAll('.subhead').forEach(h=>h.hidden=!!term);
    const note=section.querySelector('.footnote');
    if(note)note.hidden=section.querySelector('[data-visit="technology-5"]').hidden;
  }
  clear.hidden=!term;
  if(categories)categories.hidden=!!term;
  if($('focusarea'))window.smallList(term);
  status.textContent=!term?'':count?(localized?'Найдено · ':'Matches · ')+count:(localized?'Совпадений нет. Попробуйте одно слово или выберите консультацию.':'No matches. Try one word or choose a consultation.');
 }
 const tempKey='sense-lang-'+location.pathname.replace('/ru/','/');
 if(langLink)langLink.addEventListener('click',()=>{
    try{sessionStorage.setItem(tempKey,JSON.stringify([Date.now(),search.value.slice(0,90)]))}catch{}
 });
 try{
   const stored=JSON.parse(sessionStorage.getItem(tempKey)||'null');
   sessionStorage.removeItem(tempKey);
   if(stored&&Date.now()-stored[0]<30000)search.value=stored[1];
 }catch{}
 search.oninput=filter;
 clear.onclick=()=>{search.value='';filter();search.focus()};
 filter();
}
if($('compare')){
  const ru=document.documentElement.lang==='ru';
  const t=(en,rus)=>ru?rus:en;
  const inline=$('inlineDuo');const panel=document.createElement(inline?'section':'dialog');
  panel.id='duo';if(inline){panel.hidden=true;panel.close=()=>{panel.hidden=true;$('compare').setAttribute('aria-expanded','false')}}
  panel.setAttribute('aria-labelledby','duotitle');
  const top=document.querySelector('#visit .dtop').cloneNode(true);
  top.querySelector('h2').id='duotitle';
  top.querySelector('h2').textContent=t('Compare prices','Сравнить цены');
  top.querySelector('button').onclick=()=>panel.close();
  const note=document.createElement('p');
  note.className='note';
  note.textContent=t('Compare two services. Check whether a price is per unit, syringe or hour before booking.','Выберите две процедуры. Обратите внимание на цены за единицу, шприц или час.');
  panel.append(top,note);
  (inline||document.body).append(panel);
  const rows=[...document.querySelectorAll('.table button')];
  const selects=[];
  for(const i of [0,1]){
    const pair=document.createElement('div');
    pair.className='pair';
    const label=document.createElement('label');
    label.textContent=t('Treatment ','Процедура ')+(i+1);
    const pick=document.createElement('select');
    const price=document.createElement('p');
    const name=document.createElement('div');
    const plan=document.createElement('button');
    plan.className='line';
    plan.textContent=t('Choose for my visit','Выбрать для записи');
    rows.forEach((row,j)=>pick.add(new Option(row.querySelector('span').textContent,j)));
    pick.onchange=()=>{
      const row=rows[pick.selectedIndex];
      price.textContent=row.querySelector('strong').textContent;
      name.textContent=row.querySelector('span').textContent;
      plan.onclick=()=>{panel.close();window.startVisit(row.dataset.visit)};
    };
    label.append(pick);pair.append(label,name,price,plan);panel.append(pair);
    selects.push(pick);
  }
  $('compare').onclick=()=>{
    if(inline&&!panel.hidden){panel.close();return}
    const preferred=rows.filter(row=>!row.hidden&&!row.closest('.table').hidden);
    selects.forEach((select,i)=>{
      select.selectedIndex=rows.indexOf(preferred[i]||rows.find(r=>r!==preferred[0]&&r!==rows[selects[0].selectedIndex])||rows[i]);
      select.onchange();
    });
    if(inline){panel.hidden=false;$('compare').setAttribute('aria-expanded','true');panel.scrollIntoView({block:'nearest'})}else show(panel);
  };
  if(!inline)panel.onclick=e=>{if(e.target===panel){const r=panel.getBoundingClientRect();if(e.clientY<r.top||e.clientY>r.bottom||e.clientX<r.left||e.clientX>r.right)panel.close()}};
}

(()=>{
 const ru=document.documentElement.lang==='ru';
 const el=document.getElementById('summary');
 if(!el)return;
 const n=document.createElement('button');
 n.type='button'; n.className='line copyBrief';
 const label=ru?'Скопировать заявку':'Copy request';
 n.textContent=label;
 const original=el.querySelector('#request');
 original.after(n);
 n.onclick=async()=>{
   const full=(ru?'Здравствуйте! Хочу уточнить условия записи.':'Hello! I’d like to ask about a visit.')+'\n'+original.innerText;
   try{await navigator.clipboard.writeText(full);n.textContent=ru?'Скопировано':'Copied'}
   catch{const r=document.createRange();r.selectNodeContents(original);const selection=getSelection();selection.removeAllRanges();selection.addRange(r);n.textContent=ru?'Текст выделен. Скопируйте его.':'Text selected. Copy it now.'}
 };
 document.getElementById('review').addEventListener('click',()=>n.textContent=label);
})();
;(()=>{
 const nav=document.getElementById('mainLinks'),btn=document.querySelector('.openMenu');
 const toggle=on=>{
  nav.classList.toggle('opened',on);btn.setAttribute('aria-expanded',String(on));
  btn.querySelector('path').setAttribute('d',on?'M5 5l14 14M5 19 19 5':'M2 5h20M2 12h20M2 19h20')
 };
 btn.onclick=()=>toggle(!nav.classList.contains('opened'));
 document.addEventListener('click',e=>{if(!btn.contains(e.target))toggle(false)});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('opened')){toggle(false);btn.focus()}});
})();
