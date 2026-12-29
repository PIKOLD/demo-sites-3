(function(){
'use strict';
var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return [].slice.call((r||document).querySelectorAll(s))};
var fmt=function(n){return String(n).replace(/\B(?=(\d{3})+(?!\d))/g,' ')+' ₽'};
var esc=function(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})};
var RM=matchMedia('(prefers-reduced-motion: reduce)').matches;

var MS=GIFT_CATALOG.masters;
var PROC=Object.entries(GIFT_CATALOG.services).map(([k,[name,p]])=>[k,name,p]);
var COURSES=Object.entries(GIFT_CATALOG.courses).map(([k,p])=>[k,'Курс '+k,p]);
var SUMS=[5000,10000,15000,20000,30000];
var DEL={online:'Электронный',studio:'В студии, в конверте',courier:'Курьером по СПб'};
var DES={noir:'Noir',ember:'Ember',graphite:'Graphite',champagne:'Champagne'};

var st={to:'',type:'',sum:0,proc:'',m:'',course:'',des:'noir',msg:'',from:'',del:''};
var body=document.body,card=$('#card'),tilt=$('#tilt'),cwrap=$('.cwrap');
var faces=$$('.face',card),scenes=$$('.scene'),cur=-1,busy=false;
var el={to:$('.c-to'),lbl:$('.c-lbl'),val:$('.c-val'),no:$('.c-no'),msg:$('.c-msg'),from:$('.c-from'),prog:$('.gprog i'),step:$('.gstep')};
[el.to,el.lbl,el.val].forEach(function(e){e.classList.add('pz')});

/* ---------- card render ---------- */
function value(){
 if(st.type==='sum'&&st.sum)return {l:'Номинал',v:fmt(st.sum),t:0};
 if(st.type==='proc'&&st.proc){var p=PROC.filter(function(x){return x[0]===st.proc})[0];return {l:st.m?'Мастер · '+MS[st.m]:'Процедура',v:p[1],t:1}}
 if(st.type==='course'&&st.course){var c=COURSES.filter(function(x){return x[0]===st.course})[0];return {l:'Академия KUKHTA',v:'Курс '+c[0],t:1}}
 return null;
}
function price(){
 if(st.type==='sum')return st.sum;
 if(st.type==='proc'&&st.proc&&st.m){return PROC.filter(function(x){return x[0]===st.proc})[0][2][st.m]}
 if(st.type==='course'&&st.course)return COURSES.filter(function(x){return x[0]===st.course})[0][2];
 return 0;
}
function drawTo(){
 if(st.to){el.to.innerHTML='<small>Для</small>'+esc(st.to);el.to.classList.add('on')}
 else el.to.classList.remove('on');
}
var lastVal='';
function drawVal(){
 var v=value();
 if(!v){el.val.classList.remove('on');el.lbl.classList.remove('on');lastVal='';return}
 el.lbl.textContent=v.l;el.lbl.classList.add('on');
 el.val.classList.toggle('txt',!!v.t);
 if(v.v!==lastVal){
  if(!v.t&&!RM){countTo(st.sum)}else el.val.textContent=v.v;
  el.val.classList.remove('on');void el.val.offsetWidth;el.val.classList.add('on');lastVal=v.v;
 }
}
var cnt;
function countTo(n){
 cancelAnimationFrame(cnt);var t0=performance.now(),from=0;
 (function f(t){var k=Math.min(1,(t-t0)/700),e=1-Math.pow(1-k,3);el.val.textContent=fmt(Math.round((from+(n-from)*e)/100)*100);if(k<1)cnt=requestAnimationFrame(f);else el.val.textContent=fmt(n)})(t0);
}
function drawDes(){
 faces.forEach(function(f){f.className=f.className.replace(/\bd-\w+/,'d-'+st.des)});
 card.classList.remove('sweep');void card.offsetWidth;card.classList.add('sweep');clearTimeout(drawDes.t);drawDes.t=setTimeout(function(){card.classList.remove('sweep')},1100);
}
var typeT;
function drawMsg(anim){
 clearTimeout(typeT);
 el.from.textContent=st.from?'— '+st.from:'';
 if(!anim||RM){el.msg.textContent=st.msg;return}
 var s=st.msg,i=0;el.msg.innerHTML='';
 (function f(){i++;el.msg.innerHTML=esc(s.slice(0,i))+(i<s.length?'<span class="cur"></span>':'');if(i<s.length)typeT=setTimeout(f,24)})();
}

