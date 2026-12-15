'use strict';
const $=s=>document.querySelector(s),qa=s=>Array.from(document.querySelectorAll(s)),query=new URLSearchParams(location.search),car=k=>archive.find(c=>c.k===k),rub=n=>n.toLocaleString('ru-RU')+' ₽',to=c=>c.port==='Москва'?'в Москве':'до '+c.port+'а',motion=!matchMedia('(prefers-reduced-motion: reduce)').matches;
function read(k){try{return JSON.parse(localStorage.getItem('dvapro-'+k))||[]}catch{return []}}
function keep(k,v){try{localStorage.setItem('dvapro-'+k,JSON.stringify(v))}catch{}}
function pop(text){const bar=$('[role=status]');bar.textContent=text;clearTimeout(window.toff);window.toff=setTimeout(()=>bar.textContent='',3000)}
const menu=$('.menu');function openMenu(on){menu.setAttribute('aria-expanded',on);$('header').classList.toggle('open',on)}
menu.onclick=()=>openMenu(!$('header').classList.contains('open'));addEventListener('keydown',e=>{if(e.key==='Escape')openMenu(false)});
let ids=read('saved').filter(k=>car(k)).slice(0,4);
function pin(){
 if($('#shelf')){
  const a=ids.map(car);
  $('#shelf').innerHTML=!a.length?'<p>Список пока пуст. Нажмите «Сравнить» у понравившихся моделей.</p><a class="go" href="cars.html">Выбрать автомобиль</a>':'<div class="scroller"><table><thead><tr><th>Автомобиль</th>'+a.map(c=>'<th><a href="auto-'+c.k+'.html">'+c.n+'<div class="photo"><img src="'+c.k+'-0.jpg" alt=""></div></a></th>').join('')+'</tr></thead><tbody>'+Object.entries({'Версия':c=>c.full,'Год':c=>c.y,'Кузов':c=>c.b,'Особенности':c=>c.detail,'Опубликовано':c=>c.date,'Стоимость':c=>rub(c.cost)+(c.disc?' (со скидкой на услуги)':''),'Выдача':c=>c.port,'В списке':c=>'<button data-pin="'+c.k+'">Убрать</button>'}).map(([t,f])=>'<tr><th>'+t+'</th>'+a.map(c=>'<td>'+f(c)+'</td>').join('')+'</tr>').join('')+'</tbody></table></div><a class="go text" href="cars.html">Весь архив →</a>';
  $('.flag').hidden=!a.length
 }
 qa('[data-count]').forEach(i=>i.textContent=ids.length);$('#nudge').hidden=!ids.length||!!$('#shelf')||!!$('#brief');
 qa('[data-pin]').forEach(b=>{const on=ids.includes(b.dataset.pin);b.textContent=on?($('#shelf')?'Убрать':'В списке'):'Сравнить';b.setAttribute('aria-pressed',on)});
 keep('saved',ids)
}
document.addEventListener('click',e=>{const x=e.target.closest('[data-pin]');if(!x)return;
 let k=x.dataset.pin;if(ids.includes(k))ids=ids.filter(v=>v!==k);else if(ids.length===4)return pop('Можно сравнить до четырёх вариантов. Уберите один в списке.');else ids.push(k);pin()});pin();
