const mgr="yulyatyumina", hello="Юлия, здравствуйте! ", photoNames={"2": "Голубая кухня с островом у окна", "5": "Угловая кухня с подсветкой столешницы", "4": "Письменный стол с поворотом вдоль окна", "3": "Высокий шкаф и открытые полки с подсветкой", "1": "Голубая тумба под две раковины с золотистыми ручками"};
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

if($('.studio')){
 const btns=$$('[data-room]');
 btns.forEach((b,i)=>b.onclick=()=>{
 btns.forEach(c=>press(c,b===c));$('.roomMenu a').href='rooms.html#r'+i;
 for(let [s,set] of [['.arch img',[2,1,4,3]],['.leftShot img',[1,3,5,4]]]){let el=$(s);el.src=set[i]+'.webp';el.alt=photoNames[set[i]];ani(el)}
 });
 $('#tone').oninput=()=>{model({tone:pick('tone')});$('.trial a').href='plan.html?tone='+pick('tone')}
}
for(let b of $$('[data-list]')){b.checked=load(b.dataset.list,false);b.onchange=()=>remember(b.dataset.list,b.checked)}
if(id('room')){
 const preset=[[180,60,90,270,3],[110,48,80,150,2],[160,65,75,240,2],[210,55,235,230,4]];
 function change(i){check('room',i);['w','d','h','space','n'].forEach((k,j)=>id(k).value=preset[i][j])}
 id('room').oninput=()=>change(pick('room'));
 form(()=>{
 let w=v('w'),h=v('h'),d=v('d'),r=pick('room'),n=v('n'),gap=v('space')-w,side=pick('side');
 let drawer=side===3?0:v('storeW'),seat=w-drawer*(side===2?2:1);
 if(r===2&&seat<=0)throw 'Тумбы занимают всю длину стола. Уменьшите их ширину.';
 model({w:w/100,d:d/100,h:h/100,r,n,drawer:drawer/100,side,tone:pick('tone'),open:pick('open')});
 let line=gap>=0?'Свободно вдоль стены '+f(gap)+' см.':'Не хватает '+f(-gap)+' см. Уменьшите ширину или уточните размер стены.';
 let desc=r===2?(drawer?'Ящики '+title('side').toLowerCase():title('side'))+(drawer?' · ширина тумбы '+drawer+' см':'')+'. Между опорами до вычета их толщины '+f(seat)+' см':'Секций — '+n+', по '+f(w/n)+' см до вычета перегородок';
 output(gap<0?'Тесно':f(gap)+' см в запасе',(gap<0?line+' ':'')+desc+'.');
 return 'Хочу обсудить мебель. '+title('room')+', '+id('item').textContent.toLowerCase()+'. Размеры Ш × Г × В — '+[w,d,h].map(f).join(' × ')+' см. Стена '+f(v('space'))+' см. '+line+' '+desc+'. Оттенок — '+title('tone').toLowerCase()+'.'
 },{init(){if(params.has('room')&&preset[params.get('room')])change(+params.get('room'));if(params.has('desk')){id('w').value=params.get('desk');let box=+params.get('cab');check('side',box?0:3);if(box)id('storeW').value=box}
 if(params.has('tone')){change(0);check('open',0);check('tone',params.get('tone'))}},
 before(){let r=pick('room');id('desk').hidden=r!==2;id('storeW').parentElement.hidden=pick('side')===3;id('facades').hidden=r===2;id('item').textContent=['Нижние модули','Тумба под раковину','Письменный стол','Шкаф'][r];id('clue').textContent=['Отметьте, где будут мойка и техника.','Сверьте высоту с чашей и выводами воды.','Проверьте высоту подоконника и место для кресла.','Измерьте стену у пола, в середине и сверху.'][r]}})
}

if($('.wardrobe')){
 const pins=$$('.pin');
 pins.forEach((b,i)=>b.onclick=()=>{
  pins.forEach(p=>press(p,p===b));$$('.point').forEach((p,j)=>p.hidden=i!==j);ani($$('.point')[i])
 });
 function desk(){
 let w=v('deskW'),box=v('cabW');
 $('output[for="deskW"]').textContent=w;$('output[for="cabW"]').textContent=box;
 $('.deskLine span').style.width=box/w*100+'%';$('.deskLine b').textContent=(w-box)+' см';
 id('deskHint').textContent='Под кресло остаётся '+(w-box)+' см. Сравните с шириной кресла и учтите толщину опор.';
 $('.woodDesk a').href='plan.html?room=2&desk='+w+'&cab='+box
 }
 $('.woodDesk').oninput=desk;desk()
}
