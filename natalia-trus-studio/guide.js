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
 'wax-w':['Депиляция воском','Женский прайс','cover-1.jpg','Депиляция воском','Выберите отдельные зоны или посмотрите стоимость полной депиляции рук, ног и лица.','Как выбрать вид воска?','Для рук и ног есть отдельный прайс на тёплый воск в картридже. Если не уверены в выборе, уточните у Натальи, какой вариант обсудить.'],
 'wax-m':['Депиляция воском','Мужской прайс','proc-wax-leg.webp','Мужская депиляция тела воском','Окантовка бороды и шеи, руки, спина и другие зоны. У каждой позиции свои время и стоимость.','Борода или окантовка?','В прайсе есть два варианта. Окантовка занимает 15 минут, на бороду полностью отведено полтора часа.'],
 'wax-warm':['Тёплый воск','Депиляция в картридже','cover-1.jpg','Депиляция воском','Пять вариантов для рук и ног. Для других зон откройте прайс полимерной депиляции.','Какие зоны можно выбрать?','Для ног можно выбрать голень, бёдра или ноги полностью. Для рук — участок до или выше локтя либо руки полностью.'],
 cosmo:['Косметология','Уход за лицом и телом','proc-mask.webp','Маска для лица в кабинете Натальи','Чистки, маски, пилинги, уход перед событием и аппаратные процедуры. С выбором можно обратиться ко мне.','С чего начать выбор ухода?','Расскажите, что хотите изменить и есть ли дата, к которой вы готовитесь. Обсудим подходящие процедуры, время и бюджет.'],
 morpheus:['Morpheus 8','Микроигольчатый RF-лифтинг','cover-3.jpg','Фирменная иллюстрация Morpheus 8','Перед записью обсудим ваши цели, ограничения и время на восстановление. В расписании есть бесплатная консультация по Morpheus 8. На неё отведено 15 минут.','Как рассчитывается цена?','Есть отдельные зоны и сочетания, например лицо с веками, шеей и декольте. Дополнительная зона дополняет основную процедуру.'],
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
 ['room.jpg','Кабинет на Первомайской'],['enigma.jpg','Наталья и лазер ENIGMA'],['steril-pouch.jpg','Упаковка инструментов'],['studio-desk.webp','Рабочее место'],['vanity.jpg','Зеркало и зона ухода']
]
const works=[
 ['proc-wax-leg.webp','Мужская депиляция тела','wax-m'],['proc-mask.webp','Уход за лицом','cosmo'],['proc-wax-face.webp','Мужская депиляция лица','wax-m'],['proof-brow.jpg','Брови крупным планом','brows']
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
 ${[['Перед записью','Выберите направление и отметьте интересующие зоны в прайсе. Затем выберите время и услугу в YCLIENTS.'],['До встречи','Уточните у меня подготовку и противопоказания именно для вашей процедуры. Сверьте адрес и время визита в подтверждении записи.'],['В кабинете','Обсудим ваши ожидания, предыдущий опыт и вопросы. Уточним объём работы и стоимость до начала процедуры.'],['После визита','Если остались вопросы по уходу или вы хотите обсудить следующую встречу, напишите мне. Для повторной записи можно сразу открыть расписание.']].map(([a,b],i)=>`<div><em>0${i+1}</em><h3>${a}</h3><p>${b}</p></div>`).join('')}</section>`+offer()+collection(photoGrid,title('Внутри','студии'))+verifiedVisit()+faq()+contacts()
}
function followup(id){
 const c=get(id),g=guides[id]
 const related={
  school:['wax-w','wax-warm','wax-m'],morpheus:['cosmo','body'],cosmo:['morpheus','body','brows'],tattoo:['brows','cosmo'],body:['morpheus','cosmo'],brows:['cosmo','tattoo']
 }
 const links=related[id]||['laser-classic','laser5','wax-w','wax-m','wax-warm'].filter(k=>k!==id).slice(0,3)
 return `<section class="wrap more-about"><div><h2>${g[5]}</h2><p>${g[6]}</p>${ask('Меня интересует «'+c.title+'». '+g[5])}</div><div>${label('Другие направления')}${links.map(k=>link('#/uslugi/'+k,get(k).short,'line')).join('')}</div></section>`+
 (id==='school'?collection(works.filter(x=>x[2]==='wax-m'),title('Воск','в работе')):id.startsWith('laser')?compare()+work():id==='cosmo'?comparePacks()+collection([works[1],['cosmo-isov.webp','Составы для ухода'],['vanity.jpg','В кабинете']],title('Уход','в студии')):'')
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
const laserMethod=catalog.categories.find(c=>c.id==='laser5')
const firstPercent=Math.round(laserMethod.promoFirst*100)+'%'
const firstZone=laserMethod.items.find(item=>item.n==='Подмышки')
const specials=[
 ['laser5','Тестовая зона','0 ₽','Участок 10 × 10 см, 15 минут. Можно познакомиться с лазером до выбора зоны.',null],
 ['laser5','Метод «5 сеансов»','−'+firstPercent,`На первую процедуру по методу. Например, подмышки — ${Math.round(firstZone.p*(1-laserMethod.promoFirst)).toLocaleString('ru-RU')} ₽ вместо ${firstZone.p.toLocaleString('ru-RU')} ₽.`,'first'],
 ['morpheus','Morpheus 8','−20%','На первую процедуру. До визита обсудите с Натальей зону и время на восстановление.','first'],
 ['laser-classic','Утренние часы','−10%','До 12:00 на классический лазер, депиляцию воском, уход за бровями и коррекцию фигуры.','morning']
]
function specialList(){
 return `<section class="wrap pad special-list">${label('Первый и повторный визит')}<h1>Предложения <em>студии</em></h1><p>Выберите предложение, чтобы увидеть стоимость процедур со скидкой. Условия уточните у Натальи до записи.</p>
 <div class="special-tiles">${specials.map(([id,title,amount,details,option],i)=>`<div><em>${amount}</em><h3>${title}</h3><p>${details}</p>${i?'<button type="button" class="line" data-offer="'+i+'">Оставить заявку '+ntIcon('send')+'</button><a class="line" data-promo="'+i+'" href="#/uslugi/'+id+'">Рассчитать визит '+ntIcon('arrow')+'</a>':'<button class="line" data-offer>Попробовать '+ntIcon('arrow')+'</button>'}</div>`).join('')}<div class="ask-special"><h3>Уже знаете, когда удобно?</h3><p>Выберите удобное время в календаре и подтвердите запись.</p>${book()}</div></div></section>`+compare()+contacts()
}
// Count visible time across internal navigation. Never interrupt checkout or service selection.
const welcome={elapsed:0, since:document.hidden?null:performance.now(), seen:false, hidden:false}
document.addEventListener('visibilitychange',()=>{
 if(document.hidden){
  if(welcome.since!==null)welcome.elapsed+=performance.now()-welcome.since
  welcome.since=null
  clearTimeout(welcome.timer)
 }else{
  welcome.since=performance.now()
  welcome.schedule?.()
 }
})
function campaign(path){
 clearTimeout(welcome.timer)
 welcome.schedule=null
 $('.promo-tag')?.remove()
 $('#welcome')?.remove()
 const [area,id]=path.split('/')
 if(!['','uslugi','perviy-vizit','o-studii','rezultaty','tseny'].includes(area)||welcome.hidden)return
 let n=id?specials.findIndex((s,i)=>i&&s[0]===id):1
 if(n<0&&get(id)?.note.includes('12:00'))n=specials.findIndex(s=>s[4]==='morning')
 if(n<0)return
 const opener=document.createElement('div')
 opener.className='promo-tag'
 const card=specials[n][4]==='first'
 const preview=card?'<b>4 000 ₽</b><span>Карта клиента<small>В подарок</small></span>':`<b>${specials[n][2]}</b><span>Спецпредложение<small>${specials[n][1]}</small></span>`
 opener.innerHTML=`<button data-preview aria-haspopup="dialog">${preview}</button><button aria-label="Скрыть предложение" data-dismiss-promo>${ntIcon('close')}</button>`
 opener.onclick=e=>{
  if(e.target.closest('[data-dismiss-promo]')){welcome.hidden=true;opener.remove();return}
  show()
 }
 function show(){
  if($('#welcome')?.open)return
  welcome.seen=true
  if(!opener.isConnected)document.body.append(opener)
  let dialog=$('#welcome')
  if(!dialog){
   dialog=document.createElement('dialog')
   dialog.id='welcome'
   dialog.setAttribute('aria-labelledby','pass-title')
   document.body.append(dialog)
   if(card)buildWelcomeCard(dialog)
   else buildPass(dialog,n,id||specials[n][0])
  }
  dialog.showModal()
  dialog.scrollTop=0
 }
 welcome.schedule=()=>{
  clearTimeout(welcome.timer)
  if(welcome.since===null||welcome.hidden)return
  if(welcome.seen){
   if(!opener.isConnected)document.body.append(opener)
   return
  }
  const remaining=5000-welcome.elapsed-(performance.now()-welcome.since)
  if(remaining>0){welcome.timer=setTimeout(welcome.schedule,Math.ceil(remaining));return}
  if(basket.size||$('#search')?.value||settings.first||settings.morning||settings.men){welcome.seen=true;document.body.append(opener);return}
  if($('dialog[open]')||document.activeElement?.matches('input,select,textarea')){
   welcome.timer=setTimeout(welcome.schedule,500)
   return
  }
  show()
 }
 welcome.schedule()
}

// The welcome card is issued in Telegram. Manual offers keep their own forms.
function buildWelcomeCard(dialog){
 dialog.className='nt-welcome-card'
 dialog.innerHTML=`<div class="nt-card-layout">
  <button type="button" class="pass-x" aria-label="Закрыть предложение" autofocus>${ntIcon('close')}</button>
  <div class="nt-card-art"><img src="assets/client-card-4000.jpg" width="1440" height="900" alt="Карта клиента Natalia Trus Studio на 4 000 ₽"></div>
  <div class="nt-card-info">
   <div class="pass-eyebrow">Новым клиентам</div>
   <h2 id="pass-title">Подарок <em>от Натальи</em></h2>
   <p>Карта действует <strong>30&nbsp;дней</strong> с&nbsp;момента активации. Используйте её за&nbsp;несколько визитов.</p>
   <table aria-label="Сколько можно списать за одну процедуру">
    <thead><tr><th scope="col">Цена процедуры</th><th scope="col">Спишем с карты</th></tr></thead>
    <tbody>
     <tr><th scope="row">До 5 000 ₽</th><td>500 ₽</td></tr>
     <tr><th scope="row">5 000 – 9 999 ₽</th><td>1 000 ₽</td></tr>
     <tr><th scope="row">От 10 000 ₽</th><td>1 500 ₽</td></tr>
    </tbody>
   </table>
   <a class="btn" href="https://t.me/${ntConnection.assistant}?start=card" target="_blank" rel="noopener noreferrer">Активировать в Telegram ${ntIcon('send')}</a>
   <small>Покажите карту до&nbsp;оплаты. С&nbsp;акциями не&nbsp;суммируется, на&nbsp;деньги не&nbsp;обменивается.</small>
  </div>
 </div>`
 dialog.onclick=e=>{
  if(e.target===dialog||e.target.closest('.pass-x,.nt-card-info a'))dialog.close()
 }
}

function openSpecial(n){
 welcome.seen=true
 clearTimeout(welcome.timer)
 $('#welcome')?.remove()
 const dialog=document.createElement('dialog')
 dialog.id='welcome'
 dialog.setAttribute('aria-labelledby','pass-title')
 document.body.append(dialog)
 buildPass(dialog,n,specials[n][0])
 dialog.addEventListener('close',()=>dialog.remove(),{once:true})
 dialog.showModal()
}

function buildPass(dialog,n,id){
 const c=get(id)
 const zones=c.items.filter(i=>i.p>0&&!i.noPromo&&!i.label)
 const captions=['Тестовая зона','Лазерная эпиляция','Morpheus 8','Утренние часы']
 const notes=['Познакомьтесь с лазерной эпиляцией на небольшом участке кожи бесплатно.','Скидка на первую процедуру по методу «5 сеансов». Выберите зону, чтобы узнать цену.',specials[2][3],'Скидка на визит до 12:00. Выберите услугу из этого раздела.']
 const offer=specials[n][4]==='morning'?'До 12:00':'Первый визит'
 const art=Array.from({length:42},(_,i)=>'<ellipse rx="49" ry="92" transform="rotate('+i*180/42+') translate(0 23)"/>').join('')
 dialog.innerHTML=`<div class="pass-grid">
 <button class="pass-x" aria-label="Закрыть предложение" autofocus>${ntIcon('close')}</button>
 <div class="pass-scene" aria-hidden="true"><div class="pass-card">
 <svg viewBox="-120 -120 240 240" fill="none" stroke="currentColor" stroke-width=".5">${art}</svg>
 <span>Natalia Trus <small>Studio</small></span><strong></strong><i></i><img src="nt.svg?v=25" alt=""></div></div>
 <div class="pass-body"><div class="pass-eyebrow">Спецпредложение</div>
 <h2 id="pass-title"></h2>
 ${n===1?'<div class="pass-options"><button data-deal="1">Скидка '+firstPercent+'</button><button data-deal="0">Тест за 0 ₽</button></div>':''}
 <p class="pass-copy"></p>
 <div class="pass-test" hidden><span>Размер участка</span><b>10 × 10 см</b><span>Время</span><b>15 минут</b></div>
 <div class="pass-pick" ${zones.length?'':'hidden'}><label for="pass-zone">${n===1?'Зона':'Услуга'}</label>
 <select id="pass-zone">${zones.map((z,i)=>'<option value="'+i+'">'+z.n+'</option>').join('')}</select>
 <div class="pass-cost" aria-live="polite"></div></div>
 <form class="nt-offer" autocomplete="on">
 <div class="nt-fields">
 <label>Имя<input name="name" placeholder="Анна" minlength="2" maxlength="60" required autocomplete="given-name"></label>
 <label>Телефон<input type="tel" name="phone" required maxlength="32" placeholder="+7 900 000-00-00" autocomplete="tel"></label>
 <label>Электронная почта<input type="email" name="email" required maxlength="160" placeholder="name@example.ru" autocomplete="email"></label>
 </div>
 <label class="nt-consent"><input type="checkbox" name="consent" required><span>Соглашаюсь на обработку данных и передачу заявки Наталье и администратору сайта через Telegram для связи со мной.</span></label>
 <div class="nt-next-note">После заявки выберите время в YCLIENTS.</div>
 <button type="submit" class="btn pass-request">Отправить заявку ${ntIcon('send')}</button>
 <div role="status" aria-live="polite"></div>
 <a class="pass-direct" target="_blank" rel="noopener">Написать Наталье напрямую</a>
 </form>
 <div class="pass-links"><a data-more href="#/uslugi/${id}">К ценам</a><a href="#/predlozheniya">Все предложения ${ntIcon('arrow')}</a></div>
 </div></div>`
 localLinks(dialog)
 const find=s=>dialog.querySelector(s)
 const picker=find('#pass-zone')
 const form=find('.nt-offer')
 let order,details
 initOffer(form,dialog,()=>({order,details}))
 function update(deal){
  const [,,amount]=specials[deal]
  const test=deal===0
  const z=test?null:zones[picker.selectedIndex]
  find('.pass-card strong').textContent=amount
  find('.pass-card i').textContent=test?'Тестовая зона':offer
  find('#pass-title').textContent=captions[deal]
  dialog.querySelectorAll('[data-deal]').forEach(el=>el.setAttribute('aria-pressed',Number(el.dataset.deal)===deal))
  find('.pass-copy').textContent=notes[deal]
  find('.pass-pick').hidden=!z
  find('.pass-test').hidden=!test
  const quote=discount=>money(price({...z,c},{men:settings.men,[specials[deal][4]]:discount}))
  const cost=z?quote(true):''
  find('.pass-cost').innerHTML=z?'<span>'+z.d+'</span><s>'+quote(false)+'</s><b>'+cost+'</b>':''
  const req=find('.pass-direct')
  details=test?'Хочу уточнить условия бесплатной тестовой зоны 10 × 10 см.':
   'Хочу уточнить условия акции '+amount+' ('+offer.toLowerCase()+').\n'+c.title+(z?' · '+z.n+(settings.men&&c.menPlus?' (мужской прайс)':'')+' — '+cost:'')+'.'
  req.href=tg(details)
  order={kind:'offer',category:id,service:test?c.items.findIndex(r=>r.p===0):c.items.indexOf(z),men:!!settings.men}
  const more=find('[data-more]')
  if(test){delete more.dataset.spot;delete more.dataset.promo;more.textContent='О процедуре'}
  else{if(z)more.dataset.spot=c.items.indexOf(z);more.dataset.promo=String(deal);more.textContent='Цены со скидкой'}
 }
 picker.onchange=()=>update(n)
 dialog.onclick=e=>{
  const choice=e.target.closest('[data-deal]')
  if(choice)update(Number(choice.dataset.deal))
  if(e.target===dialog||e.target.closest('.pass-x,.pass-links a,.pass-direct'))dialog.close()
 }
 update(n)
}

function comparePacks(){
 const list=get('cosmo').items
 return `<section class="wrap nt-plans"><div>${label('Фотоомоложение')}${title('Разовый визит','или абонемент')}<p>Сравните стоимость трёх посещений. До покупки абонемента обсудите с Натальей, сколько процедур вам подходит.</p>
 ${ask('Хочу уточнить условия абонемента на фотоомоложение.')}</div>
 <div>${['Лицо','Лицо, шея и декольте'].map((name,i)=>{
  const single=list.filter(r=>r.n.startsWith('Фотоомоложение'))[i],pack=list.filter(r=>r.n.startsWith('Абонемент'))[i]
  return '<article><h3>'+name+'</h3><p>Один визит · '+single.d+'<b>'+cash(single.p)+'</b></p><p>Абонемент на 3 визита<b>'+cash(pack.p)+'</b></p><small>Экономия за три визита · '+cash(single.p*3-pack.p)+'</small></article>'
 }).join('')}</div></section>`
}
function verifiedVisit(){
 return `<section class="wrap nt-plans"><div>${label('Перед поездкой')}${title('Как добраться','до студии')}<p>Долгопрудный, Первомайская улица, 17. У студии есть парковка, в том числе места для людей с инвалидностью.</p>
 ${row(link('https://yandex.ru/maps/?rtext=~'+encodeURIComponent('Долгопрудный, Первомайская улица, 17'),'Построить маршрут'),link('tel:+79671252508','Позвонить','line'))}</div><div>
 <article><h3>Время приёма</h3><p>Понедельник — пятница<b>09:00–22:00</b></p><p>Выходные<b>По записи</b></p>${link(yc,'Посмотреть расписание','line')}</article>
 <article><h3>Наталья в базе мастеров</h3><p>Наталья Трус входит в базу специалистов, работающих по методу «5 сеансов». Найти её можно по фамилии или городу Долгопрудный.</p>${link('https://anyalasermama.com/baza','Открыть базу мастеров','line')}</article>
 </div></section>`
}
