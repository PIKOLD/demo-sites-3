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

const state=restore({art:0,size:8,place:0,angle:0,arm:0,detail:0,ref:0,name:''});
if($('.inventory')){
 const view={filter:0};const dialog=$('dialog');
 const show=b=>{
 const img=$('img',b);$('.spread img').src=img.src;$('.spread img').alt=img.alt;$('.spread h2').textContent=img.alt;
 $('.spread .btn').onclick=()=>{state.ref=+b.dataset.number;state.name=img.alt;remember(state)};
 dialog.showModal()
 };
 binds(view,k=>{
 if(k==='filter')$$('.item').forEach(b=>b.hidden=view.filter>0&&+b.dataset.category!==view.filter-1);
 if(k==='detail')state.detail=view.detail;
 $$('[data-set]').forEach(b=>toggle(b,+b.dataset.v===(b.dataset.set==='filter'?view.filter:state.detail)))
 });$$('[data-set=detail]').forEach(b=>toggle(b,+b.dataset.v===state.detail));
 $$('.item').forEach(b=>{b.onclick=()=>show(b);if(+params.get('show')===+b.dataset.number)show(b)})
}else{
 function render(){
 sync(state);
 const {arm,art,place,angle,size,ref,name,detail}=state;
 const motif=['Пылающее сердце','Звезда с глазом','Ветка'][art];
 const svg=$('.symbols [aria-pressed=true] svg').cloneNode(true);svg.setAttribute('width','512');svg.setAttribute('height','512');
 $('.still').replaceChildren(svg);svg.style.transform='translateY('+(-place*3)+'%) scale('+size/15+') rotate('+angle+'deg)';
 updateObject({...state,svg:new XMLSerializer().serializeToString(svg)});
 if(!$('#size'))return;
 $$('input').forEach(e=>{e.value=state[e.id];$('output',e.parentElement).value=e.value});
 $('.ref').hidden=!ref;
 if(ref){$('.ref img').src='m'+ref+'.webp';$('.ref img').alt=name;$('.ref button').onclick=()=>{state.ref=0;render()}}
 draft('Здравствуйте! Хочу обсудить татуировку на '+(arm?'правом':'левом')+' предплечье. Мотив «'+motif+'», ширина около '+size+' см. '+(place?'От середины '+(place>0?'к локтю':'к запястью')+' примерно на '+Math.abs(place)+' см. ':'По центру. ')+(angle?'Поворот на '+Math.abs(angle)+'° '+(angle>0?'по часовой стрелке. ':'против часовой стрелки. '):'')+(ref?'В работе «'+name+'» хочется взять за ориентир '+['сюжет','линию','палитру'][detail]+'. ':'')+'Когда можно обсудить эскиз и примерную стоимость?')
 }
 binds(state,render);$$('input').forEach(e=>e.oninput=()=>{state[e.id]=+e.value;render()});render()
}
