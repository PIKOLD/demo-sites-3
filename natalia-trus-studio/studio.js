const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)]
const cash=n=>n.toLocaleString('ru-RU')+' ₽', categories=catalog.categories, get=id=>categories.find(c=>c.id===id)
const tg=text=>'https://t.me/trusnatalya?text='+encodeURIComponent('Наталья, здравствуйте! '+text)
const maps='https://yandex.ru/maps/-/CHQCB4YG', yc='https://n1303685.yclients.ru/'
const link=(url,t,cls='btn')=>`<a class="${cls}" href="${url}" ${url.startsWith('#')?'':'target="_blank" rel="noopener"'}>${t}<span aria-hidden="true">↗</span></a>`
const photo=(n,alt='Наталья Трус')=>`<img loading="lazy" src="assets/photo/${n+(n.startsWith('natalya-')?'.webp':'.jpg')}" alt="${alt}">`
const label=t=>`<div class="label">${t}</div>`
const title=(a,b)=>`<h2>${a} <em>${b}</em></h2>`
const row=(...buttons)=>'<div class="buttons">'+buttons.join('')+'</div>'
const ask=t=>link(tg(t),'Написать Наталье','line')
const book=()=>link(yc,'Записаться онлайн')
const selectBtn='<button class="btn outline" data-quiz>Подобрать услугу <span>→</span></button>'
const arrows=name=>`<div class="controls"><button class="round" aria-label="Назад" data-turn="${name}" data-dir="-1">←</button><button class="round" aria-label="Вперёд" data-turn="${name}" data-dir="1">→</button></div>`
const method='Я работаю по запатентованной методике «5 сеансов» и вхожу в базу мастеров, которые ею владеют. Название методики не гарантирует конкретный результат за пять визитов.'
const groups=[
 ['Лазерная эпиляция','laser5 laser-classic','Классическая эпиляция и метод «5 сеансов» на диодном лазере ENIGMA. Можно начать с бесплатной тестовой зоны 10 × 10 см.'],
 ['Косметология','cosmo morpheus','Уход за лицом, чистки, пилинги и аппаратные процедуры. Если вас беспокоят рубцы, шрамы или растяжки, начните с консультации.'],
 ['Депиляция воском','wax-w wax-m wax-warm','Полимерный и тёплый воск для лица и тела. Женский и мужской прайс, стоимость по зонам.'],
 ['Удаление тату и ПМ','tattoo','Отдельные варианты для бровей, век, губ и татуировок. Если сомневаетесь в размере, уточните его у Натальи до визита.']]
