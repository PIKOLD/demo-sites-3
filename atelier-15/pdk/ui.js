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
if(scene){
 const model=$('#model'),names=['брус','бревно','газоблок'], types=['дом','баню'];
 for(const el of $$('[name]',model)){const p=params.get(el.name);if(p&&Array.from(el.options||[]).some(o=>o.value===p))el.value=p}
 function calculate(){
 const data=Object.fromEntries(new FormData(model)),w=+data.width,l=+data.length,f=+data.floors;
 Object.assign(scene.dataset,data);
 $('#area').textContent=String(w*l).replace('.',',');$('#perimeter').textContent=2*(w+l);$('#total').textContent=String(w*l*f).replace('.',',');$('#wd').textContent=String(w).replace('.',',')+' м';$('#ln').textContent=String(l).replace('.',',')+' м';$('#fig').textContent=String(w).replace('.',',')+' × '+String(l).replace('.',',')+' м';refresh();
 message('Здравствуйте! Планирую '+types[data.type]+' '+String(w).replace('.',',')+' × '+String(l).replace('.',',')+' м. Материал стен — '+names[data.material]+'. Этажей — '+f+'.\nПлощадь застройки по внешнему контуру — '+$('#area').textContent+' м², периметр — '+2*(w+l)+' м.\nРаботы — '+data.work.toLowerCase()+'. Какие данные об участке вам нужны, чтобы оценить сроки и стоимость?')
 }
 model.oninput=calculate;model.onreset=()=>setTimeout(calculate,0);calculate()
}
$$('[data-filter]').forEach(b=>b.onclick=()=>{selectChoice(b.parentElement,b);$$('article[data-key]').forEach(a=>a.hidden=b.dataset.filter!=='all'&&a.dataset.key!==b.dataset.filter)});

if($('#cases')&&!reduce){
 let pending=false;
 const drawProgress=()=>{const progress=Math.min(1,scrollY/Math.max(1,innerHeight));$('.phero').style.setProperty('--zoom',1+progress*.095);$('#cases').style.setProperty('--progress',Math.min(1,progress*1.5));pending=false};
 addEventListener('scroll',()=>{if(!pending){requestAnimationFrame(drawProgress);pending=true}},{passive:true});drawProgress()
}
