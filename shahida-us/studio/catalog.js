(()=>{
const $=s=>document.querySelector(s),many=s=>[...document.querySelectorAll(s)];
const ru=document.documentElement.lang==='ru',line=document.body.dataset.style==='line',t=(en,r)=>ru?r:en;
const base=(ru?'../':'')+'assets/';
const groups=[
 ['facials',t('Facial care','Уход за лицом'),t('Facials','Уход'),t('Cleansing, peels & massage','Чистки, пилинги и массаж'),'spa',2],
 ['injectables',t('Injectables','Инъекции'),t('Injectables','Инъекции'),t('Botox, fillers & PRP','Ботокс, филлеры и PRP'),'menu-lip',3],
 ['technology',t('Device treatments','Аппаратный уход'),t('Devices','Аппараты'),t('Laser, RF & microcurrent','Лазер, RF и микротоки'),line?'skincare':'ig-plasma',4],
 ['permanent-makeup',t('Permanent makeup','Перманентный макияж'),t('PMU','Перманент'),t('Brows, lips & eyes','Брови, губы и веки'),line?'menu-eyes':'ig-brow',1]
];
const icon=path=>'<svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round">'+path+'</svg>';
const next=icon('<path d="M4 12h16m-6-6 6 6-6 6"/>');
const view=icon('<path d="M4 19 19 4M6 4h13v13"/>');
const photo=(group,cls)=>'<img class="'+cls+'" src="'+base+group[4]+'.webp" alt="">';
const find=$('#find'),area=$('#focusarea'),main=$('#services'),list=$('.listings'),compare=$('#compare');
function tag(name,html,cls){const el=document.createElement(name);el.className=cls;el.innerHTML=html;return el}
if(!area){
 const cats=$('.brief .cats');
 if(cats){
  for(const link of cats.querySelectorAll('a')){
   const i=groups.findIndex(g=>'#'+g[0]===link.hash),g=groups[i];if(!g)continue;
   link.innerHTML=photo(g,'stripePhoto')+'<span>'+g[1]+'</span>'+next;
   link.dataset.key=g[0];
  }
  for(const g of groups){
   const table=$('#'+g[0]);
   const head=table?.querySelector('a:first-child');
   if(!head)continue;
   head.classList.add('categoryCover');head.querySelector('img')?.remove();
   head.insertAdjacentHTML('afterbegin',photo(g,'stripePhoto'));
   head.querySelector('h2').insertAdjacentHTML('afterend','<span>'+g[3]+'</span>');
  }
 }
 return
}
const less=$('#expand'),inline=$('#inlineDuo'),count=$('.count');
const controls=main.querySelector('.filters'),picker=tag('div','','picker'),menu=tag('div','','serviceMenu'),rates=tag('div','','rates');
const queryBox=tag('div','','searchRow'),grid=tag('div','','menuGrid');
const openFind=tag('button',icon('<circle cx="10" cy="10" r="6.7"/><path d="m15 15 6 6"/>')+t('Search','Поиск'),'openFind');
openFind.setAttribute('aria-controls','find');
const compareMark=icon('<path d="M3 7h17l-4-4m5 14H4l4 4"/>');
compare.innerHTML=compareMark+t('Compare','Сравнить');
main.querySelector('.choices')?.remove();
main.querySelector('.dintro').after(queryBox,grid);
queryBox.append(openFind,compare);
grid.append(menu,rates);
menu.append(picker);
rates.append(inline,list,less);
controls.after(count);
queryBox.after(controls);
main.querySelector('.findHelp')&&count.after(main.querySelector('.findHelp'));
area.hidden=true;
const mobile=matchMedia('(max-width:820px)'),motion=matchMedia('(prefers-reduced-motion:no-preference)');
const tabs=[],panels=[];
let selected=0;
const status=tag('div','','resultLinks');
const see=tag('button',t('View results','Работы')+next,'seeResults');
const read=tag('a',t('Service details','Подробнее')+view,'learnMore');
status.append(see,read);
rates.append(status);
see.onclick=()=>{
 const idx=groups[selected][5];
 document.querySelector('.sortwork [data-set="'+idx+'"]').click();
 $('#results').scrollIntoView({behavior:motion.matches?'smooth':'instant'});
};

const span=tag('span','','serviceStatus');
span.setAttribute('aria-live','polite');span.setAttribute('aria-atomic','true');rates.prepend(span);
const deck=tag('div','','deck'),picture=tag('div','','picture');
const prevControl=tag('button',next,'prevSlide'),nextControl=tag('button',next,'nextSlide');
prevControl.setAttribute('aria-label',t('Previous category','Предыдущее направление'));
nextControl.setAttribute('aria-label',t('Next category','Следующее направление'));
if(!line){
 menu.append(deck);
 deck.append(picture,prevControl,nextControl);
}
const picButtons=[];
function choose(i){
 area.value=groups[i][0];
 area.dispatchEvent(new Event('change'));
}
groups.forEach((g,i)=>{
 const b=tag('button',line?photo(g,'stripePhoto')+'<span class="ordinal">0'+(i+1)+'</span><span class="ribbonTitle"><b>'+g[1]+'</b><small>'+g[3]+'</small></span><i>'+next+'</i>':g[2],'switchService');
 b.dataset.tab=g[0];b.setAttribute('aria-controls','currentRates');
 const panel=tag('div','','chapterSlot');tabs.push(b);panels.push(panel);
 b.onclick=()=>{
  if(line&&mobile.matches){
   const collapse=selected===i&&!rates.hidden;
   if(collapse){fold();return}
   choose(i);
   if(b.getBoundingClientRect().top<72||b.getBoundingClientRect().top>innerHeight*.35)b.scrollIntoView({block:'start',behavior:'instant'});
  }else choose(i)
 };
 if(line){
   picker.append(panel);panel.append(b);
   const sample=tag('div','','quickPrices');
   const pool=many('#'+g[0]+' button[data-visit]');
   const sampleRows=i===0?[pool[0],pool[2]]:i===3?[pool[0],pool[3]]:pool.slice(0,2);
   sampleRows.forEach(row=>{
    const button=tag('button',row.innerHTML,'quickPrice');
    button.setAttribute('aria-label',row.getAttribute('aria-label'));
    button.onclick=()=>window.startVisit(row.dataset.visit);sample.append(button)
   });
   const viewAll=tag('button',t('All treatments','Все процедуры')+' <b>'+pool.length+'</b>'+next,'fullRates');
   viewAll.onclick=()=>{
     b.click();
     if(less.getAttribute('aria-expanded')!=='true'&&!less.hidden)less.click();
     b.focus({preventScroll:true})
   };
   sample.append(viewAll);panel.append(sample)
 }
 else{
  picker.append(b);
  const shot=tag('a',photo(g,'chapterPhoto')+'<span class="spreadNumber">0'+(i+1)+' / 04</span><span class="pageTitle"><b>'+g[1]+'</b><small>'+g[3]+'</small></span>','leafPage');
  shot.href=g[0]+'.html';picture.append(shot);picButtons.push(shot);
 }
});
prevControl.onclick=()=>choose((selected+3)%4);
nextControl.onclick=()=>choose((selected+1)%4);
let x=0,y=0,lastSwipe=0;
deck.addEventListener('touchstart',e=>{x=e.touches[0].clientX;y=e.touches[0].clientY},{passive:true});
deck.addEventListener('touchend',e=>{
 const delta=e.changedTouches[0].clientX-x;
 if(Math.abs(delta)>42&&Math.abs(delta)>1.4*Math.abs(e.changedTouches[0].clientY-y)){
  lastSwipe=performance.now();choose((selected+(delta<0?1:3))%4)
 }
},{passive:true});
deck.addEventListener('click',e=>{if(lastSwipe&&performance.now()-lastSwipe<400)e.preventDefault()},true);
rates.id='currentRates';
function resetLayout(){
 selected=Math.max(0,groups.findIndex(g=>g[0]===area.value));
 const searching=!!find.value.trim();
 grid.classList.toggle('searching',searching);
 grid.dataset.zone=groups[selected][0];
 rates.hidden=false;menu.hidden=searching;
 status.hidden=searching;
 openFind.setAttribute('aria-expanded',String(!controls.hidden));
 if(!searching&&motion.matches&&menu.isConnected){
  const ornament=main.querySelector('.menuMark>svg');
  ornament?.animate([{rotate:'0deg',scale:'1'},{rotate:line?'-10deg':'12deg',scale:'1.07',offset:.5},{rotate:'0deg',scale:'1'}],{duration:980,easing:'ease-in-out'});
 }
 if(!searching&&motion.matches&&mobile.matches&&line)rates.scrollTop=0;
 const parent=line&&mobile.matches&&!searching?panels[selected]:grid;
 if(rates.parentElement!==parent)parent.append(rates);
 if(line&&mobile.matches&&!searching&&motion.matches&&document.activeElement===tabs[selected]){
   rates.animate([{opacity:.35,clipPath:'inset(0 0 80% 0)'},{opacity:1,clipPath:'inset(0)'}],{duration:340,easing:'cubic-bezier(.16,.7,.27,1)'})
 }
 tabs.forEach((b,i)=>{
  b.setAttribute('aria-pressed',String(i===selected&&!searching));
  if(line&&mobile.matches)b.setAttribute('aria-expanded',String(i===selected&&!searching));else b.removeAttribute('aria-expanded')
 });
 picButtons.forEach((a,i)=>{a.setAttribute('aria-hidden',String(i!==selected));a.tabIndex=i===selected?0:-1});
 read.href=groups[selected][0]+'.html';
 span.textContent=searching?'':groups[selected][1];
 if(!searching&&motion.matches)list.animate([{opacity:.52,transform:'translateY(5px)'},{opacity:1,transform:'none'}],{duration:285,easing:'ease-out'});
}
controls.hidden=!find.value;
area.addEventListener('change',resetLayout);
mobile.addEventListener('change',resetLayout);
find.addEventListener('input',resetLayout);
$('#clear').addEventListener('click',resetLayout);
openFind.onclick=()=>{
 controls.hidden=!controls.hidden;
 if(controls.hidden)$('#clear').click();else find.focus({preventScroll:true});
 openFind.setAttribute('aria-expanded',String(!controls.hidden))
};
compare.addEventListener('click',()=>{
 if(rates.hidden)resetLayout();
 if(!$('#duo').hidden)$('#duo').scrollIntoView({block:'nearest'})
});
function fold(){
 rates.hidden=true;
 for(const b of tabs){b.setAttribute('aria-expanded','false');b.setAttribute('aria-pressed','false')}
 if(!$('#duo').hidden)$('#duo').close();
}
const onChange=$('[data-switch]');
const param=new URLSearchParams(location.search).get('service');
if(groups.some(g=>g[0]===param)&&!find.value)choose(groups.findIndex(g=>g[0]===param));
onChange?.addEventListener('click',()=>{
 const u=new URL(onChange.href);if(!find.value&&!rates.hidden)u.searchParams.set('service',area.value);else u.searchParams.delete('service');
 const y=main.getBoundingClientRect();if(y.top<innerHeight*.6&&y.bottom>innerHeight*.3)u.hash='services';
 onChange.href=u.href;
});
resetLayout();
if(line&&mobile.matches&&!param&&!find.value&&!groups.some(g=>location.hash==='#'+g[0]))fold();
})();
