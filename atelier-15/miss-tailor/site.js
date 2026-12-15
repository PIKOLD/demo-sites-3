const $=s=>document.querySelector(s),all=s=>Array.from(document.querySelectorAll(s)),state={},menu=$('.menu'),reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
function toggle(open){$('header').classList.toggle('open',open);menu.setAttribute('aria-expanded',open)}
menu.onclick=()=>toggle(menu.getAttribute('aria-expanded')!='true')
document.addEventListener('click',e=>{if(!e.target.closest('.menu'))toggle(false)})
document.addEventListener('keydown',e=>{if(e.key==='Escape')toggle(false)})
function choose(key,i){
 const box=$('[data-opt="'+key+'"]'); if(!box)return
 state[key]=+i;box.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.i===+i))
}
all('[data-opt]').forEach(o=>{let key=o.dataset.opt;state[key]=+o.querySelector('[aria-pressed=true]').dataset.i;o.onclick=e=>{let b=e.target.closest('button');if(!b)return;choose(key,b.dataset.i);update(key)}})
function request(t,wa){$('#request').textContent=t;if($('#wa'))$('#wa').href='https://wa.me/'+wa+'?text='+encodeURIComponent(t);$('#status').textContent='Текст остаётся у вас до отправки.'}
if($('#copy'))$('#copy').onclick=async()=>{try{await navigator.clipboard.writeText($('#request').innerText);$('#status').textContent='Запрос скопирован. Вставьте его в сообщение мастеру.'}catch{getSelection().selectAllChildren($('#request'));$('#status').textContent='Текст выделен. Выберите «Копировать».'}}
const param=new URLSearchParams(location.search),stage=$('.stage');
function swap(el,id,alt){if(el.src.endsWith('/'+id+'.webp'))return;el.src='img/'+id+'.webp';el.alt=alt;if(!reduced)el.animate([{opacity:.45},{opacity:1}],{duration:360})}
function paint(){if(window.rebuild)window.rebuild()}
if(stage)new IntersectionObserver(([e],obs)=>{if(e.isIntersecting){obs.disconnect();import('./object.js').catch(()=>{})}},{rootMargin:'450px'}).observe(stage)


let back=false
function reverse(v){back=v;window.flip?.(back);$('.reverse').lastChild.textContent=back?' Вид спереди':' Вид сзади'}
if($('.reverse'))$('.reverse').onclick=()=>reverse(!back)
function update(k){
 const {piece,problem,len,vent,band,fabric,zoom}=state
 if($('.fix')){
 swap($('.fix img'),['t55-1','t46-3','t65-1','t66-2'][piece],'Одежда ателье')
 $('#advice').textContent=[
 ['Покажите пояс спереди и сбоку. Отметьте, встаёт ли он на место, когда вы садитесь.','Отметьте, где натягивается ткань при движении рук и на месте ли линия талии.','Наденьте привычный верх под жакет. Покажите линию плеча и спинку, когда сводите руки.','Сравните посадку стоя и сидя. Покажите складки под поясом и линию бокового шва.'][piece],
 piece===2?'Примерьте жакет с рубашкой. Покажите, где должен заканчиваться рукав относительно манжеты.':'Возьмите обувь, с которой будете носить вещь. Покажите желаемый край и сфотографируйте низ с изнанки.',
 'Сделайте снимок застёжки целиком и вблизи. Уточните, что именно заедает или расходится.',
 'Сфотографируйте место с лица и с изнанки при дневном свете. Положите рядом линейку для масштаба.'
 ][problem]
 request('Здравствуйте! Хочу принести '+['юбку','платье','жакет','брюки'][piece]+' в ателье. '+['Нужна подгонка по фигуре.','Хочу изменить длину'+(piece===2?' рукава':'')+'.','Есть проблема с застёжкой.','На ткани есть повреждение.'][problem]+' Можно ли показать вещь мастеру и уточнить стоимость?','79819165462')
 }
 if(stage){
 paint();if(k==='vent')reverse(true)
 request('Здравствуйте! Хочу сшить юбку-карандаш. Длина — '+['короткая','до колена','ниже колена'][len]+', '+['талия с поясом','высокая талия','без пояса'][band]+', сзади '+(vent?'разрез':'шлица')+'. Цвет — '+['графитовый','вишнёвый','персиковый'][fabric]+'. Можно обсудить ткань, сроки и стоимость пошива?','79819165462')
 }
 if(k==='zoom')swap($('#looks img'),'t46-'+[1,5,4,6][zoom],all('#looks button')[zoom].innerText)
}
update()
