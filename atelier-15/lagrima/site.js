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


function update(key){
 const i=state.stone
 if(stage){$('#gem').textContent=all('.palette span')[i].textContent;$('.hero .btn').href='stones.html?s='+i;paint()}
 if($('.picker')){
 all('.spec').forEach((e,j)=>e.hidden=i!=j);all('.detail').forEach((e,j)=>e.hidden=i!=j)
 let stone=all('[data-opt=stone] button')[i].innerText
 request('Здравствуйте! Хочу заказать '+['кольцо','серьги','подвеску','брошь'][state.type]+'. '+(state.own?'У меня свой камень. В качестве примера мне нравится работа «'+stone+'».':'Интересует камень — '+stone.toLowerCase()+'. Нужна помощь с подбором.')+' Можно обсудить оправу, сроки и стоимость? '+all('.ref')[i].href)
 }
 if($('.timeline')&&key)$('#s'+state.step).scrollIntoView()
}
if($('.picker')){choose('stone',[0,1,2,3].includes(+param.get('s'))?+param.get('s'):0);choose('own',Number(param.get('own')==='1'))}
update()
all('.loupe img').forEach(el=>el.onpointermove=e=>{let b=el.parentNode.getBoundingClientRect();el.style.transformOrigin=(e.clientX-b.x)/b.width*100+'% '+(e.clientY-b.y)/b.height*100+'%'})
