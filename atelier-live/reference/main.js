const manager="https://t.me/beautyreferencemoscow";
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
const key='reference:details';
let picks={};
try{picks=JSON.parse(sessionStorage.getItem(key)||'{}')}catch{}
const persist=()=>{try{sessionStorage.setItem(key,JSON.stringify(picks))}catch{}all('.count').forEach(el=>el.textContent=Object.keys(picks).length)};
persist();
on('.filter button','click',e=>{
 const b=e.currentTarget;all('.filter button').forEach(x=>x.setAttribute('aria-pressed',x===b));
 all('.work').forEach(w=>w.hidden=b.dataset.filter!=='all'&&b.dataset.filter!==w.dataset.type)
});
on('.work','click',e=>{
 const w=e.currentTarget, v=$('.viewer'), im=$('img',w),n=w.dataset.work;
 $('.zoom img').src=im.src;$('.zoom img').alt=im.alt;$('.zoom h3').textContent=im.alt;
 $('#parts').replaceChildren();$('#picked').textContent='';
 for(let part of w.dataset.type==='1'?['Ресницы','Брови']:['Форма','Цвет','Дизайн']){
   if(n==='14'&&part==='Брови')continue;
   let b=document.createElement('button');b.textContent=part;b.setAttribute('aria-pressed',picks[part]===n);
   b.onclick=()=>{if(picks[part]===n){delete picks[part];$('#picked').textContent='Выбор снят'}else{picks[part]=n;$('#picked').textContent=part+' · добавлено в образ'}
   b.setAttribute('aria-pressed',picks[part]===n);persist()};
   $('#parts').append(b);
 }
 v.showModal()
});
if($('#choices')){
 function render(){
  let wrap=$('#choices');wrap.replaceChildren();
  if(!Object.keys(picks).length)wrap.textContent='Можно начать с фотографии или сразу описать свои пожелания.';
  for(let [part,n] of Object.entries(picks)){
   let row=document.createElement('div'),a=document.createElement('a'),im=new Image(),del=document.createElement('button');
   a.href=im.src=photoURL(n);im.alt=part;a.target='_blank';a.append(im);
   del.className='under';del.textContent='Убрать';del.onclick=()=>{delete picks[part];persist();render();update()};
   row.append(a,part,del);wrap.append(row)
  }
 }
 let checks=all('.checks input'),shade='';
 if(params.has('service')){let i=Number(params.get('service'));if(checks[i]&&i<4)checks[i].checked=true}
 for(let part in picks)checks[part==='Брови'?2:part==='Ресницы'?3:0].checked=true;
 on('#swatches button','click',e=>{
  let b=e.currentTarget;shade=shade===b.ariaLabel?'':b.ariaLabel;
  all('#swatches button').forEach(el=>el.setAttribute('aria-pressed',el.ariaLabel===shade));
  stage.style.setProperty('--tint',shade?b.style.getPropertyValue('--tone'):'#db939c');$('#shade').textContent=shade||'Цвет пока не выбран';update()
 });
 function update(){
  let services=checks.filter(el=>el.checked).map(el=>el.value),day=$('#day'),when=$('#when').value.trim();
  prepare(['Здравствуйте! Хочу обсудить визит в «Референс красоты».',services.join(', '),...Object.entries(picks).map(([part,n])=>part+' — '+photoURL(n)),shade&&'Оттенок — '+shade.toLowerCase(),day.value&&day.validity.valid&&dateRU(day.value),when,note(),'Подскажите, пожалуйста, стоимость и доступное время.']);
  if(!day.validity.valid){$('#send').hidden=true;day.reportValidity()}
 }
 render();watch('.form',update)
}

if(document.body.classList.contains('index')){

on('[data-tone]','click',e=>{
 let n=e.currentTarget.dataset.tone;
 all('[data-tone]').forEach(b=>b.setAttribute('aria-pressed',b===e.currentTarget));
 all('[data-panel]').forEach(el=>el.hidden=el.dataset.panel!==n);
 all('[data-text]').forEach(el=>el.hidden=el.dataset.text!==n)
})

}