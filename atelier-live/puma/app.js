const catalogue=["AMP Beat 653", "Урал PRO 652 ver.2", "Урал PROMO FR165 ver.2", "FSD Audio 165 мм", "EDGE DB Series", "KICX", "Круглые динамики", "Овальная акустика", "Защитные решётки", "Магнитолы и комплектующие"];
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

if($('#play')){
 const toggle=$('#play'),graph=$('#graph'),timer=$('#timer'),modes=$$('#presets button'),scene=$('#monitor');
 const bars=Array.from({length:82},(_,i)=>graph.appendChild(document.createElement('i')));
 let ctx,analyser,channels=[],main,preset=0,playing=false,handle=0,start=0;
 const levels=[[.24,.13,.04],[.46,.058,.023],[.095,.22,.035]];
 function wave(t=0){
  bars.forEach((b,i)=>{
   const a=(Math.sin(.18*i+t)*Math.cos(i*.06-t*.2))**2,bass=(Math.cos(.37*i+2*t))**4;
   const v=[.55*a+.45*bass,.8*bass+.2*a,.92*a+.08*bass][preset];
   b.style.height=4+v*38+'px'
  })
 }
 function chooseTone(i){
  preset=i;modes.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));
  $('.head .btn').href='car.html?tone='+i;
  channels.forEach((g,j)=>g.gain.setTargetAtTime(levels[i][j],ctx.currentTime,.045));wave();
  scene.dispatchEvent(new CustomEvent('tune',{detail:{mode:i}}))
 }
 modes.forEach((b,i)=>b.onclick=()=>chooseTone(i));chooseTone(0);
 function end(){
  cancelAnimationFrame(handle);if(ctx){ctx.close().catch(()=>{});ctx=null}
  playing=false;channels=[];toggle.setAttribute('aria-pressed','false');toggle.setAttribute('aria-label','Включить звуковой пример');
  timer.textContent='Звуковой пример · 8 сек.';wave();scene.dispatchEvent(new CustomEvent('pulse',{detail:0}))
 }
 function play(){
  ctx=new AudioContext();ctx.resume().catch(end);
  main=ctx.createGain();main.gain.value=.28;analyser=ctx.createAnalyser();analyser.fftSize=256;
  main.connect(analyser).connect(ctx.destination);
  channels=levels[preset].map(v=>{let n=ctx.createGain();n.gain.value=v;n.connect(main);return n});
  playing=true;start=ctx.currentTime+.045;
  function note(d,f,time,length,type,volume,fall=0){
   const osc=ctx.createOscillator(),env=ctx.createGain(),a=start+time;
   osc.type=type;osc.frequency.setValueAtTime(f,a);if(fall)osc.frequency.exponentialRampToValueAtTime(fall,a+length);
   env.gain.setValueAtTime(.0001,a);env.gain.linearRampToValueAtTime(volume,a+.008);env.gain.exponentialRampToValueAtTime(.0001,a+length);
   osc.connect(env).connect(channels[d]);osc.start(a);osc.stop(a+length)
  }
  const seq=[55,73.416,65.4,49],mel=[440,554,659,880,587,440,659,587,523,659,784,659,392,494,587,494];
  for(let i=0;i<16;i++){
   const time=i*.5;
   note(0,seq[Math.floor(i/4)],time,.48,'triangle',1);
   note(0,135,time,.22,'sine',.72,42);
   note(1,mel[i],time,.43,'sine',1);
   note(1,mel[(i+2)%16],time+.25,.22,'sine',.44);
   note(2,2400,time+.25,.06,'triangle',.54,850);
   if(i%2===1)note(2,330,time,.19,'triangle',.85,140)
  }
  let data=new Uint8Array(analyser.frequencyBinCount);
  function tick(){
   if(!playing)return;
   const time=Math.max(0,ctx.currentTime-start);if(time>=8){end();return}
   timer.textContent='Звуковой пример · '+Math.ceil(8-time)+' сек.';
   if(!calm){analyser.getByteFrequencyData(data);wave(time*5);scene.dispatchEvent(new CustomEvent('pulse',{detail:data[0]/255}))}
   handle=requestAnimationFrame(tick)
  }
  toggle.setAttribute('aria-pressed','true');toggle.setAttribute('aria-label','Остановить звуковой пример');tick()
 }
 toggle.onclick=()=>{if(playing)return end();try{play()}catch{end();timer.textContent='Звук недоступен в этом браузере'}};
 document.addEventListener('visibilitychange',()=>{if(document.hidden&&playing)end()});window.addEventListener('pagehide',end)
}
let cart=[];
try{const saved=JSON.parse(localStorage.getItem('puma.list')||'[]');if(Array.isArray(saved))cart=saved.filter(n=>catalogue.includes(n))}catch{}
function saveList(){try{localStorage.setItem('puma.list',JSON.stringify(cart))}catch{}}
const selected=()=>cart.map(v=>catalogue.indexOf(v)).join(',');
if($('.stock')){
 filters($('.filter'),'.stock article');
 const all=$$('[data-add]');
 function paint(){
  all.forEach(b=>{let has=cart.includes(b.dataset.add);b.setAttribute('aria-pressed',String(has));b.textContent=has?'− Убрать':'+ В подбор'});
  $('.bar').classList.toggle('populated',!!cart.length);$('#status').textContent=cart.length?'В подборе · '+cart.length:'Выберите компоненты';$('.bar a').href='car.html?list='+selected()
 }
 all.forEach(b=>b.onclick=()=>{const name=b.dataset.add;if(cart.includes(name))cart=cart.filter(v=>v!==name);else cart.push(name);saveList();paint()});
 paint()
}
if($('#system')){
 const f=$('#system'),a=$('#aim'),fl=$('#flavour');
 if(param.has('list'))cart=Array.from(new Set(param.get('list').split(',').filter(x=>/^\d+$/.test(x)).map(i=>catalogue[+i]).filter(Boolean)));
 const tips=['Сравните глубину корзины и штатное отверстие. Попросите назвать цену пары с переходниками и крепежом.','Какие вещи постоянно лежат в багажнике? Укажите доступное пространство и хотите ли вы сохранить штатную магнитолу.','Уточните состав по пунктам. Попросите отделить цену акустики от расходов на источник, усиление и проводку.','Запишите, чем пользуетесь каждый день. Например, кнопками на руле, камерой и связью с телефоном.','Для решёток важны форма рамки и точки крепления. Полезны снимки с размерами в двух направлениях.'];
 a.selectedIndex=param.has('aim')&&[0,1,2,3,4].includes(+param.get('aim'))?+param.get('aim'):cart.includes('Магнитолы и комплектующие')?3:cart.length>1?2:cart.includes('Защитные решётки')?4:0;
 fl.selectedIndex=[1,2].includes(+param.get('tone'))?+param.get('tone'):a.selectedIndex===1?1:0;
 function show(){
  $('#chosen').replaceChildren();
  cart.forEach(n=>{const b=document.createElement('button');b.textContent=n+' ×';b.title='Убрать из списка';b.onclick=()=>{cart=cart.filter(x=>x!==n);saveList();param.set('list',selected());history.replaceState(null,'','?'+param);show()};$('#chosen').append(b)})
 }
 function update(){
  const i=a.selectedIndex;
  $('#advice').textContent=tips[i];
  for(let [el,visible] of [[$('#doors'),i===0||i===2||i===4],[$('#boot'),i===1||i===2]]){
   el.disabled=!visible;el.closest('label').hidden=!visible
  }
  const v=s=>+$('#'+s).value,diam=v('hole')-v('speaker'),depth=v('available')-v('deep');
  let result=[];
  if(v('hole')>0&&v('speaker')>0)result.push(diam===0?'Диаметры совпадают.':'Отверстие в авто '+(diam>0?'шире':'уже')+' на '+Math.abs(diam)+' мм.');
  if(v('available')>0&&v('deep')>0)result.push(depth>0?'Запас по глубине '+depth+' мм.':depth<0?'Не хватает '+(-depth)+' мм глубины.':'Запаса по глубине нет.');
  $('#fit').textContent=result.join(' ')
 }
 f.oninput=update;show();update();f.addEventListener('invalid',e=>{if(e.target.closest('details'))$('#measure').open=true},true);
 f.addition=()=>(cart.length?'Позиции с витрины — '+cart.join(', ')+'.\n':'')+$('#fit').textContent
}
if($('#other')){
 const sections=$$('.department');
 sections.forEach((b,i)=>b.onclick=()=>{
 sections.forEach(x=>x.setAttribute('aria-pressed',String(x===b)));
 $$('[data-info]').forEach((p,k)=>p.hidden=i!==k);
 $('#other').dataset.message='Интересует раздел «'+b.textContent+'». Уточните, пожалуйста, условия и стоимость.'
 });sections[0].click()
}
