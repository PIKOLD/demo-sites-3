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


function update(k){
 const {cover,look,crown,pattern,wicket,group}=state
 if(k==='look')swap($('.details img'),['t154-3','t154-6','t154-1'][look],all('.details button')[look].textContent)
 if($('.station')){
 let w=+$('#width').value,h=+$('#height').value,angle=$('#open').value
 $('#owidth').textContent=w+' см';$('#oheight').textContent=h+' см';$('#oopen').textContent=angle+'°'
 $('#span').textContent=w+' см'+(wicket?' + калитка':'')
 request('Здравствуйте! Нужны распашные ворота. Проём примерно '+w+' см, высота '+h+' см'+(crown?' до дуги':'')+'. Верх '+(crown?'дугой':'прямой')+', '+['завитки','ромбы','прутья'][pattern]+'. '+(wicket?'Справа отдельная калитка.':'Без калитки.')+' Подскажите условия выезда на замер и расчёта с монтажом.')
 paint()
 }
 all('.plate').forEach((p,i)=>p.hidden=i!==group)
}
if($('.list'))choose('group',[1,2,3].includes(+param.get('p'))?+param.get('p'):0)
all('.plate button').forEach(el=>el.onclick=()=>{let p=el.closest('.plate');p.querySelector('.big img').src=el.querySelector('img').src;p.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b===el))})
let pending
all('input').forEach(e=>e.oninput=()=>{cancelAnimationFrame(pending);pending=requestAnimationFrame(()=>update())})
update()
