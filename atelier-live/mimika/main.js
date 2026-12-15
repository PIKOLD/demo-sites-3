const manager="https://t.me/mimika_beauty";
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
on('[data-pick]','click',e=>{
 const b=e.currentTarget;b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')!=='true');
 const ks=all('[data-pick][aria-pressed=true]').map(el=>el.dataset.pick);
 $('#next').href='plan.html'+(ks.length?'?set='+ks.join(','):'')
});
if($('#prefs')){
 const cats=all('.group'),priority=$('#priority'),steps=all('.group input');
 cats.forEach((el,i)=>{
   const label=document.createElement('label'),check=document.createElement('input');
   check.type='checkbox';check.value=$('summary',el).firstChild.textContent+' (нужен совет)';steps.push(check);
   label.append(check,'Хочу обсудить варианты');$('div',el).append(label);
   if(params.get('set')?.split(',').includes(String(i))){check.checked=true;el.open=true}
   el.addEventListener('input',e=>{if(e.target.checked){if(e.target===check)all('[data-code]',el).forEach(x=>x.checked=false);else check.checked=false}},{capture:true})
 });
 const item=steps.find(el=>el.dataset.code&&el.dataset.code===params.get('item'));
 if(item){item.checked=true;item.closest('details').open=true}
 function update(){
  const picks=steps.filter(el=>el.checked);
  cats.forEach(el=>$('summary span',el).textContent=all(':checked',el).length||'');
  let pval=priority.value;priority.replaceChildren();$('#selected').replaceChildren();
  for(let el of picks){
   priority.add(new Option(el.value,el.value));const b=document.createElement('button');b.textContent=el.value+' ×';b.setAttribute('aria-label','Убрать · '+el.value);
   b.onclick=()=>{el.checked=false;update()};$('#selected').append(b)
  }
  if(picks.some(el=>el.value===pval))priority.value=pval;
  $('.priority').hidden=picks.length<2;
  let from=$('#from'),to=$('#to'),day=$('#day'),s=from.valueAsNumber/60000,f=to.valueAsNumber/60000,mins=f-s;
  let error=!day.validity.valid?'Выберите сегодняшнюю дату или более позднюю.':
   !from.value||!to.value||!from.validity.valid||!to.validity.valid?'Укажите время в часах работы студии с 10:00 до 22:00.':
   mins<=0?'Окончание должно быть позже начала визита.':'';
  const span=[Math.floor(mins/60)?Math.floor(mins/60)+' ч':'',mins%60?mins%60+' мин':''].filter(Boolean).join(' ');
  $('.bar div').style.width=error?'0':mins/7.2+'%';$('.bar div').style.marginLeft=error?'0':(s-600)/7.2+'%';
  $('#interval').classList.toggle('error',!!error);
  $('#interval').textContent=error||'В вашем распоряжении '+span+'. Длительность процедур уточнит администратор.';
  prepare(['Здравствуйте! Хочу записаться в «Мимику».',picks.length?picks.map(el=>el.value).join(', '):'Подскажите, пожалуйста, какие процедуры можно совместить?',picks.length>1&&'В приоритете — '+priority.value+'. '+$('#reserve').value+'.',$('#removal').value,!error&&('Удобное время '+dateRU(day.value)+' с '+from.value+' до '+to.value),note(),'Подскажите стоимость и свободное время.']);
  $('.draft').hidden=!!error
 }
 for(const id of ['from','to'])if(/^\d\d:\d\d$/.test(params.get(id)||''))$('#'+id).value=params.get(id);
 watch('#prefs',update)
}

if(document.body.classList.contains('index')){

on('[data-menu]','click',e=>{
 let n=e.currentTarget.dataset.menu;
 all('[data-menu]').forEach(b=>b.setAttribute('aria-pressed',b===e.currentTarget));
 all('[data-sheet]').forEach(el=>el.hidden=el.dataset.sheet!==n)
});
function timeLink(){
 let s=$('#mstart'),e=$('#mend'),a=s.valueAsNumber/60000,b=e.valueAsNumber/60000,d=b-a;
 let valid=d>0&&s.validity.valid&&e.validity.valid;
 $('#timed').hidden=!valid;
 $('.bar div').style.width=valid?d/7.2+'%':'0';
 $('.bar div').style.marginLeft=valid?(a-600)/7.2+'%':'0';
 $('#free').textContent=valid?'В вашем распоряжении '+[d>=60?Math.floor(d/60)+' ч':'',d%60?d%60+' мин':''].filter(Boolean).join(' '):'Выберите промежуток между 10:00 и 22:00. Начало должно быть раньше окончания.';
 $('#timed').href=$('#next').getAttribute('href')+($('#next').href.includes('?')?'&':'?')+'from='+s.value+'&to='+e.value
}
watch('.window',timeLink);on('[data-pick]','click',timeLink);

}