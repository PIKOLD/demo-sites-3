const models=[["Пальто бургунди", "Воротник с норкой", 44, 54, 62000, 2975, 1], ["Короткое пальто", "Валяная шерсть Loro Piana, вязка из шерсти и мохера", 46, 56, 60000, 2976, 1], ["Кофта Serianno", "Тёплый трикотаж", 44, 54, 13100, 2974, 3], ["Жакет Euro Fashion", "Первый образ с джинсами Dishe", 44, 50, 12000, 2978, 2], ["Жакет Vivento", "Второй образ, светлая клетка", 44, 54, 12000, 2979, 2], ["Жакет Vivento", "Третий образ, тёплый коричневый", 48, 54, 13100, 2980, 2], ["Джинсы Dishe", "Из комплекта с жакетом Euro Fashion", 46, 52, 13500, 2978, 3], ["Кофта-жилет Serianno", "Из комплекта с джинсами Dishe", 44, 52, 14048, 2978, 3]];
'use strict';
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>Array.from(r.querySelectorAll(s)),params=new URLSearchParams(location.search),body=document.body;
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const key='atelier15-'+location.pathname.split('/').slice(-2,-1)[0];
function restore(fallback){try{return {...fallback,...JSON.parse(sessionStorage.getItem(key)||'{}')}}catch{return fallback}}
function remember(state){try{sessionStorage.setItem(key,JSON.stringify(state))}catch{}}
const menu=$('.menu');
function showMenu(on){menu.setAttribute('aria-expanded',on);body.classList.toggle('open',on)}
menu.onclick=()=>showMenu(!body.classList.contains('open'));
$$('nav a').forEach(a=>{a.onclick=()=>showMenu(false);if(a.pathname===location.pathname&&!a.hash)a.setAttribute('aria-current','page')});
addEventListener('keydown',e=>{if(e.key==='Escape'&&body.classList.contains('open')){showMenu(false);menu.focus()}});
addEventListener('resize',()=>{if(innerWidth>1000)showMenu(false)});
function toggle(el,on){el.setAttribute('aria-pressed',!!on)}
function binds(state,render){
 $$('[data-set]').forEach(b=>b.onclick=()=>{state[b.dataset.set]=+b.dataset.v;render(b.dataset.set)});
}
function sync(state){$$('[data-set]').forEach(b=>toggle(b,+b.dataset.v===state[b.dataset.set]));remember(state)}
function draft(txt){if($('#result')){$('#result').textContent=txt;$('#status').textContent='Можно скопировать текст или прочитать его по телефону.'}}
if($('#copy'))$('#copy').onclick=async()=>{
 let ok=false,el=$('#result');
 try{await navigator.clipboard.writeText(el.innerText);ok=true}catch{
 let r=document.createRange(),s=getSelection();r.selectNodeContents(el);s.removeAllRanges();s.addRange(r);try{ok=document.execCommand('copy')}catch{}
 }
 $('#status').textContent=ok?'Скопировано. Отправьте текст самостоятельно.':'Выделите текст и скопируйте вручную.';
};
$$('dialog').forEach(d=>{d.onclick=e=>{if(e.target===d||e.target.closest('.exit'))d.close()}});
function updateObject(data){let el=$('.stage');if(el){el.info=data;el.refresh?.()}}
const stage=$('.stage');
if(stage){new IntersectionObserver(([v],io)=>{if(!v.isIntersecting)return;io.disconnect();if(location.protocol!=='file:')import('./object.js').then(m=>m.mount(stage)).catch(()=>{})},{rootMargin:'400px'}).observe(stage)}
if(!reduce&&$('[data-drift]')){
 let ticking=false;
 const move=()=>{ticking=false;for(let el of $$('[data-drift]')){
 const b=el.parentElement.getBoundingClientRect(),t=Math.max(-1,Math.min(1,(innerHeight-2*b.top-b.height)/(innerHeight+b.height)));
 el.style.setProperty('--drift',(t*+el.dataset.drift).toFixed(2)+'%');el.style.setProperty('--travel',(t*.5+.5).toFixed(3))}};
 addEventListener('scroll',()=>{if(!ticking){ticking=true;requestAnimationFrame(move)}},{passive:true});move()
}

