const photos=[[8, "Серый TEZZA", "Ступенчатое сиденье, высокое стекло и тёмный кофр со спинкой.", "Размеры вместе с кофром и высоту по седлу.", "Серый", "Ступенчатое", "Высокое", "Кофр со спинкой", "glass back luggage"], [6, "JILANG с площадкой", "Передняя площадка над двумя круглыми фарами и кофр сзади.", "Размеры площадки и допустимую нагрузку.", "Серый", "Удлинённое", "Низкое", "Площадка и кофр", "luggage front"], [2, "Графитовый с кофром", "На фото видны два уровня сиденья и высокое затемнённое стекло.", "Расстояние до руля и объём кофра.", "Графитовый", "Двухуровневое", "Высокое", "Кофр", "glass luggage"], [9, "Синий с оранжевой отделкой", "Вид сбоку позволяет рассмотреть изгиб сиденья и расположение подножек.", "Ширину в зеркалах и высоту пассажирской части.", "Синий", "Двухуровневое", "Прозрачное", "Кофр", "luggage"], [5, "Чёрный с золотистым ободом", "Затемнённое стекло, золотистый передний обод и кофр видны на снимке спереди.", "Полную длину и размеры багажного отделения.", "Чёрный", "С изгибом", "Затемнённое", "Кофр", "luggage"], [3, "TEZZA с переливом", "На кофре видна спинка. В центре руля установлен держатель.", "Наличие спинки в комплекте и форму подножек.", "С переливом", "Со спинкой на кофре", "Высокое", "Кофр", "glass back luggage"], [13, "Серебристый с жёлтым", "Заметны яркие вставки, стекло и крупный задний кофр.", "Размеры места под сиденьем и общую ширину.", "Серебристый", "С изгибом", "Прозрачное", "Кофр", "luggage"], [7, "Тёмный с высоким стеклом", "С этого ракурса видны зеркала, передний обтекатель и крепление стекла.", "Высоту верхней точки стекла и ширину руля.", "Тёмный", "Ступенчатое", "Высокое", "Кофр", "glass luggage"]];
'use strict';
const $=(s,p=document)=>p.querySelector(s), $$=(s,p=document)=>Array.from(p.querySelectorAll(s)), param=new URLSearchParams(location.search);
const header=$('header'), menu=$('.menu'), draft=$('#draft'), letter=$('textarea',draft), viewer=$('#viewer');
function toggleNav(b){header.classList.toggle('open',b);menu.setAttribute('aria-expanded',String(b));menu.textContent=b?'Закрыть':'Меню'}
menu.onclick=()=>toggleNav(!header.classList.contains('open'));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&header.classList.contains('open')){toggleNav(false);menu.focus()}});
document.addEventListener('click',e=>{
 if(!e.target.closest('.menu')&&header.classList.contains('open'))toggleNav(false);
 const q=e.target.closest('[data-ask]'), z=e.target.closest('[data-full]');
 if(q)compose(q.dataset.ask);
 if(z){let pic=$('img',z);$('#viewer img').src=pic.src;$('#viewer img').alt=pic.alt;viewer.showModal()}
 if(e.target.closest('[data-close]'))e.target.closest('dialog').close();
 if(e.target.matches('dialog')){let r=e.target.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)e.target.close()}
});
function updateLink(){
 const a=$('#openTg');
 if(!letter.value.trim()){a.removeAttribute('href');a.setAttribute('aria-disabled','true');return}
 a.removeAttribute('aria-disabled');a.href='https://t.me/'+document.body.dataset.tg+'?text='+encodeURIComponent(letter.value.trim())
}
letter.oninput=updateLink;
function compose(subject,form,extra=''){
 let lines=['Здравствуйте! '+subject];
 if(form)for(const [k,v] of new FormData(form)){if(v.trim())lines.push(k+' — '+v.trim())}
 if(extra)lines.push(extra);
 letter.value=lines.join('\n');updateLink();draft.showModal();
}
$$('form[data-message]').forEach(f=>f.onsubmit=e=>{e.preventDefault();compose(f.dataset.message,f,f.addition?.())});
function filters(host,what){
 const buttons=$$('button',host),items=$$(what);
 for(const b of buttons)b.onclick=()=>{
 for(const n of buttons)n.setAttribute('aria-pressed',String(n===b));
 for(const item of items)item.hidden=b.dataset.kind!=='all'&&!item.dataset.kind.split(' ').includes(b.dataset.kind)
 };
 const initial=buttons.find(n=>n.dataset.kind===param.get('cat'))||buttons[0];initial.click()
}
function choose(s,v){if(s&&v&&Array.from(s.options).some(o=>o.value===v))s.value=v}
function setValue(s,v){if(s&&v)s.value=v.slice(0,s.maxLength>0?s.maxLength:100)}
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;

