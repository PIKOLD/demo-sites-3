const mgr="windows_to_your_home", hello="Дмитрий, здравствуйте! ", photoNames={"1": "Балкон с белыми рамами и отделкой под дерево", "2": "Окно с широким подоконником", "6": "Оконная рама графитового цвета", "5": "Балкон со стороны улицы", "4": "Дверная конструкция с тёмной рамой"};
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

if(id('open')){
 let state=true;id('open').onclick=()=>{state=!state;press(id('open'),state);id('open').textContent=state?'Закрыть створку':'Открыть створку';model({active:state?[1]:[]})}
}
if(id('fault')){
 const hints=['Отметьте, где чувствуется воздух — у петли, у ручки или под подоконником.','Укажите, какой угол цепляет раму и в каком положении ручка.','Снимите основание ручки и опишите, что происходит при повороте.','Пришлите фото сетки и креплений. Отметьте, что повреждено.','Покажите повреждённый участок уплотнителя крупным планом.','Если видна маркировка детали, приложите её фото.'];
 const issues=$$('.issue');
 function report(){
 let selected=issues.filter(el=>el.getAttribute('aria-pressed')==='true');
 $('.tips').innerHTML=selected.map(el=>'<p>'+bind(hints[issues.indexOf(el)])+'</p>').join('');
 let text=hello+'Нужен ремонт окна в Иркутске. '+selected.map(b=>b.textContent).join(', ')+'. '+id('fault').value.trim();
 id('report').textContent=text;id('repairLink').href=draft(text)
 }
 issues.forEach(b=>b.onclick=()=>{let off=b.getAttribute('aria-pressed')==='true';if(off&&issues.filter(e=>e.getAttribute('aria-pressed')==='true').length===1)return;press(b,!off);report()});
 id('fault').oninput=report;report()
}
if(id('sashes')){
 let active=load('sashes',[1]),last=0,refresh;
 function parts(){
 const n=v('parts');if(n===last)return;last=n;
 active=active.filter(x=>x<n);
 id('sashes').replaceChildren();
 for(let i=0;i<n;i++){
 let btn=document.createElement('button');btn.textContent='№ '+(i+1);press(btn,active.includes(i));
 btn.onclick=()=>{active=active.includes(i)?active.filter(j=>j!==i):active.concat(i).sort();press(btn,active.includes(i));refresh()};
 id('sashes').append(btn)
 }}
 id('kind').oninput=()=>{id('w').value=pick('kind')?320:160;id('parts').value=pick('kind')?4:2;active=[1]};
 refresh=form(()=>{
 let k=pick('kind'),w=v('w'),h=v('h'),l=k?v('l'):0,r=k?v('r'):0,n=v('n'),a=(w+l+r)*h/10000;
 let sect=v('parts'),msg=(active.length?'Открываются секции слева направо № '+active.map(n=>n+1).join(', '):'Все секции глухие')+'.';
 model({w:w/100,h:h/100,parts:sect,active,l:l/100,r:r/100,hero:false});
 output(area(a*n),'Один проём — '+area(a)+'. '+msg);remember('sashes',active);
 return 'Нужен расчёт остекления. '+title('kind')+', '+title('profile')+'.\n'+f(w)+' × '+f(h)+' см'+(k?', боковые части слева '+f(l)+' см и справа '+f(r)+' см':'')+'. Количество — '+n+', всего '+area(a*n)+'. Спереди секций — '+sect+'. '+msg
 },{init(){if(params.has('kind')){check('kind',params.get('kind'));id('kind').oninput()}
 if(params.has('leaf')){check('kind',0);id('parts').value=2;active=params.get('leaf').split('-').filter(v=>v==='0'||v==='1').map(Number)}if(params.has('profile')){check('profile',params.get('profile'));check('kind',+params.get('profile')===3?1:0);id('kind').oninput()}},before(){id('sidepanels').hidden=!pick('kind');parts()},reset(){active=[1];last=0}})
}

if(id('whichSide')){
 const goals=$$('[data-goal]'),panels=$$('.recommend article');
 goals.forEach((el,i)=>el.onclick=()=>{
  goals.forEach(b=>press(b,b===el));panels.forEach((a,j)=>a.hidden=i!==j);
  let n=[6,5,2][i],img=$('.recommend img');img.src=n+'.webp';img.alt=photoNames[n];ani($('.recommend'))
 });
 const hinges=$$('[data-hinge]');
 function selectLeaf(){
 let selected=hinges.filter(b=>b.getAttribute('aria-pressed')==='true').map(b=>b.dataset.hinge);
 id('whichSide').textContent=selected.length===2?'Обе створки открываются':selected.length===0?'Обе секции глухие':selected[0]==='0'?'Открывается левая створка':'Открывается правая створка';
 $('.sashes a').href='plan.html?leaf='+selected.join('-')
 }
 hinges.forEach(b=>b.onclick=()=>{press(b,b.getAttribute('aria-pressed')!=='true');selectLeaf()});selectLeaf()
}
