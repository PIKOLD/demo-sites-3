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
 const controls=$('#opening'),flip=$('#flip');
 function apply(){
 if(!controls)return;
 const v=Object.fromEntries(new FormData(controls)),n=+v.n;
 if(+v.sash>=n){controls.elements.sash.value='0';v.sash='0'}
 Array.from(controls.elements.sash.options).forEach(o=>o.disabled=+o.value>=n);
 Object.assign(scene.dataset,v);$('#width').textContent=v.w+' см';$('#height').textContent=v.h+' см';
 const area=+v.w*v.h/10000;
 $('#square').textContent=area.toLocaleString('ru-RU',{maximumFractionDigits:3})+' м²';
 flip.hidden=v.sash==='-1';
 const data=controls.elements;
 message('Здравствуйте! Хочу уточнить стоимость остекления. Объект — '+v.place+'.\nПримерные размеры одного проёма — '+v.w+' × '+v.h+' см, секций — '+v.n+'. '+(v.sash==='-1'?'Без открывающихся створок.':'Открывается секция № '+(+v.sash+1)+' слева, вид изнутри.')+'\nЦвет рамы — '+(v.tone==='1'?'тёмный':'белый')+'. Профиль — '+v.profile+'.'+(data.finish.checked?' Нужна также отделка балкона.':'')+'\nМожно ли выполнить такую конструкцию и как договориться о замере?');refresh()
 }
 if(controls){
 const p=params.get('place');if(Array.from(controls.elements.place.options).some(o=>o.value===p))controls.elements.place.value=p;
 controls.oninput=apply;apply()
 }
 let goal=.97,anim;
 flip.onclick=()=>{
 const current=+(scene.dataset.open||.97),start=performance.now();goal=goal?0:.97;
 $('span',flip).textContent=goal?'Закрыть створку':'Открыть створку';cancelAnimationFrame(anim);
 function move(t){const f=reduce?1:Math.min(1,(t-start)/550);scene.dataset.open=String(current+(goal-current)*(.5-.5*Math.cos(f*Math.PI)));scene.dispatchEvent(new Event('pose'));if(f<1)anim=requestAnimationFrame(move)}
 move(start)
 }
}
$$('[data-watch]').forEach(b=>b.onclick=()=>{selectChoice(b.parentNode,b);$$('[data-case]').forEach(entry=>entry.hidden=b.dataset.watch!=='all'&&b.dataset.watch!==entry.dataset.case)});
if($('#deal')&&Date.now()>=Date.parse('2027-01-01T00:00:00+03:00'))$('#deal').textContent='Декабрьская акция 2026 года завершилась. Уточните условия нового заказа по телефону.';
