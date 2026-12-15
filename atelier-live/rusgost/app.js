const mgr="gafarov_ruslan", hello="Руслан, здравствуйте! ", photoNames={"4": "Мастер у стены с разметкой и штробами", "2": "Одна комната до и после отделки", "1": "План помещения на бумаге и планшете", "3": "Работа с плиткой", "6": "Мастер проверяет укладку мозаики", "5": "Нанесение состава на плитку", "7": "Замеры и записи на плане", "8": "Разметка электрики на объекте"};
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

if(id('ready')){
 let checklist=$$('.done input'),saved=load('done',[]);
 function ready(){
 let selected=checklist.filter(el=>el.checked).map(el=>el.value),first=checklist.find(el=>!el.checked);
 remember('done',selected);id('ready').textContent='Готово '+selected.length+' из 3';
 id('todo').textContent=first?'Следующий пункт — '+first.nextElementSibling.textContent.toLowerCase()+'.':'Добавьте размеры помещений и отметьте работы для сметы.'
 }
 checklist.forEach(el=>{el.checked=saved.includes(el.value);el.onchange=ready});ready()
}
for(let el of $$('.choices [data-crop]'))el.onclick=()=>{
 let mode=el.dataset.crop;$('.compare').dataset.crop=mode;
 $$('.choices [data-crop]').forEach(b=>press(b,el===b));
 id('focus').textContent={before:'Видны плиты перекрытия, разводка по потолку и основание пола.',after:'Встроенные светильники, ровные светлые стены и пол с рисунком дерева.',all:'Сравните пол, поверхность стен и свет над окном.'}[mode];ani($('.compare'))
}
if(id('tabs')){
 const template=()=>({w:'3.5',d:'5',h:'2.7',holes:'3.5',name:'Гостиная',flags:[true,true,true,true],state:0});
 const fields=['w','d','h','holes'],list=['Пол','Стены','Потолок','Электрика'];
 let rooms=load('rooms',[template()]),cur=0,refresh,invalid=false;
 const current=()=>rooms[cur];
 function read(){
  let o=current();for(let k of fields)o[k]=id(k).value;o.name=id('roomName').value;o.state=pick('stage');o.flags=list.map((_,i)=>id('job'+i).checked);
  id('another').disabled=rooms.length>=10;id('remove').hidden=rooms.length===1;
  id('tabs').replaceChildren();rooms.forEach((r,i)=>{let b=document.createElement('button');b.textContent=(i+1)+' · '+r.name;press(b,i===cur);b.onclick=()=>{if(!invalid){cur=i;fill();refresh()}else id('answer').scrollIntoView()};id('tabs').append(b)});
  id('table').replaceChildren();id('areas').textContent='';invalid=true
 }
 function fill(){
 let o=current();for(let k of fields)id(k).value=o[k];id('roomName').value=o.name;check('stage',o.state);o.flags.forEach((f,i)=>id('job'+i).checked=f)}
 refresh=form(()=>{
 let totals=[0,0,0,0],lines=[],whole=0,rows='';
 for(let [i,r] of rooms.entries()){
 let w=+r.w,d=+r.d,h=+r.h,holes=+r.holes,a=w*d,wall=+((w+d)*2*h-holes).toFixed(6);
 if(wall<-.000001)throw 'Площадь проёмов превышает площадь стен. Проверьте значения.';
 if(!r.flags.some(Boolean))throw 'Выберите хотя бы одну работу для комнаты.';
 whole+=a;let amounts=[a,wall,a,1],jobs=list.filter((_,j)=>r.flags[j]);
 r.flags.forEach((yes,j)=>{if(yes)totals[j]+=amounts[j]});
 let name=(i+1)+'. '+r.name;
 rows+='<div><strong>'+name+'</strong><span>'+jobs.join(' · ')+'</span><span>По полу '+area(a)+'</span></div>';
 if(i===cur){model({w,d,h,flags:r.flags});id('areas').textContent='Пол '+area(a)+'  /  Стены '+area(wall)+'  /  Потолок '+area(a)}
 lines.push(name+' — '+[w,d,h].map(f).join(' × ')+' м, проёмы '+area(holes)+', '+['без отделки','старый ремонт','частично готово'][r.state]+'. '+jobs.join(', ')+'.')
 }
 let done=load('done',[]).map(i=>['план с размерами','расположение электрики','выбор покрытий'][+i]);
 let total=list.map((j,i)=>j+' — '+(i===3?'комнат '+totals[i]:area(totals[i]))).join('. ')+'.';
 output(area(whole)+' по полу','В работе. '+total);id('table').innerHTML=rows;remember('rooms',rooms);invalid=false;
 return 'Нужен ремонт. '+title('home')+', '+area(whole)+' по полу.\n'+lines.join('\n')+'\n'+total+(done.length?' Уже есть '+done.join(', ')+'.':'')
 },{init(){
 if(params.has('points')&&/^\d{1,2}-\d{1,2}-\d{1,2}$/.test(params.get('points'))){
  const n=['Гостиная','Спальня','Кухня','Детская','Кабинет'][+params.get('space')]||'Гостиная';
  let found=rooms.findIndex(r=>r.name===n);
  if(found<0&&rooms.length<10){
   if(!load('rooms',null))rooms=[];
   found=rooms.push({...template(),name:n,flags:[false,false,false,true]})-1
  }
  if(found>=0){cur=found;rooms[cur].flags[3]=true}
  let [a,b,c]=params.get('points').split('-');
  id('note').value=n+'. Розетки — '+a+', выключатели — '+b+', выводы света — '+c+'.'
 }
 fill()
 },before:read,reset(){cur=0;rooms=[template()];fill()}});
 id('another').onclick=()=>{if(invalid){id('answer').scrollIntoView();return}cur=rooms.length;let o=template();o.name=id('roomName').options[Math.min(cur,8)].value;rooms.push(o);fill();refresh();id('tabs').scrollIntoView()};
 id('remove').onclick=()=>{if(rooms.length>1){rooms.splice(cur,1);cur=Math.max(0,cur-1);fill();refresh();id('tabs').scrollIntoView()}}
}

if(id('powerRoom')){
 let parts=$$('.stepper output');
 function reportPoints(){
 let total=parts.reduce((s,o)=>s+Number(o.value),0);
 parts.forEach(o=>{o.previousElementSibling.disabled=+o.value===0;o.nextElementSibling.disabled=+o.value===99});
 id('pointSum').textContent=total?'Всего точек — '+total+'. Расположение уточните по плану мебели.':'Отметьте нужное количество кнопками «+».';
 id('powerGo').firstChild.textContent=total?'Внести в ведомость':'К ведомости';
 id('powerGo').href='plan.html'+(total?'?points='+parts.map(o=>o.value).join('-')+'&space='+id('powerRoom').selectedIndex:'')
 }
 $$('.stepper button').forEach(btn=>btn.onclick=()=>{let o=$('output',btn.parentElement);o.value=+o.value+Number(btn.dataset.delta);reportPoints()});
 id('powerRoom').oninput=reportPoints;reportPoints()
}

if(id('finished')){
 let checks=$$('.homeStages input'),done=load('done',[]);
 function showDone(){
 const complete=checks.filter(x=>x.checked).map(x=>x.value);
 id('finished').textContent='Готово '+complete.length+' из 3';
 remember('done',complete)
 }
 checks.forEach(el=>{el.checked=done.includes(el.value);el.onchange=showDone});showDone()
}
