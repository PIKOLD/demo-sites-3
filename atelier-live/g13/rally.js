'use strict';
const $=s=>document.querySelector(s),all=s=>Array.from(document.querySelectorAll(s)),params=new URLSearchParams(location.search),money=v=>v.toLocaleString("ru-RU")+" ₽",storyKey='g13:collection3',red=matchMedia('(prefers-reduced-motion: reduce)').matches;
let saved=[];try{saved=JSON.parse(localStorage.getItem(storyKey)||"[]").filter(k=>Number.isInteger(k)&&lineup[k-1]).slice(0,3)}catch{}
let warn=0;
function show(msg){let box=$('.status');box.textContent=msg;clearTimeout(warn);warn=setTimeout(()=>box.textContent='',2750)}
function active(b,x){b.setAttribute('aria-pressed',String(x))}
function refresh(){
 all('[data-count]').forEach(x=>x.textContent=saved.length);
 all('[data-compare]').forEach(el=>{
  const on=saved.includes(+el.dataset.compare);active(el,on);el.textContent=on?($('#matrix')?'Убрать':'В сравнении'):'Сравнить'
 });
 $('#tray').hidden=!saved.length||!!$('#matrix')||!!$('#draft');
 try{localStorage.setItem(storyKey,JSON.stringify(saved))}catch{}
}
function toggle(x){
 if(saved.includes(x))saved=saved.filter(j=>j!==x);else if(saved.length>=3){show("В сравнении три модели. Сначала уберите одну.");return}else saved.push(x);
 if($('#matrix'))compare();refresh()
}
document.addEventListener('click',e=>{const el=e.target.closest('[data-compare]');if(el)toggle(+el.dataset.compare)});
const clampMenu=(on)=>{$('.drawer').hidden=!on;$('#menu').setAttribute('aria-expanded',on);document.body.classList.toggle('navopen',on)};
$('#menu').onclick=()=>clampMenu($('.drawer').hidden);$('.drawer').onclick=()=>clampMenu(false);addEventListener('keydown',e=>{if(e.key==='Escape')clampMenu(false)});
let hd=$("header");const scroll=()=>{hd.classList.toggle('dark',!!(scrollY>36));if($(".pista")&&!red&&scrollY<innerHeight)$(".pista video").style.translate='0 '+scrollY*.19+'px'};scroll();addEventListener('scroll',scroll,{passive:true});
function card(v){
 return '<article class="gear"><a href="model-'+v.id+'.html"><div class="gearphoto"><img loading="lazy" alt="" src="'+v.img+'"></div><small>'+v.y+' / '+gtypes[v.k]+' / Под заказ</small><h3>'+v.name.replaceAll('<','&lt;')+'</h3><strong>'+money(v.price)+'</strong></a><button data-compare="'+v.id+'">Сравнить</button></article>'
}
if($('#pause')){
 const v=$('.pista video'),pause=$('#pause');
 let auto=!red&&!navigator.connection?.saveData;
 function status(){pause.innerHTML=v.paused?'<svg width="14" height="14" aria-hidden="true" viewBox="0 0 16 16"><path fill="currentColor" d="M3 1.5 14 8 3 14.5Z"/></svg>':'<svg width="14" height="14" aria-hidden="true" viewBox="0 0 16 16"><path fill="currentColor" d="M3 2h3v12H3zm7 0h3v12h-3z"/></svg>';pause.setAttribute('aria-label',v.paused?'Включить видео':'Пауза')}
 v.onplay=v.onpause=status;if(!auto){v.autoplay=false;v.pause()}status();
 function play(){v.play().catch(()=>status())}
 pause.onclick=()=>{auto=v.paused;auto?play():v.pause()};
 new IntersectionObserver(es=>{if(!es[0].isIntersecting)v.pause();else if(auto)play()}).observe(v);
 let surf=0,n=1;
 function match(){
  const kinds=[[0],[1,2],[3]][surf],list=lineup.filter(v=>kinds.includes(v.k)&&parseInt(v.spec['Количество мест'])>=n).sort((a,b)=>a.price-b.price);
  all('[data-s]').forEach(b=>active(b,+b.dataset.s===surf));all('[data-cr]').forEach(b=>active(b,+b.dataset.cr===n));
  let key=kinds.join(','),target='catalog.html?kind='+key+'&seats='+(n===1?0:n);
  $('#habitat').textContent=['01 • Снежный склон','02 • Пересечённая местность','03 • Открытая вода'][surf];
  $('#pos').textContent='G13 / 0'+(surf+1);
  $('.mount').dataset.surface=surf;window.dispatchEvent(new Event('surface'));
  $('#pick').innerHTML=list.length?'<b>'+['Снегоходы','Квадроциклы и багги','Гидроциклы'][surf]+' · от '+money(list[0].price)+'</b><a class="primary" href="'+target+'">Смотреть подборку ('+list.length+') <svg aria-hidden="true" focusable="false" width=".9em" height=".9em" viewBox="0 0 20 20" style="display:inline-block;flex:none;vertical-align:-.09em;pointer-events:none" fill="none"><path d="M4 16 16 4M5 4h11v11" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"/></svg></a>':'<p>Для такой группы не нашлось одной машины. Подберём несколько.</p><a class="primary" href="order.html">Связаться</a>'
 }
 all('[data-s]').forEach(b=>b.onclick=()=>{surf=+b.dataset.s;match()});all('[data-cr]').forEach(b=>b.onclick=()=>{n=+b.dataset.cr;match()});match()
}
if($('#collection')){
 const f=$('.filters'),el=$('#collection'),kind=(params.get('kind')||'').split(',').filter(x=>/^[0-3]$/.test(x)).map(Number);
 const count=$('#sum');let shown=Math.max(12,Math.min(110,+params.get("n")||12)),current=[];
 for(let e of f.elements)if(params.has(e.name))e.value=params.get(e.name);
 if(kind.length){$('#ctitle').textContent=kind.length===1?gtypes[kind[0]]:'Бездорожье';$('#preface').textContent=kind.map(k=>about[k]).join(' ')}
 all('.catlinks a').forEach((a,j)=>{if(kind.includes(j-1)||!j&&!kind.length)a.classList.add('active')})
 let search=x=>x.toLowerCase().replace(/[^a-zа-я0-9]/gi,'');
 function fill(){
  let vals=Object.fromEntries(new FormData(f)),q=search(vals.q.trim()),brands=vals.brand,y=+vals.seats;
  current=lineup.filter(v=>(!kind.length||kind.includes(v.k))&&(!brands||v.brand===brands)&&(!y||(y==1?parseInt(v.spec['Количество мест'])==1:parseInt(v.spec['Количество мест'])>=y))&&(!vals.budget||v.price<=+vals.budget)&&search(v.name+' '+v.y+' '+gtypes[v.k]).includes(q));
  current.sort((a,b)=>vals.sort==='abc'?a.name.localeCompare(b.name):(a.price-b.price)*(vals.sort==='high'?-1:1));render()
 }
 function render(){
  const parts=new URLSearchParams(new FormData(f));if(kind.length)parts.set('kind',kind.join(','));if(shown>12)parts.set('n',shown);
  try{history.replaceState(null,'','?'+parts.toString())}catch{}
  count.textContent='Подходит моделей · '+current.length;
  el.innerHTML=current.slice(0,shown).map(card).join('')||'<p>Ничего не нашлось. Попробуйте убрать одно условие или <a href="order.html">уточните модель у менеджера</a>.</p>';
  $('#more').hidden=shown>=current.length;refresh()
 }
 f.oninput=()=>{shown=12;fill()};f.onsubmit=e=>{e.preventDefault();fill()};$('#more').onclick=()=>{shown+=12;render()};fill()
}
function compare(){
 let selected=saved.map(n=>lineup[n-1]);const node=$('#matrix');$('#askall').hidden=$('#reset').hidden=!selected.length;
 if(!selected.length){node.innerHTML='<p>Здесь будут модели, на которых вы нажмёте «Сравнить».</p>';return}
 let keys=Object.keys(selected[0].spec);
 node.style.setProperty('--cols',selected.length);
 node.innerHTML='<div class="mtop">'+selected.map(card).join('')+'</div>'+keys.map(k=>'<div class="mline"><b>'+k+'</b><div>'+selected.map(t=>'<span>'+t.spec[k].replaceAll('<','&lt;')+'</span>').join('')+'</div></div>').join('')
}
if($('#matrix')){$('#reset').onclick=()=>{saved=[];compare();refresh()};compare()}
refresh();
if($('.mainpic')){$('.mainpic').onclick=()=>$('.zoom').showModal();$('.zoom').onclick=ev=>{if(ev.target===$('.zoom'))$('.zoom').close()}}
if($('#verify'))$('#verify').oninput=e=>{
 let list={pavel_g13_auto:'Павел',igor_dudin_g13:'Игорь',evgenii_g13:'Евгений'};
 let k=e.target.value.trim().toLowerCase().replace(/^(@|https:\/\/t\.me\/)/,'');
 $('#vout').textContent=!k?'':Object.hasOwn(list,k)?list[k]+'. Написание совпадает с публикацией. Уточните актуальность у G13.':'Имени нет в публикации. Свяжитесь с салоном по телефону.'
};
if($('#draft')){
 const f=$('#draft'),msg=$('#out'),what=$('#what'),picks=(params.has('set')?saved:[+params.get('id')]).map(id=>lineup[id-1]).filter(Boolean);
 $('#chosen').innerHTML=picks.map(v=>'<a href="model-'+v.id+'.html"><img alt="" src="'+v.img+'"><span>'+v.name+'</span></a>').join('');
 if(params.has('bulk'))what.selectedIndex=2;if(params.has('set'))what.selectedIndex=1;
 if(picks.length)$('#model').value=picks.map(v=>v.name+' '+v.y).join(', ');
 all('[data-svc]').forEach(l=>l.onclick=()=>{what.selectedIndex=+l.dataset.svc;$('#ready').hidden=true});
 msg.oninput=()=>{$('#send').href='https://t.me/Pavel_G13_Auto?text='+encodeURIComponent(msg.value);$('#copy').textContent='Скопировать'};
 f.addEventListener('input',ev=>{if(ev.target!==msg)$('#ready').hidden=true});
 f.onsubmit=ev=>{ev.preventDefault();const model=$('#model').value.trim(),town=$('#town').value.trim();
 msg.value=['Здравствуйте! Меня интересует «'+what.value+'».',model&&'Модель — '+model,town&&'Город — '+town,$('#details').value.trim(),f.dataset.mode==='1'?'Подскажите, когда удобно приехать и сколько стоит обслуживание?':'Подскажите актуальную стоимость и сроки.'].filter(Boolean).join('\n');
 msg.oninput();$('#ready').hidden=false;msg.focus();$('#ready').scrollIntoView({block:'center'})
 };
 $('#copy').onclick=async()=>{try{await navigator.clipboard.writeText(msg.value);$('#copy').textContent='Скопировано'}catch{msg.select();$('#copy').textContent='Текст выделен'}}
}
if(!red){
 let io=new IntersectionObserver(es=>es.forEach(({target:t,isIntersecting:yes})=>{if(yes){t.animate([{clipPath:'inset(0 0 95% 0)',translate:'0 18px'},{clipPath:'inset(0 0 0 0)',translate:'0 0'}],{duration:600,easing:'cubic-bezier(.17,.8,.24,1)'});io.unobserve(t)}}),{rootMargin:'45px'});
 all('section h2,.stories img,.nums,.office>img').forEach(x=>io.observe(x))
}
