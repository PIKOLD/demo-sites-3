const manager="meowservis",zone="Europe/Moscow";
'use strict';
const $=(q,p=document)=>p.querySelector(q), $$=(q,p=document)=>[...p.querySelectorAll(q)];
const menu=$('.burger'),modal=$('#letter'),msg=$('#message'),viewer=$('#viewer');
const openMenu=on=>{document.body.classList.toggle('open',on);menu.setAttribute('aria-expanded',on);menu.setAttribute('aria-label',on?'Закрыть меню':'Меню')};
menu.onclick=()=>openMenu(!document.body.classList.contains('open'));
$('nav').onclick=()=>openMenu(false);
document.addEventListener('keydown',e=>{if(e.key==='Escape')openMenu(false)});
matchMedia('(max-width:980px)').onchange=()=>openMenu(false);
$$('[data-zoom]').forEach(b=>b.onclick=()=>{let i=$('img',b),j=$('img',viewer);j.src=i.src;j.alt=i.alt;viewer.showModal()});
$$('dialog').forEach(d=>{$('.x',d).onclick=()=>d.close();d.onclick=e=>{if(e.target===d&&(d===viewer||e.clientX<d.getBoundingClientRect().left||e.clientX>d.getBoundingClientRect().right||e.clientY<d.getBoundingClientRect().top||e.clientY>d.getBoundingClientRect().bottom))d.close()}});
msg.oninput=()=>{if(msg.value.trim())$('#send').href='https://t.me/'+manager+'?text='+encodeURIComponent(msg.value.trim());else $('#send').removeAttribute('href');$('.copy').textContent='Скопировать текст'};
$('.copy').onclick=async()=>{try{await navigator.clipboard.writeText(msg.value);$('.copy').textContent='Текст скопирован'}catch{msg.select();$('.copy').textContent='Выделенный текст можно скопировать'}};
function write(...lines){msg.value=['Здравствуйте!',...lines.filter(Boolean)].join('\n');msg.oninput();modal.showModal()}
const rub=n=>n.toLocaleString('ru-RU',{maximumFractionDigits:2})+' ₽',params=new URLSearchParams(location.search);
const today=()=>new Date().toLocaleDateString('sv-SE',{timeZone:zone}),add=(d,n=0)=>new Date(+new Date(d+'T00:00:00Z')+86400000*n).toISOString().slice(0,10),stamp=d=>d?d.split('-').reverse().join('.'): 'дата не выбрана',nights=n=>n+' '+(n%100>=11&&n%100<=14?'ночей':n%10===1?'ночь':n%10>=2&&n%10<=4?'ночи':'ночей');
const chosen=(name='extra')=>$$('input[name="'+name+'"]:checked').map(e=>e.value).join(', '),extras=()=>chosen()?'Пожелания — '+chosen():'';
$$('input[type=date]').forEach(e=>e.min=today());
const form=$('#request'),el=k=>form.elements.namedItem(k),value=k=>el(k)?.value.trim()||'',note=()=>value('note');
function restore(f){for(let e of f.elements){if(!e.name||!params.has(e.name))continue;let v=params.get(e.name),before=e.value;if(e.type==='checkbox'){e.checked=params.getAll(e.name).includes(e.value);continue}e.value=v;if(!e.value||!e.validity.valid)e.value=before}}
function bind(update,submit){const refresh=()=>{for(let t of $$('input[type=date]',form))t.min=today();update()};form.oninput=refresh;form.onchange=refresh;form.onsubmit=e=>{e.preventDefault();refresh();if(form.reportValidity())submit()};refresh();window.addEventListener('pageshow',refresh)}


