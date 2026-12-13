const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)]
const cash=n=>n.toLocaleString('ru-RU')+' ₽', categories=catalog.categories, get=id=>categories.find(c=>c.id===id)
const tg=text=>'https://t.me/trusnatalya?text='+encodeURIComponent('Наталья, здравствуйте! '+text)
const maps='https://yandex.ru/maps/-/CHQCB4YG', yc='https://n1303685.yclients.ru/'
const link=(url,t,cls='btn')=>`<a class="${cls}" href="${url}" ${url.startsWith('#')?'':'target="_blank" rel="noopener"'}>${t}<span aria-hidden="true"><svg class="ui-icon" aria-hidden="true" viewBox="0 0 24 24"><path fill="none" d="M5 19 19 5M5 5h14v14"/></svg></span></a>`
const photo=(n,alt='Наталья Трус')=>`<img loading="lazy" src="assets/photo/${n+(n.startsWith('natalya-')?'.webp':'.jpg')}" alt="${alt}">`
const label=t=>`<div class="label">${t}</div>`
const title=(a,b)=>`<h2>${a} <em>${b}</em></h2>`
const row=(...buttons)=>'<div class="buttons">'+buttons.join('')+'</div>'
const ask=t=>link(tg(t),'Написать Наталье','line')
const book=()=>link(yc,'Записаться онлайн')
const selectBtn='<button class="btn outline" data-quiz>Подобрать услугу <span><svg class="ui-icon" aria-hidden="true" viewBox="0 0 24 24"><path fill="none" d="M3 12h18m-8-8 8 8-8 8"/></svg></span></button>'
const arrows=name=>`<div class="controls"><button class="round" aria-label="Назад" data-turn="${name}" data-dir="-1"><svg class="ui-icon" aria-hidden="true" viewBox="0 0 24 24"><path fill="none" d="M21 12H3m8-8-8 8 8 8"/></svg></button><button class="round" aria-label="Вперёд" data-turn="${name}" data-dir="1"><svg class="ui-icon" aria-hidden="true" viewBox="0 0 24 24"><path fill="none" d="M3 12h18m-8-8 8 8-8 8"/></svg></button></div>`
const method='Я работаю по запатентованной методике «5 сеансов» и вхожу в базу мастеров, которые ею владеют. Название методики не гарантирует конкретный результат за пять визитов.'
const groups=[
 ['Лазерная эпиляция','laser5 laser-classic','Классическая эпиляция и метод «5 сеансов» на диодном лазере ENIGMA. Можно начать с бесплатной тестовой зоны 10 × 10 см.'],
 ['Косметология','cosmo morpheus','Уход за лицом, чистки, пилинги и аппаратные процедуры. Если вас беспокоят рубцы, шрамы или растяжки, начните с консультации.'],
 ['Депиляция воском','wax-w wax-m wax-warm','Полимерный и тёплый воск для лица и тела. Женский и мужской прайс, стоимость по зонам.'],
 ['Удаление тату и ПМ','tattoo','Отдельные варианты для бровей, век, губ и татуировок. Если сомневаетесь в размере, уточните его у Натальи до визита.']]
