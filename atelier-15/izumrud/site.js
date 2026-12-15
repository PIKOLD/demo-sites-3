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
 if(stage){paint()
 if($('.foot'))$('.foot .btn').href='ring.html?g='+state.gold
 else request('Здравствуйте! Хочу обсудить кольцо с изумрудом. '+['Жёлтое','Белое','Красное'][state.gold]+' золото, '+(state.shape?'круглый':'восьмиугольный')+' камень, '+(state.halo?'гладкое обрамление':'дорожка камней по контуру')+'. Подскажите, какие есть варианты вставки, сроки и стоимость?')}
 if(k==='view')swap($('#sketch img'),'t177-'+(1+state.view),'Печатка, '+all('#sketch button')[state.view].innerText)
 if($('.book'))all('.folio').forEach((el,i)=>el.hidden=state.piece!==i)
}
if($('.design'))choose('gold',[1,2].includes(+param.get('g'))?+param.get('g'):0)
all('.weights button').forEach(el=>el.onclick=()=>{all('.weights button').forEach(n=>n.setAttribute('aria-pressed',el===n));swap($('.chain img'),'t211-'+el.dataset.ref,el.innerText)})
update()