const lookup=id=>photos.find(e=>e[0]===id), key='kuban.pair.v3';
let picked=[];
try{picked=JSON.parse(localStorage.getItem(key)||'[]')}catch{}
picked=[...new Set((param.has('ids')?param.get('ids').split(',').map(Number):Array.isArray(picked)?picked:[]).filter(lookup))].slice(0,2);
function remember(){try{localStorage.setItem(key,JSON.stringify(picked));return true}catch{return false}}
if($('.showcase')){
 let n=0;const frames=$$('[data-frame]');
 function change(i){
 n=(i+3)%3;
 frames.forEach((f,j)=>{f.className=['active','after','before'][(j+3-n)%3];f.setAttribute('aria-pressed',String(n===j))});
 $('.pos').textContent='0'+(n+1)+' / 03';$('#now').textContent=photos[n][1];$('.bottom .btn').href='route.html?ids='+photos[n][0]
 }
 $('#next').onclick=()=>change(n+1);$('#prev').onclick=()=>change(n-1);frames.forEach((f,j)=>f.onclick=()=>{if(n===j){viewer.querySelector('img').src=$('img',f).src;viewer.querySelector('img').alt=photos[n][1];viewer.showModal()}else change(j)});
 change(0)
}
if($('.filters'))filters($('.filters'),'.gallery article');
if($('#chosen')){
 const box=$('#chosen'),btns=$$('[data-pick]');
 function sync(){
 box.replaceChildren();box.parentNode.classList.toggle('populated',!!picked.length);
 if(!picked.length)box.textContent='Отметьте два варианта';
 for(const i of picked){
 let b=document.createElement('button');b.textContent=lookup(i)[1]+' ×';b.title='Убрать из сравнения';b.onclick=()=>{picked=picked.filter(a=>a!==i);remember();sync()};box.append(b)
 }
 $('#badge').textContent=picked.length+' / 2';$('#twin').href='compare.html?ids='+picked.join(',');
 btns.forEach(b=>{let on=picked.includes(+b.dataset.pick);b.setAttribute('aria-pressed',String(on));b.textContent=on?'− Убрать':'+ Сравнить'})
 }
 btns.forEach(b=>b.onclick=()=>{let i=+b.dataset.pick;
 if(picked.includes(i))picked=picked.filter(n=>n!==i);
 else if(picked.length<2)picked.push(i);
 else{if(!$('.notice',box)){const n=document.createElement('small');n.textContent='Уберите один вариант, чтобы добавить другой';n.className='notice';box.prepend(n)}return}
 remember();sync()});
 sync()
}
if($('#side1')){
 const a=$('#side1'),b=$('#side2'),label=['Цвет','Сиденье','Стекло','Багаж','Спросить о модели'];
 picked=[...new Set([...picked,8,6])].slice(0,2);
 function render(){
 [a,b].forEach((node,i)=>{
 node.value=picked[i];const p=lookup(picked[i]),container=node.closest('.side'),pic=$('img',container);
 pic.src='img/'+p[0]+'.jpg';pic.alt=p[1];$('h3',container).textContent=p[1];pic.parentNode.setAttribute('aria-label','Увеличить фото. '+p[1]);
 $('dl',container).innerHTML=[p[4],p[5],p[6],p[7],p[3]].map((val,j)=>'<dt>'+label[j]+'</dt><dd>'+val+'</dd>').join('')
 });
 $('.save a').href='route.html?ids='+picked.join(',');$('#save').textContent='Сохранить пару';
 $('.detailTip button').dataset.ask='Интересуют '+picked.map(i=>lookup(i)[1]).join(' и ')+'. Подскажите штатное число мест и допустимую нагрузку для каждой модели.'
 }
 ;[a,b].forEach((el,k)=>el.onchange=()=>{if(picked[1-k]===+el.value)picked.reverse();else picked[k]=+el.value;render()});
 $('#save').onclick=()=>{$('#save').textContent=remember()?'Пара сохранена':'Пара выбрана для маршрута';history.replaceState(null,'','?ids='+picked.join(','))};render();
}
if($('#drive')){
 const f=$('#drive'),v=k=>+$('#'+k).value,fmt=n=>n.toLocaleString('ru',{maximumFractionDigits:2}),road=['Проверьте манёвренность на парковке и ширину в зеркалах.','Уточните, как расположено стекло относительно линии взгляда.','Сравните объём кофра и место под сиденьем.','Расскажите продавцу, какая часть пути проходит по грунту.'],load=['Попробуйте поставить обе ноги на площадки.','Уточните допустимую нагрузку и наличие пассажирских подножек.','Измерьте вещи и сравните с внутренними размерами кофра.','Проверьте число мест и ограничения по весу с учётом багажа.'];
 function update(){
 const ok=$('#distance').checkValidity()&&$('#days').checkValidity(),km=v('distance')*2*v('days');
 $('#km').textContent=(ok?fmt(km):'—')+' км';$('#month').textContent=(ok?fmt(km*4):'—')+' км';
 $('#tips').textContent=road[$('#road').selectedIndex]+' '+load[$('#load').selectedIndex];
 let results=[];
 for(const [a,b,title] of [['width','mirrors','По ширине'],['length','body','По длине']]){
 if(v(a)>0&&v(b)>0){const diff=v(a)-v(b);results.push(title+(diff>0?' остаётся '+fmt(diff)+' см.':diff<0?' не хватает '+fmt(-diff)+' см.':' нет запаса.'))}
 }
 $('#clear').textContent=results.join(' ');
 }
 f.oninput=update;update();f.addEventListener('invalid',e=>{if(e.target.closest('details'))$('#park').open=true},true);
 if(picked.length)$('#picked').innerHTML=picked.map(id=>'<div><img src="img/'+id+'.jpg" alt="">'+lookup(id)[1]+'</div>').join('');
 f.addition=()=>['Пробег за неделю — '+$('#km').textContent,...picked.map(id=>'По фото — '+lookup(id)[1]+'. Подскажите точную модель и цену.'),$('#clear').textContent].filter(Boolean).join('\n')
}
$$('.check input').forEach(c=>c.onchange=()=>$('#progress').textContent=$$('.check input:checked').length+' из 5');
