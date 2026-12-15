'use strict';
const $=s=>document.querySelector(s),all=s=>Array.from(document.querySelectorAll(s));
const motion=!matchMedia('(prefers-reduced-motion: reduce)').matches;
function menu(open){
 $('.menu').setAttribute('aria-expanded',open);
 $('#menu').classList.toggle('open',open);
 $('.lang').open=false;
}
$('.menu').onclick=()=>menu(!$('#menu').classList.contains('open'));
document.addEventListener('click',e=>{
 if(!e.target.closest('.lang'))$('.lang').open=false;
 if(!e.target.closest('.menu')&&!e.target.closest('.lang'))menu(false);
});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){menu(false);$('.lang').open=false}});
if($('[data-hours]')){
 const wd=new Intl.DateTimeFormat('en-US',{timeZone:'Asia/Tashkent',weekday:'short'}).format(new Date());
 $('[data-hours]').textContent=wd==='Sat'?'09:00 – 18:00':wd==='Sun'?'11:00 – 17:00':'09:30 – 20:30';
}
function filter(group){
 const term=($('.search input')?.value||'').toLocaleLowerCase('ru').trim().replaceAll('ё','е');
 let count=0;
 all('[data-group]').forEach(el=>{
  const id=el.querySelector('[data-profile]')?.dataset.profile;
  const hay=id?doctors[id].join(' ').toLocaleLowerCase('ru').replaceAll('ё','е'):'';
  el.hidden=!(group==='Все'||group===el.dataset.group)||!hay.includes(term);
  if(!el.hidden)count++;
 });
 all('[data-filter]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.filter===group));
 if($('#empty'))$('#empty').hidden=!!count;
}
all('[data-filter]').forEach(b=>b.onclick=()=>filter(b.dataset.filter));
if($('.search input')){
 $('.search input').oninput=()=>filter($('[data-filter][aria-pressed=true]').dataset.filter);
 $('#empty button').onclick=()=>{$('.search input').value='';filter('Все')};
}
let target;
function byHash(){
 if(!location.hash)return;
 const detail=document.getElementById(location.hash.slice(1));
 if(!detail)return;
 if(detail.closest('.pricelist')){filter('Все');detail.open=true}
 requestAnimationFrame(()=>detail.scrollIntoView({block:'start',behavior:'instant'}));
}
window.addEventListener('hashchange',byHash);
if(location.hash)document.fonts.ready.then(byHash);
function lock(){document.documentElement.classList.toggle('modal',!!$('dialog[open]'))}
for(const dialog of all('dialog')){
 dialog.addEventListener('click',e=>{
  if(e.target.closest('[data-close]'))dialog.close();
  if(e.target===dialog){
   const r=dialog.getBoundingClientRect();
   if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();
  }
 });
 dialog.onclose=()=>{
  lock();
  if(!$('dialog[open]')&&target)target.focus({preventScroll:true});
 };
}
const book=$('#booking'),doctor=$('#doctor'),service=$('#service');
let repeat=false,question=false;
function draft(){
 let line=question?'Здравствуйте! Подскажите, пожалуйста, к какому врачу в Smile Concept лучше обратиться?':repeat?'Здравствуйте! Я уже лечусь в Smile Concept и хочу записаться на повторный приём.':'Здравствуйте! Хочу записаться на консультацию в Smile Concept.';
 if(service.value==='consult')line+='\nХочу обсудить с ортодонтом брекеты и элайнеры.';
 else if(service.value)line+='\nУслуга — '+service.selectedOptions[0].textContent+'.';
 if(doctor.value)line+='\nСпециалист — '+doctors[doctor.value][0]+'.';
 if(!question)line+='\nПодскажите, пожалуйста, ближайшее свободное время.';
 $('#draft').textContent=line;$('#tg').href='https://t.me/smileconcept?text='+encodeURIComponent(line);
 $('#copy').textContent='Скопировать';
}
const doctorList=Array.from(doctor.options),ortho=['Ортодонтия'];
const specialties={braces:ortho,align:ortho,kids:ortho,splint:ortho,consult:ortho,implant:['Хирургия'],hygiene:['Гигиена'],caries:['Лечение','Детский приём'],veneers:['Ортопедия'],restore:['Ортопедия','Лечение'],whiten:['Ортопедия']};
function narrow(){
 const chosen=doctor.value,accept=specialties[service.value];
 const valid=doctorList.filter(o=>!o.value||!accept||accept.includes(doctors[o.value][2]));
 doctor.replaceChildren(...valid);
 doctor.value=valid.some(o=>o.value===chosen)?chosen:'';
}
doctor.onchange=draft;
service.onchange=()=>{narrow();draft()};
$('#copy').onclick=async()=>{
 try{await navigator.clipboard.writeText($('#draft').textContent);$('#copy').textContent='Скопировано'}
 catch{let r=document.createRange();r.selectNodeContents($('#draft'));window.getSelection().removeAllRanges();window.getSelection().addRange(r);$('#copy').textContent='Выделено для копирования'}
};
document.addEventListener('click',e=>{
 const profile=e.target.closest('[data-profile]');
 if(profile){
  target=profile;
  const id=profile.dataset.profile,[name,role,group,desc]=doctors[id];
  $('#panel').innerHTML='<img src="img/'+photo[id]+'" alt=""><div><p class="tag">'+role+'</p><h2 id="infoTitle">'+name+'</h2><p>'+desc+'</p><button class="btn dark" data-book="" data-doctor="'+id+'">Записаться к врачу</button></div>';
  $('#info').showModal();lock();$('#info').scrollTop=0;return;
 }
 const b=e.target.closest('[data-book]');
 if(!b)return;
 if($('#info').open)$('#info').close();else target=b;
 service.value=b.dataset.book||'';narrow();doctor.value=b.dataset.doctor||'';
 repeat=!!b.dataset.return;question=!!b.closest('.side');
 
 $('#booktitle').textContent=question?'Вопрос администратору':repeat?'Повторный приём':'Запись на приём';
 draft();book.showModal();lock();book.scrollTop=0;
 if(repeat)doctor.focus({preventScroll:true});
});
if(motion&&'IntersectionObserver'in window){
 const io=new IntersectionObserver(entries=>entries.forEach(entry=>{
  if(entry.isIntersecting){
   entry.target.classList.add('seen');io.unobserve(entry.target);
  }
 }),{threshold:.13});
 all('.cut,.service,.doctor').forEach(el=>io.observe(el));
}

if($('.intro')){
 const stick=$('.quick'),cta=$('.intro .btn')
 function syncBar(){stick.classList.toggle('off',cta.getBoundingClientRect().bottom>70)}
 syncBar();addEventListener('scroll',syncBar,{passive:true});addEventListener('resize',syncBar)
}

function changePhoto(img,path,alt){
 img.src='img/'+path;img.alt=alt;
 if(motion)img.animate([{opacity:.4,scale:'1.03'},{opacity:1,scale:'1'}],{duration:420,easing:'ease-out'});
}
for(const b of all('[data-plan]'))b.onclick=()=>{
 const kind=b.dataset.plan;
 for(const o of all('[data-plan]')){
  o.setAttribute('aria-pressed',o===b);$('#plan-'+o.dataset.plan).hidden=o!==b;
 }
 if(kind==='align')changePhoto($('#orthopic'),'52.png','Модель зубного ряда и прозрачная каппа');
 else changePhoto($('#orthopic'),'59.jpg','Брекеты на модели зубного ряда');
};
for(const b of all('[data-view]'))b.onclick=()=>{
 for(const o of all('[data-view]'))o.setAttribute('aria-pressed',o===b);
 const id=b.dataset.view;
 changePhoto($('.clinicshot img'),id+(id==='10'?'.png':'.jpg'),b.textContent+' Smile Concept');
};

