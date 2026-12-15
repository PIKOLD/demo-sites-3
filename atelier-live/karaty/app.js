const manager="yakovlev2k",zone="Asia/Yekaterinburg";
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


const colors=$$('.tones button');
colors.forEach((b,i)=>b.onclick=()=>{
 colors.forEach(t=>t.setAttribute('aria-pressed',t===b));$('#tone').textContent=b.getAttribute('aria-label');$('.hero').style.setProperty('--glow',b.style.getPropertyValue('--stone'));$('.gemaction a').href='pair.html?tone='+i;$('.fx').dispatchEvent(new Event('refresh'))
});
$$('.lens').forEach(b=>{
 const position=e=>{let rect=b.getBoundingClientRect();b.style.setProperty('--x',Math.max(5,Math.min(95,(e.clientX-rect.x)/rect.width*100))+'%');b.style.setProperty('--y',Math.max(5,Math.min(95,(e.clientY-rect.y)/rect.height*100))+'%')};
 b.onpointermove=position;b.onclick=e=>{if(e.detail)position(e);const state=b.getAttribute('aria-pressed')==='false';b.setAttribute('aria-pressed',state);$('span',b).textContent=state?'Уменьшить −':'Увеличить +'}
});
$$('.filters button').forEach((b,i)=>b.onclick=()=>{$$('.filters button').forEach(x=>x.setAttribute('aria-pressed',x===b));$$('.piece').forEach(x=>x.hidden=!!i&&x.dataset.group!==b.textContent&&!(i<3&&x.dataset.group==='Комплект'))});
if($('#letters')){
 let style=0;
 const ink=$('#letters'),words=el('words');try{words.value=sessionStorage.getItem('kz-inscription')||'';sessionStorage.removeItem('kz-inscription')}catch{}
 function render(){
 const txt=words.value.trim();ink.textContent=txt||'А · М';
 ink.style.fontFamily=style===2?'Text':'Title';ink.style.fontStyle=style===1?'italic':'normal';ink.style.fontSize=txt.length>25?'5.6cqw':'8cqw';
 $('#chars').textContent='Знаков с пробелами — '+Array.from(words.value).length;
 }
 $$('.styles button').forEach((b,i)=>b.onclick=()=>{style=i;$$('.styles button').forEach(x=>x.setAttribute('aria-pressed',x===b));render()});
 bind(render,()=>write('Хочу обсудить гравировку.','Текст — «'+value('words')+'»','Начертание — '+$('.styles [aria-pressed=true]').textContent,'Изделие — '+value('piece'),note(),'Подойдёт ли такая надпись? Подскажите стоимость и срок.'))
}
if($('#references')){
 let ref=params.get('work')||'';
 const job=el('job'),mm=el('mm');
 job.selectedIndex=params.get('job')==='glasses'?5:({1:0,2:3,3:1,4:0,5:4,6:2}[ref]??2);
 if(params.has('tone'))el('tone').value=['Глубокий синий','Зелёный','Медовый','Светлый'][+params.get('tone')]||'';
 const current=()=>$$('[data-ref]').find(x=>x.dataset.ref===ref);
 function show(){
 const glasses=job.selectedIndex===5;
 $('#references').hidden=glasses;$('#jewels').hidden=glasses;$('#measure').hidden=![0,2].includes(job.selectedIndex);mm.disabled=$('#measure').hidden;
 $('.pairing h1').textContent=glasses?'Ремонт очков':'Ваша пара';
 $('.pairing form').classList.toggle('glasses',glasses);
 $$('.thumbs button').forEach(b=>b.setAttribute('aria-pressed',b===current()));
 $('.reference').textContent=current()?current().getAttribute('aria-label'):'Обсудим по вашей фотографии';
 $('#clear').hidden=!current();
 const size=+mm.value;
 $('#diameter').textContent=size>0?'Диаметр ≈ '+(size/Math.PI).toLocaleString('ru-RU',{maximumFractionDigits:1})+' мм':'';
 }
 $$('.thumbs button').forEach(b=>b.onclick=()=>{ref=b.dataset.ref;show()});
 $('#clear').onclick=()=>{ref='';show()};
 bind(show,()=>{
 let day=value('day')?'К '+stamp(value('day')):'';
 if(job.selectedIndex===5){write('Хочу узнать о ремонте очков.',note(),day,'Когда лучше показать вам оправу?');return}
 const url=current()?new URL('works.html#work-'+ref,location.href):null;
 write('Алексей, хочу обсудить украшение.',value('job')+' · '+value('recipient'),current()?'Пример — '+$('.reference').textContent+(url.protocol.startsWith('http')?'\n'+url.href:''):'',value('match'),value('tone'),value('size')?'Размер — '+value('size'):'',!mm.disabled&&mm.value?$('#diameter').textContent+' по окружности '+mm.value+' мм':'',day,note(),'Уточните, пожалуйста, возможность изготовления, срок и стоимость.')
 })
}
if($('#sampleText')){
 const field=$('#sampleText input');
 field.oninput=()=>{$('#monotype').textContent=field.value.trim()||'А · М';$('#monotype').style.fontSize=field.value.length>25?'5.5cqw':'8cqw'};
 $('#sampleText').onsubmit=()=>{try{sessionStorage.setItem('kz-inscription',field.value)}catch{}}
}
