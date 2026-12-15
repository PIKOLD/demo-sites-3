const services=[["Украшение", 6, ["Изменить размер", "Проверить застёжку", "Разрыв цепочки", "Вставка или оправа", "Другое повреждение"], "Вид изделия и металл", "Покажите место повреждения с двух сторон. Если сохранилось отдельное звено, вставка или часть застёжки, сфотографируйте их вместе с изделием.", "Все ли детали сохранились? Что нужно изменить?"], ["Часы", 1, ["Проверить ход", "Браслет или ремешок", "Застёжка", "Корпус", "Обсудить часы из витрины"], "Марка и модель часов", "Сфотографируйте часы спереди и сзади. Для ремешка нужен крупный план крепления к корпусу, для неполадки с ходом — описание, когда она появилась.", "Как давно заметили проблему? В каких условиях она проявляется?"], ["Очки", 4, ["Дужка", "Крепление", "Оправа", "Другой вопрос"], "Материал или модель оправы", "Снимите оправу целиком и деталь с разных сторон. Если сохранились мелкие части, возьмите их в мастерскую вместе с очками.", "Какая часть пострадала и все ли детали на месте?"], ["Ключ", 3, ["Изготовить ключ", "Уточнить наличие заготовки"], "Для какого замка", "Перед визитом уточните, есть ли подходящая заготовка и нужно ли принести оригинал. Адрес замка в сообщении указывать не нужно.", "Сколько экземпляров нужно? Есть ли оригинал?"]];
const ideas=[["Кольцо", "Внутренний диаметр можно прикинуть по кольцу, которое удобно сидит на том же пальце. Если знаете только длину окружности, воспользуйтесь пересчётом. Окончательный размер согласуйте с мастером.", "Опишите профиль, вставки и желаемую отделку."], ["Цепочка или браслет", "Измерьте подходящую цепочку в разложенном виде от одного конца до другого. Для браслета укажите обхват запястья и насколько свободной должна быть посадка.", "Укажите длину, ширину звена, плетение и вид застёжки."], ["Подвеска", "Продумайте размер относительно цепочки. Для ушка важен размер застёжки, через которую оно будет проходить. Приложите к переписке эскиз рядом с линейкой.", "Что изобразить, какая высота и какой размер застёжки?"], ["Серьги", "Покажите пару, которую удобно носить. Напишите, какая застёжка подходит, укажите длину от места прокола до нижнего края и цвет вставок.", "Опишите форму, длину, замок и вставки."], ["Другая идея", "Сделайте простой рисунок вещи. Подпишите главные размеры в миллиметрах. Если прикладываете несколько примеров, отметьте, что взять из каждого.", "Какое изделие вы задумали?"]];
const manager="https://t.me/zlatov_tm";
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
const colors=all('.bands button');
let tone=colors.find(b=>b.dataset.color===params.get('color'))||colors[0];
function paint(){
 colors.forEach(b=>b.setAttribute('aria-pressed',b===tone));
 stage.dataset.color=tone.dataset.color;
 $('.backup').style.borderColor=tone.dataset.color;
 if($('.start'))$('.start').href='design.html?color='+encodeURIComponent(tone.dataset.color)
}
if(stage){
 paint();new MutationObserver(()=>$('.backup').hidden=!stage.classList.contains('still')).observe(stage,{attributes:true,attributeFilter:['class']});
 on('.bands button','click',e=>{tone=e.currentTarget;paint();if($('#idea'))updateIdea()})
}
function updateIdea(){
 const which=+$('#idea').value, ring=which===0,unit=$('#unit').selectedIndex,dim=$('#dim'),width=$('#width').value,prof=$('#profile');
 const n=+dim.value/(unit===2?Math.PI:1),estimate=n.toLocaleString('ru-RU',{maximumFractionDigits:2});
 $('#ringprefs').hidden=$('.ringview').hidden=$('.ringnote').hidden=!ring;$('.example').hidden=ring;$('#help').textContent=ideas[which][1];$('#note').placeholder=ideas[which][2];
 $('#sizebox').hidden=!unit;
 const valid=!unit||!dim.value||(n>=8&&n<=40&&dim.validity.valid);
 $('#converted').textContent=!unit||!dim.value?'':valid?'Ориентировочный внутренний диаметр — '+estimate+' мм.':'Проверьте единицы измерения и замер. Для эскиза нужен диаметр от 8 до 40 мм.';
 stage.dataset.size=unit&&valid&&n?n:18;stage.dataset.profile=prof.selectedIndex;stage.dataset.width=width;
 $('.numbers').textContent='Ширина '+width.replace('.',',')+' мм';$('#mm').textContent=width.replace('.',',')+' мм';
 prepare(['Илья, здравствуйте! Хочу обсудить изготовление.',ideas[which][0],ring&&[prof.value+' форма',width.replace('.',',')+' мм',tone.ariaLabel.toLowerCase()+' оттенок образца'].join(', '),
 ring&&unit&&valid&&n&&'Внутренний диаметр около '+estimate+' мм',$('#material').value,note(),$('#deadline').value,'Возможно ли изготовить такое изделие? Каковы сроки и стоимость?']);
 if(ring&&!valid)$('#send').hidden=true
}
if($('#idea')){
 const v=Number(params.get('circ'));
 if(v>=42&&v<=75){$('#unit').selectedIndex=2;$('#dim').value=v}
 watch('.form',updateIdea)
}
if($('.switchwork')){
 const basket=[],work=all('[data-work]');let selected=0;
 function item(){
  let it=services[selected];return [it[0],$('#task').value,$('#model').value.trim(),note()].filter(Boolean).join(' · ')
 }
 function update(){
  const list=basket.concat(item()),when=$('#when').value;
  prepare(['Илья, здравствуйте! Хочу обсудить '+(list.length===1?'задачу':'несколько задач')+'.',...list.map((v,i)=>list.length>1?(i+1)+'. '+v:v),when&&'Удобное время — '+when,'Подскажите, пожалуйста, стоимость, сроки и что взять с собой.']);
  $('#plus').hidden=basket.length>=3
 }
 const drafts={};
 function choose(k,save=true){
  if(save)drafts[selected]=[$('#task').selectedIndex,$('#model').value,$('#note').value];
  selected=k;let [title,img,opts,label,tip,example]=services[k];
  work.forEach((b,i)=>b.setAttribute('aria-pressed',i===k));
  $('#servicepic').src=img+'.jpg';$('#tip').textContent=tip;$('#what').textContent=label;$('#note').placeholder=example;
  $('#task').replaceChildren(...opts.map(v=>new Option(v,v)));
  [$('#task').selectedIndex,$('#model').value,$('#note').value]=drafts[k]||[0,'',''];
  update()
 }
 function render(){
  $('#basket').replaceChildren(...basket.map((v,i)=>{
   let row=document.createElement('div'),del=document.createElement('button');del.textContent='Убрать ×';del.className='under';
   del.onclick=()=>{basket.splice(i,1);render();update()};row.append(v,del);return row
  }))
 }
 on('[data-work]','click',e=>choose(+e.currentTarget.dataset.work));
 $('#plus').onclick=()=>{
  if(basket.length>=3)return;
  basket.push(item());delete drafts[selected];choose((selected+1)%4,false);render();
  $('.switchwork').scrollIntoView({block:'start'});work[selected].focus({preventScroll:true})
 };
 const index=Number(params.get('work'));choose(services[index]?index:0,false);watch('.form',update)
}

if(document.body.classList.contains('index')){

watch('.widthtest',()=>{
 const v=$('#circ').value;
 $('.ringcircle').style.setProperty('--s',v/75);
 $('#rdiam').textContent='Ø '+(+v/Math.PI).toLocaleString('ru-RU',{maximumFractionDigits:2})+' мм';
 $('#len').textContent=v.replace('.',',')+' мм';$('#toDesign').href='design.html?circ='+v+'&color='+encodeURIComponent(tone.dataset.color)
});on('.bands button','click',()=>$('#circ').dispatchEvent(new Event('input',{bubbles:true})))

}