if($('.foldpick')){
 $$('.foldpick button').forEach((b,i)=>b.onclick=()=>{
 $$('.foldpick button').forEach(x=>x.setAttribute('aria-pressed',x===b));$('.foldpick a').href='ask.html?device=0&screen='+i;
 $('.foldpick a').textContent=['Описать внутренний экран','Описать внешний экран','Описать оба экрана'][i];$('.foldpick a').insertAdjacentHTML('beforeend',' <svg aria-hidden="true" focusable="false" width=".9em" height=".9em" viewBox="0 0 20 20" style="display:inline-block;flex:none;vertical-align:-.09em;pointer-events:none" fill="none"><path d="M4 16 16 4M5 4h11v11" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"/></svg>');
 $('.model').dataset.view=i;$('.fx').dispatchEvent(new Event('refresh'))
 })
}
if($('#status')){
 const clock=()=>{let hour=+new Date().toLocaleTimeString('ru-RU',{hour:'2-digit',timeZone:zone});$('#status').textContent=hour>=11&&hour<21?'По расписанию сейчас работаем':'По расписанию сейчас закрыто'};
 clock();setInterval(clock,60000)
}
if(form){
 const d=el('device'),screen=el('screen'),visit=el('visit'),save=el('save');
 const list=[
 ['Видно пятно','Полоса на сгибе','Нет изображения','Не работает сенсор','Проблема с шарниром'],
 ['Экран','Заднее стекло','Не включается','Не заряжается','Камера','Звук'],
 ['Экран','Нет реакции на касание','Кнопки','Корпус','Не заряжаются'],
 ['Экран','Не запускается','Корпус','Шумит','Греется','Нужна чистка'],
 ['Нет изображения','Не запускается','Греется','Шумит','Ошибка при запуске'],
 ['Носитель не виден','Файлы удалены','Устройство не запускается','Файлы не открываются']
 ];
 const clues=['Укажите серию Fold или Flip и поколение. Если знаете, как работает второй дисплей, расскажите об этом.','Apple, Honor, Samsung или Xiaomi. Можно взять название с коробки.','Серия и размер корпуса помогут отличить версии часов.','Укажите модель с маркировки корпуса без серийного номера.','Настольный компьютер или моноблок? Укажите тип устройства.','Уточните тип носителя и какие файлы нужны. Названия личных файлов не нужны.'];
 const examples={314:['Galaxy Z Fold',0,'Замена дисплея'],316:['Galaxy Z Flip 6',0,'Замена дисплея'],303:['iPhone 14 Pro Max',1,'Заднее стекло'],304:['MacBook',3,'Нужна чистка']};
 const ref=examples[params.get('case')];
 d.selectedIndex=ref?.[1]??([0,1,2,3,4,5][+params.get('device')]??0);
 screen.selectedIndex=params.has('screen')?([0,1,2][+params.get('screen')]??4):4;
 visit.selectedIndex=params.has('visit')?1:0;
 let before=-1;
 function desc(){
 let fold=d.selectedIndex===0;
 return [value('device')+(value('model')?' · '+value('model'):''),fold?value('screen'):'',chosen(),note(),save.checked?'Важно сохранить данные':'',value('visit'),visit.selectedIndex===1&&value('area')?'Район — '+value('area'):'',value('priority'),ref&&ref[1]===d.selectedIndex?'Похожая работа — '+ref[0]+', '+ref[2].toLowerCase():''].filter(Boolean)
 }
 function paint(){
 let i=d.selectedIndex;
 if(i!==before){
 $('#screenPart').hidden=i!==0;$('#clue').textContent=clues[i];
 $('#symptoms').replaceChildren();
 for(const s of list[i]){
 const l=document.createElement('label'),b=document.createElement('input');b.type='checkbox';b.name='extra';b.value=s;
 if(ref&&ref[1]===i&&ref[2]===s)b.checked=true;
 l.append(b,s);$('#symptoms').append(l)
 }
 if(i===5)save.checked=true;save.disabled=i===5;
 el('note').placeholder=['Что видно на сгибе и на втором дисплее?','С какой стороны есть повреждение?','Что изменилось в работе часов?','Что происходит при запуске?','Когда впервые появилась проблема?','Что нужно восстановить и что произошло?'][i];
 before=i
 }
 $('#district').hidden=visit.selectedIndex!==1;
 $('#summary').textContent=desc().join('\n');
 }
 bind(paint,()=>write('Хочу обратиться в «МяуСервис».',...desc(),d.selectedIndex===5?'Можно ли восстановить данные и сколько стоит проверка?':'Сколько стоит диагностика и когда можно согласовать ремонт?'))
}
$$('.casebuttons button').forEach((b,i)=>b.onclick=()=>{
 $$('.casebuttons button').forEach(t=>t.setAttribute('aria-pressed',t===b));
 const n=[314,316,303,304][i];
 $('.casenote h3').textContent=['Замена дисплея','Замена дисплея','Замена заднего стекла','Чистка ноутбука'][i];
 $('.casenote p').textContent=['Назовите поколение Fold. Подскажите, повреждён ли основной экран или внешний.','Отметьте, где виден дефект — выше или ниже линии сгиба. Отдельно укажите, работает ли маленький дисплей снаружи.','Опишите повреждения задней панели и состояние стекла рядом с камерами. Добавьте фото в переписку с мастером.','Напишите модель и год выпуска, если знаете. Если ноутбук шумит или греется, уточните, когда это началось.'][i];
 $('.casenote a.cta').href='ask.html?device='+[0,0,1,3][i]+'&case='+n;
 $('.casenote a.line').href='https://t.me/s/MeowServiceMeow/'+n
})
