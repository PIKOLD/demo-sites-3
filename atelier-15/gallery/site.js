'use strict';
const $ = (s, node = document) => node.querySelector(s);
const all = (s, node = document) => [...node.querySelectorAll(s)];
const params = new URLSearchParams(location.search);
const money = n => Number(n).toLocaleString('ru-RU', {maximumFractionDigits:2}) + ' ₽';
const pad = n => String(n).padStart(2, '0');
const picture = (i,j) => 't' + cars[i][7] + '-' + (j+1) + '.jpg';
const full = i => cars[i][0] + ' ' + cars[i][1];
const date = i => dates[i].split('-').reverse().join('.');
const count = i => i===2 ? 9 : 8;
const price = i => Number(cars[i][6].replaceAll(' ', ''));
const motion = matchMedia('(prefers-reduced-motion: reduce)');
const wa = text => 'https://wa.me/79058108194?text='+encodeURIComponent(text);
let current = ['0','1','2'].includes(params.get('car')) ? Number(params.get('car')) : 0;
const views = [
 ['Вид спереди слева','Вид спереди','Вид спереди справа','Вид сзади','Заднее крыло','Кресло водителя','Передняя панель','Кресло пассажира'],
 ['Вид спереди слева','Вид спереди','Вид спереди справа','Вид сзади','Заднее крыло','Передняя панель','Кресло водителя','Второй ряд'],
 ['Вид спереди','Заднее крыло','Профиль','Обивка двери','Переднее кресло','Салон','Камера заднего вида','Руль','Экран мультимедиа']
];
function alt(i,j) { return full(i)+' · '+views[i][j] }
function updateURL(car,city) {
 const url = new URL(location.href);
 url.searchParams.set('car',car);
 if(city!==undefined) url.searchParams.set('city',city);
 history.replaceState(null,'',url);
}
function swap(img,src,description) {
 img.src=src;
 img.alt=description;
 if(!motion.matches) img.animate([{opacity:.55},{opacity:1}],{duration:270});
}
function priceTag(i) {
 $('#original').href='https://t.me/galleryavto/'+cars[i][7];
 $('#original span').textContent='Цена в архиве от '+date(i);
 $('#cost').textContent=money(price(i));
}
const burger=$('.burger');
function openMenu(show) {
 $('header').classList.toggle('open',show);
 burger.setAttribute('aria-expanded',String(show));
}
burger.onclick=()=>{openMenu(burger.getAttribute('aria-expanded')!=='true');if ($("header.open")) $("nav a").focus()};
document.addEventListener('click',e=>{if (!e.target.closest('.burger')) openMenu(false)});
document.addEventListener('keydown',e=>{
 if(e.key==='Escape' && $('header.open')) {openMenu(false);burger.focus()}
});
$('header').addEventListener('focusout',e=>{if (e.relatedTarget && !$('header').contains(e.relatedTarget)) openMenu(false)});
all('dialog').forEach(d=>d.addEventListener('click',e=>{
 const r=d.getBoundingClientRect();
 if (e.target===d && (e.clientX<r.left || e.clientX>r.right || e.clientY<r.top || e.clientY>r.bottom)) d.close();
}));
const request=$('.request');
function draft() {
 const wish=$('#wish').value.trim(), place=$('#place').value.trim();
 $('#chat').href=wa('Здравствуйте! Мой запрос — '+$('#topic').value+'. '+(wish?'Автомобиль — '+wish+'. ':'')+(place?'Город — '+place+'. ':'')+'Подскажите, пожалуйста, актуальные условия.');
}
request.addEventListener('input',draft);
all('[data-request]').forEach(btn=>btn.onclick=()=>{
 if (!$('#wish').value && $('#name')) $('#wish').placeholder='Например, '+full(current);
 draft();request.showModal();
});
const stage=$('.model');
if(stage) {
 const watch=new IntersectionObserver(entries=>{
  if(entries[0].isIntersecting) {
   watch.disconnect();
   import('./model.js?v=atelier2').catch(()=>stage.removeAttribute('tabindex'));
  }
 },{rootMargin:'320px'});
 watch.observe(stage);
}

