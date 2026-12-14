/* Флюид · 14.12.2026. Все данные локальные, никаких запросов к API. */
(() => {
'use strict';
const photos = {
 "1": [
  "Мягкая волна",
  "Волнистое каре с длинной чёлкой",
  "Сохранить длину до подбородка, оставить пряди у лица длиннее и уложить их свободной волной.",
  "cuts",
  0
 ],
 "2": [
  "Зал салона",
  "Кресло у зеркала в зале с кирпичной стеной"
 ],
 "3": [
  "Текстурная стрижка",
  "Короткие виски и длинная текстурная чёлка",
  "Сделать плавный переход на висках, оставить объём сверху и направить пряди вперёд.",
  "cuts",
  1
 ],
 "4": [
  "Вечерний макияж",
  "Девушка в красном жакете с макияжем глаз",
  "Подчеркнуть глаза растушёванной стрелкой и добавить блеск на веки. На губах оставить тёплый нюд.",
  "makeup",
  0
 ],
 "5": [
  "Нюд с золотом",
  "Светлый маникюр с фрагментами золотой фольги",
  "Придать ногтям форму мягкого квадрата. К полупрозрачному покрытию добавить золотые акценты.",
  "nails",
  0
 ],
 "6": [
  "Выразительный взгляд",
  "Брови с подчёркнутой текстурой и длинные ресницы",
  "Сохранить естественную ширину бровей и подчеркнуть внешний уголок глаза.",
  "eyes",
  0
 ],
 "7": [
  "Карамельные пряди",
  "Светлые пряди в тёмных волнистых волосах",
  "Оставить тёмную основу и добавить тёплые светлые пряди по длине.",
  "color",
  0
 ],
 "8": [
  "Медные переливы",
  "Длинные каштановые волосы с медным отливом",
  "Добавить тёплые медные оттенки и подчеркнуть их крупной волной.",
  "color",
  0
 ],
 "9": [
  "Короткие виски",
  "Короткая стрижка с чётким контуром у виска",
  "Открыть виски, сохранить длину на макушке и уложить волосы набок.",
  "cuts",
  1
 ],
 "10": [
  "Упругие локоны",
  "Светлые кудри и короткая объёмная чёлка",
  "Придать причёске округлую форму и оставить завитки по всей длине, включая чёлку.",
  "style",
  -1
 ],
 "11": [
  "Плавный переход",
  "Профиль мужчины с объёмной стрижкой и коротким затылком",
  "Убрать длину на затылке и плавно перейти от коротких висков к объёмной макушке.",
  "cuts",
  1
 ],
 "12": [
  "Светлый срез",
  "Светлое прямое каре с затемнёнными корнями",
  "Оставить естественный цвет у корней и перейти к светлому холодному тону на концах.",
  "color",
  0
 ],
 "13": [
  "Песочный блонд",
  "Волнистые светлые волосы с тонкими бликами",
  "Чередовать светлые пряди с более тёмными, чтобы на волнах были видны блики.",
  "color",
  0
 ],
 "14": [
  "Холодный блонд",
  "Длинные прямые волосы пепельного оттенка",
  "Сделать переход от тёмных корней к ровному светлому полотну без тёплых бликов.",
  "color",
  0
 ]
};
const collection = [10,6,3,8,4,5,1,11,12,13,9,7,14];
const cover = [4,10,6,3,5];
const sections = {
 "cuts": [
  "Стрижки и борода",
  "Женская стрижка",
  "Мужская стрижка",
  "Детская стрижка",
  "Стрижка бороды"
 ],
 "color": [
  "Окрашивание",
  "Сложное окрашивание"
 ],
 "style": [
  "Причёски и уход",
  "Свадебная причёска",
  "Вечерняя причёска",
  "Женская химзавивка",
  "Мужская химзавивка",
  "Прикорневой объём",
  "Кератиновое выпрямление",
  "Ботокс для волос",
  "Полировка волос",
  "Холодное восстановление волос",
  "SPA для головы"
 ],
 "eyes": [
  "Брови и ресницы",
  "Коррекция бровей",
  "Окрашивание бровей",
  "Ламинирование бровей",
  "Наращивание ресниц",
  "Ламинирование ресниц",
  "Окрашивание ресниц"
 ],
 "makeup": [
  "Макияж",
  "Макияж"
 ],
 "nails": [
  "Маникюр и педикюр",
  "Покрытие гель-лаком",
  "Аппаратный маникюр",
  "Японский маникюр",
  "Наращивание гелем",
  "Мужской маникюр",
  "Детский маникюр",
  "Женский педикюр",
  "Мужской педикюр",
  "Парафиновые ванночки"
 ]
};
const $ = (selector, scope = document) => scope.querySelector(selector);
const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];
const by = (key,fn) => $$('[data-'+key+']').forEach(el=>el.addEventListener('click',()=>fn(el.dataset[key],el)));
const svg = name => $('svg.'+name).outerHTML;
const arrow = svg('arrow').replace('arrow back','arrow'), outside = svg('out');
const copyIcon='<svg aria-hidden="true" class="icon copy" viewBox="0 0 24 24"><path d="M9 9h12v12H9zM15 6V3H3v12h3"/></svg>';
const reduce = matchMedia('(prefers-reduced-motion: reduce)');
const menus = $('#navigation'), panel = $('#panel'), content = $('#panel-body'), viewer = $('#viewer');
const key = 'flyuid.looks.v1';
let selected = [];
try {
  const stored = JSON.parse(localStorage.getItem(key));
  if (Array.isArray(stored)) selected = collection.filter(n=>stored.includes(n));
} catch {}
const pad = n => String(n).padStart(2,'0');
const photo = n => {
  const pic = new Image();
  pic.alt = photos[n][1];
  pic.src = 'images/p'+n+'.jpg';
  return pic;
};
function swipe(box,fn) {
  if(!box) return;
  let x,y;
  box.addEventListener('touchstart',e=>{
    x=e.touches[0].clientX;
    y=e.touches[0].clientY;
  },{passive:true});
  box.addEventListener('touchend',e=>{
    const dx=e.changedTouches[0].clientX-x;
    if(Math.abs(dx)>48 && Math.abs(dx)>1.5*Math.abs(y-e.changedTouches[0].clientY)) fn(dx<0?1:-1);
  });
}
// Волнообразная граница проходит через портрет вслед за нажатием или свайпом.
function changePhoto(box,n,dir=1){
  const prev = $('img:last-child',box);
  if(prev?.getAttribute('src')==='images/p'+n+'.jpg')return;
  const next = photo(n);
  for(const item of $$('img',box))if(item!==prev)item.remove();
  box.append(next);
  if(reduce.matches||!next.animate){prev?.remove();return}
  const curve = (start,depth) => {
    const edge = Array.from({length:21},(_,i)=>{
      const px=start+depth*Math.sin(i*.23-.45);
      return (dir===1?px:100-px)+'% '+(i*5)+'%';
    });
    const end=dir===1?100:0;
    return 'polygon('+end+'% 0,'+edge.join(',')+','+end+'% 100%)';
  };
  const motion=next.animate([
    {clipPath:curve(102,0),transform:'scale(1.07)',opacity:.7},
    {clipPath:curve(41,19),transform:'scale(1.035)',opacity:1,offset:.44},
    {clipPath:curve(-2,0),transform:'scale(1)',opacity:1}
  ],{duration:850,easing:'cubic-bezier(.31,.7,.22,1)'});
  motion.onfinish=()=>{prev?.remove()};
}
let current=0;
function slide(dir){
  current=(current+dir+cover.length)%cover.length;
  const n=cover[current], next=cover[(current+1)%cover.length];
  changePhoto($('.hero-photo'),n,dir);
  changePhoto($('.cameo span'),next,dir);
  $('.cameo').setAttribute('aria-label','Следующий образ — '+photos[next][0]);
  $('.counter').firstChild.nodeValue=pad(current+1)+' ';
  $('.hero-photo').setAttribute('aria-label','Открыть образ «'+photos[n][0]+'»');
  $('.shot-title').innerHTML=photos[n][0]+' '+outside;
  for(const button of $$('.stage [data-look]'))button.dataset.look=n;
}
by('hero',v=>slide(Number(v)));
swipe($('.hero-photo'),slide);
for(const row of $$('[data-preview]')){
  const preview=()=>changePhoto($('.sample'),Number(row.dataset.preview));
  row.addEventListener('pointerenter',event=>{if(event.pointerType==='mouse')preview()});
  row.addEventListener('focus',preview);
}
by('guest',(id,btn)=>{
  $$('[data-guest]').forEach(b=>b.setAttribute('aria-pressed',b===btn));
  $$('.guest-tab').forEach((tab,j)=>tab.hidden=j!==Number(id));
  changePhoto($('.guest-photo'),[7,11,2][id]);
});
const menuButton=$('[data-menu]');
by('menu',()=>{menus.showModal(); menuButton.setAttribute('aria-expanded','true')});
menus.addEventListener('close',()=>menuButton.setAttribute('aria-expanded','false'));
menus.addEventListener('click',event=>{if(event.target.closest('a'))menus.close()});
for(const dia of $$('dialog')){
  dia.addEventListener('click',e=>{
    const r=dia.getBoundingClientRect();
    if(e.target.closest('[data-close]')||e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dia.close();
  });
}
function showSheet(html){
  if(menus.open)menus.close();
  if(viewer.open)viewer.close();
  content.innerHTML=html;
  panel.scrollTop=0;
  if(!panel.open)panel.showModal();
  else $('[data-close]',panel).focus({preventScroll:true});
}
function refreshSaved(){
  $$('.fav-trigger span').forEach(el=>{
    el.hidden=!selected.length;
    el.textContent=selected.length;
    el.parentElement.setAttribute('aria-label','Избранное, работ '+selected.length);
  });
  $$('[data-save]').forEach(btn=>{
    const n=Number(btn.dataset.save);
    if(!n)return;
    const active=selected.includes(n);
    btn.setAttribute('aria-pressed',active);
    btn.setAttribute('aria-label',(active?'Убрать из избранного':'Сохранить образ')+' «'+photos[n][0]+'»');
  });
}
function toggle(n){
  if(selected.includes(n))selected=selected.filter(i=>i!==n);
  else selected.push(n);
  try{localStorage.setItem(key,JSON.stringify(selected))}catch{}
  refreshSaved();
}
refreshSaved();
function syncSelection(){
  try{
    const latest=JSON.parse(localStorage.getItem(key));
    if(Array.isArray(latest))selected=collection.filter(i=>latest.includes(i));
    refreshSaved();
  }catch{}
}
addEventListener('pageshow',syncSelection);
addEventListener('storage',syncSelection);
by('save',id=>toggle(Number(id)));
by('filter',(filter,btn)=>{
  $('.wall').dataset.set=filter;
  $$('[data-filter]').forEach(b=>b.setAttribute('aria-pressed',b===btn));
  $$('.wall .print').forEach(card=>card.hidden=filter!=='all' && card.dataset.kind!==filter);
});
let list=collection, viewing;
function showLook(n){
  viewing=n;
  const [title,,detail,cat,j]=photos[n];
  $('.big-photo').replaceChildren(photo(n));
  $('#look-title').textContent=title;
  $('#look-text').textContent=detail;
  $('#look-count').textContent=pad(list.indexOf(n)+1)+' / '+pad(list.length);
  $('#look-price').href='services.html#'+cat+(j>=0?'-'+j:'');
  $('#look-price').innerHTML=sections[cat][0]+' '+outside;
  $('[data-save]',viewer).dataset.save=n;
  $('.arrows',viewer).hidden=list.length<2;
  refreshSaved();
  if(panel.open)panel.close();
  if(!viewer.open)viewer.showModal();
  viewer.scrollTop=0;
}
const move=dir=>showLook(list[(list.indexOf(viewing)+dir+list.length)%list.length]);
by('look',(id,btn)=>{
  list=btn.closest('.stage') ? cover : btn.closest('.wall') ? $$('.wall .print:not([hidden]) [data-look]').map(b=>Number(b.dataset.look)) : collection;
  showLook(Number(id));
});
by('step',dir=>move(Number(dir)));
swipe($('.big-photo'),move);
document.addEventListener('keydown',event=>{
  if(!['ArrowLeft','ArrowRight'].includes(event.key))return;
  const d=event.key==='ArrowLeft'?-1:1;
  if(viewer.open)move(d);
  else if(document.activeElement.closest('.stage'))slide(d);
});
function savedList(){
  const items=selected.map(n=>`<div class="saved">
   <button data-open="${n}"><img src="images/p${n}.jpg" alt="">${photos[n][0]}</button>
   <button data-drop="${n}" class="round" aria-label="Удалить из избранного «${photos[n][0]}»">${svg('close')}</button>
  </div>`).join('');
  showSheet(`<h2 id="panel-heading">Избранное</h2>`+(selected.length?
    `<p>Покажите фотографии мастеру при встрече или обсудите образы в&nbsp;переписке.</p>${items}
     <button class="btn" id="discuss">Обсудить подборку ${outside}</button>`:
    '<p>Здесь появятся образы, которые вы отметите сердцем. Сохраните понравившиеся работы, чтобы сравнить их перед визитом.</p>')+
    `<a class="line" href="works.html">Смотреть все работы ${arrow}</a>`);
  by('drop',v=>{toggle(+v);savedList()});
  by('open',v=>{list=[...selected];showLook(+v)});
  $('#discuss')?.addEventListener('click',()=>contact('Хочу обсудить ваши работы — '+selected.map(n=>'«'+photos[n][0]+'»').join(', ')+'. Сколько будет стоить похожий образ?',true));
}
by('favorites',savedList);
async function copy(value,button){
  const was=button.innerHTML;
  try{
    await navigator.clipboard.writeText(value);
    button.textContent='Скопировано';
  }catch{
    const field=$('#draft');
    if(field){field.focus();field.select();button.textContent='Выделено для копирования'}
    else button.textContent=value;
  }
  setTimeout(()=>button.innerHTML=was,2300);
}
by('address',(_v,button)=>copy('Краснодар, улица Репина, 2/ж',button));
function contact(text='',withPhoto=false){
  showSheet(`<h2 id="panel-heading">Связаться <em>с&nbsp;салоном</em></h2>
    <p>Ежедневно с&nbsp;09:30 до&nbsp;20:30. Время визита подтвердит салон.</p>
    <a class="phone" href="tel:+79180485358">+7 918 048-53-58</a>
    <label for="draft">Сообщение для салона</label>
    <textarea id="draft" rows="5" maxlength="1800"></textarea>
    <button class="copy-address" id="copy">${copyIcon} Скопировать текст</button>
    <p>В&nbsp;WhatsApp откроется черновик. Для Telegram скопируйте текст. ${withPhoto?'Фото приложите вручную. ':''}Вы сами отправляете сообщение.</p>
    <a class="text-link" target="_blank" rel="noopener noreferrer" id="wa" href="https://wa.me/79180485358">Открыть WhatsApp ${outside}</a>
    <a class="text-link" target="_blank" rel="noopener noreferrer" href="https://t.me/fluid_krasnodar">Открыть Telegram ${outside}</a>`);
  const field=$('#draft');
  field.value='Здравствуйте! '+(text||'Хочу записаться в салон «Флюид». Подскажите, пожалуйста, ближайшее свободное время.');
  const update=()=>$('#wa').href='https://wa.me/79180485358'+(field.value.trim()?'?text='+encodeURIComponent(field.value.trim()):'');
  update();
  field.addEventListener('input',update);
  $('#copy').onclick=()=>copy(field.value,$('#copy'));
}
by('contact',(v,btn)=>{
  if(btn.closest('#viewer'))contact('Мне нравится ваша работа «'+photos[viewing][0]+'». Хочу обсудить похожий образ. Сколько это будет стоить?',true);
  else contact(v?'Интересует услуга «'+v+'». Подскажите, пожалуйста, стоимость и ближайшее свободное время.':'');
});
const sublinks=$$('.subnav a');
if(sublinks.length){
  const active=()=>{
    let i=$$('.price-group').findLastIndex(el=>el.getBoundingClientRect().top<160);
    sublinks.forEach((link,j)=>link.classList.toggle('active',Math.max(i,0)===j));
  };
  addEventListener('scroll',active,{passive:true});
  active();
}
// Ветки подбора указывают на конкретные строки прайса.
if ($('#question')){
 const paths=[
  [
   ['Обновить стрижку или цвет',1,[['Изменить форму или длину','cuts-0',1],['Сменить оттенок','color-0',8],['Добавить объём у корней','style-4',10],['Сделать завитки','style-2',10]]],
   ['Собраться на событие',4,[['Сделать макияж','makeup-0',4],['Подобрать вечернюю причёску','style-1',7],['Подобрать свадебную причёску','style-0',13]]],
   ['Подчеркнуть взгляд',6,[['Скорректировать форму бровей','eyes-0',6],['Добавить бровям цвета','eyes-1',6],['Уложить волоски бровей','eyes-2',6],['Выделить изгиб ресниц','eyes-4',6],['Добавить длину ресницам','eyes-3',6]]],
   ['Выбрать уход за волосами',14,[['Обсудить выпрямление','style-5',14],['Узнать о полировке','style-7',12],['Подобрать уход для кожи головы','style-9',8],['Узнать о холодном восстановлении','style-8',7]]],
   ['Сделать маникюр или педикюр',5,[['Обновить покрытие','nails-0',5],['Добавить длину','nails-3',5],['Обсудить японский маникюр','nails-2',5],['Сделать педикюр','nails-6',5]]]
  ],
  [
   ['Обновить стрижку',3,[['Открыть виски','cuts-1',9],['Сохранить длину сверху','cuts-1',3],['Сделать плавный переход','cuts-1',11],['Добавить завитки','style-3',3]]],
   ['Привести в порядок бороду',11,[['Скорректировать длину','cuts-3',11],['Изменить форму','cuts-3',3]]],
   ['Выбрать уход для рук или ног',2,[['Мужской маникюр','nails-4',2],['Мужской педикюр','nails-7',2]]]
  ],
  [
   ['Подстричь ребёнка',2,[['Сохранить длину','cuts-2',2],['Сделать волосы короче','cuts-2',2],['Обсудить первую стрижку','cuts-2',2]]],
   ['Сделать детский маникюр',2,[['Уточнить подходящий возраст','nails-5',2],['Узнать, как проходит процедура','nails-5',2]]]
  ]
 ];
 const who=['Для неё','Для него','Для ребёнка'];
 const tips={
  cuts:'Расскажите, сколько длины оставить и как вы обычно укладываете волосы.',
  color:'Покажите текущий цвет при дневном свете и пример желаемого оттенка. Вспомните дату последнего окрашивания.',
  style:'Опишите длину и структуру волос, расскажите об окрашивании и привычном уходе.',
  eyes:'Покажите пример желаемой формы и расскажите, насколько ярким должен быть результат.',
  makeup:'Назовите дату события и время, к которому нужно быть готовой. Подберите фотографию макияжа под ваш наряд.',
  nails:'Уточните, нужно ли снимать старое покрытие, какую форму и длину вы хотите оставить.'
 };
 const host=$('#question');
 const input=new URLSearchParams(location.search).get('for');
 const history=/^[012]$/.test(input)?[Number(input)]:[];
 function ask(){
   const [person,theme,choice]=history;
   const stage=history.length, branch=paths[person]?.[theme];
   let picture=[10,3,2][person]||10;
   if(branch)picture=branch[1];
   $('.meter div').style.width=Math.min(100,(stage+1)*100/3)+'%';
   if(stage<3){
     const title=['Для кого выбираем?','Что хочется сделать?','Что для вас важнее?'][stage];
     const buttons=stage===0?who:stage===1?paths[person].map(arr=>arr[0]):branch[2].map(arr=>arr[0]);
     host.innerHTML='<h2 tabindex="-1">'+title+'</h2>'+buttons.map((label,i)=>'<button class="option" data-answer="'+i+'">'+label+arrow+'</button>').join('');
     by('answer',i=>{history.push(+i);ask();focusStep()});
   }else{
     const [preference,id,pic]=branch[2][choice];
     const [code,num]=id.split('-'), service=sections[code][Number(num)+1];
     picture=pic;
     let tip=tips[code];
     if(person===2)tip='Укажите возраст ребёнка и расскажите, был ли у него опыт посещения салона. Уточните длительность визита.';
     if(id==='cuts-3')tip='Обсудите длину бороды в области подбородка и желаемую линию на щеках.';
     if(['style-0','style-1'].includes(id))tip=tips.makeup.replace('макияжа','причёски');
     const price=({'cuts-0':'от 1 500 ₽','cuts-1':'от 1 000 ₽'})[id];
     host.innerHTML=`<div class="result"><p class="label">Подходящая услуга</p><h2 tabindex="-1">${service}</h2><p>${tip}</p><p>${price||'Стоимость уточните в салоне.'}</p>
       <div class="actions"><button class="btn" data-result>Обсудить с мастером ${outside}</button><a class="line" href="services.html#${id}">К прайсу ${arrow}</a></div></div>`;
     $('[data-result]').onclick=()=>contact('Интересует услуга «'+service+'». '+(preference===service?'':'Мой запрос — «'+preference.toLowerCase()+'». ')+'Подскажите, пожалуйста, стоимость и свободное время.');
   }
   changePhoto($('.guide-photo'),picture);
   if(stage){
     const back=document.createElement('div');
     back.className='rewind';
     back.innerHTML='<button>Назад</button>'+(stage>1?'<button>Начать заново</button>':'');
     $('button',back).onclick=()=>{history.pop();ask();focusStep()};
     if(stage>1)back.lastChild.onclick=()=>{history.length=0;ask();focusStep()};
     host.append(back);
   }
 }
 function focusStep(){
   $('h2',host).focus({preventScroll:true});
   if(host.getBoundingClientRect().top<90)host.scrollIntoView({block:'start'});
 }
 ask();
}
})();