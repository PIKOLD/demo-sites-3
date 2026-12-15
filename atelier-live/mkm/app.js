const mgr="zabor_shtaketnik_nn", hello="Здравствуйте! ", photoNames={"1": "Забор с контрастными горизонтальными ламелями и светлыми столбами", "2": "Светлые секции ограждения рядом с домом"};
'use strict';
const $=(s,root=document)=>root.querySelector(s), $$=(s,root=document)=>Array.from(root.querySelectorAll(s)), id=k=>document.getElementById(k), on=(s,f)=>$(s)?.addEventListener('click',f);
const mobile=matchMedia('(max-width:740px)'), reduce=matchMedia('(prefers-reduced-motion:reduce)');
const f=n=>Number(n.toFixed(3)).toLocaleString('ru-RU',{maximumFractionDigits:3}), area=n=>f(n)+' м²', m=n=>f(n)+' м', v=k=>+id(k).value, pick=k=>+$('#'+k+' :checked').value, title=k=>$('#'+k+' :checked+span').textContent;
const params=new URLSearchParams(location.search), storageKey='atelier-live/'+mgr+'/', bind=(str)=>str.replace(/(^|\s)([ваиукос]|от|до|во|со|по|за|на|из|для|под|без|при|не|над) (?=\S)/gi,'$1$2 ');
function remember(k,val){try{localStorage.setItem(storageKey+k,JSON.stringify(val))}catch{}}
function load(k,d){try{return JSON.parse(localStorage.getItem(storageKey+k))??d}catch{return d}}
function press(el,b){el.setAttribute('aria-pressed',String(b))}
function check(k,n){let el=$('#'+k+' input[value="'+Number(n)+'"]');if(el)el.checked=true}
function ani(el){if(!reduce.matches)el.animate([{opacity:.35,transform:'translateY(6px)'},{opacity:1,transform:'none'}],{duration:400,easing:'ease-out'})}
const menu=$('.menu'), close=()=>menu.setAttribute('aria-expanded','false');
on('.menu',()=>menu.getAttribute('aria-expanded')==='true'?close():menu.setAttribute('aria-expanded','true'));
on('nav',close);document.addEventListener('keydown',e=>{if(e.key==='Escape')close()});
matchMedia('(max-width:940px)').onchange=close;
const watch=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('revealed');watch.unobserve(e.target)}}),{threshold:.12});
$$('[data-reveal]').forEach(el=>watch.observe(el));
const zoom=id('zoom'), full=$$('[data-full]');let pos;
function showImage(i){pos=(i+full.length)%full.length;let n=full[pos].dataset.full, img=$('img',zoom);img.src=n+'.webp';img.alt=photoNames[n];ani(img)}
full.forEach((b,i)=>b.onclick=()=>{showImage(i);zoom.showModal()});
if(full.length<2)$$('.nxt,.prev',zoom).forEach(b=>b.hidden=true);
on('.x',()=>zoom.close());on('.prev',()=>showImage(pos-1));on('.nxt',()=>showImage(pos+1));
zoom.onkeydown=e=>{if(e.key==='ArrowLeft')showImage(pos-1);if(e.key==='ArrowRight')showImage(pos+1)};
function draft(str){return 'https://t.me/'+mgr+'?text='+encodeURIComponent(str)}
if(id('quick')){
 const update=()=>{let msg=id('quick').value.trim();if(msg)id('chat').href=draft(msg);else id('chat').removeAttribute('href');id('chat').setAttribute('aria-disabled',!msg);$$('[data-topic]').forEach(b=>press(b,msg===(hello+b.dataset.topic)))};
 $$('[data-topic]').forEach(b=>b.onclick=()=>{id('quick').value=hello+b.dataset.topic;update()});
 id('quick').value=hello+$('[data-topic]').dataset.topic;id('quick').oninput=update;update()
}
let draw=()=>{},cached={},sceneMod;
function model(data){cached=data;draw(data)}
const viewer=$('[data-view]');
if(viewer){const mount=()=>import('./model.js').then(mod=>{sceneMod=mod;draw=mod.mount(viewer);draw(cached)}).catch(()=>{viewer.dataset.unavailable='true'});
 const observer=new IntersectionObserver(e=>{if(e[0].isIntersecting){mount();observer.disconnect()}},{rootMargin:'220px'});observer.observe(viewer)}
