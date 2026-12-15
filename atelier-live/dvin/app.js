const manager="perec_karaoke_cafe",zone="Europe/Moscow";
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


if($('.platter')){
 let index=0;
 const options=[[7,'Шашлык'],[8,'Хачапури'],[3,'Рыба на гриле'],[11,'Люля-кебаб']];
 function display(step){
 index=(index+options.length+step)%options.length;
 let [n,t]=options[index];$('.dish').src=n+'.webp';$('.dish').alt=t;
 if(!matchMedia('(prefers-reduced-motion:reduce)').matches)$('.dish').animate([{opacity:.3,transform:'rotate(-12deg) scale(.93)'},{opacity:1,transform:'none'}],{duration:450});
 $('#dishlink').textContent=t;$('#dishlink').insertAdjacentHTML('beforeend',' <svg aria-hidden="true" focusable="false" width=".9em" height=".9em" viewBox="0 0 20 20" style="display:inline-block;flex:none;vertical-align:-.09em;pointer-events:none" fill="none"><path d="M4 16 16 4M5 4h11v11" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"/></svg>');$('#dishlink').href='kitchen.html#dish'+n
 }
 $('#prev').onclick=()=>display(-1);$('#next').onclick=()=>display(1)
}
const key='dvin-hall-list';
function read(k,d){try{return JSON.parse(sessionStorage.getItem(k))??d}catch{return d}}
function store(k,v){try{sessionStorage.setItem(k,JSON.stringify(v))}catch{}}
let order=read(key,[]);
function refreshMenu(){
 $$('.dishes [data-dish]').forEach(b=>{let on=order.includes(b.dataset.dish);b.textContent=on?'−':'+';b.setAttribute('aria-pressed',on);b.setAttribute('aria-label',(on?'Убрать ':'Добавить ')+b.dataset.dish)});
 $('#count').textContent='Выбрано блюд — '+order.length
}
if($('#count')){
 $$('.filter button').forEach((b,i)=>b.onclick=()=>{$$('.filter button').forEach(x=>x.setAttribute('aria-pressed',x===b));$$('.dishes article').forEach(a=>a.hidden=!!i&&a.dataset.kind!==b.textContent)});
 $$('.dishes [data-dish]').forEach(b=>b.onclick=()=>{let t=b.dataset.dish;order=order.includes(t)?order.filter(x=>x!==t):[...order,t];store(key,order);refreshMenu()});
 refreshMenu();window.addEventListener('pageshow',()=>{order=read(key,[]);refreshMenu()})
}
if(form){
 for(let [i,v] of Object.entries(read(key+'-event',{}))){let f=form.elements[i];if(!f)continue;if(f.type==='checkbox')f.checked=v;else if(f.type!=='date'||v>=today())f.value=v}
 if(params.get('karaoke'))$('input[value="Караоке"]').checked=true;
 const method=el('method'),budget=el('budget');
 let estimate='';
 function paint(){
 const n=+value('guests'),b=+budget.value,whole=method.selectedIndex;
 budget.parentElement.firstChild.nodeValue=whole?'Мой бюджет на стол, ₽':'Мой бюджет на человека, ₽';
 estimate=n>0&&n<=200&&b>0&&Number.isInteger(n)?(whole?rub(b)+' на стол · около '+rub(b/n)+' на гостя':rub(b)+' на гостя · '+rub(n*b)+' на стол'):'';
 $('output').textContent=estimate||(!b?'Бюджет пока открыт':'Проверьте число гостей');
 const d={};Array.from(form.elements).forEach((f,i)=>{if(f.name)d[i]=f.type==='checkbox'?f.checked:f.value});store(key+'-event',d)
 }
 method.onchange=()=>{if(+budget.value&&+value('guests')>0)budget.value=Math.round(+budget.value*(method.selectedIndex?+value('guests'):1/+value('guests'))*100)/100;paint()};
 function list(){
 $('.chosen').replaceChildren();if(!order.length)$('.chosen').textContent='Меню обсудим с администратором';
 order.forEach(t=>{let b=document.createElement('button');b.type='button';b.textContent=t;b.setAttribute('aria-label','Убрать '+t);b.onclick=()=>{order=order.filter(x=>x!==t);store(key,order);list()};$('.chosen').append(b)})
 }
 list();window.addEventListener('pageshow',()=>{order=read(key,[]);list()});
 bind(paint,()=>write('Планируем банкет в Dvin Hall.',stamp(value('day'))+' '+value('time')+' · '+value('event')+', гостей — '+value('guests'),estimate&&'Наш бюджет — '+estimate,order.length?'Интересуют блюда — '+order.join(', '):'',extras(),note(),'Свободна ли дата? Подскажите условия по залу и меню.'))
}
