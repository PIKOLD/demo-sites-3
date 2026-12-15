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
 const values={metal:['жёлтое золото','белое золото','розовое золото'],stone:['синий','бесцветный','зелёный','красный'],shape:['круг','овал']};
 function update(){
 for(const row of $$('[data-pick]')){
 const k=row.dataset.pick,n=Number(scene.dataset[k]||0);
 selectChoice(row,$$('button',row)[n]);if($('#'+k))$('#'+k).textContent=values[k][n]
 }
 const qs=new URLSearchParams();
 Object.keys(values).forEach(k=>qs.set(k,scene.dataset[k]||'0'));
 if($('#sketch'))$('#sketch').href='ring.html?'+qs;
 if($('#band')){
 scene.dataset.width=$('#band').value;$('#gauge').textContent=scene.dataset.width.replace('.',',')+' мм';
 const s=scene.dataset;
 message('Здравствуйте, Владимир! Хочу обсудить кольцо и его 3D-модель.\nМеталл — '+values.metal[s.metal]+'. Цвет вставки — '+values.stone[s.stone]+', форма — '+values.shape[s.shape]+'.\nШирина ободка около '+$('#gauge').textContent+'. Размер — '+$('#size').value+'. Какие камни подойдут и сколько будет стоить изготовление?');
 }
 refresh()
 }
 for(let k in values){let p=params.get(k);scene.dataset[k]=p!==null&&/^\d$/.test(p)&&values[k][p]?p:'0'}
 $$('[data-pick]').forEach(row=>$$('button',row).forEach((btn,i)=>btn.onclick=()=>{scene.dataset[row.dataset.pick]=String(i);update()}));
 $$('select,input').forEach(b=>b.oninput=update);update();
}
$$('[data-jewel]').forEach(b=>b.onclick=()=>{const p=b.closest('article');message('Здравствуйте, Владимир! Интересует '+b.dataset.jewel+'. Пример в вашей галерее — '+$('.ref',p).href+'. Можно обсудить материалы, стоимость и сроки?');$('#result').scrollIntoView()});
if($('.gallery')){message('Здравствуйте, Владимир! Хочу обсудить индивидуальный заказ. Как начать работу над эскизом?')}
if($('[data-stone]')){
 const btn=$('[data-stone]'),pic=$('.royal img');let set=false;
 btn.onclick=()=>{set=!set;btn.setAttribute('aria-pressed',String(set));pic.src='img/j426-'+(set?'180':'120')+'.webp';pic.alt=set?'Танзанит в оправе из белого золота':'Мастер проверяет оправу перед установкой камня';btn.firstChild.nodeValue=set?'Показать оправу ':'Показать с камнем ';if(!reduce)pic.animate([{opacity:.65},{opacity:1}],{duration:500})}
}