const coverArt=[['laser-classic',6,'Лазерная эпиляция'],['laser5',4,'Метод «5 сеансов»'],['wax-w',1,'Депиляция воском'],['cosmo',2,'Косметология'],['morpheus',3,'Morpheus 8'],['tattoo',5,'Удаление тату и ПМ']]
const seal=id=>`<div class="seal">${photo('cover-'+coverArt.find(([k])=>k===id||k==='wax-w'&&id.startsWith('wax-'))[1],'')}</div>`
const hero=()=>`<section class="intro"><div class="wrap spread">
<div class="lead">
<a href="${maps}" target="_blank" rel="noopener" class="pin"><i></i>Долгопрудный · Первомайская, 17 <svg class="ui-icon" aria-hidden="true" viewBox="0 0 24 24"><path fill="none" d="M5 19 19 5M5 5h14v14"/></svg></a>
<h1><b>Лазерная</b><b>эпиляция</b><em>и косметология</em></h1>
<p>Я Наталья Трус. Уже 6 лет помогаю ухаживать за кожей. Принимаю лично, от первой консультации до последней процедуры.</p>
<div class="start"><a class="btn flare" href="#/uslugi">Услуги и цены <span><svg class="ui-icon" aria-hidden="true" viewBox="0 0 24 24"><path fill="none" d="M5 5l14 14M5 19h14V5"/></svg></span></a><button class="btn outline" data-quiz>Подобрать услугу</button></div>
<div class="facts"><a class="present-short" href="#/sertifikat">${ntIcon("gift")} Сертификат</a><a href="${maps}" target="_blank" rel="noopener"><b>5,0 <svg class="ui-icon" aria-hidden="true" viewBox="0 0 24 24"><path fill="currentColor" d="M12 2 15 9 22 9.5 16.5 14.5 18 22 12 18 6 22 7.5 14.5 2 9.5 9 9Z"/></svg></b> Яндекс Карты <svg class="ui-icon" aria-hidden="true" viewBox="0 0 24 24"><path fill="none" d="M5 19 19 5M5 5h14v14"/></svg></a><button data-offer>Тест-зона <b>0 ₽</b> <svg class="ui-icon" aria-hidden="true" viewBox="0 0 24 24"><path fill="none" d="M5 19 19 5M5 5h14v14"/></svg></button></div>
</div>
<div class="folio">
<div class="stack">
<div class="prints">${[1,2,5].map((n,i)=>`<img src="assets/photo/natalya-${n}.webp" alt="${i?'':'Наталья Трус'}" fetchpriority="${i?'low':'high'}" data-order="${i}">`).join('')}</div>
<canvas class="coil" aria-hidden="true"></canvas>
<div class="stamp"><b>6 лет</b>практики</div>
<div class="plate"><div><em>Наталья Трус</em><small>Основатель студии</small></div>${arrows('hero')}</div>
</div></div>
</div></section>`
function services(){
 const ids=[...coverArt.map(a=>a[0]),'wax-m','body','brows','school']
 return `<section class="wrap pad finder">${label('Услуги и цены')}<div class="head">${title('Выберите','процедуру')}${link('#/tseny','Весь прайс','line')}</div>
 <div class="pick"><div class="tabs">${['Все','Эпиляция','Лицо','Тело','Тату и ПМ','Обучение'].map((s,i)=>`<button data-area="${i}" aria-pressed="${!i}">${s}</button>`).join('')}</div>
 <div class="choices">${ids.map((id,i)=>{
 const c=get(id),name=coverArt[i]?.[2]||['Мужская депиляция','Коррекция фигуры','Брови','Обучение'][i-6]
 const cost=Math.min(...c.items.filter(x=>x.p>0&&!/бритьё|оплата по минутам|пробный|доп\. зона|консультация/i.test(x.n)).map(x=>x.p))
 return `<a data-zones="${['13','13','13','2','23','234','13','3','2','5'][i]}" href="#/uslugi/${id}">${i<6?seal(id):'<i class="glyph">'+['<svg class="ui-icon" aria-hidden="true" viewBox="0 0 24 24"><path fill="none" d="M14 15a5 5 0 1 1-10 0 5 5 0 0 1 10 0Zm-1.4-3.6L20 4m-6 0h6v6"/></svg>','<svg class="ui-icon" aria-hidden="true" viewBox="0 0 24 24"><path fill="none" d="M7 2c4 8-5 11-1 20M17 2c-4 8 5 11 1 20M11 14q1 1 2 0"/></svg>','<svg class="ui-icon" aria-hidden="true" viewBox="0 0 24 24"><path fill="none" d="M2 13Q8 4 22 10 12 8 6 14ZM5 17q5-4 11-1"/></svg>','<svg class="ui-icon" aria-hidden="true" viewBox="0 0 24 24"><path fill="none" d="M2 9l10-5 10 5-10 5zM6 12v5q6 5 12 0v-5M22 9v7"/></svg>'][i-6]+'</i>'}<div><b>${name}</b><small>${isFinite(cost)?'от '+cash(cost):'Смотреть цены'}</small></div><span><svg class="ui-icon" aria-hidden="true" viewBox="0 0 24 24"><path fill="none" d="M5 19 19 5M5 5h14v14"/></svg></span></a>`
 }).join('')}</div></div>
 <div class="help">Не знаете, с чего начать? ${selectBtn}</div></section>`
}
function offer(){return `<section class="silk">
<video muted playsinline preload="metadata" poster="assets/world/scene-02-poster.jpg" aria-hidden="true"><source media="(max-width:760px)" src="assets/world/scene-02-mobile.mp4"><source src="assets/world/scene-02.mp4"></video>
<div class="wrap">${label('Первый визит · 15 минут')}<h2>Тестовая зона <em>за 0 ₽</em></h2>
<p>Попробуйте лазерную эпиляцию на участке 10 × 10 см.</p><button class="btn flare" data-offer>Хочу попробовать <span><svg class="ui-icon" aria-hidden="true" viewBox="0 0 24 24"><path fill="none" d="M5 19 19 5M5 5h14v14"/></svg></span></button>${link('#/predlozheniya','Все предложения','line')}</div></section>`}
function bio(){return `<section class="wrap split pad story"><div class="photo">${photo('natalya-4')}<em>Наталья Трус</em></div><div>${label('Наталья Трус · Основатель студии')}${title('Красота начинается','с доверия')}
<p>Я занимаюсь лазерной эпиляцией и эстетической косметологией уже 6 лет. На первой встрече мы обсуждаем, что вас беспокоит и какого результата вы ждёте.</p>
<blockquote>«Я не сторонник пустых обещаний и навязывания процедур. Для меня важно подобрать решение, которое подходит именно вам».</blockquote>
<p>Помогу выбрать способ удаления волос, обсудить проблему вросших волос, уход за кожей или удаление татуировки и перманентного макияжа.</p>
${row(ask('Хочу познакомиться и задать вопрос до визита.'),pathAtLocation().includes('o-studii')?'':link('#/o-studii','Обо мне','line'))}</div></section>`}
function voices(){return `<section class="wrap pad voices">${label('Отзывы · Яндекс Карты')}<div class="head">${title('Слова','клиентов')}${arrows('review')}</div><div id="reviews"></div>${row(link(maps,'Все отзывы на карте','line'),pathAtLocation().includes('rezultaty')?'':link('#/rezultaty','Посмотреть результат','line'))}</section>`}
const contacts=()=>`<section class="wrap pad split contacts"><div>${label('Контакты')}${title('Долгопрудный,','Первомайская, 17')}<p>Пн–Пт с 09:00 до 22:00<br>В выходные по предварительной записи.</p><a class="phone" href="tel:+79671252508">+7 967 125-25-08</a>${row(book(),link(maps,'На карте','line'),link(tg('У меня вопрос о визите.'),'Telegram','line'))}</div><div class="photo">${photo('room','Кабинет на Первомайской')}</div></section>`
const sampler=(n=0)=>`<div class="mini-print" data-edition="${n}"><span>NATALIA TRUS</span>${parcel.engraving(n)}<b>Подарочный<br>сертификат</b>${parcel.mark}</div>`
const gift=()=>`<section class="showgift"><div class="wrap split">
 <a class="samples" href="#/sertifikat" aria-label="Открыть конструктор сертификата">${sampler(1)}${sampler(3)}${sampler(0)}</a>
 <div>${label('Электронный сертификат')}<h2>Подарите время<br><em>для себя</em></h2>
 <p>Выберите оформление, сумму и добавьте пару тёплых слов. На что потратить подарок, решит получатель.</p>
 ${link('#/sertifikat','Создать сертификат','btn flare')}</div></div></section>`
