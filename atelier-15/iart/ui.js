'use strict';
const $=(s,ctx=document)=>ctx.querySelector(s), $$=(s,ctx=document)=>Array.from(ctx.querySelectorAll(s)), params=new URLSearchParams(location.search), reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
const menu=$('.hamb'), nav=$('nav'),closeNav=()=>{menu.setAttribute('aria-expanded','false');nav.classList.remove('on')};
menu.onclick=()=>{if(nav.classList.contains('on'))closeNav();else{menu.setAttribute('aria-expanded','true');nav.classList.add('on');$('nav a').focus()}};
nav.onclick=closeNav;
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('on')){closeNav();menu.focus()}});
const dialog=$('dialog');dialog.onclick=()=>dialog.close();
$$('[data-photo]').forEach(b=>b.onclick=()=>{const i=$('img',b),v=$('img',dialog);v.src=i.src;v.alt=i.alt;dialog.showModal()});
function message(str){
 const d=$('#draft');if(!d)return; d.textContent=str;$('#status').textContent='';
 const dest=$('.messenger');if(dest)dest.href=dest.getAttribute('href').split('?')[0]+'?text='+encodeURIComponent(str);
}
if($('[data-copy]'))$('[data-copy]').onclick=async()=>{
 const d=$('#draft'), hint=$('#status');
 try{await navigator.clipboard.writeText(d.textContent);hint.textContent='Текст скопирован'}catch{
 const r=document.createRange();r.selectNodeContents(d);const sel=getSelection();sel.removeAllRanges();sel.addRange(r);let success=false;try{success=document.execCommand('copy')}catch{}
 hint.textContent=success?'Текст скопирован':'Текст выделен. Скопируйте его через меню браузера.'}
};
function selectChoice(el,chosen){$$('button',el).forEach(b=>b.setAttribute('aria-pressed',String(b===chosen)))}
const scene=$('[data-scene]');function refresh(){scene?.dispatchEvent(new Event('render'))}
if(scene){const io=new IntersectionObserver(es=>{if(es[0].isIntersecting){io.disconnect();if(location.protocol==='file:'){const local=document.createElement('script');local.src='offline.js';local.onerror=()=>scene.classList.add('fallback');document.head.append(local);return}
 import('./model.js').catch(()=>scene.classList.add('fallback'))}},{rootMargin:'320px'});io.observe(scene)}
if(!reduce){
 const layers=$$('[data-drift]');let tick=false;
 function paint(){tick=false;for(const node of layers){let box=node.parentNode.getBoundingClientRect();if(box.top<innerHeight&&box.bottom>0){let f=(box.top+box.height/2-innerHeight/2)/(box.height+innerHeight);node.style.translate='0 '+(-f*13)+'%'}}}
 if(layers.length){addEventListener('scroll',()=>{if(!tick){tick=true;requestAnimationFrame(paint)}},{passive:true});paint()}
}
$$('.finishes div button').forEach((b,i)=>b.onclick=()=>{scene.dataset.tint=i;selectChoice(b.parentNode,b);refresh()});
const trade=$('#tradeform'),service=$('#service');
if(trade){
 const device=$('#device'),memory=$('#memory');device.value='iPhone 13';
 function adjust(){
 const k=device.value,t=k.replace('iPhone ','');
 let sizes=['128 ГБ','256 ГБ','512 ГБ'];
 if(['11','12','12 mini'].includes(t))sizes=['64 ГБ','128 ГБ','256 ГБ'];
 if(t.includes('Pro')&&!t.startsWith('12'))sizes.push('1 ТБ');
 if(['15 Pro Max','16 Pro Max','17','17 Pro','17 Pro Max','18 Pro'].includes(t))sizes.shift();
 if(['17 Pro Max','18 Pro'].includes(t))sizes.push('2 ТБ');
 if(k==='Другая модель')sizes=['64 ГБ','128 ГБ','256 ГБ','512 ГБ','1 ТБ'];
 memory.replaceChildren(...[...sizes,'Уточню'].map(v=>new Option(v,v)))
 }
 function quote(){
 const v=Object.fromEntries(new FormData(trade));
 $('#goaltext').textContent=v.goal;$('#chosen').textContent=v.device;$('#specs').textContent=v.memory;
 message('Здравствуйте! Хочу получить предварительную оценку iPhone. Цель — '+v.goal.toLowerCase()+'.\nМодель — '+(v.device==='Другая модель'?'[уточню модель]':v.device)+', память — '+v.memory+'.\nЭкран — '+v.display.toLowerCase()+'. Корпус — '+v.cover.toLowerCase()+'.\nРемонт — '+v.repairs.toLowerCase()+'. Что ещё потребуется для оценки?')
 }
 trade.oninput=e=>{if(e.target===device)adjust();quote()};adjust();quote()
}
if(service){service.oninput=()=>{const v=Object.fromEntries(new FormData(service));message('Здравствуйте! Нужна консультация по ремонту '+v.device+'. '+v.issue+'. '+v.data+'. Когда можно привезти устройство и сколько стоит диагностика?')};service.oninput()}
if($('.listing')){
 const rows=$$('.listing article');let selected=[];
 const title=row=>$('h3',row).textContent+' · '+$('p',row).textContent;
 function show(){
 rows.forEach(row=>$('button',row).setAttribute('aria-pressed',String(selected.includes(row))));
 $('#list').replaceChildren(...selected.map(row=>{const btn=document.createElement('button');btn.textContent=title(row)+' — '+$('strong',row).textContent;btn.setAttribute('aria-label','Убрать '+title(row));btn.onclick=()=>$('button',row).click();return btn}));
 $('#reset').hidden=!selected.length;
 $('#difference').textContent=selected.length===2?'Разница '+Math.abs(+selected[0].dataset.price-Number(selected[1].dataset.price)).toLocaleString('ru-RU')+' ₽':(selected.length?'Выберите ещё одно устройство':'Добавьте устройство кнопкой справа');
 message(selected.length?'Здравствуйте! Подскажите сегодняшнюю цену и наличие.\n'+selected.map(title).join('\n')+'\nМожно ли забрать в магазине?':'Здравствуйте! Подскажите, где посмотреть актуальные цены и наличие техники?')
 }
 function filter(b){selectChoice(b.parentNode,b);rows.forEach(r=>r.hidden=r.dataset.kind!==b.dataset.kind)}
 rows.forEach(r=>$('button',r).onclick=()=>{if(selected.includes(r))selected=selected.filter(x=>x!==r);else{if(selected.length===2)selected.shift();selected.push(r)}show()});
 $$('.choices button').forEach(b=>b.onclick=()=>filter(b));
 $('#reset').onclick=()=>{selected=[];show()};
 filter($$('.choices button').find(b=>b.dataset.kind===params.get('kind'))||$('.choices button'));show()
}