function output(big,line){if(id('answer')){id('answer').innerHTML='<strong></strong><span></span>';$('strong',id('answer')).textContent=big;$('span',id('answer')).textContent=bind(line)}}
function form(compute,options={}){
 const all=()=>$$('.controls input:not([data-separate]),.controls select'), fields=all();
 function set(el,val){if(el.type==='radio')el.checked=String(el.value)===String(val);else if(el.type==='checkbox')el.checked=!!val;else el.value=val}
 function values(){let obj={};for(let el of all()){if(el.type==='radio'&&!el.checked)continue;obj[el.name||el.id]=el.type==='checkbox'?el.checked:el.value}return obj}
 const defaults=values(),restore=vals=>fields.forEach(el=>{let k=el.name||el.id;if(Object.hasOwn(vals,k))set(el,vals[k])});
 restore(load('params',{}));options.init?.();
 if(location.search)try{history.replaceState(null,'',location.pathname+location.hash)}catch{}
 let reset=false;
 let lastText='',lastError='';
 function update(event){
  if(event?.target===id('note')){compose(lastText,lastError);return}
  options.before?.();
  $$('.bar output').forEach(el=>{el.textContent=f(v(el.getAttribute('for')))});
  const err=$$('.controls input[type=number]').find(el=>!el.closest('[hidden]')&&!el.validity.valid);
  let msg='',problem='';
  if(err)problem=err.parentElement.firstChild.textContent+' — укажите '+(err.step==='1'?'целое ':'')+'число от '+f(+err.min)+' до '+f(+err.max)+'.';
  else try{msg=compute()}catch(e){if(typeof e!=='string')throw e;problem=e}
  if(problem){output('Проверьте данные',problem);if(viewer)viewer.classList.add('invalid')}else{if(!reset)remember('params',values());if(viewer)viewer.classList.remove('invalid')}
  lastText=msg;lastError=problem;compose(msg,problem)
 }
 function compose(msg,problem){
  const note=id('note').value.trim();
  const text=problem||hello+msg+(note?'\n'+note:'');
  id('letter').textContent=text;
  if(problem)id('send').removeAttribute('href');else id('send').href=draft(text);
  id('send').setAttribute('aria-disabled',!!problem);id('copy').disabled=!!problem;
  id('copy').textContent='Скопировать'
 }
 $$('.controls,#note').forEach(el=>el.addEventListener('input',update));
 on('#reset',()=>{reset=true;restore(defaults);id('note').value='';options.reset?.();remember('params',{});update();reset=false;$('.controls').scrollIntoView({block:'start'})});
 on('#copy',async()=>{try{await navigator.clipboard.writeText(id('letter').textContent);id('copy').textContent='Скопировано'}catch{let r=document.createRange();r.selectNodeContents(id('letter'));let sel=getSelection();sel.removeAllRanges();sel.addRange(r);id('copy').textContent='Текст выделен'}});
 update();return update
}

