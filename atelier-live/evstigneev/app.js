'use strict';
const $=(s,r=document)=>r.querySelector(s),all=(s,r=document)=>Array.from(r.querySelectorAll(s));
const press=(n,v)=>n.setAttribute('aria-pressed',String(v));
const write=(key,v)=>{try{localStorage.setItem('den:'+key,JSON.stringify(v))}catch{}};
const read=(key,f)=>{try{return JSON.parse(localStorage.getItem('den:'+key))??f}catch{return f}};
const saveFile=(name,text,csv=false)=>{
 const url=URL.createObjectURL(new Blob(['\ufeff',text],{type:csv?'text/csv;charset=utf-8':'text/plain;charset=utf-8'}));
 const a=document.createElement('a');a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),1500);
};
const menu=$('#menu'),hamburger=$('.burger');
hamburger.onclick=()=>{menu.showModal();hamburger.setAttribute('aria-expanded','true')};
menu.onclose=()=>hamburger.setAttribute('aria-expanded','false');
all('[data-close]').forEach(b=>b.onclick=()=>b.closest('dialog').close());
all('dialog').forEach(d=>d.addEventListener('click',e=>{if(e.target===d)d.close()}));
if($('[data-zoom]'))$('[data-zoom]').onclick=()=>$('.zoom').showModal();
all('[data-spot]').forEach(b=>b.onclick=()=>{
 all('[data-spot]').forEach(a=>press(a,a===b));
 all('[data-pane]').forEach(p=>p.hidden=p.dataset.pane!==b.dataset.spot)
});
let book=null,film=null;
if($('.book')){
 const box=$('.book');
 const displayBook=()=>import('./scene.js').then(m=>{book=m.makeBook(box);book?.(+($('details[data-step][open]')?.dataset.step||0))}).catch(()=>{});
 const io=new IntersectionObserver(obs=>{if(obs[0].isIntersecting){io.disconnect();displayBook()}},{rootMargin:'350px'});io.observe(box);
 all('[data-step]').forEach(d=>d.addEventListener('toggle',()=>{
  if(!d.open)return;
  all('[data-step]').forEach(a=>{if(a!==d)a.open=false});book?.(+d.dataset.step);
 }))
}
if($('.seal')){
 const d=$('#reel'),el=$('.brandfilm'),box=$('.cinema');
 const run=async()=>{
  el.classList.remove('running');void el.offsetHeight;el.classList.add('running');
  if(!film)try{film=(await import('./scene.js')).makeLogo(box)}catch{}
  if(film)film();else all('.mark path',box).forEach((p,j)=>p.animate([{opacity:0,transform:'translate(30px) rotateY(90deg)'},{opacity:1,transform:'none'}],{duration:910,delay:j*130,fill:'both',easing:'ease-out'}))
 };
 $('.seal').onclick=()=>{d.showModal();run()};$('#replay').onclick=run
}
if($('.readprogress')){
 const progress=()=>$('.readprogress').style.width=Math.min(100,100*scrollY/Math.max(1,$('article').offsetHeight-innerHeight+90))+'%';
 addEventListener('scroll',progress,{passive:true});progress()
}
if($('[data-browser]')){
 const rows=all('[data-genre]'),saved=new Set(read('articles',[])),q=$('.query input');
 let filter='Все';
 const normal=t=>t.toLowerCase().replaceAll('ё','е').replace(/\s+/g,' ').trim();
 function filterRows(){
  let n=0;
  for(const row of rows){
   const show=(filter==='Все'||row.dataset.genre===filter||filter==='Сохранённые'&&saved.has($('.save',row).dataset.save))&&(!q||normal($('a span',row).textContent).includes(normal(q.value)));
   row.hidden=!show;n+=Number(show)
  }
  all('[data-filter]').forEach(a=>press(a,a.dataset.filter===filter));
  if(q){$('.searchmeta output').textContent='Найдено '+n;$('#noresults').hidden=!!n;
   if(!n)$('#noresults').textContent=filter==='Сохранённые'&&!saved.size?'Пока нет закладок. Нажмите на значок слева от статьи, чтобы добавить её сюда.':'Совпадений нет. Измените запрос или выберите другую тему.'}
 }
 all('[data-filter]').forEach(a=>a.onclick=()=>{filter=a.dataset.filter;filterRows()});
 if(q){
  q.oninput=filterRows;$('[data-clear]').onclick=()=>{q.value='';filter='Все';filterRows()};
  all('.save').forEach(b=>{const id=b.dataset.save;press(b,saved.has(id));
   b.onclick=()=>{if(saved.has(id))saved.delete(id);else saved.add(id);press(b,saved.has(id));write('articles',[...saved]);filterRows()}
  })
 }
 filterRows()
}
all('.checklist').forEach(c=>{
 const key=location.pathname.split('/').pop(),boxes=all('input',c),state=read(key,[]);
 function refresh(){const data=boxes.map(b=>b.checked);write(key,data);$('output',c).textContent=data.filter(Boolean).length+' / '+data.length}
 boxes.forEach((b,i)=>{b.checked=!!state[i];b.onchange=refresh});
 refresh();
 $('[data-reset]',c).onclick=()=>{boxes.forEach(b=>b.checked=false);refresh()};
 $('[data-download]',c).onclick=()=>saveFile('Список — '+$('h1').textContent+'.txt',$('h1').textContent+'\r\n\r\n'+boxes.map(b=>(b.checked?'[+] ':'[ ] ')+b.parentElement.textContent).join('\r\n')+'\r\n\r\n'+location.href)
});
if($('#brief')){
 const f=$('#brief'),params=new URLSearchParams(location.search),project=params.get('project'),score=params.get('test');
 if(project&&/^[a-z0-9-]{1,30}$/.test(project)){
  const prev=read('subject',null);
  if(prev?.slug===project)f.elements.detail.value='Меня заинтересовал проект «'+prev.title+'». Хочу обсудить свой формат.'
 }
 if(score!==null&&/^\d{1,2}$/.test(score)&&+score<=27){f.elements.goal.selectedIndex=1;f.elements.detail.value='По тесту готовности у меня '+score+' из 27. Что стоит доработать в первую очередь?'}
 function update(){
  const val=k=>f.elements[k].value.trim(),count=f.elements.count;
  const parts=['Денис, здравствуйте! Хочу обсудить '+val('goal').toLowerCase()+'.'];
  if(val('sector'))parts.push('Бизнес — '+val('sector')+'.');
  if(val('city'))parts.push('Город — '+val('city')+'.');
  if(val('count')&&count.validity.valid)parts.push('Своих точек — '+val('count')+'.');
  if(val('detail'))parts.push(val('detail'));
  const str=parts.join('\n');$('#message').textContent=str;$('#tg').href='https://t.me/evst1gneev?text='+encodeURIComponent(str)
 }
 f.oninput=update;f.onsubmit=e=>e.preventDefault();update();
 $('#tg').onclick=e=>{if(!f.reportValidity())e.preventDefault()};
 all('[data-copy]').forEach(b=>{
  const old=b.innerHTML;
  b.onclick=async()=>{
   const t=b.dataset.copy.startsWith('#')?$(b.dataset.copy).textContent:b.dataset.copy;
   try{await navigator.clipboard.writeText(t);b.textContent='Скопировано'}catch{
    const range=document.createRange();range.selectNodeContents(b.dataset.copy.startsWith('#')?$('#message'):b.nextElementSibling);
    window.getSelection().removeAllRanges();window.getSelection().addRange(range);b.textContent='Выделено для копирования'
   }setTimeout(()=>b.innerHTML=old,2000)
  }
 })
}
if($('.projectlead'))write('subject',{slug:location.pathname.split('/').pop().replace('project-','').replace('.html',''),title:$('h1').textContent});
if($('#stage')){
 const list=[
 ['Бизнес приносит прибыль?','Сравните рентабельность своих точек с другими компаниями вашего формата.','Пока нет прибыли','Есть прибыль на уровне рынка','Рентабельность выше рынка','Разберите доходы и расходы работающей точки и проверьте прибыль с учётом будущих выплат сети.'],
 ['Сколько у вас собственных точек?','Успех одной локации бывает трудно повторить. Здесь важна практика открытия второй.','Одна или пока ни одной','От двух до четырёх','Пять и больше','Сопоставьте результаты разных локаций. Если объект один, проверьте формат на второй собственной точке.'],
 ['Как давно работает бизнес?','Полный год позволяет увидеть, как на спрос влияет смена сезонов.','Меньше года','От года до трёх лет','Больше трёх лет','Соберите показатели за полный год и сравните сильные и слабые месяцы.'],
 ['Как устроена работа команды?','Представьте, что новый управляющий должен открыть точку по вашим материалам.','Ещё нет команды и инструкций','Команда есть, процессы не описаны','Есть и команда, и описание процессов','Запишите порядок открытия и передайте инструкцию новому сотруднику для проверки.'],
 ['Есть бюджет на развитие сети?','Речь о ресурсах на разработку, команду и продвижение. Суммы взяты из теста Дениса и не являются ценой услуги.','Отдельного бюджета нет','До 5 млн ₽ включительно','Больше 5 млн ₽','Отделите бюджет на команду и запуск франшизы от денег на текущую работу.'],
 ['Как будет участвовать основатель?','Оцените, кто сможет подключаться к переговорам и первым запускам.','Не планирует участвовать','Будет контролировать со стороны','Будет участвовать лично','Выделите время собственника на запуск и передайте часть текущих задач управляющему.'],
 ['Где знают ваш бренд?','Учитывайте узнаваемость, которая может привести первых гостей в новую точку.','Пока мало знают даже дома','Знают в домашнем регионе','Знают в нескольких регионах','Соберите обращения из других городов и проверьте спрос за пределами своего региона.'],
 ['Где знают основателя?','Личное доверие к собственнику может повлиять на переговоры с кандидатами.','Основатель непубличен','Знают в своём городе','Знают в нескольких регионах','Подготовьте рассказ основателя о первой точке и опыте запуска следующей.'],
 ['Есть ограничения по регионам?','Учитывайте логистику, доступность сырья и возможность выезжать к партнёрам.','Можно работать только в одном регионе','Есть ограничения по части регионов','Региональных ограничений нет','Определите, до каких городов вы можете довезти продукт и отправить команду.']
 ];
 const dest=$('#stage'),answers=[];let idx=0;
 function draw(focus=false){
  $('#qnum').textContent=idx===9?'09':'0'+(idx+1);
  $('#meter').innerHTML=list.map((_,i)=>'<span class="'+(i<=idx?'active':'')+'"></span>').join('');
  if(idx===9){
   const block=answers.some((a,i)=>i<3&&a===0),sum=block?0:answers.reduce((s,a)=>s+[0,1,3][a],0);
   const rec=sum<8?'Сначала укрепите собственные точки и проверьте, какие процессы можно повторить.':sum<15?'Есть основа для франшизы. Перед запуском разберите слабые места модели.':'У бизнеса высокий потенциал по методике Дениса. Проверьте расчёты и план первого открытия на консультации.';
   const items=list.filter((_,i)=>answers[i]<2).map(q=>q[5]);
   if(!items.length)items.push('Сверьте условия для партнёра с моделью точки.','Подготовьте портрет франчайзи и план первой встречи.');
   const results=list.map((q,i)=>q[0]+' '+q[2+answers[i]]+' ('+(i<3&&!answers[i]?'× 0':'+'+[0,1,3][answers[i]])+')');
   dest.innerHTML='<h2>'+sum+' из 27</h2><p>'+rec+'</p>'+(block?'<p>Результат обнулили следующие ответы. '+results.filter((_,i)=>i<3&&!answers[i]).join('. ')+'</p>':'')+'<h3>Следующие шаги</h3><ul>'+items.map(t=>'<li>'+t+'</li>').join('')+'</ul><details><summary>Ответы и баллы</summary>'+results.map(t=>'<p>'+t+'</p>').join('')+'</details><div class="quiznav"><button class="line" id="again">Пройти заново</button><button class="line" id="report">Скачать разбор</button></div><a class="btn" href="contact.html?test='+sum+'">Обсудить результат</a>';
   $('#again').onclick=()=>{idx=0;answers.length=0;draw(true)};
   $('#report').onclick=()=>saveFile('Готовность к франшизе.txt',[sum+' из 27',rec,...items,'',...results,'https://evst1gneev.ru/check_up'].join('\r\n'))
  }else{
   const q=list[idx];
   dest.innerHTML='<h2>'+q[0]+'</h2><p>'+q[1]+'</p><div>'+q.slice(2,5).map((t,i)=>'<button class="choice" aria-pressed="'+(i===answers[idx])+'">'+t+'</button>').join('')+'</div><div class="quiznav"><button class="line" id="prev" '+(!idx?'disabled':'')+'>Назад</button><button class="btn" id="next" '+(answers[idx]===undefined?'disabled':'')+'>'+(idx===8?'Узнать результат':'Дальше')+'</button></div>';
   all('.choice').forEach((b,i)=>b.onclick=()=>{answers[idx]=i;all('.choice').forEach(a=>press(a,a===b));$('#next').disabled=false});
   $('#prev').onclick=()=>{idx--;draw(true)};$('#next').onclick=()=>{idx++;draw(true)}
  }
  if(focus){dest.focus({preventScroll:true});if(innerWidth<741||dest.getBoundingClientRect().top<0||dest.getBoundingClientRect().bottom>innerHeight)dest.scrollIntoView({block:'start',behavior:'instant'})}
 }
 draw()
}

