const manager="forest_glamp",zone="Asia/Yekaterinburg";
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


const buttons=$$('.switch button'),stay=form||$('.finder');
buttons.forEach((b,i)=>b.onclick=()=>{buttons.forEach(x=>x.setAttribute('aria-pressed',x===b));$('.hero').classList.toggle('warm',!!i)});
if(stay){
 const {start,end,guests}=stay.elements;
 restore(stay);
 function count(){
  let min=add(start.value||today(),1);
  end.min=min;
  return Math.round((Date.parse(end.value)-Date.parse(start.value))/86400000)
 }
 start.addEventListener('change',()=>{count();if(!end.value||end.value<end.min)end.value=end.min});
 count();
 if(!form){end.addEventListener('change',count);for(let d of [start,end])d.addEventListener('click',()=>{try{d.showPicker()}catch{}})}
 else bind(()=>{
  const n=count();el('kids').max=Math.max(0,+guests.value-1);
  $('#animal').hidden=!el('pet').checked;$('#when').hidden=!chosen();
  $('output').textContent=n>0?nights(n)+' · от '+rub(n*6000):'Проживание от 6 000 ₽'
 },()=>write('Проверьте, пожалуйста, свободные домики в Forest Glamp.',stamp(start.value)+' — '+stamp(end.value)+' · '+nights(count()),'Всего гостей — '+guests.value+', из них детей — '+value('kids'),el('pet').checked?'С питомцем. '+value('animal'):'',extras(),chosen()&&value('when'),note(),'Сколько будет стоить весь отдых и какие условия бронирования?'))
}
