const manager="https://t.me/good_barbers";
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
on('[data-show]','click',e=>{
 const w=e.currentTarget,hero=$('.back img'),src=$('img',w);
 all('[data-show]').forEach(el=>el.setAttribute('aria-pressed',el===w));
 $('#shotnum').textContent='0'+(+w.dataset.show+1)+' / 04';
 hero.src=src.src;hero.alt=src.alt;
 if(!matchMedia('(prefers-reduced-motion:reduce)').matches)hero.animate([{opacity:.15,transform:'scale(1.03)'},{opacity:1,transform:'none'}],{duration:540,easing:'ease-out'})
});
if($('.film')){
 const viewer=$('.viewer'),kind=$('#kind'),shots=all('.shot');
 let picks=[];
 if(params.get('curl'))kind.selectedIndex=2;
 on('.cats button','click',e=>{
  const f=e.currentTarget.dataset.cat;all('.cats button').forEach(el=>el.setAttribute('aria-pressed',el===e.currentTarget));
  shots.forEach(el=>el.hidden=f!=='Все'&&el.dataset.cat!==f)
 });
 function update(){
  $('#age').hidden=kind.selectedIndex!==1;$('#curl').hidden=kind.selectedIndex!==2;
  prepare(['Здравствуйте! Интересует услуга «'+kind.value+'».',...picks.map((s,i)=>'Фото '+(i+1)+' — '+photoURL(s.dataset.n)),kind.selectedIndex===1&&$('#age input').value&&'Возраст — '+$('#age input').value,$('#length input').value&&'Длина сейчас — '+$('#length input').value,'Сверху — '+$('#top').value.toLowerCase()+', на висках — '+$('#side').value.toLowerCase()+'.',kind.selectedIndex===2&&$('#curl select').value,$('#style').value,note(),'Какой вариант посоветуете?'])
 }
 function refresh(){
  $('#qty').textContent=picks.length;$('.twoshots').replaceChildren();
  if(!picks.length)$('.twoshots').textContent='Выберите один или два портрета выше либо опишите стрижку словами.';
  for(const s of picks){
   const row=document.createElement('div'),del=document.createElement('button'),a=document.createElement('a');
   a.href=$('img',s).src;a.target='_blank';a.append($('img',s).cloneNode());del.textContent='Убрать ×';del.onclick=()=>{picks=picks.filter(x=>x!==s);refresh()};
   row.append(a,del);$('.twoshots').append(row)
  }
  shots.forEach(el=>{el.classList.toggle('chosen',picks.includes(el));$('span:last-child',el).textContent=picks.includes(el)?'✓':'+'});
  update()
 }
 on('.shot','click',e=>{
  const shot=e.currentTarget,im=$('img',shot);$('.viewer img').src=im.src;$('.viewer img').alt=$('.viewer h3').textContent=im.alt;
  $('.viewer p').textContent=shot.dataset.detail;
  function mark(){
    $('#mark').textContent=picks.includes(shot)?'Убрать из выбора':'Выбрать фото';
    const full=!picks.includes(shot)&&picks.length===2;
    $('#mark').hidden=full;$('.viewer small').textContent=full?'Уже выбрано два фото. Уберите одно из них в разделе «Мой выбор».':'Выбрано фото — '+picks.length+' из 2'
  }
  $('#mark').onclick=()=>{
   if(picks.includes(shot))picks=picks.filter(x=>x!==shot);
   else if(picks.length<2){picks.push(shot);if(shot.dataset.n==='9')kind.selectedIndex=1}
   refresh();mark()
  };
  mark();viewer.showModal()
 });
 $('#jump').onclick=()=>viewer.close();
 watch('.form',update);refresh();
 const preview=shots.find(s=>s.dataset.n===params.get('cut'));if(preview)preview.click()
}
if($('.rates')){
 const cash=n=>n.toLocaleString('ru-RU')+' ₽';
 function total(){
  const rows=all('.rates:not([hidden]) [aria-pressed=true]');let sum=0,time=0;
  $('#bill').replaceChildren();
  rows.forEach(r=>{sum+=+r.dataset.price;time+=+r.dataset.min;let p=document.createElement('p');p.textContent=$('span',r).textContent;$('#bill').append(p)});
  $('#money').textContent=cash(sum);$('#mins').textContent=time+' мин';$('#clear').hidden=!rows.length;
  if(!rows.length)$('#bill').textContent='Отметьте услуги в списке'
 }
 on('.rate','click',e=>{let b=e.currentTarget;b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')!=='true');total()});
 on('[data-grade]','click',e=>{let b=e.currentTarget;all('[data-grade]').forEach(el=>el.setAttribute('aria-pressed',el===b));all('.rates').forEach(el=>el.hidden=el.id!=='r'+b.dataset.grade);$('#grade').textContent=b.textContent;total()});
 $('#clear').onclick=()=>{all('.rates:not([hidden]) button').forEach(el=>el.setAttribute('aria-pressed',false));total()};total()
}

if(document.body.classList.contains('index')){

on('[data-rank]','click',e=>{
 const n=e.currentTarget.dataset.rank;
 all('[data-rank]').forEach(b=>b.setAttribute('aria-pressed',b===e.currentTarget));
 all('[data-tier]').forEach(el=>el.hidden=el.dataset.tier!==n)
})

}