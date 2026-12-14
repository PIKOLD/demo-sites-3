const $=(q,r=document)=>r.querySelector(q),all=(q,r=document)=>[...r.querySelectorAll(q)],rub=x=>x.toLocaleString('ru-RU')+' ₽',icon=i=>'<svg aria-hidden="true"><use href="#'+i+'"/></svg>'
const colors=[
 ['Вишня','#8b0619','#ffd5c4','#fff9d7','Глубокий вишнёвый, короткий миндаль и глянцевый финиш.'],
 ['Розовый френч','#f7c7bc','#f58a90','#981b13','Полупрозрачная розовая база с тонкой молочной линией на кончиках.'],
 ['Лимонный крем','#fff19a','#bbdcee','#99100b','Пастельный жёлтый с тёплым подтоном и мягкой овальной формой.'],
 ['Эспрессо','#542014','#f1c7a6','#ffedb8','Тёмный шоколад в один тон. Мягкий квадрат и глянцевое покрытие.']
]
const services=[['Маникюр с покрытием',2400,90],['Маникюр без покрытия',1500,50],['Педикюр с покрытием',3100,100],['Педикюр без покрытия',2200,70]]
const img=i=>'<span class="photo" style="--x:'+(i%2*100)+'%;--y:'+(Math.floor(i/2)*100)+'%"></span>'
function read(k,def){try{return JSON.parse(localStorage.getItem('laque3'+k))??def}catch{return def}}
function keep(k,o){try{localStorage.setItem('laque3'+k,JSON.stringify(o))}catch{}}
let hearts=read('likes',[]),tone=0,service=0,shade=-1,remove=false,nailart=false,day=0,clock='',route='',back=null,kind=0
const panel=$('#panel'),body=$('#body'),faq=$('#questions'),fmt=(t)=>t+' мин',price=i=>rub(services[0][1]+(i===1?500:0)),mins=i=>fmt(services[0][2]+(i===1?25:0))
const action=(s,fn)=>'<button class="red" data-act="'+fn+'">'+s+icon('arr')+'</button>'
const heart=i=>'<button class="heart" data-heart="'+i+'" aria-label="В избранное · '+colors[i][0]+'">'+icon('heart')+'</button>'
$('#mini').innerHTML=colors.map(([name],i)=>'<button aria-label="Выбрать цвет '+name+'" data-look="'+i+'" style="--r:'+[-9,5,-7,9][i]+'deg">'+img(i)+'</button>').join('')
$('#tiles').innerHTML=colors.map(([name],i)=>'<article class="tile"><button data-look="'+i+'" aria-label="'+name+' крупным планом">'+img(i)+'</button>'+heart(i)+'<div class="details"><button data-look="'+i+'">'+name+icon('arr')+'</button></div><p>'+price(i)+' · '+mins(i)+'</p></article>').join('')
function refresh(){all('[data-heart]').forEach(b=>{const yes=hearts.includes(+b.dataset.heart);b.setAttribute('aria-pressed',yes);b.classList.toggle('active',yes)});$('.saved').classList.toggle('active',!!hearts.length);$('#howmany').textContent=hearts.length;$('#num').textContent=hearts.length||''}
refresh()
const ids=k=>k===0?[0,1]:[2,3]
function prices(k){kind=k;all('#modes button').forEach((b,j)=>b.setAttribute('aria-pressed',k===j));$('#rates').innerHTML=ids(k).map(i=>'<button class="rate" data-service="'+i+'"><span><b>'+services[i][0]+'</b><small>'+fmt(services[i][2])+'</small></span><span class="cost">'+rub(services[i][1])+'</span>'+icon('arr')+'</button>').join('')+'<button class="rate" data-look="'+tone+'"><span><b>Как на фото</b><small id="like">'+colors[tone][0]+'</small></span><span class="cost">'+rub(services[k*2][1]+(tone===1?500:0))+'</span>'+icon('arr')+'</button>'}
all('#modes button').forEach((b,j)=>b.onclick=()=>prices(j))
function options(names,sel,attr){return names.map((t,i)=>'<button class="option" data-'+attr+'="'+i+'" aria-pressed="'+(sel===i)+'">'+t+'</button>').join('')}
$('#chips').innerHTML=colors.map(([c,col],i)=>'<button data-color="'+i+'" aria-label="'+c+'"><i style="--c:'+col+'"></i></button>').join('')
function paint(i){tone=i;let [t,p,b,f]=colors[i],el=$('.nailbox')
 el.style.cssText='--polish:'+p+';--fore:'+f+';--surface:'+b
 if(!matchMedia('(prefers-reduced-motion:reduce)').matches)$('.bottle').animate([{transform:'rotate(-11deg)'},{transform:'rotate(11deg) translateY(-10px)'},{transform:'rotate(-11deg)'}],{duration:650,easing:'ease-in-out'})
 $('#sample').textContent=t;all('#chips button').forEach((b,j)=>b.setAttribute('aria-pressed',i===j));prices(kind)}
