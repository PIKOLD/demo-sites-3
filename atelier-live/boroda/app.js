const mgr="dimapogar", hello="Дмитрий, здравствуйте! ", photoNames={"8": "Два уровня полков с тёмной спинкой", "5": "Подсветка под полками и вставки из спилов", "9": "Угловые полки с настенным светильником", "11": "Свет в зазорах между досками", "1": "Печь на фоне тёмной обшивки", "2": "Камни в сетке над печью", "3": "Панно из спилов на потолке и стене", "6": "Линия света по краю потолка", "7": "Стеклянная дверь в парную", "4": "Светлое дерево у входа", "10": "Низкая подсветка вдоль стены"};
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

if($('.cinema')){
 const header=$('header'),sc=()=>header.classList.toggle('scrolled',scrollY>80);
 sc();addEventListener('scroll',sc,{passive:true});
 let btns=$$('[data-pic]');
 btns.forEach((b,i)=>b.onclick=()=>{btns.forEach(c=>press(c,b===c));let img=$('.heroImg');img.src=b.dataset.pic+'.webp';img.alt=photoNames[b.dataset.pic];id('sceneNum').textContent='0'+(i+1);if(!reduce.matches)img.animate([{opacity:.3,transform:'scale(1.06)'},{opacity:1,transform:'none'}],{duration:700})})
}
let saved=load('album',[]);
function refresh(){for(let b of $$('[data-save]')){let ok=saved.includes(b.dataset.save);b.textContent=ok?'В плане':'В мой план';press(b,ok)}if(id('count'))id('count').textContent='Фото · '+saved.length}
for(let b of $$('[data-save]'))b.onclick=()=>{let n=b.dataset.save;saved=saved.includes(n)?saved.filter(i=>i!==n):[...saved,n];remember('album',saved);refresh()};
refresh();
if(id('chosen')){
 id('chosen').innerHTML=saved.map(i=>'<img src="'+i+'.webp" alt="'+photoNames[i]+'">').join('')+'<a class="more" href="album.html">'+(saved.length?'Изменить подборку':'Добавить фото из альбома')+' →</a>';
 form(()=>{
 let w=v('w'),d=v('d'),corner=pick('shape'),steps=pick('level')+1,shine=v('shine');
 model({w,d,corner,steps,shine});
 let lying=pick('rest')>0,diff=Math.round((w*100-v('person'))*100)/100;
 id('fit').textContent=diff>0?'Стена длиннее роста на '+f(diff)+' см. Часть длины уйдёт на обшивку и отступы.':(diff===0?'Стена равна росту.':'До длины в полный рост не хватает '+f(-diff)+' см.')+' Обсудите с мастером другую стену.';
 output(area(w*d),'Пол парной · периметр '+m((w+d)*2));
 return 'Хочу обсудить отделку. '+title('type')+', сейчас — '+title('state').toLowerCase()+'.\nРазмеры '+f(w)+' × '+f(d)+' м, площадь '+area(w*d)+'. Полки — '+title('shape').toLowerCase()+', ярусов — '+steps+'. Подсветка на эскизе '+shine+'%. Париться удобнее — '+title('rest').toLowerCase()+'. '+(lying?'Рост '+v('person')+' см.':'')+saved.map(n=>'\n'+photoNames[n]+' — '+new URL(n+'.webp',location.href)).join('')
 },{init(){if(params.has('cm')){id('w').value=+params.get('cm')/100;id('person').value=params.get('man');check('rest',1)}},before(){id('length').hidden=!pick('rest')}})
}

if(id('excess')){
 function lengthFit(){
 const w=v('long'),person=v('tall'),max=Math.max(w,person);
 id('wallFill').style.width=w/max*100+'%';id('bodyFill').style.width=person/max*100+'%';
 for(let k of ['long','tall'])$('output[for="'+k+'"]').textContent=f(v(k));
 id('excess').textContent=w===person?'Длина совпадает с ростом':w>person?'Стена длиннее на '+(w-person)+' см':'Не хватает '+(person-w)+' см';
 $('.stretch a').href='plan.html?cm='+w+'&man='+person}
 $('.stretch').oninput=lengthFit;lengthFit()
}
