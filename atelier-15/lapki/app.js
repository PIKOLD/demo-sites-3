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

const state=restore({pet:0,goal:0,temper:0,master:0,pic:0});
for(const k of ['pet','goal'])if(params.has(k)&&+params.get(k)>=0&&+params.get(k)<(k==='pet'?2:4))state[k]=Math.floor(+params.get(k));
if(params.has('pic'))state.pic=+params.get('pic');else if(params.has('pet'))state.pic=0;
function render(k){
 if(k==='pet'){state.pic=0;if(state.pet&&state.goal===1)state.goal=0}
 if(state.pet&&state.goal===1)state.goal=0;
 sync(state);updateObject({cat:state.pet===1});
 if($('.petlink'))$('.petlink').href='care.html?pet='+state.pet;
 if(!$('#tip'))return;
 const {goal,temper,pet,master,pic}=state;
 $('[data-set="goal"][data-v="1"]').hidden=!!pet;
 $('#tip').textContent=['Расскажите, какие участки требуют внимания. Уточните у мастера, что входит в гигиену.','Подберите фото с нужной формой мордочки или лап. Обсудите, сколько длины оставить.','Если дома остаётся много шерсти, узнайте, подойдёт ли питомцу экспресс-линька.','В салоне рассказывали о масках и шампунях Iv San Bernard. Уточните, что сейчас есть в наличии.'][goal];
 let post=pic===673?673:Math.floor(pic/10);
 const picOk=[4820,673,4741,6690,7902,6561,6620,4901,6760,7757,7753,8712].includes(pic);
 $('.selected').hidden=!picOk;
 if(picOk){$('.selected img').src=(pic===673?'z':'a')+pic+'.webp';$('.selected span').textContent='Фото из альбома';$('.selected button').onclick=()=>{state.pic=0;render()}}
 draft('Здравствуйте! Хочу уточнить время и стоимость ухода для '+(pet?'кошки':'собаки')+'. Интересует '+['гигиена','стрижка','экспресс-линька','спа-уход'][goal]+'. '+['Дома питомец спокоен.','Питомец волнуется во время ухода.','Это первый уход.'][temper]+' '+['Подойдёт любой мастер.','Хотелось бы попасть к Марии.','Хотелось бы попасть к Евгении.'][master]+(picOk?'\nМне нравится фото '+(pic===673?1:pic%10+1)+' из публикации https://t.me/gromerMariya/'+post:''))
}
if($('.compare'))$('.compare input').oninput=e=>$('.compare').style.setProperty('--split',e.target.value+'%')
if($('.albumgrid')){
 const f={filter:0};binds(f,()=>{$$('[data-set]').forEach(b=>toggle(b,+b.dataset.v===f.filter));$$('.albumgrid article').forEach(a=>a.hidden=f.filter>0&&+a.dataset.pet!==f.filter-1)});
 $$('.zoom').forEach(b=>b.onclick=()=>{$('dialog img').src=$('img',b).src;$('dialog img').alt=$('img',b).alt;$('dialog').showModal()})
}else{binds(state,render);render()}
