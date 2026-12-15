const mgr="stroimdom74", hello="Сергей, здравствуйте! ", photoNames={"14": "Деревянный фасад с крыльцом под скатом крыши", "12": "Вид постройки со стороны фронтона", "13": "Металлическая кровля и водосток", "2": "Наружная стена с горизонтальной обшивкой", "16": "Конёк и примыкание к соседней постройке", "7": "Обшивка фасада на этапе строительства", "4": "Парная с обшивкой из дерева", "3": "Проход в помещении с деревянной стойкой", "15": "Внутренняя отделка со светлым напольным покрытием", "9": "Комната после чистовой отделки", "1": "Проём между комнатами", "5": "Светлая отделка балкона", "6": "Полки в нише у окна", "11": "Дверцы встроенного шкафа", "10": "Стык напольного покрытия с дверной коробкой", "8": "Фактурная облицовка стены"};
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

if($('.drawing')){
 let hide=false;function drawHome(){
 let w=v('w'),d=v('d');model({w,d,hide});id('sq').textContent=area(w*d);
 $('.heading a').href='plan.html?w='+w+'&d='+d+'&cut='+Number(hide);
 for(let k of ['w','d'])$('output[for="'+k+'"]').textContent=f(v(k))}
 id('cut').onclick=()=>{hide=!hide;id('cut').textContent=hide?'Вернуть крышу':'Снять крышу';drawHome()};
 $('.rail').oninput=drawHome;drawHome()
}
if(id('kind')){
 form(()=>{
 let w=v('w'),d=v('d'),h=v('h'),kind=pick('kind'),room=kind===4,floors=room?1:1+pick('floor'),t=room?0:v('porch'),p=2*(w+d),a=w*d;
 model({w,d,h,floors,t,hide:!!pick('rooftop'),room});
 let line='Периметр '+m(p)+'. Стены '+area(p*h*floors)+'. '+(t?'Терраса '+area(w*t)+'. ':'')+(floors>1?'Два уровня в сумме '+area(a*2)+' по наружному контуру.':'');
 output(area(a), (room?'Площадь пола. ':'В плане, без террасы. ')+line);
 id('advice').textContent=['Добавьте сезонность и число спален.','Что нужно кроме парной и моечной?','Для площади скатов нужны углы и свесы. Укажите тип кровли.','Уточните, какие из стен нужно обшить.','Добавьте материалы пола, стен и потолка.'][kind];
 return 'Прошу оценить проект. '+title('kind')+', '+title('current').toLowerCase()+'.\n'+f(w)+' × '+f(d)+' м, '+area(a)+' в плане. Высота стен на уровне '+m(h)+'. '+(room?'':'Этажей — '+floors+'. Терраса — '+(t?m(t)+' в глубину':'без террасы')+'. ')+line
 },{init(){if(params.has('kind'))check('kind',params.get('kind'));if(params.has('w')){check('kind',0);for(let k of ['w','d'])id(k).value=params.get(k);check('rooftop',params.get('cut'))}},before(){id('outside').hidden=pick('kind')===4}})
}

if(id('figureA')){
 const spots=$$('[data-in]'),scenes=$$('.interior');
 spots.forEach((btn,i)=>btn.onclick=()=>{
  spots.forEach(b=>press(b,b===btn));scenes.forEach((el,j)=>el.hidden=i!==j);ani(scenes[i])
 });
 function perimeter(){
 const w=v('fw'),d=v('fd'),side=Math.sqrt(w*d),p=(w+d)*2,p2=4*side;
 for(let k of ['fw','fd'])$('output[for="'+k+'"]').textContent=f(v(k));
 id('figureA').style.width=w/14*100+'%';id('figureA').style.height=d/14*100+'%';
 id('figureB').style.width=id('figureB').style.height=side/14*100+'%';
 id('dimA').textContent=f(w)+' × '+f(d)+' м';id('dimB').textContent='Сторона ≈ '+m(side);
 id('landTotal').textContent='Обе площади — '+area(w*d);
 id('comparison').textContent=p===p2?'Стороны равны, периметр одинаковый — '+m(p)+'.':'Периметр прямоугольника '+m(p)+', квадрата ≈ '+m(p2)+'. Разница ≈ '+m(p-p2)+'.';
 $('.comparison a').href='plan.html?w='+w+'&d='+d+'&cut=0'
 }
 $('.comparison').oninput=perimeter;perimeter()
}