const info={laser5:method,'laser-classic':'Выберите зону для обработки на аппарате ENIGMA. Если не знаете, какой метод выбрать, обсудите с Натальей свой предыдущий опыт и желаемый результат.',morpheus:'Перед записью на Morpheus 8 обсудите со специалистом ваши цели, ограничения и время на восстановление.',body:'Стоимость и продолжительность зависят от зоны и выбранной процедуры.',school:'Для начинающих есть базовый курс по восковой депиляции. Для практикующих мастеров — занятия по скоростным техникам.',brows:'Уточните доступность и время услуги в расписании.'}
const hero=()=>`<section class="hero">
<div class="portraits">${['natalya-1','natalya-2','natalya-5'].map((n,i)=>`<img class="${i?'':'visible'}" src="assets/photo/${n}.webp" alt="Наталья Трус" fetchpriority="${i?'low':'high'}">`).join('')}</div>
<svg class="orbit" viewBox="0 0 800 800" aria-hidden="true"><ellipse cx="400" cy="400" rx="354" ry="345" fill="none" stroke="currentColor" stroke-width="1"/><path fill="currentColor" d="M97 580q0 24 24 24-24 0-24 24 0-24-24-24 24 0 24-24M675 164q0 20 20 20-20 0-20 20 0-20-20-20 20 0 20-20"/></svg>
<div class="wrap intro"><div class="copy">${label('Долгопрудный · Первомайская, 17')}
<h1>Лазерная <br>эпиляция<br><em>и косметология</em></h1>
<p>Я Наталья Трус. Уже 6 лет помогаю ухаживать за кожей. Принимаю лично, от первой консультации до последнего сеанса.</p>
${row(link(yc,'Записаться онлайн','btn light'),selectBtn)}</div>
<button class="bonus" data-offer>Первая тестовая зона · 0 ₽ <span>↗</span></button><div class="bottom"><a class="rating" href="${maps}" target="_blank" rel="noopener"><b>5,0</b><div><span>★★★★★</span><small>56 отзывов на Яндекс Картах ↗</small></div></a><div class="pager"><span id="counter">01 / 03</span>${arrows('hero')}</div></div></div></section>`
const covers=[
 ['laser-classic',6,'Лазерная эпиляция'],['laser5',4,'Метод «5 сеансов»'],['wax-w',1,'Депиляция воском'],
 ['cosmo',2,'Уход за лицом'],['morpheus',3,'Morpheus 8'],['tattoo',5,'Удаление тату и ПМ']
]
const seal=id=>`<div class="seal">${photo('cover-'+covers.find(([k])=>k===id||k==='wax-w'&&id.startsWith('wax-'))[1],'')}</div>`
function services(){return `<section class="wrap pad">${label('Услуги студии')}<div class="head">${title('Выберите','направление')}${link('#/tseny','Все цены','line')}</div>
<div class="seals">${covers.map(([id,,name])=>`<a href="#/uslugi/${id}">${seal(id)}<strong>${name} <span aria-hidden="true">↗</span></strong></a>`).join('')}</div>
<div class="more">${[['wax-m','Мужская депиляция'],['body','Коррекция фигуры'],['brows','Брови'],['school','Обучение']].map(([id,t])=>link('#/uslugi/'+id,t,'line')).join('')}</div></section>`}
function bio(){return `<section class="wrap split pad"><div class="photo">${photo('natalya-4')}</div><div>${label('Наталья Трус · Основатель студии')}${title('Красота начинается','с доверия')}
<p>Я специалист по лазерной эпиляции и эстетической косметологии. Для меня важно, чтобы вы чувствовали себя комфортно и понимали, зачем нужна каждая процедура.</p>
<blockquote>«Я не сторонник пустых обещаний и навязывания процедур. Для меня важно подобрать решение, которое подходит именно вам».</blockquote>
<p>Помогу выбрать способ удаления волос, обсудить проблему вросших волос, уход за кожей или удаление татуировки и перманентного макияжа.</p>
${row(ask('Хочу познакомиться и задать вопрос до визита.'),location.hash.includes('o-studii')?'':link('#/o-studii','Обо мне','line'))}</div></section>`}
function offer(){return `<section class="silk"><div class="ripple" aria-hidden="true"></div><div class="wrap">${label('Первое знакомство')}<h2>Тестовая зона <em>за 0 ₽</em></h2><p>Попробуйте лазерную эпиляцию на участке 10 × 10 см. В расписании на знакомство отведено 15 минут.</p>${row(link(tg('Хочу записаться на бесплатную тестовую зону 10 × 10 см. Подскажите свободное время.'),'Хочу попробовать','btn light'),link('#/uslugi/laser5','Метод «5 сеансов»','line'))}</div></section>`}
function voices(){return `<section class="wrap pad voices">${label('Отзывы · Яндекс Карты')}<div class="head">${title('Слова','клиентов')}${arrows('review')}</div><div id="reviews"></div>${row(link(maps,'Все отзывы на карте','line'),location.hash.includes('rezultaty')?'':link('#/rezultaty','Посмотреть результат','line'))}</section>`}
const contacts=()=>`<section class="wrap pad split contacts"><div>${label('Контакты')}${title('Долгопрудный,','Первомайская, 17')}<p>Пн–Пт с 09:00 до 22:00<br>В выходные по предварительной записи.</p><a class="phone" href="tel:+79671252508">+7 967 125-25-08</a>${row(book(),link(maps,'На карте','line'),link(tg('У меня вопрос о визите.'),'Telegram','line'))}</div><div class="photo">${photo('room','Кабинет на Первомайской')}</div></section>`
function giftCard(){return `<div class="card" id="card"><div class="front"><div class="foil">NATALIA TRUS <small>STUDIO</small></div><div><em id="forName">Для вас</em><strong id="nominal">5 000 ₽</strong></div><small>Подарочный сертификат</small></div><div class="reverse"><small>NATALIA TRUS STUDIO</small><em id="cardWish">С заботой о вас</em></div></div>`}
const gift=edit=>`<section class="gift"><div class="wrap split pad"><div class="stage">${giftCard()}${edit?'<button class="flip" type="button">Показать пожелание ↻</button>':''}</div><div>${label('Электронный сертификат')}${title('Время','для себя')}<p>Вы выбираете сумму и добавляете пожелание. Получатель сам решит, на какую процедуру прийти.</p>
${edit?`<form id="giftForm"><label>Номинал, ₽<input id="sum" type="number" min="1" max="999999" required value="5000"></label><div class="chips">${[3000,5000,10000].map(n=>'<button type="button" data-money="'+n+'">'+cash(n)+'</button>').join('')}</div><label>Для кого<input id="person" maxlength="30" placeholder="Например, для Анны"></label><label>Пожелание<textarea id="wish" maxlength="250" placeholder="Напишите несколько слов"></textarea></label><button class="btn">Оформить в Telegram ↗</button><p class="note">Откроется черновик сообщения. Отправьте его Наталье, чтобы согласовать оплату и получение сертификата. На экране — предварительный макет.</p></form>`:link('#/sertifikat','Создать сертификат')}</div></div></section>`
const faq=()=>`<section class="wrap pad faq">${title('До','визита')}${[['Как выбрать процедуру?','Начните с подбора по цели. Если останутся вопросы, напишите мне в Telegram до записи.'],['Вы сами проводите процедуры?','Да, я принимаю лично в кабинете на Первомайской, 17.'],['Как подготовиться?','Подготовка зависит от процедуры. Уточните рекомендации и противопоказания у меня до визита.'],['Как оплатить визит?','В кабинете принимаю наличные. Стоимость выбранных услуг можно заранее рассчитать в прайсе.'],['Как изменить запись?','Откройте свою запись в YCLIENTS или напишите мне в Telegram, указав дату и время.']].map(([q,a])=>'<details><summary>'+q+'</summary><p>'+a+'</p></details>').join('')}${row(selectBtn,ask('Есть вопрос перед визитом.'))}</section>`

