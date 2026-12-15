const tasks=[["Украшение", "Материал и проба, если известны", ["Цепочка или браслет", "Кольцо", "Серьга или подвеска", "Позолота", "Лазерная пайка", "Другое изделие"], "Снимите изделие целиком, обе стороны повреждения и сохранившиеся части рядом.", 3], ["Часы", "Марка и модель", ["Проверить ход", "Заменить батарейку", "Браслет или застёжка", "Корпус", "Нужен осмотр"], "Покажите циферблат и заднюю крышку. Опишите, когда впервые заметили неполадку.", 1], ["Очки", "Материал оправы", ["Оправа", "Дужка", "Петля", "Другая деталь"], "Покажите оправу целиком и проблемную деталь с двух сторон. Сообщите, все ли части сохранились.", 6]];
const manager="https://t.me/karenzolotoii";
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
if($('#local')){
 function time(){ $('#local').textContent=new Date().toLocaleTimeString('ru-RU',{timeZone:'Europe/Moscow'})}
 time();setInterval(time,1000);
 const photo=$('.magnify img');
 on('#zoom','input',e=>photo.style.transform='scale('+e.target.value/100+')');
 on('.magnify','pointermove',e=>{let r=e.currentTarget.getBoundingClientRect();photo.style.transformOrigin=(e.clientX-r.left)/r.width*100+'% '+(e.clientY-r.top)/r.height*100+'%'})
}
if($('.drift')){
 watch('.drift',()=>{
  const valid=all('.drift input').every(x=>x.validity.valid&&x.value!=='');
  $('#add').hidden=!valid;
  if(!valid){$('#result').textContent='Введите целые значения и от 1 до 366 суток.';return}
  const n=(+$('#last').value-$('#first').value)/$('#days').value;
  $('#result').textContent=n===0?'Отклонение не меняется':(n<0?'Отстают':'Спешат')+' в среднем на '+Math.abs(n).toLocaleString('ru-RU',{maximumFractionDigits:3})+' сек. в сутки';
  $('#add').href='ask.html?type=1&delta='+encodeURIComponent($('#result').textContent)
 })
}
if($('#kind')){
 const k=$('#kind');
 if(tasks[+params.get('type')])k.value=String(+params.get('type'));
 if(k.value==='1'&&params.get('delta'))$('#note').value=params.get('delta').slice(0,140);
 function refresh(){
  const [title,legend,jobs,hint,n]=tasks[+k.value];$('#legend').textContent=legend;$('#hint').textContent=hint;$('#context').src=n+'.jpg';
  $('#task').replaceChildren(...jobs.map(j=>new Option(j,j)))
 }
 k.oninput=()=>{refresh();$('#model').value='';$('#note').value=''};refresh();
 if($('#task').options[+params.get('job')])$('#task').selectedIndex=+params.get('job');
 watch('.form',()=>{
   let d=$('#date');prepare(['Карен, здравствуйте!',tasks[k.value][0]+' — '+$('#task').value,$('#model').value,note(),d.value&&d.validity.valid&&'Желаемая дата — '+dateRU(d.value),'Подскажите, пожалуйста, возможный срок и стоимость. Что взять на осмотр?']);
   if(!d.validity.valid){$('#send').hidden=true;d.reportValidity()}
 })
}
if($('#sign')){
 let tone=$('.colors button');
 function render(){
  const input=$('#sign'),face=$('#face'),m=$('#metal').value.trim(),w=$('#pw'),h=$('#ph');
  let lines=input.value.split('\n');if(lines.length>2){input.value=lines.slice(0,2).join('\n')+' '+lines.slice(2).join(' ')}
  stage.dataset.tone=tone.dataset.metal;stage.dataset.sign=input.value;stage.dataset.face=face.selectedIndex;
  $('#flat').textContent=input.value;$('#flat').style.cssText='--metal:'+tone.dataset.metal+';font-family:'+(face.selectedIndex===1?'Body':'Title')+';font-style:'+(face.selectedIndex===2?'italic':'normal');
  prepare(['Карен, здравствуйте! Хотелось бы обсудить гравировку.',m,input.value&&'Текст «'+input.value+'»',face.value+' · '+tone.textContent.toLowerCase()+' оттенок образца',w.value&&'Ширина площадки '+w.value+' мм',h.value&&'Высота площадки '+h.value+' мм','Получится ли нанести такую надпись? Сколько будет стоить работа?']);
  for(const el of [w,h])if(!el.validity.valid){$('#send').hidden=true;el.reportValidity()}
 }
 on('.colors button','click',e=>{tone=e.currentTarget;all('.colors button').forEach(b=>b.setAttribute('aria-pressed',b===tone));render()});
 watch('.form',render);
 

}

if(document.body.classList.contains('index')){


}