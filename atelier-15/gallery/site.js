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
if($('.atelier')){
 flag('[data-idx]',0)
 on('[data-idx]',(b,i)=>{
 flag('[data-idx]',i)
 changePic($('.painting img'),'t'+[7675,7667,7684][i]+'-1.jpg',b.textContent.slice(3))
 $('.painting').href=$('.album').href='album.html?car='+i
 })
}
if($('.desk')){
 let index=cars[+params.get('car')]?+params.get('car'):0
 if($('#exposure')){
 function shot(i){
 flag('.roll button',i)
 changePic($('#exposure img'),'t'+cars[index][6]+'-'+(i+1)+'.jpg',cars[index][0]+' · кадр '+(i+1))
 }
 function album(i){
 index=i;flag('[data-idx]',i)
 let [name,y,km,cc,power,cost,post,ref]=cars[i]
 $('.info h2').textContent=name
 $('#values').innerHTML=[['Год выпуска',y],['Пробег',km+' км'],['Бензин',cc+' л · '+power+' л.с.'],['Привод','Передний']].map(([label,x])=>'<div class="row">'+label+'<b>'+x+'</b></div>').join('')
 $('#terms').textContent=i===2?'В публикации о новом Eado указана доставка в Оренбург, Самару, Тюмень и Пермь. Условия для других городов нужно уточнить.':'Под заказ из Китая. В сумму входят документы и таможня РФ. Доставку от Владивостока до вашего города считают отдельно.'
 $('#original').innerHTML='<strong>'+rub(cost)+'</strong>'+ref
 $('.go').href='route.html?car='+i
 all('.roll img').forEach((e,j)=>{if(j===8){e.parentElement.hidden=i!==2;if(i!==2)return};e.src='t'+post+'-'+(j+1)+'.jpg';e.alt=name+' · кадр '+(j+1)})
 shot(0)
 }
 on('.roll button',(b,i)=>shot(i));on('[data-idx]',(b,i)=>album(i));album(index)
 }
 if($('#auto')){
 const auto=$('#auto'),city=$('#city'),rate=$('#rate input')
 auto.value=index
 city.value=cities[+params.get('city')]&&+params.get('city')<6?+params.get('city'):0
 function calculate(){
 let i=+auto.value,j=+city.value,[place,address,h,phone]=cities[j]||['Другой город России','','','+7 905 810-81-94']
 let [name,year,km,cc,hp,cost,post,ref]=cars[i]
 let mode=i!==2?'extra':j<5?'in':'unknown'
 $('.routeLine').innerHTML='<span>'+(i===2?'Changan Eado':'Владивосток')+'</span><i></i><span>'+(j===7?'Ваш город':place)+'</span>'
 $('#base').innerHTML='<h2>'+rub(cost)+'</h2>'+ref
 $('#rule').textContent=mode==='extra'?'Документы и таможня РФ входят в сумму. Путь от Владивостока оплачивается отдельно. Прибавьте известный тариф до вашего города.':mode==='in'?'В публикации указана цена с доставкой в выбранный город. Доплату в этом примере не прибавляем.':'Салон упоминает доставку по России, но ваш город в перечне с включённой доставкой не указан. Попросите полный расчёт.'
 $('#rate').hidden=mode!=='extra'
 const v=rate.valueAsNumber,valid=Number.isFinite(v)&&v>=0&&v<=1e7
 $('#sum').textContent=mode==='extra'?(valid?'С вашим тарифом · '+rub(cost+v):rate.value?'Проверьте сумму доставки':'Итог после уточнения тарифа'):mode==='in'?'По публикации · '+rub(cost):'Итог по запросу'
 $('#contact').innerHTML=(j===7?'Консультация':place+' · '+address)+'<br><a class="tel" href="tel:+'+phone.replace(/\D/g,'')+'">'+phone+'</a>'
 question('Здравствуйте! Интересует '+name+' '+year+' года из публикации №'+post+'. '+(j<6?'Город доставки — '+place+'. ':'')+'Можно получить актуальный расчёт с доставкой, условия гарантии и сроки?'+(mode==='extra'&&valid?' За доставку от Владивостока я закладываю '+rub(v)+'. Подойдёт ли такой бюджет?':''))
 }
 function select(){
 rate.value='';calculate()
 let c=cars[+auto.value]
 changePic($('.route img'),'t'+c[6]+'-1.jpg',c[0]);$('.album').href='album.html?car='+auto.value
 }
 auto.onchange=city.onchange=select;rate.oninput=calculate;select()
 }
}