const basket=new Set(), settings={first:false,men:false,morning:false}
const entries=categories.flatMap(c=>c.items.map((item,i)=>({...item,c,key:c.id+':'+i})))
function price(item){
 const c=item.c
 const promo=settings.first&&c.promoFirst&&!item.noPromo?c.promoFirst:settings.morning&&c.note.includes('12:00') ? 0.1 : 0
 const rate=(1-promo)*(settings.men&&c.menPlus?1+c.menPlus:1)
 return [item.p,item.max||item.p].map(n=>Math.round(n*rate))
}
function money([a,b]){return a===b?cash(a):cash(a).slice(0,-2)+'–'+cash(b)}
const options=[['first','Первый визит'],['morning','До 12:00'],['men','Мужской лазер']]
function prices(id){
 const c=get(id), group=groups.find(g=>g[1].split(' ').includes(id))
 const ids=c?group?group[1].split(' '):[id]:categories.map(c=>c.id)
 return `<section class="wrap pad prices">${label(c?'Услуги / '+c.short:'Стоимость и длительность')}
 ${c?`<div class="detail"><div><h1>${c.title}</h1><p>${info[id]||group?.[2]||''}</p>${row(book(),ask('Подскажите подробнее об услуге «'+c.title+'».'))}</div>${group?seal(id):photo(id==='school'?'natalya-3':'founder')}</div>`:'<h1>Услуги <em>и цены</em></h1>'}
 <div class="pricegrid"><div><input id="search" type="search" aria-label="Поиск по услугам" placeholder="Найти услугу или зону">
 <div class="chips filters">${ids.map(k=>`<button data-filter="${k}" class="${k===id?'on':''}">${get(k).short}</button>`).join('')}${c?'<a href="#/tseny">Весь прайс ↗</a>':''}</div>
 <div class="checks">${options.map(([k,t])=>`<label><input type="checkbox" data-opt="${k}" ${settings[k]?'checked':''}> ${t}</label>`).join('')}</div><div id="list"></div></div>
 <aside id="total"></aside><button id="jump" class="btn" hidden></button></div></section>`
}
function setupPrices(id){
 const observer=new IntersectionObserver(([entry])=>entry.target.classList.toggle('inview',entry.isIntersecting))
 observer.observe($('#total'))
 window.addEventListener('hashchange',()=>observer.disconnect(),{once:true})
 let filter=id||'laser5'
 const render=()=>{
 const q=$('#search').value.trim().toLowerCase()
 const show=entries.filter(i=>q?(i.n+' '+i.c.title).toLowerCase().includes(q):i.c.id===filter)
 $('#list').innerHTML=categories.map(c=>{
 const items=show.filter(i=>i.c===c)
 return items.length?`<h3>${c.title}</h3><p class="note">${c.note}</p>`+items.map(i=>`<button class="service" data-add="${i.key}" aria-pressed="${basket.has(i.key)}"><span>${i.n}<small>${i.d}</small></span><b>${i.label||money(price(i))}</b><i>${basket.has(i.key)?'✓':'+'}</i></button>`).join(''):''
 }).join('')||'<p>Совпадений нет. Попробуйте название зоны или другую услугу.</p>'
 all('[data-filter]').forEach(b=>b.classList.toggle('on',!q&&b.dataset.filter===filter))
 const chosen=entries.filter(i=>basket.has(i.key))
 const total=money(chosen.reduce((s,i)=>price(i).map((v,j)=>v+s[j]),[0,0]))
 $('#jump').hidden=!chosen.length
 $('#jump').textContent='Мой визит · '+chosen.length+'  /  '+total+'  ↓'
 $('#jump').onclick=()=>$('#total').scrollIntoView({block:'center'})
 const msg='Хочу обсудить запись. '+chosen.map(i=>i.c.short+' — '+i.n+' ('+(i.label||money(price(i)))+')').join(', ')+'. '+options.filter(([k])=>settings[k]).map(x=>x[1]).join(', ')+'. Ориентировочно '+total+'. Подскажите, пожалуйста, точную стоимость и время.'
 $('#total').innerHTML=label('Мой визит')+(chosen.length?chosen.map(i=>`<button class="remove" data-add="${i.key}" aria-label="Убрать ${i.n}">${i.c.short} · ${i.n}<span>×</span></button>`).join('')+`<h3>Итого ≈ ${total}</h3><p class="note">Предварительный расчёт. Условия скидок и совместимость процедур уточните у Натальи.</p>${link(tg(msg),'Отправить подбор','btn light')}`:'<p>Добавляйте услуги кнопкой «+», чтобы рассчитать стоимость визита.</p>')+link(yc,'Выбрать время','line')+'<small>В YCLIENTS услуги нужно выбрать заново.</small>'
 }
 $('#search').oninput=render
 $('.pricegrid').onchange=e=>{if(e.target.dataset.opt){settings[e.target.dataset.opt]=e.target.checked;render()}}
 $('.pricegrid').onclick=e=>{
 const b=e.target.closest('button');if(!b)return
 const {filter:f,add:k}=b.dataset
 if(f&&id&&f!==id){location.hash='#/uslugi/'+f;return}
 if(f){filter=f;$('#search').value=''}
 if(k){basket.has(k)?basket.delete(k):basket.add(k)}
 render()
 if(k)$(`[data-add="${k}"]`)?.focus({preventScroll:true})
 }
 render()
}
const quiz=[
 ['Что вас интересует?',['Удаление волос','Уход за кожей','Удаление тату или перманента','Коррекция фигуры','Обучение']],
 ['Что хотите попробовать?',['Лазерную эпиляцию','Воск','Начать с тестовой зоны']],
 ['Что хотите обсудить?',['Уходы и чистки','Morpheus 8','Рубцы, шрамы или растяжки']]
]
function choose(step=0){
 const [q,answers]=quiz[step]
 $('#inside').innerHTML=label('Подбор услуги')+'<h3>'+q+'</h3>'+answers.map((a,i)=>`<button class="choice" data-answer="${step}:${i}">${a}<span>→</span></button>`).join('')+(step?'<button class="line" data-quiz>← В начало</button>':'')
 if(!$('#modal').open)$('#modal').showModal()
}
function answer(key){
 const [step,i]=key.split(':').map(Number)
 if(!step&&i<2)return choose(i+1)
 const id=[[null,null,'tattoo','body','school'],['laser-classic','wax-w','laser5'],['cosmo','morpheus','cosmo']][step][i]
 const message=quiz[step][1][i]
 $('#inside').innerHTML=label('С чего начать')+'<h3>'+(key==='1:2'?'Тестовая зона 10 × 10 см · 0 ₽':key==='2:2'?'Консультация Натальи':get(id).title)+'</h3><p>'+get(id).note+'</p>'+row(link('#/uslugi/'+id,'Посмотреть цены'),ask('Меня интересует «'+message+'». Помогите выбрать процедуру.'))+'<button class="line" data-quiz>Пройти ещё раз</button>'
}
function setupGift(){
 const f=$('#giftForm'),sum=$('#sum'),who=$('#person')
 $('.flip').onclick=()=>{const reverse=$('#card').classList.toggle('turned');$('.flip').textContent=reverse?'Показать номинал ↻':'Показать пожелание ↻'}
 f.oninput=()=>{$('#cardWish').textContent=$('#wish').value||'С заботой о вас';$('#nominal').textContent=sum.validity.valid?cash(+sum.value):'—';$('#forName').textContent=who.value.trim()||'Для вас'}
 all('[data-money]').forEach(b=>b.onclick=()=>{sum.value=b.dataset.money;f.oninput()})
 f.onsubmit=e=>{e.preventDefault();location.href=tg('Хочу заказать электронный сертификат на '+cash(+sum.value)+'. '+(who.value?'Получатель: '+who.value+'. ':'')+$('#wish').value)}
}
let slide=0,review=0
function turn(kind,dir){
 if(kind==='hero'){
 slide=(slide+dir+3)%3
 all('.portraits img').forEach((el,i)=>el.classList.toggle('visible',slide===i))
 $('#counter').textContent='0'+(slide+1)+' / 03'
 }else{
 const r=catalog.reviews;review=(review+dir+r.length)%r.length
 $('#reviews').innerHTML=[0,1,2].map(i=>{const v=r[(review+i)%r.length];return `<article><span>★★★★★</span><p>«${v.text}»</p><strong>${v.who}</strong><small>${v.date}</small></article>`}).join('')
 }
}
function menu(on){$('header').classList.toggle('open',on);$('#menu').setAttribute('aria-expanded',on)}
document.onclick=e=>{
 const b=e.target.closest('button,a')
 if(e.target===$('#modal'))$('#modal').close()
 if(!b)return
 const d=b.dataset
 if(b.id==='menu')return menu(!$('header').classList.contains('open'))
 if(b.matches('a')){menu(false);$('#modal').close();if(b.hash&&b.hash===location.hash)scrollTo(0,0)}
 if(b.matches('.close'))$('#modal').close()
 if(b.id==='up')scrollTo({top:0,behavior:'smooth'})
 if('offer' in d){
 $('#inside').innerHTML=label('Знакомство со студией')+'<h3>Тестовая зона 10 × 10 см бесплатно</h3><p>15 минут для знакомства с лазерной эпиляцией. Выберите время в расписании или отправьте готовый запрос Наталье.</p>'+row(link(tg('Хотела бы попробовать бесплатную тестовую зону 10 × 10 см. Когда можно прийти?'),'Запросить в Telegram'),link(yc,'Расписание','line'))
 $('#modal').showModal()
 }
 if(d.turn)turn(d.turn,+d.dir)
 if('quiz'in d)choose()
 if(d.answer)answer(d.answer)
}
document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)})
const aliases={'lazernaya-epilyaciya':'laser5','morpheus-8':'morpheus','lastik-m-pro':'tattoo','depilyaciya-vosk':'wax-w'}
const work=()=>`<section class="wrap split pad"><div class="photo proof">${photo('proof-chin','Фотографии до и после процедуры')}</div><div>${label('Пример работы')}${title('Лазерная','эпиляция')}<p>Два кадра с интервалом в 16 дней после первого визита. Результат индивидуален.</p><p>${method}</p>${link('#/uslugi/laser5','Зоны и цены')}</div></section>`
const hygiene=()=>`<section class="wrap pad">${label('Кабинет')}${title('Внимание','к деталям')}<div class="gallery">${[['room-2','Кабинет студии'],['enigma','Лазер ENIGMA'],['steril-pouch','Упаковка инструментов']].map(([n,t])=>'<figure>'+photo(n,t)+'<figcaption>'+t+'</figcaption></figure>').join('')}</div></section>`
function route(){
 slide=0
 menu(false);$('#modal').close()
 const [r,slug]=location.hash.replace(/^#\/?/,'').split('/')
 const id=aliases[slug]||slug,selected=get(id)?id:null
 const pages={uslugi:()=>selected?prices(selected)+faq():services()+offer()+faq(),tseny:()=>prices(null),'o-studii':()=>bio()+hygiene()+work()+contacts(),rezultaty:()=>work()+voices()+contacts(),sertifikat:()=>gift(true)+contacts(),kontakty:()=>contacts()+faq(),protokol:()=>services()+faq()}
 const sub=Object.hasOwn(pages,r)
 document.body.classList.toggle('sub',sub)
 $('#page').innerHTML=sub?pages[r]():hero()+services()+offer()+bio()+voices()+gift(false)+faq()+contacts()
 document.title=sub?($('#page h1,#page h2').textContent+' · Natalia Trus Studio'):'Natalia Trus Studio — эпиляция и косметология в Долгопрудном'
 if($('#reviews'))turn('review',0)
 if($('#list'))setupPrices(selected)
 if($('#giftForm'))setupGift()
 if(r==='protokol')choose()
 const bonus=$('.bonus')
 if(bonus)setTimeout(()=>bonus.classList.add('show'),5000)
 if($('.hero')){
 let x=0
 $('.hero').ontouchstart=e=>x=e.touches[0].clientX
 $('.hero').ontouchend=e=>{const dx=x-e.changedTouches[0].clientX;if(Math.abs(dx)>65)turn('hero',Math.sign(dx))}
 }
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
 const stage=$('.stage')
 if(stage){
 stage.onpointermove=e=>{if(e.pointerType!=='mouse')return;const b=stage.getBoundingClientRect();$('#card').style.setProperty('--angle','rotateY('+((e.clientX-b.left)/b.width-.5)*28+'deg) rotateX('+(0.5-(e.clientY-b.top)/b.height)*24+'deg)')}
 stage.onpointerleave=()=>$('#card').style.removeProperty('--angle')
 }
 }
 scrollTo(0,0)
}
window.onhashchange=route
window.onscroll=()=>$('header').classList.toggle('scrolled',scrollY>55)
route()
