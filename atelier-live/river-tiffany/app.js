const manager="rivertiffanyspb",zone="Europe/Moscow";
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


const period=$$('.periods button');
if(period.length){
 const clock=()=>{$('time').textContent=new Date().toLocaleTimeString('ru-RU',{hour:'2-digit',minute:'2-digit',timeZone:zone})};clock();setInterval(clock,15000);
 period.forEach((b,i)=>b.onclick=()=>{
  period.forEach(x=>x.setAttribute('aria-pressed',x===b));$('.hero').dataset.light=i;$('.scale i').style.left=i*50+'%';
  const bg=$('.hero img');bg.src=[2,3,8][i]+'.webp';bg.alt=['Катер на реке','Катер у набережной днём','Закат на воде'][i];
  $('.cover a').href='trip.html?period='+i;
 })
}
if(form||document.querySelector("#sundial")){
 const panel=form||$('#sundial'),{day,start,period:p}=panel.elements;restore(panel);
 if(!day.value)day.value=add(today(),1);if(form)p.selectedIndex=[0,1,2][+(params.get('period')??2)]??2;
 let rise,set;
 const fmt=t=>String(Math.floor(t/60)%24).padStart(2,'0')+':'+String(Math.floor(t%60)).padStart(2,'0');
 function solar(){
 const d=new Date(day.value+'T12:00:00Z'),rad=Math.PI/180;
 const n=Math.floor((d-Date.UTC(d.getUTCFullYear(),0,0))/86400000),g=2*Math.PI*(n-1)/365;
 const c=Math.cos,s=Math.sin;
 const eq=229.18*(.000075+.001868*c(g)-.032077*s(g)-.014615*c(2*g)-.040849*s(2*g));
 const decl=.006918-.399912*c(g)+.070257*s(g)-.006758*c(2*g)+.000907*s(2*g)-.002697*c(3*g)+.00148*s(3*g);
 const lat=59.94*rad,half=4*Math.acos((c(90.833*rad)-s(lat)*s(decl))/(c(lat)*c(decl)))/rad,noon=900-4*30.32-eq;
 rise=Math.round(noon-half);set=Math.round(noon+half);
 if(!form)return;$('#rise').textContent='Восход '+fmt(rise);$('#set').textContent='Закат ≈ '+fmt(set)
 }
 if(!form){
 function homeHour(){
 const n=+panel.elements.minutes.value;
 if(!day.value||!panel.checkValidity()){$('#sunhour').textContent='—';$('#gold').textContent='Укажите дату и длительность';return}
 solar();const begin=Math.max(0,set-Math.round(n*.67));
 $('#sunhour').textContent=fmt(set);$('#gold').textContent='Выход около '+fmt(begin)+(begin<510||begin+n>1380?' · время вне графика':'')
 }
 panel.oninput=homeHour;panel.onchange=homeHour;homeHour()
 }else{
 const len=()=>+value('minutes'),time=()=>start.valueAsNumber/60000;
 start.addEventListener('input',()=>{p.selectedIndex=3});
 function paint(){
 if(!day.value){$('output').textContent='Выберите дату';return}
 solar();
 const duration=len(),ok=duration>0&&duration<=1440&&Number.isInteger(duration);
 if(ok&&p.selectedIndex!==3)start.value=fmt([540,840,Math.max(0,set-Math.round(duration*.67))][p.selectedIndex]);
 if(!ok||!start.value){$('output').textContent='Уточните время и длительность';return}
 const begin=time(),end=begin+duration;
 $('output').textContent=fmt(begin)+' — '+fmt(end)+(end>=1440?' (+1 день)':'');
 $('#advice').textContent=(p.selectedIndex===2?'Предлагаем выйти примерно за две трети прогулки до заката. ':'')+(begin<510||end>1380?'Время выходит за часы работы 08:30–23:00. Измените его или обсудите с командой.':'Выход зависит от навигации и погоды. Время можно изменить.');
 const point=min=>{let k=Math.max(0,Math.min(1,(min-rise)/(set-rise)));return [20+440*k,122-414*k*(1-k)]};
 $('.travel').setAttribute('d','M'+Array.from({length:26},(_,i)=>point(begin+duration*i/25).join(' ')).join(' L'));
 let [x,y]=point(begin+duration/2);$('#sun').setAttribute('cx',x);$('#sun').setAttribute('cy',y);
 }
 bind(paint,()=>write('Хочу выйти на катере River Tiffany без капитана.',stamp(day.value)+' · '+value('period')+' · '+$('output').textContent,'Длительность — '+len()+' мин, человек на борту — '+value('guests'),value('skill'),note(),'Подскажите, возможен ли выход в это время, сколько он стоит и где будет посадка? Какие требования к управлению?'))
}
}
$$('.selections button').forEach((b,i)=>b.onclick=()=>{
 $$('.selections button').forEach(t=>t.setAttribute('aria-pressed',t===b));
 const image=$('.logframe img');image.src=[9,7,4][i]+'.webp';image.alt=['Вид с катера на мост','Пассажирка с видом на Лахта Центр','Катер на ходу'][i];$('.logframe .zoom').setAttribute('aria-label','Рассмотреть фото. '+image.alt);
 $('#photoTip').textContent=['Для широкого плана оставьте в кадре линию моста и немного борта. Так на снимке будет видно, откуда вы смотрите на город.','Для вертикального портрета сместите лицо к краю кадра. Оставьте рядом свободное место для башни и отражения в воде.','Попросите пассажира сделать серию кадров. Включите в кадр белый след на воде и оставьте свободное место по ходу катера.'][i]
})