/* ---------- strip (что уже собрано) ---------- */
var strip=$$('#strip li');
function short(s,n){return s.length>n?s.slice(0,n-1)+'…':s}
function drawStrip(){
 var v=value(),vals=[
  st.to||(cur>1?'Без имени':''),
  v?v.v:'',
  cur>=3?DES[st.des]:'',
  st.msg?'«'+short(st.msg,22)+'»':(cur>4?'Без слов':''),
  DEL[st.del]?DEL[st.del].split(',')[0]:''];
 strip.forEach(function(li,i){
  var b=li.querySelector('b'),t=vals[i]||'—';
  if(b.textContent!==t){b.textContent=t;b.classList.remove('pop');void b.offsetWidth;b.classList.add('pop')}
  li.classList.toggle('done',!!vals[i]&&cur!==i+1);li.classList.toggle('cur',cur===i+1);
 });
}
setInterval(drawStrip,250);
/* пылинки */
(function(){var d=$('.dust');if(!d||RM)return;for(var i=0;i<16;i++){var p=document.createElement('i');p.style.left=(15+Math.random()*70)+'%';p.style.top=(30+Math.random()*60)+'%';p.style.setProperty('--t',(10+Math.random()*10)+'s');p.style.setProperty('--dl',(-Math.random()*20)+'s');p.style.setProperty('--dx',(Math.random()*60-30)+'px');d.appendChild(p)}})();

/* ---------- tilt + shine ---------- */
if(!RM&&matchMedia('(hover:hover)').matches){
 var front=$('.face.front .shine');
 $('.stage').addEventListener('pointermove',function(e){
  if(body.classList.contains('fin'))return;
  var r=tilt.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
  x=Math.max(-.3,Math.min(1.3,x));y=Math.max(-.3,Math.min(1.3,y));
  tilt.style.transform='rotateY('+((x-.5)*14)+'deg) rotateX('+((.5-y)*10)+'deg)';
  front.style.setProperty('--sx',x*100+'%');front.style.setProperty('--sy',y*100+'%');
 });
 $('.stage').addEventListener('pointerleave',function(){tilt.style.transform=''});
}

/* ---------- scenes ---------- */
function go(n){
 if(busy||n===cur||n<0||n>7)return;
 busy=true;
 var out=scenes[cur],inn=scenes[n],back=n<cur;
 function show(){
  if(out)out.classList.remove('on','out');
  inn.classList.add('on');cur=n;body.dataset.s=n;busy=false;
  enter(n,back);
  var f=$('input:not([type=checkbox]),textarea',inn);
  if(f&&matchMedia('(hover:hover)').matches)setTimeout(function(){f.focus({preventScroll:true})},450);
  if(innerWidth<=860&&n>0)window.scrollTo({top:0,behavior:RM?'auto':'smooth'});
 }
 if(out&&!RM){out.classList.add('out');setTimeout(show,320)}else show();
 el.prog.style.width=(n/7*100)+'%';
 el.step.textContent=n===0?'':n===7?'Готово':'Шаг '+n+' из 6';
}
function enter(n,back){
 if(n>=1&&card.classList.contains('ghost')){card.classList.remove('ghost');card.classList.add('born')}
 if(n===0&&!card.classList.contains('ghost')){card.classList.add('ghost');card.classList.remove('born')}
 card.classList.toggle('flip',n===4);
 if(n===4&&st.msg)drawMsg(false);
 if(n===6)recap();
}
function next(){
 if(cur===1)st.to=$('#g-to').value.trim(),drawTo();
 if(cur===4){st.msg=$('#g-msg').value.trim();st.from=$('#g-from').value.trim()}
 go(cur+1);
}
document.addEventListener('click',function(e){
 var t=e.target.closest('[data-next],[data-skip],[data-back],[data-finish],[data-again]');if(!t||busy||sending)return;
 if(t.hasAttribute('data-next'))next();
 else if(t.hasAttribute('data-skip')){$('#g-to').value='';st.to='';drawTo();go(2)}
 else if(t.hasAttribute('data-back'))go(cur-1);
 else if(t.hasAttribute('data-finish'))finish();
 else if(t.hasAttribute('data-again'))location.reload();
});
document.addEventListener('keydown',function(e){
 if(e.key!=='Enter'||e.shiftKey||e.target.tagName==='TEXTAREA'||e.target.tagName==='BUTTON')return;
 var b=$('[data-next]:not([disabled]),[data-finish]',scenes[cur]);
 if(b){e.preventDefault();b.click()}
});

