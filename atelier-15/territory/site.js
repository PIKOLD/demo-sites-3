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


const groups=[['580-4','580-2','580-3','580-5'],['586-1','586-3','586-4'],['575-2','575-3','575-4'],['574-1']],usual=$('#usual')
function update(k){
 let {tone,layer,model:m,wide,send,toe}=state,u=Number(usual?.value)
 if(stage){
 if(k==='tone')swap($('.fluff img'),'t'+groups[0][tone],all('[data-opt=tone] button')[tone].innerText)
 if(k==='tone'||k==='layer')paint()
 $('#hint').textContent=u<47?'Ориентир для чуней — '+(u+1)+' размер.':'48 выходит за ряд 36–47. Спросите о других вариантах.'
 $('.measure .btn').href='size.html?u='+u+'&p='+(u<41?0:1)
 }
 if(usual){$('#less').disabled=u===35;$('#more').disabled=u===47}
 all('.price,.product,.info').forEach((el)=>{let sel='.'+el.className;el.hidden=all(sel).indexOf(el)!==m})
 if($('.shop')){
 swap(all('.product img')[m],'t'+groups[m][state['photo'+m]||0],all('.info h2')[m].textContent)
 $('.shop .btn').href='size.html?p='+m
 }
 if(!$('.sizer'))return
 $('#toe').hidden=m!==2
 const name=['чуни со светлым мехом','шоколадные чуни','тапочки с помпоном '+(toe?'с открытым':'с закрытым')+' носком','тапочки с каракулем'][m]
 const unknown=wide&&m>=2
 let x=u+(m===2&&toe?0:m===3?1.5:1),end=Math.ceil(x),min=[36,42,36,41][m],max=[41,47,41,47][m],good=end>=min&&end<=max
 let approx=m===3?x.toLocaleString('ru-RU')+'–'+end:x
 let why=m===3?'Прибавка для закрытого носка — от 1,5 до 2 размеров. Уточните посадку и доступные размеры.':m===2&&toe?'Открытый носок — размер в размер.':m===2?'Для закрытого носка прибавьте один размер.':'Для чуней прибавьте один размер. Модель подходит и при высоком подъёме.'
 if(unknown){why='Для этой модели продавец указал прибавку только для обычной полноты. Спросите о посадке или рассмотрите чуни.'}
 else if(!good)why+=' Ориентир '+approx+' выходит за диапазон '+min+'–'+max+'.'
 $('#result').textContent=unknown?'Уточните посадку':good?'Размер '+approx:'Вне ряда'
 $('#why').textContent=why
 swap($('.result img'),'t'+groups[m][0],name)
 let next=u<41?0:1
 $('#switch').hidden=(!unknown&&good)||u===47||m===next
 $('#switch').textContent='Проверить чуни '+(next?'42–47':'36–41')
 $('#switch').href='size.html?p='+next+'&u='+u
 $('#switch').onclick=e=>{e.preventDefault();choose('model',next);update()}
 let hint=unknown||!good?'Какую пару можно подобрать?':'Подойдёт ли размер '+approx+'?'
 request('Здравствуйте! Интересуют '+name+'. Обычно ношу '+u+', '+(wide?'полная нога или высокий подъём':'обычная полнота')+'. '+hint+' Подскажите наличие и актуальную цену. Получение — '+['самовывоз в Анапе','СДЭК','Почта России'][send]+'.','79298306530')
}
if(usual){
 let u=Number(param.get('u'));if(u>=35&&u<=47&&Number.isInteger(u))usual.value=u
 usual.onchange=()=>update('size')
 $('#less').onclick=()=>{usual.selectedIndex--;update('size')}
 $('#more').onclick=()=>{usual.selectedIndex++;update('size')}
}
if($('.shop,.sizer'))choose('model',[1,2,3].includes(+param.get('p'))?+param.get('p'):0)
update()