for(let b of $$('[data-panel]'))b.onclick=()=>{$$('[data-panel]').forEach(c=>press(c,c===b));const n=b.dataset.panel;let i=$('.feature');i.src=n+'.webp';i.alt=photoNames[n];ani(i)};
if(id('tilt')){
 function preview(){let tilt=v('tilt'),pitch=id('pitch')?v('pitch'):120,shade=id('shade')?pick('shade'):0;
 $$('.bar output').forEach(o=>o.textContent=v(o.getAttribute('for')));
 model({tilt,pitch,shade});
 if(id('slit'))id('slit').textContent='Просвет по прямой ≈ '+f(Math.max(0,Math.round(pitch-120*Math.cos(tilt*Math.PI/180))))+' мм.'}
 $('.demoSlat').oninput=preview;preview()
}
if(id('street')){
 let road=id('street'),names=['Фасад','Слева','Сзади','Справа'],sides=()=>names.map((n,i)=>id('s'+i).checked);
 function options(){
 let old=road.value||String(load('street',0)),which=sides();road.replaceChildren();
 names.forEach((n,i)=>{if(which[i])road.append(new Option(n,i))});
 if(which[+old])road.value=old;
 remember('street',road.value);id('d').closest('label').hidden=!which[1]&&!which[3];id('w').closest('label').hidden=!which[0]&&!which[2]&&!(which[1]&&which[3]);id('d').closest('label').hidden=!which[1]&&!which[3]&&!(which[0]&&which[2])
 }
 id('sides').oninput=options;
 form(()=>{
 let si=sides(),s=v('street'),d=si[1]||si[3]||si[0]&&si[2]?v('d'):10,w=si[0]||si[2]||si[1]&&si[3]?v('w'):10,L=[w,d,w,d],gate=v('gate'),walk=v('walk'),gap=gate+walk,pos=v('pos'),h=v('h'),sum=L.reduce((n,l,i)=>n+(si[i]?l:0),0);
 remember('street',s);
 if(!sum)throw 'Выберите хотя бы одну сторону участка.';
 if(gap>L[s]+.000001)throw 'Проёмы шире выбранной стороны. Для них доступно '+m(L[s])+'.';
 let total=Math.max(0,sum-gap);
 model({plot:true,w,d,si,s,gate,walk,pos,h});
 output(m(total),'Заполнение при высоте '+m(h)+'. Линии '+m(sum)+' минус проёмы '+m(gap)+'.');
 return 'Прошу рассчитать ограждение высотой '+m(h)+'.\n'+names.map((n,i)=>si[i]?n+' '+m(L[i]):'').filter(Boolean).join(', ')+'. Всего '+m(sum)+'.\n'+(gap?'Проёмы — '+names[s].toLowerCase()+', ворота '+m(gate)+', калитка '+m(walk)+'. Отступ от начала линии '+m((L[s]-gap)*pos/100)+'.':'Без проёмов.')+' Заполнение '+m(total)+'.'
 },{init(){
 if(params.has('road')){
  id('w').value=params.get('road');id('gate').value=params.get('entry');id('walk').value=params.get('foot');id('pos').value=50;
  names.forEach((n,i)=>id('s'+i).checked=i===0)
 }
 options()
 },reset(){road.value='0';options()}})
}

if(id('streetTotal')){
 function frontage(){
 let road=v('road'),gate=v('entry'),walk=v('foot'),rest=road-gate-walk;
 for(let k of ['road','entry','foot'])$('output[for="'+k+'"]').textContent=f(v(k));
 id('streetTotal').textContent=m(road);let relative=Math.max(road,gate+walk);
 $('.gateIcon').style.width=gate/relative*100+'%';$('.passIcon').style.width=walk/relative*100+'%';
 id('leftover').textContent=rest<-.00001?'Уменьшите проёмы на '+m(-rest):'На заполнение — '+m(Math.max(rest,0));
 let btn=$('.fenceRoad a');btn.setAttribute('aria-disabled',rest<-.00001);if(rest<-.00001)btn.removeAttribute('href');else btn.href='plan.html?road='+road+'&entry='+gate+'&foot='+walk
 }
 $('.frontSizes').oninput=frontage;frontage();
 const spans=id('spans');
 function updateBays(){
 let inputs=$$('input',spans),ok=inputs.every(el=>el.validity.valid),sum=inputs.reduce((a,b)=>a+Number(b.value),0);
 inputs.forEach((el,i)=>{el.parentElement.firstChild.textContent='Пролёт '+(i+1)+', м';el.parentElement.nextElementSibling.hidden=inputs.length===1});
 id('sumBays').textContent=ok?'Итого '+m(sum):'Укажите от 0,1 до 50 м';
 id('newBay').hidden=inputs.length>=12;id('bayDraft').setAttribute('aria-disabled',!ok);
 if(ok)id('bayDraft').href=draft(hello+'Нужно ограждение между готовыми опорами. Ширина пролётов по порядку — '+inputs.map(el=>m(+el.value)).join(', ')+'. Всего '+m(sum)+'. Что ещё измерить?');else id('bayDraft').removeAttribute('href')
 }
 function addBay(){
 let el=document.createElement('div');el.className='bayRow';
 el.innerHTML='<label class="field">Пролёт<input type="number" required inputmode="decimal" min=".1" max="50" step="any" value="2.5"></label><button class="minor" aria-label="Удалить пролёт">×</button>';
 $('button',el).onclick=()=>{el.remove();updateBays()};spans.append(el);updateBays()
 }
 id('newBay').onclick=addBay;spans.oninput=updateBays;addBay();addBay()
}
