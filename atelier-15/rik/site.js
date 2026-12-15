const $=(s,e=document)=>e.querySelector(s),all=(s,e=document)=>Array.from(e.querySelectorAll(s)),on=(s,f)=>all(s).forEach((e,i)=>e.addEventListener('click',()=>f(e,i))),num=x=>Number(x).toLocaleString('ru-RU'),rub=x=>num(x)+' ₽',params=new URLSearchParams(location.search),reduced=matchMedia('(prefers-reduced-motion:reduce)').matches
function menu(open){$('header').classList.toggle('open',open);$('.burger').setAttribute('aria-expanded',open)}
on('.burger',()=>menu(!$('header').classList.contains('open')))
on('nav a,main',()=>menu(false))
addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)})
const dialog=$('dialog')
document.addEventListener('click',e=>{
 let t=e.target.closest('[data-full]')
 if(t){let im=$('img',dialog);im.src=t.dataset.full||$('img',t).src;im.alt=$('img',t)?.alt||'Фото из публикации';dialog.showModal()}
 if(e.target.closest('dialog'))dialog.close()
})
function question(text){
 $('#q').textContent=text;$('#status').textContent=''
 if($('#draft'))$('#draft').href='https://t.me/'+$('#draft').dataset.chat+'?text='+encodeURIComponent(text)
}
on('#copy',async()=>{try{await navigator.clipboard.writeText($('#q').textContent);$('#status').textContent='Текст скопирован'}catch{let s=getSelection();s.selectAllChildren($('#q'));$('#status').textContent='Текст выделен. Выберите «Копировать».'}})
function flag(s,n){all(s).forEach((x,i)=>x.setAttribute('aria-pressed',i===n))}
function changePic(el,src,alt){el.src=src;el.alt=alt;if(!reduced)el.animate({opacity:[.45,1]},350)}
const motion=all('[data-move]')
if(motion.length&&!reduced){
 let queued=false
 function paint(){queued=false;for(const e of motion){let r=e.getBoundingClientRect();if(r.top<innerHeight&&r.bottom>0)e.style.setProperty('--travel',(innerHeight*.5-r.top-r.height*.5)/(innerHeight+r.height))}}
 paint();addEventListener('scroll',()=>{if(!queued){queued=true;requestAnimationFrame(paint)}},{passive:true})
}
const stage=$('.model')
if(stage){let watch=new IntersectionObserver(entries=>{if(entries[0].isIntersecting){watch.disconnect();import('./model.js').catch(()=>stage.removeAttribute('tabindex'))}},{rootMargin:'450px'});watch.observe(stage)}


const swipable=$('#big')||$('#exposure')||$('.hd .wall')
if(swipable){
 const thumbs=$('#big')?'#photos':$('#exposure')?'.roll':'.film'
 function turn(delta){let buttons=all(thumbs+' button:not([hidden])');let index=buttons.findIndex(e=>e.getAttribute('aria-pressed')==='true');buttons[(index+delta+buttons.length)%buttons.length].click()}
 let startX,startY,slid=false
 swipable.addEventListener('touchstart',e=>{startX=e.touches[0].clientX;startY=e.touches[0].clientY;slid=false},{passive:true})
 swipable.addEventListener('touchend',e=>{let dx=e.changedTouches[0].clientX-startX,dy=e.changedTouches[0].clientY-startY;if(Math.abs(dx)>42&&Math.abs(dx)>Math.abs(dy)*1.5){slid=true;turn(dx<0?1:-1);setTimeout(()=>slid=false,320)}},{passive:true})
 swipable.addEventListener('click',e=>{if(slid)e.stopPropagation()})
 swipable.addEventListener('keydown',e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();turn(e.key==='ArrowLeft'?-1:1)}})
}
on('[data-pov]',(b,i)=>{flag('[data-pov]',i);changePic($('.cabin img'),'t12843-'+b.dataset.pov+'.jpg','Toyota RAV4 · '+b.textContent)})
if($('#big')){
 let c=cars[+params.get('car')]?+params.get('car'):0,n=+params.get('zone')||0
 function askCar(){
 let items=all('.checks :checked').map(e=>e.value)
 question('Здравствуйте! Интересует '+cars[c][0]+' '+cars[c][1]+' года из объявления №'+cars[c][4]+'. Есть ли этот автомобиль или похожий? Какая сейчас цена?'+(items.length?' Хочу уточнить '+items.join(', ')+'.':''))
 }
 function frame(i){
 const zones=cars[c][6];n=(i+zones.length)%zones.length||0;const [txt,k]=zones[n]
 changePic($('#big img'),'t'+cars[c][4]+'-'+k+'.jpg',txt+' · '+cars[c][0])
 $('#zone').textContent=txt+' · '+(n+1)+' / '+zones.length;flag('#photos button',n)
 }
 function show(j){
 c=j;flag('[data-car]',c)
 let [m,y,km,hp,p,desc,zones,source]=cars[c]
 $('#title').textContent=m;$('#spec').textContent=y+' год · '+km+' км · '+hp+' · МКПП';$('#info').textContent=desc
 $('#price').innerHTML='<b>'+(c===1?'Архивная цена 425 000 ₽':'В публикации нет цены')+'</b>'+source
 $('#photos').innerHTML=zones.map(([label,k])=>'<button aria-label="'+label+'"><img alt="" src="t'+p+'-'+k+'.jpg"></button>').join('')
 on('#photos button',(b,i)=>frame(i));frame(n);askCar()
 }
 on('[data-car]',(b,i)=>{n=0;show(i)})
 on('#next',()=>frame(n+1));on('#prev',()=>frame(n-1));on('.checks input',askCar);show(c)
}
if($('#amount')){
 function balance(){
 let val=$('#estimate').valueAsNumber
 $('.ask').hidden=!(val>=0&&val<=1e8)
 if($('.ask').hidden){$('#balance').textContent='Введите сумму от 0 до 100 млн ₽';return}
 $('#amount').value=val
 let d=425000-val
 $('#balance').textContent=d<0?'Выше архивной цены на '+rub(-d):'Доплата по примеру · '+rub(d)
 question('Здравствуйте! Планирую обмен на Chevrolet Niva или похожую машину. Моя оценка своего автомобиля — '+rub(val)+'. Что нужно для осмотра и какие варианты есть сейчас?')
 }
 $('#estimate').oninput=balance;$('#amount').oninput=e=>{$('#estimate').value=e.target.value;balance()};balance()
}