if($('#numbers')){
 const f=$('#numbers'),fields=all('input',f),fmt=new Intl.NumberFormat('ru-RU',{maximumFractionDigits:2}),money=n=>fmt.format(n)+' ₽',csv=$('[data-csv]');
 let rows=[],sel=0;
 $('.bars').innerHTML=Array.from({length:12},(_,i)=>'<button aria-label="Месяц '+(i+1)+'"><span>'+(i+1)+'</span></button>').join('');
 const bars=all('.bars button');
 function select(i){
  sel=i;bars.forEach((b,j)=>b.setAttribute('aria-current',j===i?'true':'false'));
  const [m,open,run,fee,roy,exp,rest]=rows[i];
  $('.monthinfo').textContent='Месяц '+m+' · '+money(rest)+' · новых точек '+open+', работает '+run+'.'
 }
 bars.forEach((b,i)=>b.onclick=()=>select(i));
 function calculate(){
  const valid=f.checkValidity();
  $('#invalid').textContent=valid?'':'Проверьте выделенные поля. Месяц должен быть от 1 до 12, ставка от 0 до 100%.';
  csv.disabled=!valid;
  if(!valid){$('#net').textContent='—';$('#months').textContent='';$('.bars').hidden=true;$('.monthinfo').textContent='Уточните данные для расчёта.';$('#metrics').textContent='';return}
  $('.bars').hidden=false;
  const [old,n,start,fee,sales,rate,support,base]=fields.map(i=>+i.value),open=Array(12).fill(0);
  for(let j=0;j<n;j++)open[start-1+Math.floor(j*(13-start)/n)]++;
  let run=old;
  rows=open.map((v,i)=>{
   run+=v;const payment=v*fee,royalty=Math.round(sales*run*rate)/100,cost=run*support+base;
   return [i+1,v,run,payment,royalty,cost,Math.round((payment+royalty-cost)*100)/100]
  });
  const sum=i=>rows.reduce((a,b)=>a+b[i],0),vals=rows.map(row=>row[6]),min=Math.min(0,...vals),max=Math.max(0,...vals),range=max-min||1;
  $('#net').textContent=money(sum(6));
  $('.bars').style.setProperty('--zero',-min/range*100+'%');
  bars.forEach((b,i)=>{
   const v=vals[i];b.style.setProperty('--h',Math.abs(v)/range*100+'%');b.style.setProperty('--y',(Math.min(0,v)-min)/range*100+'%');b.classList.toggle('loss',v<0);b.title='Месяц '+(i+1)+' · '+money(v)
  });
  $('#metrics').innerHTML=['Взносы','Роялти','Расходы'].map((t,i)=>'<div><dt>'+t+'</dt><dd>'+money(sum(3+i))+'</dd></div>').join('');
  $('#months').innerHTML=rows.map(row=>'<tr>'+row.map(v=>'<td>'+fmt.format(v)+'</td>').join('')+'</tr>').join('');
  select(sel)
 }
 f.oninput=calculate;f.onsubmit=e=>e.preventDefault();f.onreset=()=>setTimeout(()=>{sel=0;calculate()});
 $('#sample').onclick=()=>{[2,4,1,350000,1200000,4,13000,95000].forEach((v,i)=>fields[i].value=v);calculate()};
 csv.onclick=()=>saveFile('Расчёт сети.csv',[all('th').map(t=>t.textContent).join(';'),...rows.map(r=>r.join(';').replaceAll('.',',')),'',...fields.map(v=>v.parentElement.textContent.trim()+';'+v.value.replace('.',','))].join('\r\n'),true);
 calculate()
}