const state=restore({ids:[],size:0,branch:0,lama:false,group:0,look:0});
const money=n=>n.toLocaleString('ru-RU')+' ₽';
const selected=i=>state.ids.includes(i);
const fits=i=>!state.size||state.size>=models[i][2]&&state.size<=models[i][3];
const date=i=>models[i][5]<2977?'06.12.2026':'08.12.2026';
if(params.has('lama'))state.lama=true;
if($('.collection'))state.group=/^[0-3]$/.test(params.get('group'))?+params.get('group'):0;
if($('#size'))$('#size').onchange=e=>{state.size=+e.target.value;render()};
if($('#lama'))$('#lama').onchange=e=>{state.lama=e.target.checked;render()};
function render(){
 sync(state);
 $$('.bag').forEach(b=>b.textContent=state.ids.length);$('.closet').classList.toggle('full',!!state.ids.length);
 if($('#size'))$('#size').value=state.size;
 $$('[data-add]').forEach(b=>{
 const i=+b.dataset.add;toggle(b,selected(i));$('span',b).textContent=selected(i)?($('.picks')?'Убрать':'В списке'):'На примерку';
 b.setAttribute('aria-label',(selected(i)?'Убрать из списка ':'На примерку ')+models[i][0]+' '+models[i][1]);
 });
 const total=state.ids.reduce((s,i)=>s+models[i][4],0);
 if($('.spot'))$$('.spot article').forEach((el,i)=>el.hidden=i!==state.look);
 if($('.collection')){
 let visible=0;
 $$('.catalog article').forEach(el=>{let i=+el.dataset.id;el.hidden=!fits(i)||(state.group!==0&&state.group!==models[i][6]);if(!el.hidden)visible++});
 $('#number').textContent='В подборке '+visible+' из '+models.length;
 $('#nohits').hidden=!!visible;$('#sum').textContent=state.ids.length?'В списке '+state.ids.length+' · '+money(total):'Добавьте вещи к примерке';
 }
 if($('.picks')){
 $$('.picks article').forEach(el=>el.hidden=!selected(+el.dataset.id));
 $('.total').textContent=state.ids.length?'Сумма по публикациям — '+money(total):'В списке пока нет вещей.';
 const mismatch=state.ids.filter(i=>!fits(i));
 $('.warning').textContent=mismatch.length?'Размер '+state.size+' за пределами указанного диапазона. Уточните у салона — '+mismatch.map(i=>models[i][0]+' ('+models[i][2]+'–'+models[i][3]+')').join(', ')+'.':'';
 $('#lama').checked=state.lama;
 let text='Здравствуйте! '+['Интересует примерка в Анапе.','Интересует примерка в Геленджике.','Интересуют условия доставки.'][state.branch]+(state.size?' Мой размер '+state.size+'.':'');
 if(state.ids.length)text+='\n'+state.ids.map(i=>'• '+models[i][0]+(i===4||i===5?' ('+models[i][1]+')':'')+' — '+money(models[i][4])+' в показе '+date(i)+', https://t.me/expoanapa22/'+models[i][5]).join('\n');
 if(state.lama)text+='\nИнтересуют также пальто из Baby Lama. Какие есть оттенки?';
 draft(text+'\n'+(state.ids.length||state.lama?'Подскажите, что есть в наличии и по какой цене?':'Поможете подобрать модели?'))
 }
}
$$('[data-add]').forEach(b=>b.onclick=()=>{const i=+b.dataset.add;state.ids=selected(i)?state.ids.filter(v=>v!==i):[...state.ids,i];render()})
if($('#nohits'))$('#nohits button').onclick=()=>{state.size=0;state.group=0;render()};
binds(state,render);render();
if($('#book')){
 let spread=0;const titles=['Отделка','Воротники','В городе'],photos=[[13,16],[11,18],[20,5]];
 function turn(step){
  spread=(spread+step+3)%3;
  $('#spread').textContent='0'+(spread+1)+' / 03 · '+titles[spread];
  $('.still img').src='m'+photos[spread][0]+'.webp';$('.still img').alt=titles[spread];
  updateObject({photos,spread,step})
 }
 $('#back').onclick=()=>turn(-1);$('#forward').onclick=()=>turn(1);turn(0)
}