/* scene 1: name live */
$('#g-to').addEventListener('input',function(){st.to=this.value.trim();st.rel=false;drawTo();qto()});
function qto(){$$('#g-qto button').forEach(function(b){b.setAttribute('aria-pressed',st.rel&&b.dataset.to===st.to)})}
$('#g-qto').addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;st.to=b.dataset.to;st.rel=true;$('#g-to').value=st.to;drawTo();qto()});

/* scene 2: what's inside */
var sub=$('#g-sub'),n2=$('[data-next]',scenes[2]);
function press(box,btn){$$('button',box).forEach(function(b){b.setAttribute('aria-pressed',b===btn)})}
function ready2(){n2.disabled=!price()}
$('#g-type').addEventListener('click',function(e){
 var b=e.target.closest('button');if(!b)return;press(this,b);
 if(st.type===b.dataset.v)return;
 st.type=b.dataset.v;st.sum=0;st.proc='';st.m='';st.course='';
 buildSub();drawVal();ready2();
});
function chips(list){return '<div class="ch">'+list.map(function(x){return '<button data-k="'+x[0]+'"'+(x[2]?' aria-pressed="'+x[2]+'"':'')+'>'+x[1]+'</button>'}).join('')+'</div>'}
function buildSub(){
 var h='';
 if(st.type==='sum'){
  h='<div class="lbl">Номинал</div>'+chips(SUMS.map(function(s){return [s,fmt(s)]}))+
   '<div class="own"><input class="inp" id="g-own" inputmode="numeric" placeholder="Своя сумма" aria-label="Своя сумма"><span>3 000–500 000 ₽</span></div>';
 }else if(st.type==='proc'){
  h='<div class="lbl">Процедура</div>'+chips(PROC.map(function(p){return [p[0],p[1]]}))+'<div id="g-m"></div>';
 }else if(st.type==='course'){
  h='<div class="lbl">Курс</div><div class="ch full">'+COURSES.map(function(c){return '<button data-k="'+c[0]+'"><span>'+c[1]+'<small>'+c[0]+'</small></span><em>'+fmt(c[2])+'</em></button>'}).join('')+'</div>';
 }
 sub.innerHTML='<div class="sub-in">'+h+'</div>';
 var own=$('#g-own');
 if(own)own.addEventListener('input',function(){
  var v=parseInt(this.value.replace(/\D/g,''),10)||0;this.value=v?String(v).replace(/\B(?=(\d{3})+(?!\d))/g,' '):'';
  $$('.ch button',sub).forEach(function(b){b.setAttribute('aria-pressed','false')});
  st.sum=v>=3000&&v<=500000?v:0;drawVal();ready2();
 });
}
sub.addEventListener('click',function(e){
 var b=e.target.closest('button');if(!b)return;var box=b.parentNode,k=b.dataset.k;
 if(st.type==='sum'){press(box,b);st.sum=+k;var o=$('#g-own');if(o)o.value=''}
 else if(st.type==='course'){press(box,b);st.course=k}
 else if(st.type==='proc'){
  if(box.parentNode.id==='g-m'){press(box,b);st.m=k}
  else{
   press(box,b);st.proc=k;var p=PROC.filter(function(x){return x[0]===k})[0];
   var ms=Object.keys(p[2]);if(ms.indexOf(st.m)<0)st.m=ms.length===1?ms[0]:'';
   $('#g-m').innerHTML='<div class="lbl">Мастер</div><div class="ch">'+ms.map(function(m){return '<button data-k="'+m+'" aria-pressed="'+(m===st.m)+'">'+MS[m]+'<small>'+fmt(p[2][m])+'</small></button>'}).join('')+'</div>';
  }
 }
 drawVal();ready2();
});

