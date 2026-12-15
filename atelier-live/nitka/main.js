const things=[["Джинсы и брюки", "5.jpg", ["Сохранить родной край", "Укоротить с манжетом", "Подшить невидимым швом", "Ушить по фигуре", "Заменить молнию", "Заштопать или поставить заплатку"], ["В полный рост в обуви, с которой носите брюки", "Обе штанины рядом и линия пояса", "Фабричная строчка или место износа с изнанки"], "Нужно ли оставить родную строчку? Какую обувь возьмёте на примерку?"], ["Платье или костюм", "1.jpg", ["Подогнать по фигуре", "Укоротить", "Выполнить перекрой", "Вернуть пайетки", "Заменить молнию"], ["Посадка спереди во весь рост", "Посадка сбоку и со спины", "Место, где образуется складка или тянет шов"], "Где тянет ткань или есть лишний объём? Что хочется сохранить?"], ["Куртка или пальто", "6.jpg", ["Поменять молнию", "Отреставрировать кожу", "Подогнать по фигуре", "Обсудить подкладку", "Восстановить участок ткани"], ["Застёгнутая вещь целиком", "Проблемная деталь с лицевой стороны", "Подкладка и доступ к шву изнутри"], "Из чего сделана вещь? Есть ли утеплитель или съёмная подкладка?"], ["Сумка или рюкзак", "2.jpg", ["Заменить молнию", "Заменить ремешки", "Починить крепление", "Обсудить подкладку", "Отреставрировать кожу"], ["Сумка с ручками или рюкзак целиком", "Бегунок, ремешок или повреждённое крепление крупно", "То же место изнутри вместе с подкладкой"], "Какая длина ремешка удобна? Нужно ли сохранить фурнитуру?"], ["Домашний текстиль", "256-1.jpg", ["Убрать зацепки", "Обсудить разрыв", "Поправить шов", "Изменить размер"], ["Всё изделие на ровной поверхности", "Общий план с отмеченными зацепками", "Ткань крупно при дневном свете рядом с линейкой"], "Укажите размер текстиля, вид ткани и число повреждений."], ["Другая вещь", "9.jpg", ["Изменить посадку", "Заменить молнию", "Починить деталь", "Обсудить пошив"], ["Общий вид с предметом для масштаба", "Узел, который нужно изменить", "Крепление или шов с обратной стороны"], "Как вещь устроена, что случилось и как вы хотите это изменить?"]];
const manager="https://t.me/victoriaslm";
'use strict';
const $=(s,el=document)=>el.querySelector(s), all=(s,el=document)=>Array.from(el.querySelectorAll(s)), on=(s,ev,fn)=>all(s).forEach(el=>el.addEventListener(ev,fn));
const drawer=$('#drawer'), menu=$('.hamb'),params=new URLSearchParams(location.search);
menu.onclick=()=>{drawer.showModal();menu.setAttribute('aria-expanded','true')};
drawer.onclose=()=>menu.setAttribute('aria-expanded','false');
on('dialog .close','click',e=>e.currentTarget.closest('dialog').close());
on('dialog','click',e=>{if(e.target===e.currentTarget)e.target.close()});
const note=()=>$('#note')?.value.trim()||'';
const dateRU=d=>d?d.split('-').reverse().join('.'):'';
const today=new Intl.DateTimeFormat('sv-SE',{timeZone:'Europe/Moscow'}).format(new Date());
all('[type=date]').forEach(el=>el.min=today);
function prepare(lines){
 let m=$('#message');m.value=lines.filter(Boolean).join('\n');syncDraft()
}
function syncDraft(){
 let txt=$('#message').value.trim(),send=$('#send');
 send.href=manager+'?text='+encodeURIComponent(txt);send.toggleAttribute('hidden',!txt)
}
on('#message','input',syncDraft);
on('#copy','click',async e=>{
 let el=e.currentTarget,m=$('#message');
 try{await navigator.clipboard.writeText(m.value);el.textContent='Скопировано'}catch{m.select();el.textContent='Выделено для копирования'}
 setTimeout(()=>el.textContent='Скопировать',2200)
});
function watch(s,fn){on(s,'input',e=>{if(e.target.id!=='message')fn()});fn()}
function photoURL(id){return new URL(id+'.jpg',location.href).href}
const stage=$('.scene');
if(stage){
 const io=new IntersectionObserver(([e])=>{if(e.isIntersecting){io.disconnect();import('./scene.js').catch(()=>stage.classList.add('still'))}},{rootMargin:'200px'});io.observe(stage)
}
on('#slider','input',e=>$('.compare').style.setProperty('--pos',e.target.value+'%'));
if($('#itemform')){
 const type=$('#type'),job=$('#job'),due=$('#due');
 if(things[+params.get('item')])type.value=String(+params.get('item'));
 function count(){$('#ready').textContent=all('#checks input:checked').length+' / 3'}
 function refresh(){
  let [name,file,ops,pics,hint]=things[type.value];
  job.replaceChildren(...ops.map(v=>new Option(v,v)),new Option('Другая задача','Другая задача'));
  $('#guide').src=file;$('#guide').alt=name;$('#note').placeholder=hint;
  $('#checks').replaceChildren(...pics.map(text=>{let l=document.createElement('label'),c=document.createElement('input');c.type='checkbox';c.onchange=count;l.append(c,text);return l}));count()
 }
 type.oninput=refresh;refresh();if(job.options[+params.get('job')])job.selectedIndex=+params.get('job');
 function update(){
  const err=!due.validity.valid,fabric=$('#fabric').value.trim();
  $('#datehint').textContent=err?'Проверьте дату. Выбранный день уже прошёл.':'Можно оставить без даты. Срок нужно согласовать с мастером.';
  prepare(['Виктория, здравствуйте!',things[type.value][0]+' — '+job.value.toLowerCase()+'.',fabric&&'Материал — '+fabric,note(),due.value&&!err&&'Хотелось бы к '+dateRU(due.value)+'.','Сориентируйте, пожалуйста, по стоимости и срокам. Нужна ли примерка?']);
  $('.letter').hidden=err
 }
 watch('#itemform',update)
}

if(document.body.classList.contains('index')){


}