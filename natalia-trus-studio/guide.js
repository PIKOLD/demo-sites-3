// Compare identical zones from the studio's price list, never estimated prices.
const zones=[
 ['Лицо полностью','Лицо',50,10],['Подмышки','Подмышки',41,26],['Руки полностью','Руки',68,40],
 ['Глубокое бикини','Бикини',47,47],['Бёдра','Бёдра',58,58],['Голень','Голень',42,78]
]
const methods=[['laser-classic','Классический лазер'],['laser5','Метод «5 сеансов»'],['wax-w','Полимерный воск']]
function compare(){
 return `<section class="anatomy"><div class="wrap compare">
 <div class="zones"><div class="outline-body">
 <img src="assets/figure.png" loading="lazy" alt="">
 ${zones.map(([,name,x,y],i)=>`<button class="${x<50?'left':'right'}" style="--x:${x}%;--y:${y}%" data-zone="${i}" aria-pressed="${i===1}"><i></i><span>${name}</span></button>`).join('')}
 </div></div>
 <div class="quote"><div>${label('Стоимость и время')}<h2>Сравните <em>методы</em></h2>
 <p>Выберите зону на силуэте, чтобы сравнить три варианта для одного визита.</p></div>
 <div class="offers" aria-live="polite">${rates(1)}</div>
 <div class="quote-bottom"><small>Женский прайс без скидок. «5 сеансов» — название метода. Указана цена одной процедуры.</small>${link('#/tseny','Весь прайс','line')}</div></div>
 </div></section>`
}
function rates(i){
 const zone=zones[i][0]
 return '<h3>'+zone+'</h3>'+methods.map(([k,name])=>{
  const c=get(k),idx=c.items.findIndex(item=>item.n===zone),item=c.items[idx]
  return `<a href="#/uslugi/${k}" data-spot="${idx}"><span>${name}<small>${item.d}</small></span><b>${cash(item.p)}</b>${ntIcon('arrow')}</a>`
 }).join('')
}
const guides={
 'laser-classic':['Лазерная эпиляция','Классический метод','enigma-2.jpg','Наталья с аппаратом ENIGMA','Стоимость зависит от зоны. В прайсе есть отдельные участки, например колено, и большие зоны, например ноги полностью.','Нужны только голени?','Голень и голень с коленом — разные позиции. Отметьте нужный вариант, чтобы рассчитать визит.'],
 laser5:['Лазерная эпиляция','Метод «5 сеансов»','enigma.jpg','Наталья и ENIGMA','Работаю по запатентованной методике «5 сеансов» и вхожу в базу мастеров, которые ею владеют.','Сколько стоит курс?','В прайсе указана цена одного визита. Заранее гарантировать конкретное число процедур нельзя. Сначала можно познакомиться с методом на тестовой зоне.'],
 'wax-w':['Депиляция воском','Женский прайс','proc-wax-leg.webp','Работа с полимерным воском','Выберите отдельные зоны или посмотрите стоимость полной депиляции рук, ног и лица.','Как выбрать вид воска?','Для рук и ног есть отдельный прайс на тёплый воск в картридже. Если не уверены в выборе, уточните у Натальи, какой вариант обсудить.'],
 'wax-m':['Депиляция воском','Мужской прайс','wax-stand.webp','Рабочая станция для воска','Окантовка бороды и шеи, руки, спина и другие зоны. У каждой позиции свои время и стоимость.','Борода или окантовка?','В прайсе есть два варианта. Окантовка занимает 15 минут, на бороду полностью отведено полтора часа.'],
 'wax-warm':['Тёплый воск','Депиляция в картридже','wax-stand.webp','Материалы для восковой депиляции','Пять вариантов для рук и ног. Для других зон откройте прайс полимерной депиляции.','Какие зоны можно выбрать?','Для ног можно выбрать голень, бёдра или ноги полностью. Для рук — участок до или выше локтя либо руки полностью.'],
 cosmo:['Косметология','Уход за лицом и телом','proc-mask.webp','Маска для лица в кабинете Натальи','Чистки, маски, пилинги, уход перед событием и аппаратные процедуры. С выбором можно обратиться ко мне.','С чего начать выбор ухода?','Расскажите, что хотите изменить и есть ли дата, к которой вы готовитесь. Обсудим подходящие процедуры, время и бюджет.'],
 morpheus:['Morpheus 8','Микроигольчатый RF-лифтинг','cover-3.jpg','Фирменная иллюстрация Morpheus 8','Перед записью обсудим ваши цели, ограничения и время на восстановление. В расписании предусмотрена отдельная консультация.','Как рассчитывается цена?','Есть отдельные зоны и сочетания, например лицо с веками, шеей и декольте. Дополнительная зона дополняет основную процедуру.'],
 tattoo:['Удаление тату','И перманентного макияжа','cover-5.jpg','Иллюстрация услуги удаления тату','Для перманентного макияжа выберите область. Для татуировки ориентиром будет её размер.','Нет точного размера в прайсе?','Напишите Наталье примерную ширину и высоту рисунка в сантиметрах. Она уточнит цену. Пробный сеанс для участка 1 × 1 см оплачивается отдельно.'],
 body:['Коррекция фигуры','Аппаратный уход','room.jpg','Кабинет студии','Посмотрите варианты по зонам, длительность и диапазоны стоимости. Уточнить детали можно до записи.','Как спланировать время?','У каждой процедуры в прайсе указана длительность. Если нужно совместить несколько зон, согласуйте продолжительность с Натальей до визита.'],
 brows:['Уход за бровями','«Счастье для бровей»','proof-brow.jpg','Брови крупным планом','На уход в расписании отведено 15 минут. Если хотите добавить его к другому визиту, уточните время у Натальи.','Можно ли добавить уход к записи?','Напишите дату и время вашего визита. Наталья проверит, есть ли рядом свободное окно.'],
 school:['Школа депиляции','Обучение у Натальи','natalya-3.webp','Наталья Трус','Базовый WAX-микс для старта и занятия по скоростным техникам для практикующих мастеров.','Как выбрать программу?','Если вы только осваиваете воск, начните с базового курса. Для повышения квалификации выберите зону, с которой хотите работать быстрее. Уточните даты и состав группы у Натальи.']
}
function heading(id){
 const [title,caption,file,alt,intro]=guides[id]
 const c=get(id)
 return `<div class="chapter">
 <div><a class="crumb" href="#/uslugi">${ntIcon('back')} Все услуги</a>
 <h1>${title}</h1><em>${caption}</em><p>${intro}</p>
 ${row('<button class="btn flare" data-down>'+(id==='school'?'Программы':'Цены и время')+'<span>'+ntIcon('arrow')+'</span></button>',ask('Подскажите подробнее об услуге «'+c.title+'».'))}</div>
 <div class="cover ${file.startsWith('cover')?'disc':''}"><img src="assets/photo/${file}" alt="${alt}"></div>
 </div>`
}
const photoGrid=[
 ['room.jpg','Кабинет на Первомайской'],['enigma.jpg','Наталья и лазер ENIGMA'],['wax-stand.webp','Материалы для восковой депиляции'],['steril-pouch.jpg','Упаковка инструментов'],['studio-desk.webp','Рабочее место'],['vanity.jpg','Зеркало и зона ухода']
]
const works=[
 ['proc-wax-leg.webp','Восковая депиляция ног','wax-w'],['proc-mask.webp','Уход за лицом','cosmo'],['proc-wax-face.webp','Воск для лица','wax-w'],['proof-brow.jpg','Брови крупным планом','brows']
]
function collection(data,heading){
 return `<section class="collection pad wrap"><div class="head">${heading}<div class="controls"><button class="round" data-roll="-1" aria-label="Назад">${ntIcon('back')}</button><button class="round" data-roll="1" aria-label="Вперёд">${ntIcon('arrow')}</button></div></div>
 <div class="film">${data.map(([f,t,id],i)=>`<figure><button data-zoom="${f}" aria-label="Увеличить фото"><img loading="lazy" src="assets/photo/${f}" alt="${t}"><span>+</span></button>${id?link('#/uslugi/'+id,t,'line'):'<figcaption>'+t+'</figcaption>'}</figure>`).join('')}</div></section>`
}
function reception(){
 return `<section class="arrive wrap pad"><div class="head">${title('Ваш первый','визит')}${link('#/perviy-vizit','Как всё проходит','line')}</div>
 <div class="journey"><a href="#/perviy-vizit">${photo('founder')}<span><b>Познакомиться</b><small>Кто вас примет и что обсудить заранее</small></span></a>
 <a href="#/tseny"><img src="assets/photo/proc-mask.webp" loading="lazy" alt=""><span><b>Рассчитать визит</b><small>Выберите услуги и посмотрите итог</small></span></a>
 <a href="${yc}" target="_blank" rel="noopener">${photo('room-2','Кабинет')}<span><b>Уже были у меня?</b><small>Перейти сразу в расписание YCLIENTS</small></span></a></div></section>`
}
function firstVisit(){
 return `<section class="wrap pad chapter first"><div>${label('Наталья Трус · Долгопрудный')}<h1>Впервые в студии</h1>
 <p>Я сама отвечу на вопросы и встречу вас на Первомайской, 17. Можно заранее обсудить стоимость и подготовку, даже если вы пока не выбрали процедуру.</p>${row(selectBtn,ask('Я впервые планирую визит. Помогите выбрать процедуру.'))}</div><div class="cover">${photo('natalya-2')}</div></section>
 <section class="wrap pad pathway">${title('Как проходит','визит')}
 ${[['Перед записью','Выберите направление и отметьте интересующие зоны в прайсе. Список можно отправить мне в Telegram для уточнения цены и времени.'],['До встречи','Уточните у меня подготовку и противопоказания именно для вашей процедуры. Сверьте адрес и время визита в подтверждении записи.'],['В кабинете','Обсудим ваши ожидания, предыдущий опыт и вопросы. Уточним объём работы и стоимость до начала процедуры.'],['После визита','Если остались вопросы по уходу или вы хотите обсудить следующую встречу, напишите мне. Для повторной записи можно сразу открыть расписание.']].map(([a,b],i)=>`<div><em>0${i+1}</em><h3>${a}</h3><p>${b}</p></div>`).join('')}</section>`+offer()+collection(photoGrid,title('Внутри','студии'))+faq()+contacts()
}
function followup(id){
 const c=get(id),g=guides[id]
 const related={
  school:['wax-w','wax-warm','wax-m'],morpheus:['cosmo','body'],cosmo:['morpheus','body','brows'],tattoo:['brows','cosmo'],body:['morpheus','cosmo'],brows:['cosmo','tattoo']
 }
 const links=related[id]||['laser-classic','laser5','wax-w','wax-m','wax-warm'].filter(k=>k!==id).slice(0,3)
 return `<section class="wrap more-about"><div><h2>${g[5]}</h2><p>${g[6]}</p>${ask('Меня интересует «'+c.title+'». '+g[5])}</div><div>${label('Другие направления')}${links.map(k=>link('#/uslugi/'+k,get(k).short,'line')).join('')}</div></section>`+
 (id==='school'?collection([['wax-stand.webp','Материалы для практики'],...works.filter(x=>x[2]==='wax-w')],title('Воск','в работе')):id.startsWith('laser')?compare()+work():id==='cosmo'?collection([works[1],['cosmo-isov.webp','Составы для ухода'],['vanity.jpg','В кабинете']],title('Уход','в студии')):'')
}
function moreControls(e){
 const b=e.target.closest('button')
 if(!b)return
 const d=b.dataset
 if('zone'in d){
  all('[data-zone]').forEach(n=>n.setAttribute('aria-pressed',n===b))
  $('.offers').innerHTML=rates(+d.zone)
  localLinks($('.offers'))
 }
 if('down'in d)$('.pricegrid').scrollIntoView({behavior:motion()})
 if(d.roll){
  const strip=b.closest('section').querySelector('.film')
  const delta=strip.children[1].offsetLeft-strip.children[0].offsetLeft
  const right=strip.scrollWidth-strip.clientWidth
  strip.scrollTo({left:d.roll==='1'&&strip.scrollLeft>=right-2?0:d.roll==='-1'&&strip.scrollLeft<=2?right:strip.scrollLeft+delta*Number(d.roll),behavior:motion()})
 }
 if(d.zoom){
  const dialog=$('#zoom')
  dialog.querySelector('img').src=b.querySelector('img').src
  dialog.querySelector('img').alt=b.querySelector('img').alt
  dialog.showModal()
 }
}
const motion=()=>matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'
document.addEventListener('click',moreControls)
// All offers are derived from the same rates as the calculator.
const specials=[
 ['laser5','Тестовая зона','0 ₽','Участок 10 × 10 см, 15 минут. Можно познакомиться с лазером до выбора зоны.',null],
 ['laser5','Метод «5 сеансов»','−50%','На первую процедуру по методу. Например, подмышки — 2 500 ₽ вместо 5 000 ₽.','first'],
 ['morpheus','Morpheus 8','−20%','На первую процедуру. До визита обсудите с Натальей зону и время на восстановление.','first'],
 ['tattoo','Удаление тату и ПМ','−20%','На первый сеанс. Пробный участок татуировки 1 × 1 см стоит 1 500 ₽ и в предложение не входит.','first'],
 ['laser-classic','Утренние часы','−10%','До 12:00 на классический лазер, депиляцию воском, уход за бровями и коррекцию фигуры.','morning']
]
function specialList(){
 return `<section class="wrap pad special-list">${label('Первый и повторный визит')}<h1>Предложения <em>студии</em></h1><p>Выберите предложение, чтобы увидеть стоимость процедур со скидкой. Условия уточните у Натальи до записи.</p>
 <div class="special-tiles">${specials.map(([id,title,amount,details,option],i)=>`<div><em>${amount}</em><h3>${title}</h3><p>${details}</p>${i?'<a class="line" data-promo="'+i+'" href="#/uslugi/'+id+'">Рассчитать визит '+ntIcon('arrow')+'</a>':'<button class="line" data-offer>Попробовать '+ntIcon('arrow')+'</button>'}</div>`).join('')}<div class="ask-special"><h3>Уже знаете, когда удобно?</h3><p>Посмотрите свободное время в расписании Натальи.</p>${book()}</div></div></section>`+compare()+contacts()
}
function campaign(path){
 const old=$('.promo-tag')
 if(old)old.remove()
 clearTimeout(campaign.timer)
 const [area,id]=path.split('/')
 if(!['','uslugi','perviy-vizit'].includes(area)||sessionStorageSafe('nt-closed'))return
 let n=specials.findIndex((s,i)=>i&&s[0]===id)
 if(!id||n<0)n=0
 if(id&&n===0&&!id.startsWith('wax-')&&!['brows','body'].includes(id))return
 if(id&&n===0)n=4
 const item=specials[n]
 const button=document.createElement('div')
 button.className='promo-tag'
 button.innerHTML=`<button data-preview="${n}"><b>${item[2]}</b><span>${item[1]}<small>Предложения студии</small></span></button><button aria-label="Скрыть предложения" data-dismiss-promo>${ntIcon('close')}</button>`
 button.onclick=e=>{
  if(e.target.closest('[data-dismiss-promo]')){sessionStorageSafe('nt-closed','1');button.remove();return}
  $('#inside').innerHTML=label('Предложение студии')+'<h3>'+item[1]+' · '+item[2]+'</h3><p>'+item[3]+'</p>'+row(n?'<a class="btn" data-promo="'+n+'" href="#/uslugi/'+(id||item[0])+'">Рассчитать визит</a>':link(tg('Хочу попробовать тестовую зону 10 × 10 см за 0 ₽. Когда есть время?'),'Запросить время'),link('#/predlozheniya','Все предложения','line'))
  localLinks($('#inside'));$('#modal').showModal()
 }
 campaign.timer=setTimeout(()=>{document.body.append(button)},5000)
}
function sessionStorageSafe(k,v){
 try{if(v)sessionStorage.setItem(k,v);return sessionStorage.getItem(k)}catch{return null}
}
