const $=s=>document.querySelector(s),cfg=JSON.parse($('#config').textContent)
const menu=$('.menu')
menu.onclick=()=>menu.setAttribute('aria-expanded',$('header').classList.toggle('open'))
function hide(){menu.setAttribute('aria-expanded',false);$('header').classList.remove('open')}
$('nav').onclick=hide
document.addEventListener('keydown',e=>{if(e.key==='Escape')hide()})
if($('#setup')) launch()
function launch(){
 const {slug:s,brand,opts:O,sub:S,detail:D,photos}=cfg
 const area=$('#setup'),preset=Number(new URLSearchParams(location.search).get('item'))||0
 const rub=x=>x.toLocaleString('ru')+' ₽'
 const common=['Первый шаг','Второй шаг','Третий шаг']
 const plans={
 vector:[['Где вы сейчас?', 'Работаю и хочу роста','Ищу работу','Пробую другую сферу'],['Что пока мешает?', 'Не знаю, на что опереться','Не хватает обратной связи','Мало времени'],['Сколько времени есть на неделе?','Полчаса','Два часа','Полдня']],
 brew:[['Какой кофе вам ближе?',...O],['Профиль вкуса','Шоколад','Фрукты','Орех'],['Куда зайдёте?','В центре','У парка','У метро']],
 laque:[['Что планируете?',...O],['Покрытие','Вишня','Пудра','Бордовый','Без покрытия'],['Нужно снять покрытие?','Без снятия','Со снятием'],['Когда удобно?','Утро','День','Вечер']],
 kontur:[['Тип заказа',...O],['Материал','Сталь','Алюминий','Нужна рекомендация'],['Исходные данные','Чертёж','3D-модель','Есть только эскиз'],['Срок','В течение месяца','В этом квартале','По согласованию']],
 debet:[['Кому нужен учёт?',...O],['Документов в месяц','До 30','31–100','Более 100'],['Дополнительно','Только сопровождение','Восстановить учёт','Проверить базу']],
 start:[['Какой сайт запускаем?',...O],['Что уже есть?','Текст и фотографии','Готовый макет','Только идея'],['Как принимаем заявки?','Форма','Мессенджер','Календарь']],
 dom:[['Этап работ',...O],['Площадь объекта','До 80 м²','80–150 м²','Более 150 м²'],['Что уже готово?','Участок','Проект','Нужен выезд']],
 scene:[['Когда присоединитесь?',...O],['Количество гостей','Приду один','Будем вдвоём'],['Пожелания по меню','Основное','Без мяса','Уточню лично']],
 studio:[['Что снимаем или собираем?',...O],['Формат бизнеса','Личный бренд','Студия','Компания'],['Какие материалы готовы?','Сценарий','Исходники','Пока только идея']],
 path:[['Откуда пришёл клиент?',...O],['Что выбрал на сайте?','Расчёт цены','Консультация','Примеры работ'],['Следующий шаг','Перейти в чат','Запросить звонок']],
 class:[['Моя цель',...O],['Время на занятия','15 минут в день','Час вечером','Выходной'],['Где удобнее учиться?','На телефоне','На компьютере']],
 edition:[['Визуальный акцент',...O],['Тип пространства','Офис','Дом','Студия'],['Палитра','Светлая','Контрастная','Тёплая']],
 traffic:[['Сегмент',...O],['Канал','Поиск','Рекомендации','Реклама']],
 shift:[['Вариант старта',...O],['Как удобнее?','Вживую','В записи'],['Когда готовы начать?','Сейчас','После праздников']],
 lead:[['Главная задача',...O],['Что уже используете?','Соцсети','Сайт','Реклама'],['Формат разбора','Созвон','Переписка']],
 point:[['Цель',...O],['Зачем нужен сайт?','Собирать заявки','Показать работы','Начать продажи']],
 line:[['Что хочется проработать?',...O],['Формат упражнения','Тест','Самостоятельная работа','Кейс']]
 }
 let state=[Math.min(2,Math.max(0,Math.floor(preset))),0,0,0], fields=plans[s]||[], basket=[0,0,0,0,0,0],count=1
 const swatches=['#c33842','#e3aa9e','#681535','#f7e2df']
 const products=['Молоток','Набор отвёрток','Набор свёрл','Сменные биты','Ящик для инструмента','Органайзер']
 let html=fields.map(([q,...v],i)=>'<div class="field" role="group" aria-label="'+q+'"><strong>'+q+'</strong>'+v.map((a,j)=>'<button data-i="'+i+'" data-j="'+j+'">'+(s==='laque'&&i===1?'<i class="hue" style="background:'+swatches[j]+'"></i>':'')+a+'</button>').join('')+'</div>').join('')
 function slider(l,id,min,max,start,step=1){return '<div class="field"><label for="'+id+'">'+l+' <output></output></label><input id="'+id+'" type="range" min="'+min+'" max="'+max+'" value="'+start+'" step="'+step+'"></div>'}
 if(s==='frame')html=slider('Посещений за месяц','visits',100,10000,1500,100)+slider('Текущая конверсия, %','conv',1,12,2)+slider('Проверяемый вариант, %','hyp',1,12,4)
 if(s==='pulse')html=slider('Вес страницы, МБ','weight',1,24,8)+slider('После оптимизации, МБ','target',.5,10,1,.5)+slider('Канал, Мбит/с','speed',1,50,8)
 if(s==='kontur')html+='<div class="field"><label for="count">Размер партии, шт.</label><input type="number" value="10" min="1" max="999999" id="count"></div>'
 if(s==='forma')html='<div class="field"><label for="search">Найти по названию или артикулу</label><input type="search" id="search" placeholder="Например, 103"></div>'+products.map((q,i)=>'<div class="productRow" data-index="'+i+'"><img src="../'+photos[i%photos.length]+'.jpg" alt=""><span><small>FT-'+(101+i)+'</small>'+q+'</span><button aria-label="Убрать '+q+'" data-minus="'+i+'">−</button><b>0</b><button aria-label="Добавить '+q+'" data-add="'+i+'">+</button></div>').join('')+'<p id="empty"></p>'
 area.innerHTML=html
 if(s==='forma'&&location.search)$('#search').value=products[state[0]*2]
 if(s==='scene'||s==='class'){
 const calendar=document.createElement('button')
 calendar.className='cta';calendar.textContent='В календарь'
 calendar.onclick=()=>{
 const day=new Date(Date.now()+86400000).toISOString().slice(0,10).replaceAll('-','')
 const data=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//KD//Demo//RU','BEGIN:VEVENT','UID:'+crypto.randomUUID()+'@kd-code.ru','DTSTAMP:'+new Date().toISOString().replace(/[-:]/g,'').slice(0,15)+'Z','DTSTART;VALUE=DATE:'+day,'SUMMARY:Демо / '+brand+' — '+O[state[0]],'END:VEVENT','END:VCALENDAR'].join('\r\n')
 const dl=document.createElement('a');dl.href=URL.createObjectURL(new Blob([data],{type:'text/calendar'}));dl.download='demo.ics';dl.click();setTimeout(()=>URL.revokeObjectURL(dl.href),3000)
 }
 calendar.textContent='Пример события на завтра (.ics)'
 $('#copied').before(calendar)
 }
 if(s==='line')$('#copy').firstChild.textContent='Скачать план'
 function render(){
  const [i,j,k,l]=state
  area.querySelectorAll('[data-i]').forEach(b=>b.setAttribute('aria-pressed',state[b.dataset.i]===+b.dataset.j))
  let answer=S[i], lines=fields.map((f,n)=>f[state[n]+1]), result=D[i]+'\n\n'+lines.join(' · ')
  $('#copied').textContent=''
  if(s==='vector')result=['Начните с одного достижения и его пользы для команды.','Попросите коллегу назвать вашу сильную сторону и один навык для развития.','Забронируйте в календаре 15 минут без встреч.'][j]+'\n\n'+D[i]+'\n\n'+['Сегодня запишите первый шаг.','За два часа подготовьте черновик и попросите отзыв.','Выделите часть дня на проверку плана с коллегой.'][k]
  if(s==='brew'){answer=S[i]+' · '+rub([190,240,290][i]);result=D[i]+'\n\nЗаказ для бариста\n'+S[i]+', профиль «'+lines[1]+'».\nКофейня — '+lines[2].toLowerCase()+'.';$('.sample img').src='../'+['coffee10','coffee31','coffee0'][i]+'.jpg'}
  if(s==='laque'){answer=rub([1600,2200,3500][i]+(j===3?0:i===2?1200:600)+k*300);result=lines.join(' · ')+'\n\nПримерная длительность — '+([45,60,75][i]+k*15+(j===3?0:30))+' мин.\nАдминистратор уточнит свободное время.';$('.sample').style.borderBottom='13px solid '+swatches[j]}
  if(s==='kontur'){
   count=Number($('#count').value);const ok=Number.isInteger(count)&&count>0&&count<1000000
   $('#copy').disabled=!ok;answer=ok?O[i]:'Уточните количество'
   result=ok?lines.join(' · ')+'\nПартия — '+count+' шт.\n\n'+['Приложите чертёж с размерами и допусками.','Укажите формат файла и версию модели.','Добавьте фото или схему с основными размерами.'][k]:'Введите от 1 до 999 999 штук.'
  }
  if(s==='forma'){
   let shown=0,ls=[],q=$('#search').value.trim().toLowerCase()
   area.querySelectorAll('.productRow').forEach((el,n)=>{
    el.querySelector('b').textContent=basket[n]
    el.querySelector('button').disabled=!basket[n]
    if(basket[n])ls.push('FT-'+(101+n)+' '+products[n]+' × '+basket[n])
    el.hidden=!(products[n]+' FT-'+(101+n)).toLowerCase().includes(q)
    if(!el.hidden)shown++
   })
   $('#empty').textContent=shown?'':'Совпадений нет. Попробуйте часть названия.'
   answer=ls.length?'Запрос цен и наличия':'Пока ничего не выбрано'
   $('#copy').disabled=!ls.length
   result=ls.length?'Прошу прислать прайс и срок поставки.\n\n'+ls.join('\n')+'\n\nВсего единиц — '+basket.reduce((a,b)=>a+b,0):'Добавьте товары кнопкой «+». При поиске выбор сохранится.'
  }
  if(s==='debet')answer=j===2?'Расчёт по объёму':('от '+rub([4000,8000,14000][i]+j*3000)+' в месяц')
  if(s==='path'){answer='Карточка обращения';result='Источник — '+['search','network','return'][i]+'\nЗапрос — '+lines[1]+'\nДействие — '+lines[2]+'\n\nЧерновик для чата\nЗдравствуйте! Меня интересует '+lines[1].toLowerCase()+'. '+(k?'Договоримся о звонке?':'Подскажите следующий шаг?')}
  if(s==='traffic'){answer=['Попробуйте первый урок','С чего начать именно вам?','Рассчитать поставку'][i];result=D[i]+'\n\nКнопка «'+S[i]+'»\nКанал — '+lines[1]}
  if(s==='edition')$('.sample img').src='../'+photos[i]+'.jpg'
  if(s==='frame'||s==='pulse'){
   let [a,b,c]=[...area.querySelectorAll('input')].map(e=>{e.previousElementSibling.querySelector('output').textContent='· '+e.value;return Number(e.value)})
   if(s==='frame'){answer=Math.round(a*c/100)+' обращений';result='Текущий вариант — '+Math.round(a*b/100)+'\nПри '+c+'% — '+Math.round(a*c/100)+'\n\nРасчёт на '+a+' посещений. Это модель для проверки гипотезы, без прогноза продаж.'}
   else{answer=(a*8/c).toFixed(1)+' с → '+(b*8/c).toFixed(1)+' с';result='Передача '+a+' МБ и '+b+' МБ по каналу '+c+' Мбит/с.\n\nУсловный расчёт без времени ответа сервера и отрисовки. Для замера нужен адрес страницы.'}
  }
  $('#answer').textContent=answer
  $('#result').textContent=result
 }
 area.addEventListener('click',e=>{
  const b=e.target.closest('button')
  if(!b)return
  if(b.hasAttribute('data-i'))state[b.dataset.i]=+b.dataset.j
  if(b.hasAttribute('data-add'))basket[b.dataset.add]++
  if(b.hasAttribute('data-minus'))basket[b.dataset.minus]=Math.max(0,basket[b.dataset.minus]-1)
  render()
 })
 area.addEventListener('input',render)
 document.querySelectorAll('[data-preset]').forEach(a=>a.onclick=e=>{if(fields.length){state[0]=+a.dataset.preset;render()}})
 $('#copy').onclick=async()=>{
  const value=$('#answer').textContent+'\n'+$('#result').textContent
  if(s==='line'){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([value],{type:'text/plain;charset=utf-8'}));a.download='План урока.txt';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000);return}
  try{await navigator.clipboard.writeText(value);$('#copied').textContent='Текст скопирован'}catch{const r=document.createRange();r.setStartBefore($('#answer'));r.setEndAfter($('#result'));getSelection().removeAllRanges();getSelection().addRange(r);$('#copied').textContent='Скопируйте выделенный текст'}
 }
 render()
}