/* scene 3: design */
$('#g-des').addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;press(this,b);st.des=b.dataset.v;drawDes()});

/* scene 4: message (live on back) */
var msgI=$('#g-msg');
msgI.addEventListener('input',function(){st.msg=this.value.trim();drawMsg(false)});
$('#g-from').addEventListener('input',function(){st.from=this.value.trim();drawMsg(false)});
$('#g-msg-q').addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;msgI.value=b.textContent;st.msg=b.textContent;press(this,b);drawMsg(true)});

/* scene 5: delivery */
var n5=$('[data-next]',scenes[5]);
$('#g-del').addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;press(this,b);st.del=b.dataset.v;n5.disabled=false});

/* scene 6: recap + contacts */
var sending=false,previousOrder='',orderId='',pay=false;
function recap(){
 var v=value(),rows=[['Для',st.to||'Без имени'],['Внутри',v?v.v+(st.type==='proc'&&st.m?' · '+MS[st.m]:''):'—'],['Отделка',DES[st.des]],['Вручение',DEL[st.del]||'—'],['Итого',fmt(price())+(st.del==='courier'?' + доставка':'')]];
 $('#g-sum').innerHTML=rows.map(function(r){return '<div><span>'+r[0]+'</span><b>'+esc(r[1])+'</b></div>'}).join('');
 const button=$('[data-finish]');
 button.disabled=true;
 Studio.ready.then(c=>{
  pay=Boolean(c?.pay&&st.del==='online');
  button.textContent=pay?(c.test?'Тестовая оплата':'Оплатить')+' · '+fmt(price()):'Обсудить оформление';
  button.disabled=false;
 });
}
var tel=$('#g-tel');
tel.addEventListener('input',function(){
 var d=this.value.replace(/\D/g,'');if(d[0]==='8')d='7'+d.slice(1);if(d[0]!=='7')d='7'+d;d=d.slice(0,11);
 var o='+7';if(d.length>1)o+=' ('+d.slice(1,4);if(d.length>=4)o+=')';if(d.length>4)o+=' '+d.slice(4,7);if(d.length>7)o+='-'+d.slice(7,9);if(d.length>9)o+='-'+d.slice(9,11);
 this.value=o;
});
async function finish(){
 if(sending)return;
 const err=$('.err',scenes[6]),name=$('#g-name').value.trim(),phone=tel.value;
 err.textContent=Studio.validate(name,phone,$('#g-ok').checked);
 if(err.textContent)return;
 const b=$('[data-finish]');
 sending=b.disabled=true;
 const data={...st,amount:price(),name,phone,consent:true,source:Studio.source(),pay};
 const hash=JSON.stringify(data);
 if(hash!==previousOrder){previousOrder=hash;orderId=Studio.id()}
 try{
  const cfg=await Studio.config();
  if(!cfg?.reports)throw Error('Нет подключения');
  const r=await Studio.post('gift',{...data,id:orderId});
  if(!r?.url&&(!r?.id||pay))throw Error('Проверьте статус со студией');
  if(r?.url){location.assign(r.url);return}
  const ok=cfg?.reports&&r?.id;
  $('#g-fin').textContent=(ok?'Заявка №'+r.id+' принята. ':'Напишите в студию, чтобы оформить заказ. ')+'Оплата не проводилась. Согласуйте детали с администратором.';
  $('.fin .eb',scenes[7]).textContent='Оформление сертификата';
  Studio.contacts($('#g-options'),'Здравствуйте! Хочу оформить сертификат KUKHTA. '+value().v+(st.m?' · '+MS[st.m]:'')+(st.type==='sum'?'':' · '+fmt(price()))+'. '+DEL[st.del]+'. Дизайн '+DES[st.des]+'.');
 }catch(x){Studio.retry(err,'Хочу уточнить статус заказа сертификата KUKHTA.');sending=b.disabled=false;return}
 sending=b.disabled=false;
 card.classList.remove('flip');tilt.style.transform='';
 $('.env-front').innerHTML='<span class="env-name">'+esc(st.to?(st.rel?'Для '+st.to:st.to):'С любовью')+'</span>';
 body.classList.add('fin');go(7);
 var seq=RM?[0,0,0,0]:[200,1500,2700,3500];
 setTimeout(function(){body.classList.add('fin1')},seq[0]);
 setTimeout(function(){body.classList.add('fin2')},seq[1]);
 setTimeout(function(){body.classList.add('fin3')},seq[2]);
 setTimeout(function(){body.classList.add('fin4');if(!RM)sparks()},seq[3]);
}
function sparks(){
 var s=$('.seal');
 for(var i=0;i<18;i++){
  var p=document.createElement('i');p.className='spark';
  var a=Math.random()*Math.PI*2,d=60+Math.random()*120;
  p.style.left=(s.offsetLeft+s.offsetWidth/2-3)+'px';p.style.top=(s.offsetTop+s.offsetHeight/2-3)+'px';
  p.style.setProperty('--dx',Math.cos(a)*d+'px');p.style.setProperty('--dy',Math.sin(a)*d+'px');
  p.style.animationDelay=(Math.random()*.15)+'s';
  s.parentNode.appendChild(p);setTimeout(function(x){return function(){x.remove()}}(p),2000);
 }
}