paint(0)
const burger=$('#burger'),links=$('#links')
function menu(o){links.classList.toggle('shown',o);burger.setAttribute('aria-expanded',o);burger.setAttribute('aria-label',o?'Закрыть меню':'Меню')}
burger.onclick=()=>menu(!links.classList.contains('shown'))
document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)})
function openBox(key,cap,title,markup,prev=null){
 route=key;back=prev;$('#prev').style.visibility=prev?'visible':'hidden';$('#progress').textContent=cap
 body.innerHTML='<h2 tabindex="-1" id="headline">'+title+'</h2>'+markup
 if(!panel.open)panel.showModal()
 panel.scrollTop=0;$('#headline').focus({preventScroll:true});refresh()
}
$('#exit').onclick=()=>panel.close()
$('#prev').onclick=()=>back?.()
panel.addEventListener('click',e=>{if(e.clientX<panel.getBoundingClientRect().left)panel.close()})
function showLook(i,from=false){openBox('look','Цвет 0'+(i+1)+' / 04',colors[i][0],'<div>'+img(i)+'</div><div class="subtotal"><span>'+(kind?'Педикюр':'Маникюр')+' · '+fmt(services[kind*2][2]+(i===1?25:0))+'</span><strong>'+rub(services[kind*2][1]+(i===1?500:0))+'</strong>'+heart(i)+'</div><p>'+colors[i][4]+'</p>'+action('Записаться с этим цветом','chooseLook')+'<button class="textLink" data-look="'+((i+1)%4)+'">Следующий оттенок</button>',from?favorites:null);tone=i;paint(i)}
function favorites(){kind=0;prices(0);openBox('favorites','Сохранено в этом браузере','Мои <em>цвета</em>',hearts.length?hearts.map(i=>'<div class="savedrow">'+img(i)+'<button data-look="'+i+'"><b>'+colors[i][0]+'</b><br>'+price(i)+' · '+mins(i)+'</button>'+heart(i)+'</div>').join('')+'<p class="note">Выберите оттенок, чтобы посмотреть детали и записаться.</p>':'<p>Нажмите на сердечко у понравившегося маникюра. Оттенки останутся здесь до следующего визита.</p>'+action('Открыть палитру','palette'))}
const total=()=>services[service][1]+(remove?300:0)+(nailart?500:0),time=()=>services[service][2]+(remove?15:0)+(nailart?25:0)
function launch(i=0,s=-1,peel=false){service=i;shade=s;nailart=shade===1;remove=peel;day=0;clock='';plan()}
function summary(){return '<div class="subtotal" aria-live="polite" id="sum"><span>За визит · '+time()+' мин</span><strong>'+rub(total())+'</strong></div>'}
function plan(){let cat=service>=2?1:0;openBox('plan','Запись / 1 из 3','Ваш <em>визит</em>','<div class="modes">'+options(['Маникюр','Педикюр'],cat,'cat')+'</div><div class="choiceList">'+ids(cat).map(i=>'<button class="choose" data-proc="'+i+'" aria-pressed="'+(service===i)+'"><span><b>'+services[i][0]+'</b><small>'+fmt(services[i][2])+'</small></span><strong>'+rub(services[i][1])+'</strong></button>').join('')+'</div>'+(service%2?'':'<label>Оттенок<select id="shade"><option value="-1">Решу в студии</option>'+colors.map(([c],i)=>'<option value="'+i+'" '+(shade===i?'selected':'')+'>'+c+'</option>').join('')+'</select></label>')+'<div><label class="check"><input type="checkbox" id="off" '+(remove?'checked':'')+'>Снять гель · 15 мин, +300 ₽</label>'+(service%2?'':'<label class="check"><input type="checkbox" id="french" '+(nailart?'checked':'')+'>Френч · 25 мин, +500 ₽</label>')+'</div>'+summary()+action('Выбрать время','times')+'<p class="note">Демо. Стоимость и расписание для примера.</p>')
 const update=()=>$('#sum').outerHTML=summary()
 $('#off').onchange=e=>{remove=e.target.checked;update()}
 if($('#shade')){$('#shade').onchange=e=>{shade=+e.target.value;nailart=shade===1;$('#french').checked=nailart;update()};$('#french').onchange=e=>{nailart=e.target.checked;if(!nailart&&shade===1){shade=-1;$('#shade').value='-1'}update()}}
}
const dates=Array.from({length:8},(_,i)=>{let d=new Date;d.setDate(d.getDate()+i+1);return d})
const human=d=>dates[d].toLocaleDateString('ru-RU',{day:'numeric',month:'long',weekday:'short'})
function times(){openBox('times','Запись / 2 из 3','Дата <em>и время</em>','<div class="days">'+options(dates.map((d,i)=>'<span class="day">'+human(i).split(',')[0]+'<b>'+d.getDate()+'</b></span>'),day,'day')+'</div><b id="date"></b><div class="controls" id="slots"></div>'+summary()+action('Проверить запись','ticket')+'<p class="note">Показаны примеры свободного времени. Реальная бронь не создаётся.</p>',plan);slots()}
function list(){return (day%2?['09:30','11:15','14:00','16:15','18:15']:['10:00','12:45','15:00','17:30','19:00']).filter(s=>parseInt(s)*60+(+s.slice(-2))+time()<=20*60)}
function slots(){txt('date',human(day));let a=list();if(!a.includes(clock))clock='';$('#slots').innerHTML=options(a,a.indexOf(clock),'slot');$('[data-act=ticket]').disabled=!clock;all('[data-day]').forEach((b,i)=>b.setAttribute('aria-pressed',i===day))}
function txt(id,t){$('#'+id).textContent=t}
function ticket(){let info=['Laque • '+human(day)+' в '+clock,services[service][0],shade>=0?colors[shade][0]:'',remove?'Снятие геля':'',nailart&&shade!==1?'Френч':'',fmt(time())+' · '+rub(total())].filter(Boolean).join('\n')
 openBox('ticket','Запись / 3 из 3','Всё <em>верно?</em>','<p class="data" id="receipt"></p><p>Это предварительный расчёт. Время не забронировано.</p>'+action('Скопировать мой выбор','copy')+'<button data-act="plan" class="textLink">Изменить услуги</button>',times);txt('receipt',info)}
