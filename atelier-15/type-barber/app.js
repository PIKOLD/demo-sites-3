const looks=[[6, "Объём назад", "Длинный верх с зачёсом назад", "Виски с сохранённой длиной"], [8, "Чёткий переход", "Объём с укладкой набок", "Короткие виски с плавным переходом"], [14, "Свободная волна", "Волнистая чёлка до бровей", "Мягкий контур вокруг уха"], [12, "Графичный край", "Короткий верх с чёткой линией", "Плавный переход почти до кожи"], [11, "Текстура вверх", "Текстурные пряди вверх", "Открытые уши и мягкая окантовка"], [16, "Короткая чёлка", "Короткие завитки и ровная чёлка", "Очень короткие виски"], [17, "Удлинённый силуэт", "Длинная волна с чёлкой", "Длина, закрывающая уши"], [19, "Прямая линия", "Прямая чёлка выше бровей", "Короткий бок с переходом"]];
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

const state=restore({a:0,b:1,top:0,side:1,active:0});
const mod=n=>(n+looks.length)%looks.length;
function picture(img,i){img.src='m'+i+'.webp';if(!reduce)img.animate([{opacity:.45},{opacity:1}],{duration:330})}
if($('.rotor')){
 const apply=()=>{
 const i=state.active,[id,name,top,side]=looks[i];
 $('#count').textContent='0'+(i+1)+' / 08';$('#current').textContent=name;
 $('#features').textContent=top+'. '+side+'.';$('.current').href='compare.html?a='+i;
 $('.still img').src='m'+id+'.webp';$('.still img').alt=name;
 updateObject({index:i,sources:looks.map(item=>'m'+item[0]+'.webp')});remember(state)
 };
 $('#prev').onclick=()=>{state.active=mod(state.active-1);apply()};
 $('#next').onclick=()=>{state.active=mod(state.active+1);apply()};
 apply()
}
if($('.studio')){
 for(let k of ['a','b'])if(/^[0-7]$/.test(params.get(k)))state[k]=+params.get(k);
 if(state.a===state.b)state.b=mod(state.a+1);
 const slots=$$('[data-slot]');
 function render(){
  sync(state);slots.forEach(el=>{
  const [id,name]=looks[state[el.dataset.slot]],img=$('img',el);
  if(img.getAttribute('src')!=='m'+id+'.webp')picture(img,id);
  img.alt=name;$('h3',el).textContent=name});
  const pair=[looks[state.a],looks[state.b]];
  const first=state.top===2?'Верх хочу обсудить на месте.':pair[state.top][2]+' — как на фото '+['А','Б'][state.top]+'.';
  const second=state.side===2?'Виски обсудим в кресле.':pair[state.side][3]+' — как на фото '+['А','Б'][state.side]+'.';
  draft('А — «'+pair[0][1]+'». Б — «'+pair[1][1]+'».\n'+first+' '+second+'\nПодойдёт ли такой вариант для моих волос?')
 }
 slots.forEach(el=>$$('button',el).forEach((b,i)=>b.onclick=()=>{let k=el.dataset.slot,n=i?1:-1;state[k]=mod(state[k]+n);if(state.a===state.b)state[k]=mod(state[k]+n);render()}));
 binds(state,render);render()
}
if($('.tour')){
 const visit={tour:0};binds(visit,()=>{$$('[data-set]').forEach(b=>toggle(b,+b.dataset.v===visit.tour));picture($('.tour img'),[7,1,9,15][visit.tour]);$('.tour img').alt=$('[aria-pressed=true]').textContent})
}
if($('.savepair'))$('.savepair').onclick=async()=>{
 const c=document.createElement('canvas');c.width=1200;c.height=1500;
 const pen=c.getContext('2d'),msg=$('#filemsg');
 msg.textContent='Готовим изображение…';
 try{
 await document.fonts.ready;
 const photos=$$('.pairimg img');await Promise.all(photos.map(i=>i.decode()));
 pen.fillStyle='#f4f5f0';pen.fillRect(0,0,1200,1500);
 const write=(copy,x,y,font)=>{pen.fillStyle='#131413';pen.font=font;pen.fillText(copy,x,y)};
 write('TYPE',42,109,'900 92px f1');write('Остоженка, 47    /    Москва',673,100,'560 34px f0');
 photos.forEach((im,n)=>{
   const w=550,h=765,x=42+n*566,y=165,scale=Math.max(w/im.naturalWidth,h/im.naturalHeight);
   pen.drawImage(im,(im.naturalWidth-w/scale)/2,(im.naturalHeight-h/scale)*.35,w/scale,h/scale,x,y,w,h);
   pen.fillStyle='#cbfc53';pen.fillRect(x,y+h-78,80,78);
   write(n?'Б':'А',x+20,y+h-19,'800 55px f1');
   write(im.alt,x,y+h+65,'650 43px f0')
 });
 pen.fillStyle='#cbfc53';pen.fillRect(42,1060,1116,9);
 const pair=[looks[state.a],looks[state.b]];
 write('ВЕРХ И ЧЁЛКА',42,1154,'700 27px f1');
 write(state.top===2?'Обсудить на месте':pair[state.top][2]+'  /  '+['А','Б'][state.top],42,1218,'560 39px f0');
 write('ВИСКИ',42,1330,'700 27px f1');
 write(state.side===2?'Обсудить на месте':pair[state.side][3]+'  /  '+['А','Б'][state.side],42,1394,'560 39px f0');
 const a=document.createElement('a');a.href=c.toDataURL('image/jpeg',.94);a.download='TYPE-'+(state.a+1)+'-'+(state.b+1)+'.jpg';a.click();
 msg.textContent='Если загрузка недоступна, сделайте снимок экрана.';
 }catch{msg.textContent='Не удалось создать картинку. Можно показать выбранную пару на экране.'}
}