const box=$('.lightbox'), exposure=$('#exposure');
let shot=0;
function showShot(j) {
 const n=count(current);
 shot=(j+n)%n;
 const src=picture(current,shot), desc=alt(current,shot);
 if(box.open) {
  swap($('img',box),src,desc);
  $('strong',box).textContent=desc;
 }
 if(exposure) {
  swap($('img',exposure),src,desc);
  all('.roll button').forEach((b,k)=>{
   b.setAttribute('aria-pressed',String(k===shot));
   if(k===shot) {
    const rail=b.parentNode;
    rail.scrollLeft=b.offsetLeft-(rail.clientWidth-b.offsetWidth)/2;
   }
  });
 }
 all('.count').forEach(node=>node.textContent=pad(shot+1)+' / '+pad(n));
}
function enlarge(j) {
 box.showModal();
 showShot(j);
}
function swipe(node) {
 let start;
 node.addEventListener('touchstart',e=>{start=e.touches[0]},{passive:true});
 node.addEventListener('touchend',e=>{
  if(!start)return;
  const dx=e.changedTouches[0].clientX-start.clientX,dy=e.changedTouches[0].clientY-start.clientY;
  if(Math.abs(dx)>45 && Math.abs(dx)>Math.abs(dy)*1.5) {
   if(e.cancelable) e.preventDefault();
   showShot(shot+(dx<0?1:-1));
  }
 },{passive:false});
}
if(box) {
 const poster=$('.poster');
 all('[data-step]').forEach(b=>b.onclick=()=>showShot(shot+Number(b.dataset.step)));
 swipe($('img',box));
 if(exposure) { swipe(exposure); exposure.onclick=()=>enlarge(shot) }
 if(poster) poster.onclick=()=>enlarge(0);
 document.addEventListener('keydown',e=>{
  if((box.open || e.target.closest('.book')) && ['ArrowLeft','ArrowRight'].includes(e.key)){
   e.preventDefault();showShot(shot+(e.key==='ArrowRight'?1:-1));
  }
 });
 function car(i) {
  current=i;
  all('[href*="#compare"]').forEach(a=>a.href='index.html?car='+i+'#compare');
  const [make,model,year,km,cc,hp]=cars[i];
  all('[data-idx]').forEach((b,k)=>b.setAttribute('aria-pressed',String(k===i)));
  $('#name').textContent=full(i);
  $('#condition').textContent=i===2?'Новый автомобиль · Доставка по России':'Из Китая с доставкой по России';
  $('#values').innerHTML=[['Год выпуска',year],['Пробег',km+' км'],['Бензин',cc+' л / '+hp+' л. с.'],['Привод','Передний']].map(([a,b])=>'<div><dt>'+a+'</dt><dd>'+b+'</dd></div>').join('');
  $('#terms').textContent=i===2?'В цену входила доставка в Оренбург, Самару, Тюмень и Пермь. Гарантия на год.':'Документы и таможня РФ включены. Доставка из Владивостока оплачивается отдельно.';
  priceTag(i);
  $('.go').href='route.html?car='+i;
  if(poster) {
   all('.cover').forEach((p,k)=>p.hidden=k!==i);
   poster.setAttribute('aria-label','Посмотреть фото '+full(i));
   all('[data-shot]').forEach((b,k)=>{
    const j=[[0,2,4,6],[0,4,5,7],[0,2,4,5]][i][k];
    b.onclick=()=>enlarge(j);
    swap($('img',b),picture(i,j),alt(i,j));
   });
   $('.album').href='album.html?car='+i;
   $('.album span').textContent='Все '+count(i)+' фото';
  } else {
   const roll=$('.roll');
   roll.replaceChildren();
   for(let j=0;j<count(i);j++) {
    const b=document.createElement('button'),img=new Image();
    img.src=picture(i,j);img.alt=alt(i,j);
    b.append(img);b.onclick=()=>showShot(j);roll.append(b);
   }
   showShot(0);
  }
 }
 all('[data-idx]').forEach((b,i)=>b.onclick=()=>{car(i);updateURL(i)});
 car(current);
}
if($('#comparison')) {
 const selectors=all('.pair select');
 let pair=[current,current===0?1:0];
 function compare() {
  const [a,b]=pair;
  pair.forEach((i,j)=>{
   selectors[j].value=i;
   const sample=all('.sample')[j];
   sample.href=all('.links a')[j].href='album.html?car='+i;
   all('img',sample).forEach((img,k)=>{
    const n=[[2,5],[4,5],[2,5]][i][k];
    swap(img,picture(i,n),alt(i,n));
   });
  });
  const low=price(a)<price(b)?a:b;
  const km=i=>Number(cars[i][3].replaceAll(' ',''));
  const less=km(a)<km(b)?a:b;
  $('#difference').textContent=cars[low][1]+' дешевле на '+money(Math.abs(price(a)-price(b)))+' по ценам из архива. У '+cars[less][1]+' на '+Math.abs(km(a)-km(b)).toLocaleString('ru-RU')+' км меньше пробег.';
  const rows=[
   ['Год выпуска',i=>cars[i][2]],
   ['Пробег',i=>cars[i][3]+' км'],
   ['Двигатель',i=>cars[i][4]+' л / '+cars[i][5]+' л. с.'],
   ['Цена в архиве',i=>money(price(i))],
   ['Доставка',i=>i!==2?'Отдельно из Владивостока':'Включена в Оренбург, Самару, Тюмень и Пермь']
  ];
  $('#comparison').innerHTML=rows.map(([key,value])=>'<div><span>'+key+'</span><b>'+value(a)+'</b><b>'+value(b)+'</b></div>').join('');
 }
 selectors.forEach((select,j)=>select.onchange=()=>{
  if(+select.value===pair[1-j]) pair[1-j]=pair[j];
  pair[j]=+select.value;compare();
 });
 compare();
}
if($('#auto')) {
 const auto=$('#auto'),city=$('#city'),rate=$('#rate input'),destination=$('#destination');
 auto.value=current;
 if([...city.options].some(o=>o.value===params.get('city'))) city.value=params.get('city');
 function calculate() {
  const i=+auto.value,j=+city.value;
  const [place,address,,phone]=cities[j]||[destination.value.trim(),'','','+7 905 810-81-94'];
  const extra=i!==2,included=!extra && j<5;
  $('#other').hidden=j!==7;
  $('#from').textContent=extra?'Владивосток':'Changan Eado';
  $('#to').textContent=place||'Ваш город';
  priceTag(i);
  $('#rule').textContent=extra?'Документы и таможня РФ входят в сумму. Добавьте тариф перевозки от Владивостока до вашего города.':included?'В декабрьскую цену уже входила доставка в выбранный город.':'Для этого города стоимость перевозки в публикации не указана. Уточните её у салона.';
  $('#rate').hidden=!extra;
  const v=rate.valueAsNumber, valid=Number.isFinite(v)&&rate.validity.valid;
  $('#sum').textContent=extra?(valid?'С доставкой · '+money(price(i)+v):rate.value||rate.validity.badInput?'Проверьте сумму доставки':'Итог зависит от тарифа'):included?'С доставкой · '+money(price(i)):'Итог по запросу';
  $('#contact').textContent=j===7?'Консультация':place+' · '+address;
  if(j!==7 && phone!=='+7 905 810-81-94'){
   const a=document.createElement('a');a.className='tel';a.href='tel:+'+phone.replace(/\D/g,'');a.textContent=phone;
   $('#contact').append(a,document.createElement('br'),'Консультация');
  }
  const message='Здравствуйте! Интересует '+full(i)+' '+cars[i][2]+' года из публикации №'+cars[i][7]+'. '+(place?'Город доставки — '+place+'. ':'')+'Можно получить актуальный расчёт с доставкой, условия гарантии и сроки?'+(extra&&valid?' На доставку от Владивостока закладываю '+money(v)+'. Подойдёт ли такой бюджет?':'');
  $('#q').textContent=message;
  $('#send').href=wa(message);
  $('#status').textContent='';
 }
 function select() {
  current=+auto.value;rate.value='';calculate();
  swap($('.choose img'),picture(current,0),full(current));
  $('.album').href='album.html?car='+current;
 }
 auto.onchange=city.onchange=()=>{select();updateURL(auto.value,city.value)};
 rate.oninput=destination.oninput=calculate;
 select();
 $('#copy').onclick=async()=>{
  try {
   await navigator.clipboard.writeText($('#q').textContent);
   $('#status').textContent='Запрос скопирован';
  } catch {
   getSelection().selectAllChildren($('#q'));
   $('#status').textContent='Текст выделен. Выберите «Копировать».';
  }
 };
}