function flight(i){
 const c=archive[i];$('.origin em').textContent=['Кореи','Японии','Китая'][i];$('.fromtag').textContent=['Инчхон','Япония','Китай'][i];
 qa('[data-air]').forEach((b,j)=>b.setAttribute('aria-pressed',j===i));
 const t=$('.ticket');t.innerHTML='<a href="auto-'+c.k+'.html"><div class="pass"><small>'+c.country+'</small><i></i><small>'+c.port+'</small></div><div class="photo" style="--p:'+[57,54,57][i]+'%"><img alt="" src="'+c.k+'-0.jpg"></div><h3>'+c.n+' <span>'+c.y+'</span></h3><div class="rip"><strong>'+rub(c.cost)+'</strong><span><svg aria-hidden="true" focusable="false" width=".74em" height=".74em" viewBox="0 0 20 20" style="display:inline-block;flex:none;vertical-align:-.09em;pointer-events:none" fill="none"><path d="M4 16 16 4M5 4h11v11" stroke="currentColor" stroke-width="1.95" stroke-linecap="round" stroke-linejoin="round"/></svg></span></div><div class="note">Расчёт от '+c.date+' · '+to(c)+'</div></a>';
 if(motion)t.animate([{opacity:0,transform:'translateY(25px) rotateY(45deg)'},{opacity:1,transform:'none'}],{duration:560,easing:'cubic-bezier(.22,.72,.2,1)'});
 window.dispatchEvent(new CustomEvent('air',{detail:i}))
}
if($('.sky')){
 flight(0);qa('[data-air]').forEach((b,i)=>b.onclick=()=>flight(i))
}
function cash(v){return v.replace(/\D/g,'').slice(0,9)}
qa('[name=max],[name=hold]').forEach(f=>f.oninput=()=>{const n=cash(f.value);f.value=n?Number(n).toLocaleString('ru-RU'):''});
if($('#filters')){
 const f=$('#filters'),hold=$('#hold');if(query.get('hold')||matchMedia('(min-width:960px)').matches)$('#reserveBlock').open=true;hold.value=cash(query.get('hold')||'');hold.oninput=()=>{let n=+cash(hold.value);hold.value=n?n.toLocaleString('ru-RU'):'';update()};for(const x of f.elements)if(x.name)x.value=query.get(x.name)||x.value;
 function update(){
 const par=new URLSearchParams(new FormData(f)),total=+cash(par.get('max')),reserve=+cash(hold.value),max=total?Math.max(total-reserve,0):0,norm=s=>s.toLowerCase().replaceAll('ё','е').replace(/[^а-яa-z0-9]/g,''),q=norm(par.get('q'));
 par.set('hold',reserve||'');history.replaceState(null,'','?'+par.toString());
 $('#rem').textContent=total?'На автомобиль до пункта выдачи — '+rub(max):'Сначала введите бюджет в фильтре.';
 $('#budgetAsk').href='request.html?'+par;
 try{sessionStorage.setItem('dvFilters',JSON.stringify({max:total||'',hold:reserve||'',port:par.get('port')||''}))}catch{}
 $('#reserveBlock').classList.toggle('entered',reserve>0);
 let n=0;const cards=qa('.cards article'),area=$('.cards');
 const sort=par.get('sort');cards.sort((a,b)=>{let x=car(a.dataset.k),y=car(b.dataset.k);return sort==='cost'?x.cost-y.cost:sort==='y'?y.y-x.y:y.k-x.k}).forEach(item=>{
 const c=car(item.dataset.k);area.append(item);
 item.hidden=!!((total&&c.cost>max)||(par.get('b')&&par.get('b')!==c.b)||(par.get('port')&&par.get('port')!==c.port)||!norm(c.full+' '+c.country+' '+c.y).includes(q));if(!item.hidden)n++
 });
 $('#results').textContent=n?'Найдено '+n+' из '+archive.length:'Совпадений в архиве нет. Измените фильтры или запросите индивидуальный подбор.'
 }
 f.oninput=update;f.onreset=()=>{hold.value='';setTimeout(update)};f.onsubmit=e=>{e.preventDefault();update()};update()
}
if($('.posters')){
 const p=$('.posters'),els=qa('.thumbs button');
 els.forEach((a,i)=>a.onclick=()=>p.scrollTo({left:i*p.clientWidth,behavior:motion?'smooth':'instant'}));
 function sync(){els.forEach((a,i)=>a.setAttribute('aria-pressed',i===Math.round(p.scrollLeft/p.clientWidth)))}
 p.onscroll=sync;sync()
}
if($('#done')){
 const inputs=qa('.checklist input'),state=read('check');
 function save(){const a=inputs.map(e=>e.checked);keep('check',a);$('progress').value=a.filter(Boolean).length;$('#done').textContent=$('progress').value+' из 5'}
 inputs.forEach((c,i)=>{c.checked=!!state[i];c.onchange=save});save()
}
if($('#brief')){
 let stage=0;const f=$('#brief'),p=query.get('from'),set=p==='list'?ids.map(car):car(p)?[car(p)]:[],out=$('#out'),send=$('#brief a.go'),btns=qa('.crumbs button'),elem=f.elements;
 $('#short').innerHTML=set.map(c=>'<a href="auto-'+c.k+'.html">'+c.n+' · '+c.y+' <svg aria-hidden="true" focusable="false" width=".74em" height=".74em" viewBox="0 0 20 20" style="display:inline-block;flex:none;vertical-align:-.09em;pointer-events:none" fill="none"><path d="M4 16 16 4M5 4h11v11" stroke="currentColor" stroke-width="1.95" stroke-linecap="round" stroke-linejoin="round"/></svg></a>').join('');
 if(p==='link'||p==='swap'||p==='again')elem.mode.value=p;
 elem.model.value=set.length?set.map(c=>c.full+' '+c.y).join(', '):['Seltos','Audi Q3','BMW X3','Корея'].includes(p)?p:'';
 if(set.length){try{const old=JSON.parse(sessionStorage.getItem('dvFilters')||'{}');for(const name of ['max','hold','port'])if(!query.has(name)&&old[name])query.set(name,old[name])}catch{}}
 elem.hold.value=cash(query.get('hold')||'');elem.max.value=cash(query.get('max')||'');for(const el of [elem.max,elem.hold])el.oninput();
 if(query.has('port'))elem.city.value=query.get('port').slice(0,70);
 if(query.has('q'))elem.model.value=[query.get('b'),query.get('q')].filter(Boolean).join(' ').slice(0,450);
 let stash={};
 function extra(){
  const mode=elem.mode.value,desc={link:'Ссылка на автомобиль',swap:'Ваша машина, год, пробег',again:'Что нужно уточнить'}[mode];
  $('#extra').innerHTML=desc?'<label>'+desc+'<input name="info" maxlength="360" required></label>':'';
  if(elem.info){elem.info.value=stash[mode]||'';elem.info.oninput=()=>stash[mode]=elem.info.value}
 }
 extra();qa('[name=mode]').forEach(r=>r.onchange=extra);
 function draft(){const mode=elem.mode.value;
 out.value=['Здравствуйте!',{pick:'Интересует подбор автомобиля.',swap:'Интересует трейд-ин. У меня '+stash.swap,link:'Можно проверить и рассчитать машину по ссылке? '+stash.link,again:'Мы уже общались. '+stash.again}[mode],elem.model.value.trim(),...set.map(c=>'Пример: https://t.me/DVA_pro/'+c.k),elem.city.value.trim()&&'Доставка в город '+elem.city.value,elem.max.value&&'Бюджет до '+elem.max.value+' ₽',elem.hold.value&&'Из них на доставку и расходы планирую оставить '+elem.hold.value+' ₽',elem.method.selectedIndex&&'Оплата — '+elem.method.value,mode!=='again'&&'Подскажите актуальную стоимость, сроки и условия проверки.'].filter(Boolean).join('\n');out.oninput()
 }
 out.oninput=()=>{send.href='https://t.me/Manager_DVApro?text='+encodeURIComponent(out.value.trim());$('#copy').textContent='Скопировать'};
 $('#copy').onclick=async()=>{try{await navigator.clipboard.writeText(out.value);$('#copy').textContent='Скопировано'}catch{out.select();pop('Текст выделен. Скопируйте его.')}}
 function step(n){stage=n;qa('fieldset').forEach((el,i)=>{el.hidden=i!==stage;el.disabled=el.hidden});btns.forEach((b,i)=>{b.disabled=i>stage;b.setAttribute('aria-pressed',i===stage)});
 $('#prev').hidden=!stage;$('#next').hidden=stage===2;$('#next').textContent=stage?'Собрать сообщение':'Дальше';if(stage===2)draft()
 }
 function scroll(){f.scrollIntoView({block:'start',behavior:'instant'})}
 btns.forEach((b,i)=>b.onclick=()=>{if(i<stage)step(i)});
 f.onsubmit=e=>{e.preventDefault();if(stage===1&&+cash(elem.max.value)>0&&+cash(elem.max.value)<=+cash(elem.hold.value)){pop('Запас на доставку должен быть меньше бюджета.');elem.hold.focus();return}if(stage<2){step(stage+1);scroll()}};$('#prev').onclick=()=>{step(stage-1);scroll()};step(0)
}
if(motion){
 const ro=new IntersectionObserver(items=>items.forEach(({target:t,isIntersecting:on})=>{if(on){t.animate([{opacity:.2,transform:'translateY(20px)'},{opacity:1,transform:'none'}],{duration:530,easing:'ease-out'});ro.unobserve(t)}}));
 qa('.bar,.profile figure,.stage article,.diary article,.strip a,.flag').forEach(x=>ro.observe(x))
}