const cuts=()=>coverArt.map(([id,num,name])=>`<a href="#/uslugi/${id}">${photo('cover-'+num,'')}<span>${name}</span>${ntIcon('arrow')}</a>`).join('')
const strip=()=>`<div class="strip wrap">${cuts()}</div>`
function installMenu(){
 const panel=$('#directory')
 panel.innerHTML=`<div class="directory-head"><a class="brand" href="#/">${$('.bar .brand').innerHTML}</a><button aria-label="Закрыть меню" data-dismiss>${ntIcon('close')}</button></div>
 <div class="directory-grid">
 <div class="directory-list">${[['uslugi','Все услуги'],['tseny','Цены и расчёт'],['perviy-vizit','Первый визит'],['predlozheniya','Предложения'],['o-studii','О Наталье'],['rezultaty','Работы и отзывы'],['uslugi/school','Обучение'],['kontakty','Контакты']].map(([path,name])=>`<a href="#/${path}">${name}${ntIcon('arrow')}</a>`).join('')}</div>
 <div class="directory-feature"><a class="present" href="#/sertifikat">${sampler(0)}<span>Подарочный сертификат<small>Выбрать оформление</small></span>${ntIcon('arrow')}</a>
 <div class="shortcuts">${cuts()}</div></div></div>
 <div class="mapline">${link(maps,'Первомайская, 17','line')}${link('tel:+79671252508','+7 967 125-25-08','line')}${link(tg('Хочу уточнить детали визита.'),'Telegram','line')}${book()}</div>`
 panel.oncancel=()=>menu(false)
 panel.onclick=e=>{if(e.target===panel||e.target.closest('[data-dismiss]'))menu(false)}
}
function menu(on){
 const panel=$('#directory')
 if(on&&!panel.open){panel.showModal();panel.scrollTop=0}
 if(!on&&panel.open)panel.close()
 $('#menu').setAttribute('aria-expanded',on)
}
installMenu()
const faq=()=>`<section class="wrap pad faq">${title('До','визита')}${[['Как выбрать процедуру?','Начните с подбора по цели. Если останутся вопросы, напишите мне в Telegram до записи.'],['Вы сами проводите процедуры?','Да, я принимаю лично в кабинете на Первомайской, 17.'],['Как подготовиться?','Подготовка зависит от процедуры. Уточните рекомендации и противопоказания у меня до визита.'],['Как оплатить визит?','В кабинете принимаю наличные. Стоимость выбранных услуг можно заранее рассчитать в прайсе.'],['Как изменить запись?','Откройте свою запись в YCLIENTS или напишите мне в Telegram, указав дату и время.']].map(([q,a])=>'<details><summary>'+q+'</summary><p>'+a+'</p></details>').join('')}${row(selectBtn,ask('Есть вопрос перед визитом.'))}</section>`

