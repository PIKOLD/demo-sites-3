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

$$('#angles button').forEach(b=>b.onclick=()=>{
 const p=$('.wall img'),thumb=$('img',b);
 $$('#angles button').forEach(c=>c.setAttribute('aria-pressed',String(b===c)));
 p.src=thumb.src;p.alt=thumb.alt;
 if(!calm)p.animate([{opacity:.4,transform:'scale(1.07)'}, {opacity:1,transform:'none'}],{duration:440})
});
if($('.classes')&&$('.products'))filters($('.classes'),'.products article,.winter');
if($('#batch')){
 const f=$('#batch'),list=$$('input[data-unit]'),count=()=>list.reduce((sum,e)=>sum+Math.max(0,Number(e.value)),0);
 function refresh(){$('output').textContent=count()+' шт.';$('#err').textContent=''}
 f.oninput=refresh;
 $$('.count button').forEach(b=>b.onclick=()=>{const input=$('input',b.parentNode);if(b.textContent==='+')input.stepUp();else input.stepDown();refresh()});
 f.onsubmit=e=>{e.preventDefault();if(!count()&&!$('#memo').value.trim()){$('#err').textContent='Добавьте технику в список или укажите модель и количество в примечании.';return}
 compose(f.dataset.message,f,list.filter(i=>i.value>0).map(i=>i.dataset.unit+' × '+i.value).join('\n')+(count()?'\nИтого по списку '+count()+' шт.':''))}
}
if($('#pilot')){
 const s=$('#kind'),ideas=[
 ['Первая примерка','Если выбираете первый байк, сравните две посадки. Важно, чтобы колени не упирались в руль при повороте.'],
 ['Эндуро','Укажите привычное покрытие и прошлый мотоцикл. Попросите сравнить высоту седла, массу и колёса двух моделей.'],
 ['Питбайк','Уточните расстояние от седла до подножек. У двух байков с одинаковыми колёсами посадка может сильно отличаться.'],
 ['Квадроцикл','Что планируете возить? Назовите груз и маршрут. Для прицепа уточните наличие фаркопа и ограничения конкретной модели.'],
 ['Скутер','Укажите дневной пробег и место хранения. Спросите длину и ширину с зеркалами, если проезд узкий.'],
 ['Зимний комплект','Подготовьте точную маркировку вашей техники. Фото узлов крепления можно будет добавить в Telegram.']
 ];
 setValue($('#model'),param.get('model'));
 const id=param.get('cat'),text=$('#model').value;
 s.selectedIndex=({end:1,pit:2,quad:3,city:4,snow:5})[id]||(/Apakani|AUD/.test(text)?3:/модули/i.test(text)?5:/BKGTR/.test(text)?1:0);
 s.onchange=()=>{let [h,p]=ideas[s.selectedIndex];$('#tip').textContent=h;$('#advice').textContent=p};s.onchange();
 const scale=$$('#rims button');let sizes='';
 scale.forEach(b=>b.onclick=()=>{
  scale.forEach(k=>k.setAttribute('aria-pressed',String(k===b)));
  sizes=b.textContent;
  const [a,c]=sizes.split(' / ').map(Number);
  const mm=n=>(n*25.4).toLocaleString('ru',{maximumFractionDigits:1})+' мм';
  $('#calc').textContent='Передний обод '+a+'″ — '+mm(a)+'. Задний '+c+'″ — '+mm(c)+'. Разница '+mm(a-c)+'.';
  $('#rim').dispatchEvent(new CustomEvent('size',{detail:[a,c]}))
 });scale[1].click();
 $('#saveRim').onclick=()=>{const i=$('#note');i.value=(i.value.replace(/\s*Интересует пара ободов [\d /]+ дюймов\./g,'')+' Интересует пара ободов '+sizes+' дюймов.').trim();i.focus()};
}
if($('#topic')){
 const steps=$$('#topic button'),memo=$('#note');
 let active=steps[0];
 for(const b of steps)b.onclick=()=>{
  active=b;steps.forEach(k=>k.setAttribute('aria-pressed',String(k===b)));
  $$('.brief').forEach(v=>v.hidden=v.dataset.photo!==b.dataset.step)
 };
 $('#takeNote').onclick=()=>{
  let next=active.dataset.note;
  if(!memo.value.includes(next))memo.value=(memo.value+' '+next).trim();
  memo.focus()
 }
}