let amount=1,theme=0,who='',message=''
const sums=[2000,3000,5000,7000],papers=[['#fff1be','#be1713'],['#a51114','#ffddd3'],['#ffcfc7','#70121b']]
$('#ticks').innerHTML=Array.from({length:60},(_,i)=>'<path transform="rotate('+i*6+' 150 150)" stroke="#aa1511" stroke-width="'+(i%5?1.2:3)+'" d="M150 19V'+(i%5?23:30)+'"/>').join('')
let limit=1
const timings=[60,90,120]
$('#arc').setAttribute('d','M150 37A113 113 0 1 1 149.99 37')
$('#arc').setAttribute('pathLength','120')
$('#limit').innerHTML=options(['1 час','1,5 часа','2 часа'],limit,'duration')
function fits(){
 const mins=timings[limit],offset=$('#peel').checked?15:0
 all('[data-duration]').forEach((el,i)=>el.setAttribute('aria-pressed',i===limit))
 $('#arc').style.strokeDasharray=mins+' 130'
 $('#hand').style.transform='rotate('+(mins*3)+'deg)'
 $('#digital').innerHTML='<small>ВРЕМЯ</small>'+mins+' мин'
 const arr=services.map(([s,c,t],i)=>({i,s,t:t+offset,c:rub(c+(offset?300:0))})).filter(o=>o.t<=mins)
 $('#fit').innerHTML=arr.length?arr.map(({i,s,c,t})=>'<button class="rate" data-fast="'+i+'"><span><b>'+s+'</b><small>'+fmt(t)+(offset?' со снятием':'')+'</small></span><span class="cost">'+c+'</span>'+icon('arr')+'</button>').join(''):'<p>Со снятием нужно хотя бы 65 минут. Выберите перерыв подлиннее.</p>'
 all('[data-fast]').forEach(b=>b.onclick=()=>launch(+b.dataset.fast,-1,Boolean(offset)))
}
all('[data-duration]').forEach((b,i)=>b.onclick=()=>{limit=i;fits()});$('#peel').onchange=fits;fits()
const giftcard=()=>'<div class="face" style="--paper:'+papers[theme][0]+';--pen:'+papers[theme][1]+'"><div class="turn"><div class="card"><span>ДЕМО · СЕРТИФИКАТ</span>'+icon('logo')+'<b>'+rub(sums[amount])+'</b></div><div class="card reverse"><span id="to"></span><p id="words"></p><small>LAQUE · ДЕМО</small></div></div></div>'
function sample(){txt('to',who.trim()||'ДЛЯ ТЕБЯ');txt('words',message.trim()||'Пусть сегодня будет время для себя.')}
function gift(){openBox('gift','Сертификат / 1 из 3','Ваш <em>подарок</em>',giftcard()+'<b>Оформление</b><div class="controls">'+options(['Ваниль','Вишня','Пион'],theme,'paper')+'</div><b>Сумма</b><div class="controls">'+options(sums.map(rub),amount,'sum')+'</div>'+action('Добавить пожелание','letter')+'<p class="note">Создайте пример открытки без оплаты.</p>');sample()}
function letter(){openBox('letter','Сертификат / 2 из 3','Пару <em>слов</em>',giftcard()+'<label>Для кого<input id="name" maxlength="23" autocomplete="off" placeholder="Маше"></label><label>Пожелание<textarea id="msg" maxlength="64" rows="2" placeholder="Ты заслужила выходной!"></textarea></label>'+action('Посмотреть открытку','finish'),gift);$('#name').value=who;$('#msg').value=message;sample();requestAnimationFrame(()=>$('.face')?.classList.add('turned'));$('#name').oninput=e=>{who=e.target.value;sample()};$('#msg').oninput=e=>{message=e.target.value;sample()}}
function finish(){openBox('finish','Сертификат / 3 из 3','Открытка <em>готова</em>',giftcard()+'<button data-act="flip" class="textLink">Перевернуть открытку</button>'+action('Скачать открытку','png')+'<p class="note">Это демонстрационный макет. Деньги не списываются, оплатить им визит нельзя.</p>',letter);sample()}
async function download(){
 const c=document.createElement('canvas');c.width=1200;c.height=1500;let g=c.getContext('2d'),[bg,ink]=papers[theme];g.fillStyle=bg;g.fillRect(0,0,1200,1500);g.fillStyle=g.strokeStyle=ink;g.lineWidth=3;g.strokeRect(42,42,1116,1416)
 function print(s,y,f){g.font=f;g.textAlign='center';g.fillText(s,600,y,985)}
 await document.fonts.ready;print('П О Д А Р О Ч Н Ы Й   С Е Р Т И Ф И К А Т',165,'600 32px Text')
 g.save();g.translate(140,325);g.rotate(-.072);g.scale(1.75,1.75)
 all('#logo path').forEach(p=>{g.save();if(p.hasAttribute('transform'))g.translate(...p.getAttribute('transform').match(/-?\d+/g).map(Number));g.fill(new Path2D(p.getAttribute('d')),'evenodd');g.restore()});g.restore()
 print(rub(sums[amount]),805,'600 105px Text');print(who||'Для тебя',955,'italic 70px Script')
 let str='',lines=[];g.font='italic 50px Script'
 for(const s of $('#words').textContent.split(/\s+/)){if(str&&g.measureText(str+' '+s).width>920){lines.push(str);str=''}str=(str+' '+s).trim()}
 lines.push(str);lines.forEach((l,i)=>print(l,1120+(i-lines.length/2)*66,'italic 50px Script'));print('Демо студии Laque · Не действует для оплаты',1378,'400 30px Text')
 c.toBlob(blob=>{const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='Laque.png';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),15000)})
}
$('#makegift').onclick=gift
document.addEventListener('click',async e=>{
 if(!burger.contains(e.target))menu(false)
 const b=e.target.closest('button');if(!b)return;const d=b.dataset
 if(d.book!=null)launch()
 if(d.service!=null)launch(+d.service)
 if(d.look!=null){if(!panel.open&&!b.closest('#rates'))kind=0;showLook(+d.look,route==='favorites'&&panel.open)}
 if(d.color!=null)paint(+d.color)
 if(d.heart!=null){let i=+d.heart;hearts=hearts.includes(i)?hearts.filter(t=>t!==i):[...hearts,i];keep('likes',hearts);refresh();if(route==='favorites'&&panel.open)favorites()}
 if(d.fav!=null)favorites()
 if(d.cat!=null||d.proc!=null){service=d.proc!=null?+d.proc:2*Number(d.cat);if(service%2){shade=-1;nailart=false}plan()}
 if(d.day!=null){day=+d.day;clock='';slots()}
 if(d.slot!=null){clock=list()[+d.slot];slots();all('#slots button')[+d.slot].focus({preventScroll:true})}
 if(d.paper!=null){theme=+d.paper;gift()}
 if(d.sum!=null){amount=+d.sum;gift()}
 switch(d.act){
 case 'palette':panel.close();location.hash='looks';break
 case 'chooseLook':launch(2*kind,tone);break
 case 'times':times();break
 case 'ticket':if(clock)ticket();break
 case 'plan':plan();break
 case 'copy':try{await navigator.clipboard.writeText($('#receipt').textContent);b.textContent='Выбор скопирован'}catch{getSelection().selectAllChildren($('#receipt'));b.textContent='Текст выделен'}break
 case 'letter':letter();break
 case 'finish':finish();break
 case 'flip':$('.face').classList.toggle('turned');break
 case 'png':download()
 }
})
const calm=matchMedia('(prefers-reduced-motion: reduce)'),dock=$('.dock'),cover=$('.cover img'),pack=$('.envelope')
let busy=false
function scene(){busy=false
 const v=$('.hero').getBoundingClientRect()
 const onscreen=v.bottom<100;dock.classList.toggle('visible',onscreen);dock.inert=!onscreen
 if(calm.matches)return
 if(v.bottom>0)cover.style.setProperty('--zoom',1+Math.max(0,-v.top)/innerHeight*.105)
 const q=pack.getBoundingClientRect();if(q.bottom>0&&q.top<innerHeight)pack.style.setProperty('--pull',-10-39*Math.min(1,(innerHeight-q.top)/innerHeight*1.6)+'%')
 all('.tile').forEach((c,i)=>{if(innerWidth>940)c.style.setProperty('--drift',Math.max(0,$('#looks').getBoundingClientRect().top/innerHeight)*[20,75,46,98][i]+'px');else c.style.setProperty('--drift','0px')})
}
document.addEventListener('focusin',e=>{const target=e.target;if(panel.open||!target.matches(':focus-visible')||target.closest('header'))return
 const r=target.getBoundingClientRect(),top=$('header').offsetHeight
 if(r.top<top+6||r.bottom>innerHeight-(dock.inert?6:78))target.scrollIntoView({block:'center',behavior:'instant'})
})
function frame(){if(!busy){requestAnimationFrame(scene);busy=true}}
addEventListener('scroll',frame,{passive:true});addEventListener('resize',frame);scene()

