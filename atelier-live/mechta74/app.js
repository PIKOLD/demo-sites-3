const manager="morgennn1",zone="Asia/Yekaterinburg";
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


if($('#reset')){
 const bags=$$('.checks input');
 function progress(){let n=bags.filter(c=>c.checked).length;$('progress').value=n;$('output').textContent='Собрано '+n+' из 5';try{localStorage.setItem('mechta74-bag',JSON.stringify(bags.map(c=>c.checked)))}catch{}}
 bags.forEach((b,i)=>{try{b.checked=JSON.parse(localStorage.getItem('mechta74-bag'))?.[i]||false}catch{}b.onchange=progress});
 $('#reset').onclick=()=>{bags.forEach(b=>b.checked=false);progress()};progress()
}
if(form){
 const day=el('day'),bath=el('bathdate'),steam=el('steam'),group=el('group'),guests=el('guests');
 let end,n;
 group.selectedIndex=[0,1,2][+params.get('company')]||0;steam.selectedIndex=params.get('steam')==='1'?1:0;
 if(group.selectedIndex===2)guests.value=4;
 group.onchange=()=>{if(!group.selectedIndex)guests.value=2};
 guests.onchange=()=>{if(!group.selectedIndex&&+guests.value!==2)group.selectedIndex=4};
 function next(target){day.value=add(today(),(target-new Date(today()+'T12:00Z').getUTCDay()+7)%7);el('length').value=target===5?2:1;paint()}
 $('#fri').onclick=()=>next(5);$('#sat').onclick=()=>next(6);
 function paint(){
 n=+value('length');
 el('length').setCustomValidity(n>0&&(!Number.isSafeInteger(n)||n*86400000+Date.parse(day.value)>253402300799999)?'Проверьте количество ночей и дату выезда.':'');
 guests.setCustomValidity(group.selectedIndex===0&&+guests.value!==2?'Для поездки вдвоём укажите двух гостей или измените состав.':'');
 $('#tips').textContent=['Заранее договоритесь о времени заезда.','Укажите возраст детей и уточните, где они будут спать.','Спросите о числе отдельных спальных мест.','Уточните, как удобнее разместить семью.','Расскажите о составе вашей компании.'][group.selectedIndex];
 let valid=day.value&&day.validity.valid&&n>0&&el("length").validity.valid&&Number.isInteger(n);
 end=valid?add(day.value,n):'';
 $('#steamtime').hidden=!steam.selectedIndex;
 bath.readOnly=steam.selectedIndex===1;
 bath.required=steam.selectedIndex===2;
 bath.min=day.value||today();bath.max=end?add(end,-1):'';
 if(bath.readOnly||!bath.value||bath.value<bath.min||bath.value>bath.max)bath.value=day.value;
 $('#leave').textContent=valid?stamp(day.value)+' — '+stamp(end)+' · '+nights(n):'Выберите дату и количество ночей';
 $('output').textContent=valid?'от '+rub(n*5000):'от 5 000 ₽ за ночь'
 }
 next(5);restore(form);if(+guests.value!==2&&!group.selectedIndex)group.selectedIndex=4;
 bind(paint,()=>write('Хочу уточнить даты в «Домике мечты 74».',$('#leave').textContent,value('group')+', гостей — '+guests.value,steam.selectedIndex?(steam.selectedIndex===3?'Уточнить про сауну':'Баня')+' — '+stamp(bath.value)+' '+value('bathhour'):'Без бани',note(),'Свободен ли домик? Уточните, пожалуйста, стоимость, время заезда и выезда.'))
}
if($('#divide')){
 const f=$('#divide'),n=f.elements.namedItem("length"),g=f.elements.guests;
 f.oninput=()=>$('#portion').textContent=f.checkValidity()?'от '+rub(+n.value*5000/+g.value)+' на человека':'Проверьте число гостей и ночей';f.oninput()
}
