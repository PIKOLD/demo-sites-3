const manager="noblerot_admin",zone="Europe/Moscow";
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


if(form){
 const modes=['Банкет','Кабаре','Фуршет','Концерт','Вечеринка с баром'],limits=[50,60,70,70,110];
 restore(form);if(/^([01]\d|2[0-3]):[0-5]\d$/.test(params.get('start')))el('note').value='Начало в '+params.get('start')+'. ';let active=[0,1,2,3,4][+params.get('mode')]||0;
 if(params.has('mode')&&+params.get('mode')===3)active=4;
 const slider=$('#slider'),guests=el('guests');
 modes.forEach((mode,i)=>{let b=document.createElement('button');b.type='button';b.textContent=mode;b.onclick=()=>{active=i;paint()};$('.modes').append(b)});
 slider.oninput=()=>guests.value=slider.value;
 function draw(n){
 let result='',table=active<2;
 if(table){
 const per=active?6:10,cols=active?5:3,rows=Math.ceil(n/per);
 for(let i=0;i<rows;i++){
 let sub=Math.min(cols,rows-Math.floor(i/cols)*cols),x=240+(i%cols-(sub-1)/2)*(active?90:148),y=rows<=cols?103:52+105*Math.floor(i/cols);
 result+='<circle cx="'+x+'" cy="'+y+'" r="'+(active?22:29)+'" fill="#784138" stroke="#e5b986"/>';
 for(let k=0;k<Math.min(per,n-per*i);k++){let a=k*2*Math.PI/per,r=active?34:42;result+=dot(x+Math.cos(a)*r,y+Math.sin(a)*r,6)}
 }
 }else{
 let cols=n<=36?9:n<=70?12:16,rows=Math.ceil(n/cols);
 for(let i=0;i<n;i++){let row=Math.floor(i/cols),sub=Math.min(cols,n-row*cols);result+=dot(240+(i%cols-(sub-1)/2)*Math.min(38,440/cols),106+(row-(rows-1)/2)*28,6)}
 }
 $('.diagram svg').innerHTML=result;
 }
 function dot(x,y,r){return '<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="#ffe9bc"/>'}
 function paint(){
 let n=+guests.value,ok=n>=1&&n<=110&&Number.isInteger(n);
 if(n>0)slider.value=n;
 if(ok&&n>limits[active])active=limits.findIndex(l=>n<=l);
 $$('.modes button').forEach((b,i)=>{b.hidden=!ok||n>limits[i];b.setAttribute('aria-pressed',i===active)});
 draw(ok?n:0);
 $('.capacity').textContent=ok?modes[active]+' · '+n+' из '+limits[active]:'Укажите от 1 до 110 гостей';
 let h=+value('hours');
 $('output').innerHTML=ok&&h>0&&Number.isInteger(h)?(active===0||active===2?'Меню от '+rub(n*(active?2800:4000)):'Меню по запросу')+'<br>Аренда от '+rub(4000*h):'Проверьте число гостей и часов'
 }
 bind(paint,()=>write('Хочу обсудить событие в «Благородном Ателье».',stamp(value('day'))+' · '+value('event'),modes[active]+', гостей — '+value('guests')+', часов — '+value('hours'),extras(),note(),'Свободна ли дата? Пришлите, пожалуйста, меню и условия аренды.'))
}
if($('#timing')){
 const f=$('#timing'),{start,hours,guests}=f.elements;
 function cues(){
 const n=+hours.value,g=+guests.value;
 if(!f.checkValidity()){$('#lineup').textContent='Проверьте время, число часов и гостей';$('#endnote').textContent='';return}
 const end=start.valueAsNumber/60000+n*60;
 let finish=[Math.floor(end/60)%24,end%60].map(x=>String(x).padStart(2,'0')).join(':');
 $('#lineup').textContent='До '+finish+(end>=1440?' (+'+Math.floor(end/1440)+' дн.)':'')+' · от '+rub(n*4000);
 $('#endnote').textContent=(end>1410?'Позднее окончание нужно согласовать. ':'')+(g>70?'Для этой компании нужны оба пространства.':g>60?'Подойдёт фуршет или концерт.':g>50?'Возможна рассадка кабаре.':'Поместитесь за банкетными столами.')
 }
 f.oninput=cues;f.onchange=cues;cues()
}