/* start */
card.classList.add('ghost');
async function showGift(secret,attempt=0){
 if(!attempt){
   go(7);
   $('.strip').hidden=true;
   $('.fin .eb',scenes[7]).textContent='Подарочный сертификат';
   $('.fin h2',scenes[7]).textContent='Проверяем оплату…';
   el.step.textContent='KUKHTA';
 }
 const h=$('.fin h2',scenes[7]),note=$('#g-fin'),opts=$('#g-options');
 try{
   const r=await Studio.post('card',{secret});
   if(r.state==='pending'){
     h.textContent='Ждём подтверждения';
     note.textContent='Сохраните эту ссылку. Сертификат появится здесь после подтверждения оплаты.';
     if(attempt<10){setTimeout(()=>showGift(secret,attempt+1),4000);return}
     opts.innerHTML='<button class="btn btn-g" data-again>Проверить ещё раз</button>';return
   }
   if(r.state!=='paid'){
     h.textContent=r.state==='refund'?'Оформлен возврат':'Платёж отменён';
     note.textContent='Этот сертификат недействителен. Свяжитесь со студией по номеру +7 911 159-59-36.';return
   }
   Object.assign(st,r);drawTo();drawDes();drawMsg(false);
   el.no.textContent=r.code;card.classList.add('issued');el.lbl.textContent=r.item;el.lbl.classList.add('on');el.val.textContent=fmt(r.amount);el.val.classList.add('on');
   h.textContent=r.test?'Тестовый сертификат':r.balance?'Сертификат активен':'Сертификат использован';
   note.textContent=[r.item+' · '+fmt(r.amount),r.msg,r.from?'— '+r.from:'',r.code+' · Остаток '+fmt(r.balance),r.test?'Для проверки, оплатить услуги им нельзя.':'Покажите код в студии. Передавайте ссылку только получателю подарка.'].filter(Boolean).join('\n');
   opts.innerHTML='<button class="btn btn-o">Поделиться подарком</button> <button class="btn btn-g">Перевернуть</button>';
   opts.lastChild.onclick=()=>card.classList.toggle('flip');
   opts.firstChild.onclick=async()=>{
     try{if(navigator.share)await navigator.share({title:'Подарок KUKHTA',url:location.href});
     else{await navigator.clipboard.writeText(location.href);opts.firstChild.textContent='Ссылка скопирована'}}
     catch(e){if(e.name!=='AbortError')prompt('Скопируйте ссылку',location.href)}
   }
 }catch(e){h.textContent='Не удалось проверить оплату';note.textContent='Обновите страницу или уточните статус у администратора. Повторно оплачивать не нужно.'}
}
const secret=new URLSearchParams(location.hash.slice(1)).get('card');
if(secret)showGift(secret);else go(0);
$('.fin [data-again]',scenes[7]).onclick=e=>{e.stopPropagation();if(secret)location.replace('./?new=1');else location.reload()};
addEventListener('pageshow',()=>{if(cur===6){sending=false;recap()}});
})();
