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

if($('.filter'))filters($('.filter'),'.lineup article');
if($('#kit')){
 const task=$('#task'), f=$('#kit'), lines=$('#results'),
 hints=['Укажите акваторию и число пассажиров. Для перевозки в автомобиле спросите размеры лодки в сложенном виде.','Найдите на табличке лодки ограничения для подвесного мотора. Введите значения из паспорта, чтобы сравнить их с выбранной версией.','Запишите индекс мотора целиком. При подборе корпуса уточните, на какой транец рассчитано ваше исполнение.','Укажите желаемое число мест, акваторию и бюджет. Если уже присмотрели модель, впишите её полное название.'];
 const pairs=[['limit','power','Мощность','л. с.'],['weight','mass','Масса','кг'],['transom','leg','Транец','мм']];
 task.selectedIndex=[1,2,3].includes(+param.get('task'))?+param.get('task'):0;
 setValue($('#model'),param.get('model'));
 function update(){
  const jet=task.selectedIndex===3;
  $('#passports').hidden=jet;$('#transom-guide').hidden=jet;$$('#passports input').forEach(i=>i.disabled=jet);
  $('#rule').hidden=jet;$('#report').textContent=jet?'Подбор гидроцикла':'Сверка данных';$('#hint').textContent=hints[task.selectedIndex];
  lines.replaceChildren();if(jet)return;
  for(const [a,b,title,u] of pairs){
   const x=+$('#'+a).value,y=+$('#'+b).value,el=document.createElement('div'),diff=+(y-x).toFixed(5),delta=Math.abs(diff).toLocaleString('ru',{maximumFractionDigits:5})+' '+u;
   let note='Нужны оба значения',alert=false;
   if(x>0&&y>0){
    if(a==='transom'){note=diff===0?'Высоты совпадают':'Разница '+delta;alert=!!diff}
    else{alert=diff>0;note=alert?'Выше предела на '+delta:diff===0?'На пределе':'Ниже предела на '+delta}
   }
   el.textContent=title+' · '+note;el.classList.toggle('warn',alert);lines.append(el)
  }
 }
 f.oninput=update;update();
}
const sea=$('.sea');
if(sea&&!calm){
 const hero=$('.bay');let current=0;
 hero.addEventListener('pointermove',e=>{
  if(e.pointerType!=='mouse')return;
  cancelAnimationFrame(current);current=requestAnimationFrame(()=>sea.style.setProperty('--turn',((e.clientX/innerWidth-.5)*1.8)+'%'))
 });
 hero.onpointerleave=()=>sea.style.setProperty('--turn','0%')
}