const basket=new Set(), settings={first:false,men:false,morning:false}
const entries=categories.flatMap(c=>c.items.map((item,i)=>({...item,c,key:c.id+':'+i})))
function price(item,opts=settings){
 const c=item.c
 const promo=opts.first&&c.promoFirst&&!item.noPromo?c.promoFirst:opts.morning&&c.note.includes('12:00') ? 0.1 : 0
 const rate=(1-promo)*(opts.men&&c.menPlus?1+c.menPlus:1)
 return [item.p,item.max||item.p].map(n=>Math.round(n*rate))
}
function money([a,b]){return a===b?cash(a):cash(a).slice(0,-2)+'–'+cash(b)}
const options=[['first','Первый визит'],['morning','До 12:00'],['men','Мужской лазер']]
function prices(id){
 const c=get(id), group=groups.find(g=>g[1].split(' ').includes(id))
 const ids=c?group?group[1].split(' '):[id]:categories.map(c=>c.id)
 return `<section class="wrap pad prices">${c?'':label('Стоимость и длительность')}
 ${c?heading(id):'<h1>Услуги <em>и цены</em></h1><p>Найдите услугу и нажмите «+». Стоимость выбранных процедур появится в разделе «Мой визит».</p>'}
 <div class="pricegrid"><div><input id="search" type="search" aria-label="Поиск по услугам" placeholder="Найти услугу или зону">
 ${c?'':'<select aria-label="Направление">'+categories.map(item=>'<option value="'+item.id+'">'+item.short+'</option>').join('')+'</select>'}<div class="chips filters">${ids.map(k=>`<button data-filter="${k}" class="${k===id?'on':''}">${get(k).short}</button>`).join('')}${c?'<a href="#/tseny">Весь прайс <svg class="ui-icon" aria-hidden="true" viewBox="0 0 24 24"><path fill="none" d="M5 19 19 5M5 5h14v14"/></svg></a>':''}</div>
 <div class="checks">${options.map(([k,t])=>`<label><input type="checkbox" data-opt="${k}" ${settings[k]?'checked':''}> ${t}</label>`).join('')}</div><div id="list"></div></div>
 <aside id="total"></aside><button id="jump" class="btn" hidden></button></div></section>`
}
function setupPrices(id){
 const observer=new IntersectionObserver(([entry])=>entry.target.classList.toggle('inview',entry.isIntersecting))
 observer.observe($('#total'))
 window.addEventListener('nt-route',()=>observer.disconnect(),{once:true})
 let filter=id||'laser-classic'
 const render=()=>{
 const clean=x=>x.toLowerCase().replaceAll('ё','е').replaceAll('×','x').replaceAll('х','x')
 const q=clean($('#search').value.trim())
 const show=entries.filter(i=>q?q.split(/ +/).every(part=>clean(i.n+' '+i.c.title+' '+i.c.short).includes(part)):i.c.id===filter)
 const current=get(filter)
 all('[data-opt]').forEach(el=>{
  const k=el.dataset.opt
  el.closest('label').hidden=!(q?show.map(i=>i.c):[current]).some(c=>({first:c.promoFirst,men:c.menPlus,morning:c.note.includes('12:00')})[k])
 })
 $('#list').innerHTML=categories.map(c=>{
 const items=show.filter(i=>i.c===c)
 return items.length?`${id===c.id&&!q?'':'<h3>'+c.title+'</h3>'}<p class="note">${c.note}</p>`+items.map(i=>`<button class="service" data-add="${i.key}" aria-pressed="${basket.has(i.key)}"><span>${i.n}<small>${i.d}</small></span><b>${i.label||money(price(i))}</b><i>${basket.has(i.key)?'<svg class="ui-icon" aria-hidden="true" viewBox="0 0 24 24"><path fill="none" d="M4 13l5 5L20 6"/></svg>':'+'}</i></button>`).join(''):''
 }).join('')||'<p>Совпадений нет. Попробуйте название зоны или другую услугу.</p>'
 all('[data-filter]').forEach(b=>b.classList.toggle('on',!q&&b.dataset.filter===filter))
 const chosen=entries.filter(i=>basket.has(i.key))
 const total=money(chosen.reduce((s,i)=>price(i).map((v,j)=>v+s[j]),[0,0]))
 $('#jump').hidden=!chosen.length
 $('#jump').innerHTML='Мой визит · '+chosen.length+'  /  '+total+'  <svg class="ui-icon" aria-hidden="true" viewBox="0 0 24 24"><path fill="none" d="M12 3v18m-8-8 8 8 8-8"/></svg>'
 $('#jump').onclick=()=>$('#total').scrollIntoView({block:'center'})
 const msg='Хочу обсудить запись. '+chosen.map(i=>i.c.short+' — '+i.n+' ('+(i.label||money(price(i)))+')').join(', ')+'. '+options.filter(([k])=>settings[k]&&chosen.some(({c})=>({first:c.promoFirst,men:c.menPlus,morning:c.note.includes('12:00')})[k])).map(x=>x[1]).join(', ')+'. Ориентировочно '+total+'. Подскажите, пожалуйста, точную стоимость и время.'
 $('#total').innerHTML=label('Мой визит')+(chosen.length?chosen.map(i=>`<button class="remove" data-add="${i.key}" aria-label="Убрать ${i.n}">${i.c.short} · ${i.n}<span>×</span></button>`).join('')+`<h3>Итого ≈ ${total}</h3><p class="note">Предварительный расчёт. Условия скидок и совместимость процедур уточните у Натальи.</p>${link(tg(msg.replace('. .','.')),'Отправить подбор','btn light')}`:'<p>Добавляйте услуги кнопкой «+», чтобы рассчитать стоимость визита.</p>')+link(yc,'Выбрать время','line')+'<small>В YCLIENTS услуги нужно выбрать заново.</small>'
 }
 const dropdown=$('.prices select')
 if(dropdown)dropdown.value=filter
 if(dropdown)dropdown.onchange=()=>{filter=dropdown.value;$('#search').value='';render()}
 $('#search').oninput=()=>{
  if(dropdown)dropdown.selectedIndex=$('#search').value.trim()?-1:categories.findIndex(c=>c.id===filter)
  render()
 }
 $('.pricegrid').onchange=e=>{if(e.target.dataset.opt){settings[e.target.dataset.opt]=e.target.checked;render()}}
 $('.pricegrid').onclick=e=>{
 const b=e.target.closest('button');if(!b)return
 const {filter:f,add:k}=b.dataset
 if(f&&id&&f!==id){travel('uslugi/'+f);return}
 if(f){filter=f;if(dropdown)dropdown.value=f;$('#search').value=''}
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
 $('#inside').innerHTML=label('Подбор услуги')+'<h3>'+q+'</h3>'+answers.map((a,i)=>`<button class="choice" data-answer="${step}:${i}">${a}<span><svg class="ui-icon" aria-hidden="true" viewBox="0 0 24 24"><path fill="none" d="M3 12h18m-8-8 8 8-8 8"/></svg></span></button>`).join('')+(step?'<button class="line" data-quiz><svg class="ui-icon" aria-hidden="true" viewBox="0 0 24 24"><path fill="none" d="M21 12H3m8-8-8 8 8 8"/></svg> В начало</button>':'')
 if(!$('#modal').open)$('#modal').showModal()
}
function answer(key){
 const [step,i]=key.split(':').map(Number)
 if(!step&&i<2)return choose(i+1)
 const id=[[null,null,'tattoo','body','school'],['laser-classic','wax-w','laser5'],['cosmo','morpheus','cosmo']][step][i]
 const message=quiz[step][1][i]
 $('#inside').innerHTML=label('С чего начать')+'<h3>'+(key==='1:2'?'Тестовая зона 10 × 10 см · 0 ₽':key==='2:2'?'Консультация Натальи':get(id).title)+'</h3><p>'+get(id).note+'</p>'+row(link('#/uslugi/'+id,'Посмотреть цены'),ask('Меня интересует «'+message+'». Помогите выбрать процедуру.'))+'<button class="line" data-quiz>Пройти ещё раз</button>'
}
let slide=0,review=0
function turn(kind,dir){
 if(kind==='hero'){
 slide=(slide+dir+3)%3
 all('.prints img').forEach((el,i)=>{el.dataset.order=(i-slide+3)%3;el.classList.toggle('arrival',slide===i)})
 }else{
 const r=catalog.reviews;review=(review+dir+r.length)%r.length
 $('#reviews').innerHTML=[0,1,2].map(i=>{const v=r[(review+i)%r.length];return `<article><span><svg class="ui-icon" aria-hidden="true" viewBox="0 0 24 24"><path fill="currentColor" d="M12 2 15 9 22 9.5 16.5 14.5 18 22 12 18 6 22 7.5 14.5 2 9.5 9 9Z"/></svg><svg class="ui-icon" aria-hidden="true" viewBox="0 0 24 24"><path fill="currentColor" d="M12 2 15 9 22 9.5 16.5 14.5 18 22 12 18 6 22 7.5 14.5 2 9.5 9 9Z"/></svg><svg class="ui-icon" aria-hidden="true" viewBox="0 0 24 24"><path fill="currentColor" d="M12 2 15 9 22 9.5 16.5 14.5 18 22 12 18 6 22 7.5 14.5 2 9.5 9 9Z"/></svg><svg class="ui-icon" aria-hidden="true" viewBox="0 0 24 24"><path fill="currentColor" d="M12 2 15 9 22 9.5 16.5 14.5 18 22 12 18 6 22 7.5 14.5 2 9.5 9 9Z"/></svg><svg class="ui-icon" aria-hidden="true" viewBox="0 0 24 24"><path fill="currentColor" d="M12 2 15 9 22 9.5 16.5 14.5 18 22 12 18 6 22 7.5 14.5 2 9.5 9 9Z"/></svg></span><p>«${v.text}»</p><strong>${v.who}</strong><small>${v.date}</small></article>`}).join('')
 }
}
document.onclick=e=>{
 const b=e.target.closest('button,a')
 if(e.target===$('#modal'))$('#modal').close()
 if(!b)return
 const d=b.dataset
 if(d.area){
  all('[data-area]').forEach(el=>el.setAttribute('aria-pressed',el===b))
  all('[data-zones]').forEach(el=>el.hidden=d.area!=='0'&&!el.dataset.zones.includes(d.area))
  return
 }
 if(b.id==='menu')return menu(!$('#directory').open)
 if(b.matches('a')){
  menu(false);$('#modal').close()
  if(b.dataset.promo){
   const option=specials[+b.dataset.promo][4]
   settings[option]=true
   const input=$('[data-opt="'+option+'"]')
   if(input){input.checked=true;input.dispatchEvent(new Event('change',{bubbles:true}))}
   if(pathAtLocation()===b.dataset.page&&b.dataset.spot==null){e.preventDefault();$('.pricegrid').scrollIntoView({behavior:motion()});return}
  }
  navigate(e,b);return
 }
 if(b.matches('.close'))$('#modal').close()
 if(b.id==='up')scrollTo({top:0,behavior:motion()})
 if('offer' in d){
 $('#inside').innerHTML=label('Знакомство со студией')+'<h3>Тестовая зона 10 × 10 см бесплатно</h3><p>15 минут для знакомства с лазерной эпиляцией. Выберите время в расписании или отправьте готовый запрос Наталье.</p>'+row(link(tg('Хотела бы попробовать бесплатную тестовую зону 10 × 10 см. Когда можно прийти?'),'Запросить в Telegram'),link(yc,'Расписание','line'))
 $('#modal').showModal()
 }
 if(d.turn)turn(d.turn,+d.dir)
 if('quiz'in d)choose()
 if(d.answer){answer(d.answer);localLinks($('#inside'))}
}
document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)})
const aliases={'lazernaya-epilyaciya':'laser5','morpheus-8':'morpheus','lastik-m-pro':'tattoo','depilyaciya-vosk':'wax-w'}
const work=()=>`<section class="wrap split pad"><div class="photo proof">${photo('proof-chin','Фотографии до и после процедуры')}</div><div>${label('Пример работы')}${title('Лазерная','эпиляция')}<p>Два кадра с интервалом в 16 дней после первого визита. Результат индивидуален.</p><p>${method}</p>${link('#/uslugi/laser5','Зоны и цены')}</div></section>`
// Reflective sections along two Bezier curves. Rasterise once at screen resolution.
function cast(canvas){
 const ctx=canvas.getContext('2d')
 if(!ctx)return
 canvas.width=canvas.height= Math.min(1720,Math.ceil(canvas.clientWidth*Math.min(devicePixelRatio,2)))
 ctx.scale(canvas.width/140,canvas.height/140)
 function curve(points,size){
  const at=t=>{
   const z=1-t
   return [0,1].map(d=>points[d]*z**3+3*points[d+2]*t*z*z+3*points[d+4]*t*t*z+points[d+6]*t**3)
  }
  for(let i=0;i<=900;i++){
   const t=i/900,[x,y]=at(t),[a,b]=at(t+.001),angle=Math.atan2(b-y,a-x)
   const r=size*(.83+.23*Math.sin(t*5))*(.18+.82*Math.sqrt(Math.max(0,1-Math.pow(2*t-1,16))))
   ctx.save();ctx.translate(x,y);ctx.rotate(angle)
   const g=ctx.createLinearGradient(0,-r,0,r),s=.36+.18*Math.sin(angle*2.3)
   const colors=['#69351b','#ffdfad','#b46c3d','#ffe1aa','#fffdf3','#efb775','#ac5c27','#69321b','#421f10','#c99056','#ffe2ae','#854221']
   ;[0,.055,s*.61,s*.95,s,s+.08,s+.2,.775,.82,.91,.98,1].forEach((p,j)=>g.addColorStop(p,colors[j]))
   ctx.fillStyle=g;ctx.fillRect(-.32,-r,.64,2*r)
   ctx.restore()
  }
 }
 curve([76,19,116,0,145,15,106,59],5)
 curve([10,64,-8,108,52,143,75,109],6)
}
let teardown=()=>{}
function animateStudio(){
 const frame=$('.stack'),silk=$('.silk video'),gift=$('.samples')
 const listeners=new AbortController(),opts={signal:listeners.signal,passive:true}
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
 let raf=0,manual=false,previous=0
 if(frame){
  cast($('.coil'))
  let down
  frame.addEventListener('touchstart',e=>{down=e.touches[0]},opts)
  frame.addEventListener('touchend',e=>{
   const p=e.changedTouches[0],dx=down.clientX-p.clientX
   if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(p.clientY-down.clientY)*1.5){manual=true;turn('hero',Math.sign(dx))}
  },opts)
  frame.addEventListener('click',()=>manual=true,opts)
 }
 function paint(){
  raf=0
  const h=innerHeight, clamp=n=>Math.max(0,Math.min(1,n))
  document.body.classList.toggle('past',scrollY>320)
  if(reduced)return
  if(frame&&scrollY<h*2){

   const p=clamp(scrollY/(frame.offsetHeight*.48+frame.parentElement.offsetTop*.72))
   frame.style.setProperty('--p',p)
   if(!manual&&previous!==Number(p>.64)){
    previous=Number(p>.64)
    turn('hero',previous-slide)
   }
  }
  if(silk){
   const rect=silk.parentElement.getBoundingClientRect()
   if(rect.bottom>0&&rect.top<h&&silk.readyState>=1){
    const target=clamp((h-rect.top)/(h+rect.height))*4.9
    if(!silk.seeking&&Math.abs(silk.currentTime-target)>.045)silk.currentTime=target
   }
  }
  if(gift){
   const rect=gift.getBoundingClientRect()
   const p=clamp((h-rect.top)/(h*.6))
   gift.style.setProperty('--angle','translateY('+(1-p)*55+'px) rotateY('+(-44+p*34)+'deg) rotateZ('+(-12+p*10)+'deg)')
  }
 }
 function update(){if(!raf)raf=requestAnimationFrame(paint)}
 window.addEventListener('scroll',update,opts)
 window.addEventListener('resize',update,opts)
 if(silk&&!reduced){
  silk.addEventListener('loadedmetadata',update,opts)
  silk.addEventListener('seeked',update,opts)
 }
 paint()
 teardown=()=>{listeners.abort();cancelAnimationFrame(raf)}
}

const visits=new Map()
let lastUrl=''
if('scrollRestoration' in history)history.scrollRestoration='manual'
const siteRoot=new URL('.',document.currentScript.src)
const paths={
 '':'Наталья Трус — эпиляция и косметология в Долгопрудном',
 'uslugi':'Все услуги студии','tseny':'Прайс и расчёт визита','perviy-vizit':'Первый визит','o-studii':'Наталья Трус и её студия','rezultaty':'Работы и отзывы','sertifikat':'Электронный подарочный сертификат','kontakty':'Контакты и запись','protokol':'Подбор услуги','predlozheniya':'Предложения студии',
 ...Object.fromEntries(categories.map(c=>['uslugi/'+c.id,c.title]))
}
function pathAtLocation(){
 const hash=location.hash
 let path=hash.startsWith('#/')?hash.slice(2):location.pathname.slice(siteRoot.pathname.length).replace(/(index\.html)?\/?$/,'').replace(/\/$/,'')
 const [r,id]=path.split('/')
 if(r==='uslugi'&&aliases[id])path=r+'/'+aliases[id]
 return Object.hasOwn(paths,path)?path:''
}
function urlFor(path){return new URL(path?path+'/':'./',siteRoot).href}
function localLinks(root){
 for(const el of root.querySelectorAll('a[href^="#/"]')){
  const path=el.getAttribute('href').slice(2)
  el.setAttribute('href',path?path+'/':'./')
  el.dataset.page=path
 }
}
function travel(path,spot){
 if(location.protocol==='file:'){location.hash='#/'+path;return}
 history.pushState({spot},'',urlFor(path))
 route()
}
function presentation(path){
 const summary=path.startsWith('uslugi/')?guides[path.split('/')[1]][4]:(
  {'tseny':'Поиск по услугам, длительность процедур и расчёт стоимости визита с учётом предложений студии.',
  'perviy-vizit':'Как подготовиться к знакомству со студией, что обсудить с Натальей и как записаться на тестовую зону.',
  'sertifikat':'Выберите оформление, сумму и пожелание. Электронный сертификат на услуги Натальи Трус в Долгопрудном.',
  'kontakty':'Долгопрудный, Первомайская, 17. Телефон студии, расписание, маршрут и онлайн-запись.',
  'predlozheniya':'Тестовая зона лазерной эпиляции, первый визит и утренние цены на процедуры.'}[path]||'Эпиляция, депиляция, уход за кожей и удаление тату. Наталья Трус принимает лично на Первомайской, 17 в Долгопрудном.')
 document.title=paths[path]+(path?' · Natalia Trus Studio':'')
 $('meta[name=description]').content=summary
 $('link[rel=canonical]').href='https://pikold.github.io/demo-sites-3/natalia-trus-studio/'+(path?path+'/':'')
 for(const a of all('header [data-page]')){
  if(a.dataset.page===path||(path.startsWith('uslugi/')&&a.dataset.page==='uslugi'))a.setAttribute('aria-current','page')
  else a.removeAttribute('aria-current')
 }
}
function navigate(e,b){
 if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return
 if(!b.hasAttribute('data-page')&&b.getAttribute('href')?.startsWith('#/'))localLinks(b.parentNode)
 if(!b.hasAttribute('data-page'))return
 e.preventDefault()
 const path=b.dataset.page
 if(path===pathAtLocation()&&b.dataset.spot==null){scrollTo({top:0,behavior:motion()});return}
 travel(path,b.dataset.spot)
}
function route(){
 const fromHistory=history.state?.ntVisit
 const key=fromHistory||String(performance.now())
 if(!fromHistory)history.replaceState({...history.state,ntVisit:key},'')
 if(lastUrl)visits.set(lastUrl,{y:scrollY,zone:$('.zones [aria-pressed=true]')?.dataset.zone,area:$('.tabs [aria-pressed=true]')?.dataset.area,filter:$('.filters .on')?.dataset.filter,query:$('#search')?.value})
 lastUrl=key
 const restore=visits.get(key)
 window.dispatchEvent(new Event('nt-route'))
 teardown()
 slide=0
 menu(false);$('#modal').close()
 const path=pathAtLocation()
 if(location.protocol!=='file:'&&location.hash.startsWith('#/'))history.replaceState(history.state,'',urlFor(path))
 const [r,slug]=path.split('/')
 const id=aliases[slug]||slug,selected=get(id)?id:null
 const pages={
  uslugi:()=>selected?prices(selected)+followup(selected)+faq():services()+compare()+offer()+faq(),
  tseny:()=>prices(null)+compare()+faq(),
  'perviy-vizit':firstVisit,predlozheniya:specialList,
  'o-studii':()=>bio()+collection(photoGrid,title('Внутри','студии'))+work()+contacts(),
  rezultaty:()=>collection(works,title('Работы','Натальи'))+work()+voices()+contacts(),
  sertifikat:parcel.html,kontakty:()=>contacts()+verifiedVisit()+reception()+faq(),protokol:()=>services()+faq()
 }
 const sub=Object.hasOwn(pages,r)
 document.body.classList.toggle('sub',sub)
 document.body.classList.toggle('parcel',r==='sertifikat')
 $('#page').innerHTML=sub?pages[r]():hero()+strip()+offer()+services()+compare()+bio()+reception()+voices()+gift()+faq()+contacts()
 if(sub&&!$('#page h1')){
  const el=$('#page h2'),h=document.createElement('h1')
  h.innerHTML=el.innerHTML;el.replaceWith(h)
 }
 localLinks(document)
 presentation(path)
 installAssistant()
 campaign(path)
 if($('#reviews'))turn('review',0)
 if($('#list'))setupPrices(selected)
 if($('#giftForm'))parcel.bind()
 if(r==='protokol')choose()
 if(restore?.zone)$('[data-zone="'+restore.zone+'"]')?.click()
 if(restore?.area)$('[data-area="'+restore.area+'"]')?.click()
 if(restore?.filter&&!selected)$('[data-filter="'+restore.filter+'"]')?.click()
 if(restore?.query&&$('#search')){$('#search').value=restore.query;$('#search').oninput()}
 scrollTo(0,restore?.y||0)
 const spot=history.state?.spot
 if(spot!=null&&selected&&!restore){
  const item=$('[data-add="'+selected+':'+Number(spot)+'"]')
  if(item){item.classList.add('marked');item.scrollIntoView({block:'center'});item.focus({preventScroll:true})}
 }
 animateStudio()
}
window.onpopstate=route
window.onhashchange=()=>{if(location.protocol==='file:')route()}
window.onscroll=()=>$('header').classList.toggle('scrolled',scrollY>55)
route()
