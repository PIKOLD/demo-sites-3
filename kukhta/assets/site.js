(function(){
'use strict';
var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
var RM=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
var fmt=function(n){return String(n).replace(/\B(?=(\d{3})+(?!\d))/g,' ')+' ₽'};
var esc=function(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})};

/* ---------- data ---------- */
var M={
 ek:{n:'Екатерина',f:'Екатерина Кухта',r:'Основатель, топ-мастер · 9+ лет',img:'m-ekaterina-ava'},
 ar:{n:'Арина',f:'Арина',r:'Мастер · 4+ года',img:'m-arina'},
 li:{n:'Лиза',f:'Лиза',r:'Мастер · бережные цены',img:'m-liza'}
};
var S={
 'brows-powder':{z:'Брови',n:'Пудровое напыление',p:{ek:19000,ar:12000,li:8000},c:'corr-powder'},
 'brows-real':{z:'Брови',n:'Волоски «Реализм»',p:{ek:30000},c:'corr-real'},
 'eyes-inter':{z:'Веки',n:'Межресничка',p:{ek:15000,ar:10000,li:8000},c:'corr-inter'},
 'eyes-classic':{z:'Веки',n:'Стрелка классическая',p:{ek:20000},c:'corr-classic'},
 'eyes-shade':{z:'Веки',n:'Стрелка с растушёвкой',p:{ek:27000},c:'corr-shade'},
 'lips-aqua':{z:'Губы',n:'Акварельная техника',p:{ek:25000,ar:12000,li:8000},c:'corr-lips'},
 'lips-lip':{z:'Губы',n:'Помадная техника',p:{ek:25000,li:8000},c:'corr-lips'},
 'lips-3d':{z:'Губы',n:'Губы 3D',p:{ek:25000,ar:12000},c:'corr-lips'},
 'corr-powder':{z:'Коррекция',n:'Коррекция · пудровое напыление',p:{ek:10000,ar:6000,li:5000}},
 'corr-real':{z:'Коррекция',n:'Коррекция · волоски «Реализм»',p:{ek:15000}},
 'corr-lips':{z:'Коррекция',n:'Коррекция · губы',p:{ek:10000,ar:6000,li:5000}},
 'corr-inter':{z:'Коррекция',n:'Коррекция · межресничка',p:{ek:8000,ar:5000,li:5000}},
 'corr-classic':{z:'Коррекция',n:'Коррекция · стрелка классическая',p:{ek:10000}},
 'corr-shade':{z:'Коррекция',n:'Коррекция · стрелка с растушёвкой',p:{ek:9000,ar:5000}},
 'rm-laser':{z:'Удаление',n:'Удаление лазером · брови, губы',p:{any:5000}},
 'rm-remover':{z:'Удаление',n:'Удаление ремувером',p:{ek:6000,li:4000}},
 'rm-light':{z:'Удаление',n:'Осветление · брови, губы',p:{any:5000}},
 'rm-eyes':{z:'Удаление',n:'Осветление / удаление век',p:{any:7000}},
 'rm-cover':{z:'Удаление',n:'Перекрытие старого ПМ',p:{ek:16000},from:1},
 'consult':{z:'Консультация',n:'Консультация и эскиз тенями',p:{any:0},free:1},
 'laser':{z:'Лазер',n:'Лазерная эпиляция',p:{},note:'по прайсу зоны'},
 'school-free':{z:'Академия',n:'Бесплатный урок',p:{any:0},free:1},
 'school':{z:'Академия',n:'Консультация по обучению',p:{any:0},free:1},
 'model':{z:'Академия',n:'Модель для ученицы',p:{any:3500}}
};
window.KUKHTA={M:M,S:S,fmt:fmt};

document.documentElement.classList.add('js');

/* ---------- nav ---------- */
var nav=$('.nav');
var onS=function(){if(nav)nav.classList.toggle('sc',scrollY>8)};onS();addEventListener('scroll',onS,{passive:true});
var bg=$('.burger');
if(bg)bg.addEventListener('click',function(){var o=document.body.classList.toggle('menu-open');bg.setAttribute('aria-expanded',o)});
$$('.mmenu a').forEach(function(a,i){a.style.transitionDelay=(.04*i)+'s';a.addEventListener('click',function(){document.body.classList.remove('menu-open');bg.setAttribute('aria-expanded','false')})});

/* ---------- hero glow follows cursor ---------- */
var hero=$('.hero');
if(hero&&!RM&&matchMedia('(pointer:fine)').matches){var raf;hero.addEventListener('pointermove',function(e){var r=hero.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;cancelAnimationFrame(raf);raf=requestAnimationFrame(function(){hero.style.setProperty('--mx',x+'px');hero.style.setProperty('--my',y+'px')})})}

/* ---------- reveal ---------- */
if('IntersectionObserver' in window&&!RM){
 var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{rootMargin:'0px 0px -8% 0px'});
 $$('[data-r]').forEach(function(el){io.observe(el)});
}else $$('[data-r]').forEach(function(el){el.classList.add('in')});

/* ---------- counters ---------- */
$$('[data-count]').forEach(function(el){
 var to=+el.dataset.count,suf=el.dataset.suf||'',dec=el.dataset.dec?+el.dataset.dec:0;
 var put=function(v){el.textContent=(dec?v.toFixed(dec).replace('.',','):String(Math.round(v)).replace(/\B(?=(\d{3})+(?!\d))/g,' '))+suf};
 if(RM||!('IntersectionObserver' in window)){put(to);return}
 put(0);
 var o=new IntersectionObserver(function(es){if(!es[0].isIntersecting)return;o.disconnect();var t0=performance.now(),d=1600;
  (function f(t){var k=Math.min(1,(t-t0)/d);k=1-Math.pow(1-k,4);put(to*k);if(k<1)requestAnimationFrame(f)})(t0)},{threshold:.6});
 o.observe(el);
});

/* ---------- statement words ---------- */
$$('.stmt p').forEach(function(p){
 var out=[];
 p.childNodes.forEach(function(n){
  var hl=n.nodeType===1&&n.tagName==='EM';
  var t=n.textContent;
  t.split(/(\s+)/).forEach(function(w){if(!w)return;if(/^\s+$/.test(w)){out.push(w);return}out.push('<span class="w'+(hl?' hl':'')+'">'+esc(w)+'</span>')});
 });
 p.innerHTML=out.join('');
});
var stm=$$('.stmt');
if(stm.length){
 var lit=function(){stm.forEach(function(s){var r=s.getBoundingClientRect(),h=innerHeight;
  var k=Math.min(1,Math.max(0,(h*.82-r.top)/(r.height+h*.35)));
  var ws=$$('.w',s),n=Math.round(ws.length*k*1.15);ws.forEach(function(w,i){w.classList.toggle('on',i<n)})})};
 if(RM)$$('.stmt .w').forEach(function(w){w.classList.add('on')});else{lit();addEventListener('scroll',lit,{passive:true});addEventListener('resize',lit)}
}

/* ---------- rails ---------- */
$$('[data-rail]').forEach(function(nv){
 var r=document.getElementById(nv.dataset.rail);if(!r)return;
 var pv=$('[data-dir="-1"]',nv),nx=$('[data-dir="1"]',nv);
 var st=function(){pv.disabled=r.scrollLeft<8;nx.disabled=r.scrollLeft+r.clientWidth>=r.scrollWidth-8};
 [pv,nx].forEach(function(b){b.addEventListener('click',function(){var c=r.firstElementChild;var w=c?c.getBoundingClientRect().width+16:300;r.scrollBy({left:+b.dataset.dir*w*Math.max(1,Math.floor(r.clientWidth/w)-1),behavior:RM?'auto':'smooth'})})});
 r.addEventListener('scroll',st,{passive:true});addEventListener('resize',st);st();
});

/* ---------- segmented controls ---------- */
function seg(el,cb){
 var bs=$$('button',el),pill=$('.pill',el);
 var put=function(b){bs.forEach(function(x){x.setAttribute('aria-selected',x===b)});if(pill){pill.style.left=b.offsetLeft+'px';pill.style.width=b.offsetWidth+'px'}};
 bs.forEach(function(b){b.setAttribute('role','tab');b.addEventListener('click',function(){put(b);cb&&cb(b.dataset.k,b)})});
 var cur=bs.filter(function(b){return b.getAttribute('aria-selected')==='true'})[0]||bs[0];
 requestAnimationFrame(function(){put(cur)});addEventListener('resize',function(){put(bs.filter(function(b){return b.getAttribute('aria-selected')==='true'})[0]||cur)});
 if(document.fonts)document.fonts.ready.then(function(){put(bs.filter(function(b){return b.getAttribute('aria-selected')==='true'})[0]||cur)});
 return{set:function(k){var b=bs.filter(function(x){return x.dataset.k===k})[0];if(b){put(b);cb&&cb(k,b)}}};
}
window.KUKHTA.seg=seg;
$$('[data-seg]').forEach(function(el){
 var id=el.dataset.seg;
 var api=seg(el,function(k){$$('[data-pane="'+id+'"]').forEach(function(p){p.hidden=p.dataset.k!==k});document.dispatchEvent(new CustomEvent('seg:'+id,{detail:k}))});
 el._api=api;
});

/* ---------- works filter ---------- */
$$('[data-filter]').forEach(function(f){
 var g=document.getElementById(f.dataset.filter);
 $$('button',f).forEach(function(b){b.addEventListener('click',function(){
  $$('button',f).forEach(function(x){x.setAttribute('aria-pressed',x===b)});
  var k=b.dataset.f;$$('[data-c]',g).forEach(function(it){var on=k==='all'||it.dataset.c===k;it.hidden=!on;if(on){it.style.animation='none';it.offsetHeight;it.style.animation=''}});
  if(f.dataset.filter==='wg'){
   Studio.select(k==='fix'?'remove':k==='face'||k==='all'?'':k);
   var action=$('[data-book]',g);
   if(action){action.dataset.zone=['brows','lips','eyes'].includes(k)?k:'';action.dataset.book=k==='fix'?'consult':''}
  }
 })});
 if(f.dataset.filter==='wg'){
  var fromLink=function(){
   var zone=location.hash.slice(1);
   if(['brows','lips','eyes','fix'].includes(zone)){
    $('[data-f="'+zone+'"]',f)?.click();
    f.scrollIntoView({block:'center'});
   }
  };
  addEventListener('hashchange',fromLink);fromLink()
 }
});

/* ---------- lightbox ---------- */
var lb,lbI,lbList=[],lbIdx=0,lbLast;
function lbBuild(){
 lb=document.createElement('div');lb.className='lbx';lb.setAttribute('role','dialog');lb.setAttribute('aria-modal','true');lb.setAttribute('aria-label','Просмотр фото');
 lb.innerHTML='<span class="cnt"></span><button class="x" aria-label="Закрыть">✕</button><button class="pv" aria-label="Предыдущее">‹</button><button class="nx" aria-label="Следующее">›</button><figure><img alt=""><figcaption></figcaption><button class="btn btn-o" data-work>Хочу похожий результат</button></figure>';
 document.body.appendChild(lb);lbI=$('img',lb);
 $('[data-work]',lb).onclick=lbClose;
 $('.x',lb).onclick=lbClose;$('.pv',lb).onclick=function(){lbGo(-1)};$('.nx',lb).onclick=function(){lbGo(1)};
 lb.addEventListener('click',function(e){if(e.target===lb)lbClose()});
 var sx=0;lb.addEventListener('touchstart',function(e){sx=e.touches[0].clientX},{passive:true});
 lb.addEventListener('touchend',function(e){var d=e.changedTouches[0].clientX-sx;if(Math.abs(d)>50)lbGo(d<0?1:-1)});
}
function lbShow(){var it=lbList[lbIdx];lbI.src=it.dataset.full;var ask=$('[data-work]',lb);ask.hidden=!it.dataset.full.includes('/w-');ask.dataset.work=lbI.src;lbI.alt=it.dataset.alt||'';$('figcaption',lb).textContent=it.dataset.cap||'';$('.cnt',lb).textContent=(lbIdx+1)+' / '+lbList.length;var one=lbList.length<2;$('.pv',lb).hidden=one;$('.nx',lb).hidden=one}
function lbGo(d){lbIdx=(lbIdx+d+lbList.length)%lbList.length;lbShow()}
function lbClose(){lb.classList.remove('open');document.body.style.overflow='';if(lbLast)lbLast.focus()}
document.addEventListener('click',function(e){
 var t=e.target.closest('[data-lb]');if(!t)return;e.preventDefault();
 if(!lb)lbBuild();lbLast=t;
 lbList=$$('[data-lb="'+t.dataset.lb+'"]').filter(function(x){return !x.hidden&&!x.closest('[hidden]')});lbIdx=lbList.indexOf(t);
 lbShow();lb.classList.add('open');document.body.style.overflow='hidden';$('.x',lb).focus();
});
document.addEventListener('keydown',function(e){
 if(lb&&lb.classList.contains('open')){if(e.key==='Escape')lbClose();if(e.key==='ArrowRight')lbGo(1);if(e.key==='ArrowLeft')lbGo(-1);
  if(e.key==='Tab'){var f=$$('button:not([hidden])',lb);var i=f.indexOf(document.activeElement);e.preventDefault();f[(i+(e.shiftKey?-1:1)+f.length)%f.length].focus()}}
});

/* ---------- before/after switcher ---------- */
$$('[data-ba]').forEach(function(box){
 var v=$('.ba-v',box),im=$('img',v);
 $$('.thumbs button',box).forEach(function(b){b.addEventListener('click',function(){
  $$('.thumbs button',box).forEach(function(x){x.setAttribute('aria-pressed',x===b)});
  im.style.opacity=0;setTimeout(function(){im.src=b.dataset.src;im.srcset=b.dataset.srcset;im.onload=function(){im.style.opacity=1}},RM?0:250);
 })});
});

/* ---------- quiz ---------- */
var qz=$('#quiz');
if(qz){
 var Q=[
  {q:'Что хотите подчеркнуть?',o:[['brows','Брови','Форма, густота, симметрия'],['lips','Губы','Цвет, контур, объём'],['eyes','Взгляд','Межресничка или стрелка'],['fix','Исправить старый','Синий, рыжий, ушедшая форма']]},
  {q:'Какой эффект ближе?',o:[['soft','Как своё, только лучше','Максимально естественно'],['bold','Заметнее, как макияж','Чёткость и цвет']]},
  {q:'К какому мастеру?',o:[['ek','К Екатерине','Основатель, авторские техники'],['opt','Оптимально по цене','Арина или Лиза — та же школа']]}
 ];
 var A=[],step=0;
 var pick=function(){
  var z=A[0],e=A[1],m=A[2];

  var t={brows:{soft:['brows-real','brows-powder'],bold:['brows-powder','brows-powder']},lips:{soft:['lips-aqua','lips-aqua'],bold:['lips-3d','lips-lip']},eyes:{soft:['eyes-inter','eyes-inter'],bold:['eyes-shade','eyes-inter']}}[z][e];
  var s=m==='ek'?t[0]:t[1],mm=m==='ek'?'ek':(S[s].p.ar&&S[s].p.ar<=(S[s].p.li||Infinity)?'ar':'li');
  if(m!=='ek'&&!S[s].p[mm])mm=S[s].p.ar?'ar':'li';
  var img={brows:e==='soft'?'w-brows-05':'w-brows-02',lips:e==='soft'?'w-lips-04':'w-lips-01',eyes:e==='soft'?'w-eyes-05':'w-eyes-02'}[z];
  var why={'brows-real':'Авторская техника Екатерины: прорисованные волоски, которые не отличить от своих.','brows-powder':'Мягкая дымка с прозрачным началом — брови выглядят ухоженными, а не нарисованными.','lips-aqua':'Лёгкий прозрачный прокрас: губы свежее, контур ровнее, без эффекта помады.','lips-3d':'Насыщенный цвет и визуальный объём за счёт игры оттенков.','lips-lip':'Плотный бархатный цвет — как любимая помада, только 24/7.','eyes-inter':'Прокрас между ресницами: взгляд выразительнее, а макияжа не видно.','eyes-shade':'Стрелка с мягкой растушёвкой — вечерний акцент без ежедневного рисования.'}[s];
  return{s:s,m:mm,img:img,why:why};
 };
 var render=function(){
  var bar=$('.q-bar i',qz),stp=$('.q-step',qz),back=$('.q-back',qz),body=$('.q-body',qz);
  back.hidden=step===0;
  if(step<Q.length){
   bar.style.width=((step+1)/(Q.length+1)*100)+'%';stp.textContent='Вопрос '+(step+1)+' из '+Q.length;
   var q=Q[step];
   body.innerHTML='<div class="q q-fade"><h3>'+q.q+'</h3><div class="opts">'+q.o.map(function(o){return'<button class="opt" data-v="'+o[0]+'"><b>'+o[1]+'</b><span>'+o[2]+'</span></button>'}).join('')+'</div></div>';
   $$('.opt',body).forEach(function(b){b.onclick=function(){
    A[step]=b.dataset.v;
    if(step===0&&A[0]==='fix'){
     Studio.select('remove');
     body.innerHTML='<div class="q-res"><div><h3>Сначала покажите старый перманент мастеру</h3><p>Екатерина оценит остаток пигмента и подскажет, возможно ли перекрытие.</p><div class="btns"><a class="btn btn-o" href="https://t.me/katekukhta" target="_blank" rel="noreferrer">Написать Екатерине</a><button class="btn btn-g" data-book="consult">Консультация</button><button class="btn btn-g q-again">Пройти заново</button></div></div></div>';
     $('.q-again',body).onclick=function(){A=[];step=0;render()};return
    }
    step++;render()
   }});
  }else{
   bar.style.width='100%';stp.textContent='Ваш результат';
   var r=pick(),sv=S[r.s],p=sv.p[r.m]||sv.p.any,mm=M[r.m];
   Studio.select(r.s);
   body.innerHTML='<div class="q-res q-fade"><div class="ph"><img src="ph/'+r.img+'-s.webp" width="600" height="800" alt="Работа студии"></div><div>'+
    '<div class="k">Подходит вам</div><h3>'+(sv.z+': '+sv.n.toLowerCase())+'</h3><p class="mute">'+r.why+'</p>'+
    '<dl><dt>Мастер</dt><dd>'+mm.f+'</dd><dt>Стоимость</dt><dd><b>'+fmt(p)+'</b></dd></dl>'+
    '<div class="btns"><button class="btn btn-o" data-book="'+r.s+'" data-master="'+r.m+'">Записаться</button><button class="btn btn-g q-again">Пройти заново</button></div></div></div>';
   $('.q-again',body).onclick=function(){A=[];step=0;render()};
  }
 };
 $('.q-back',qz).onclick=function(){if(step>0){step--;render()}};
 render();
}

/* ---------- price calculator ---------- */
var calc=$('#calc');
if(calc){
 var cm='ek';
 var rows=$$('[data-zone]',calc);
 var upd=function(){
  var tot=0,cor=0,lines=[];
  rows.forEach(function(r){
   var cb=$('input',r),sel=$('select',r);
   $$('option',sel).forEach(function(o){var ok=!!S[o.value].p[cm];o.disabled=!ok;o.textContent=S[o.value].n+(ok?'':' — нет у мастера')});
   if(sel.selectedOptions[0].disabled){var f=$$('option',sel).filter(function(o){return!o.disabled})[0];if(f)sel.value=f.value}
   var sv=S[sel.value],p=sv.p[cm];
   var av=!!p;r.style.opacity=av?1:.45;cb.disabled=!av;if(!av)cb.checked=false;
   $('.zp',r).textContent=av?fmt(p):'—';
   r.classList.toggle('on',cb.checked);
   if(cb.checked){tot+=p;cor+=S[sv.c].p[cm]||0;lines.push(sv.z+': '+sv.n.toLowerCase())}
  });
  var sum=$('.sum',calc);

  $('.eb',sum).textContent='По прайсу';
  $('.tot',sum).textContent=fmt(tot);
  $('.old',sum).textContent='';
  $('.sel',sum).textContent=lines.length?lines.join(' · '):'Отметьте зоны';
  $('[data-o=disc]',sum).textContent=tot?'По согласованию':'—';
  $('[data-o=corr]',sum).textContent=cor?fmt(cor):'—';
  $('[data-o=m]',sum).textContent=M[cm].f;
  var b=$('.btn',sum);var first=rows.filter(function(r){return $('input',r).checked})[0];b.dataset.book=first?$('select',first).value:'consult';b.dataset.master=cm;b.disabled=!first;b.dataset.calc=lines.join(' · ');b.dataset.total=tot;
 };
 rows.forEach(function(r){$('input',r).addEventListener('change',upd);$('select',r).addEventListener('change',function(){$('input',r).checked=true;upd()})});
 document.addEventListener('seg:calc-m',function(e){cm=e.detail;upd()});
 var selected=Studio.choice();
 if(location.hash==='#calc-s'&&['brows','eyes','lips'].includes(selected.zone)){
  rows.forEach(function(r){
   var sel=$('select',r);
   $('input',r).checked=sel.value.startsWith(selected.zone+'-');
   if(selected.id&&$('input',r).checked)sel.value=selected.id
  })
 }
 calc.addEventListener('change',function(){
  var b=$('.sum [data-book]',calc);Studio.select(b.disabled?'':b.dataset.book)
 });
 upd();
}

/* ---------- laser calculator ---------- */
var lz=$('#lzcalc');
if(lz){
 var lu=function(){
  var t=0,n=0,names=[];
  $$('input[data-p]',lz).forEach(function(c){c.closest('label').classList.toggle('on',c.checked);if(c.checked){t+=+c.dataset.p;n++;names.push(c.dataset.n)}});
  var has=function(k){return $$('input[data-k="'+k+'"]',lz).some(function(c){return c.checked})};
  var pkg=has('arm')&&has('bik')&&has('legs');
  var sum=$('.sum',lz),h=$('[data-o=hint]',sum);
  if(pkg){var ps=0;$$('input[data-k]:checked',lz).forEach(function(c){ps+=+c.dataset.p});t=t-ps+5500;names.push('пакет «3 в 1»');h.innerHTML='Подмышки, бикини и ноги посчитали пакетом <b>«3 в 1»</b>: '+fmt(5500)+' вместо '+fmt(ps);h.hidden=false}
  else h.hidden=true;
  $('.tot',sum).textContent=fmt(t);
  $('.sel',sum).textContent=n?names.join(' · '):'Отметьте зоны';
  $('[data-o=first]',sum).textContent=pkg?'Не суммируется':t?'По согласованию':'—';
  $('.btn',sum).dataset.calc=names.join(' · ');$('.btn',sum).dataset.total=t;$('.btn',sum).disabled=!n;
 };
 $$('input[data-p]',lz).forEach(function(c){c.addEventListener('change',function(){
   if(c.checked){
    var exclusive=[['бикини глубокое','бикини классическое'],['ноги полностью','голени','бёдра'],['руки полностью','руки до локтя'],['лицо полностью','подбородок','верхняя губа','щёки'],['живот полностью','живот, дорожка'],['спина полностью','поясница']];
    exclusive.forEach(function(g){if(g.includes(c.dataset.n))$$('input[data-p]:checked',lz).forEach(function(x){if(x!==c&&g.includes(x.dataset.n)&&(x.dataset.n===g[0]||c.dataset.n===g[0]))x.checked=false})})
   }lu()
  })});lu();
}

/* ---------- healing timeline ---------- */
var tl=$('#tl');
if(tl){
 var TS=JSON.parse($('script[type="application/json"]',tl).textContent),T=TS.brows||TS;
 var bs=$$('.tl-track button',tl);
 document.addEventListener('seg:tl-p',function(e){T=TS[e.detail];bs.forEach(function(b,i){b.innerHTML='<b>'+T[i].h+'</b>'+T[i].k});show(0)});
 var show=function(i){
  bs.forEach(function(b,j){b.setAttribute('aria-selected',j===i);b.classList.toggle('past',j<i)});
  var d=T[i],b=$('.tl-body',tl);
  b.innerHTML='<div class="q-fade"><div class="k">'+d.k+'</div><h3>'+d.h+'</h3><p>'+d.p+'</p></div><div class="do q-fade"><h4>'+d.dh+'</h4><ul class="ticks">'+d.d.map(function(x){return'<li>'+x+'</li>'}).join('')+'</ul></div>';
 };
 bs.forEach(function(b,i){b.addEventListener('click',function(){show(i)})});show(0);
}

/* ---------- healing calendar ---------- */
var cal=$('#cal');
if(cal){
 var inp=$('input',cal),out=$('.dates',cal),dl=$('[data-ics]',cal);
 var MO=['января','февраля','марта','апреля','мая','июня','июля','августа','сентября','октября','ноября','декабря'];
 var DW=['вс','пн','вт','ср','чт','пт','сб'];
 var addDay=function(d,n){var x=new Date(d);x.setDate(x.getDate()+n);return x};
 var f=function(d){return d.getDate()+' '+MO[d.getMonth()]+', '+DW[d.getDay()]};
 var ev=[],cp='brows';
 var EV={
  brows:[[0,'Процедура · брови','1,5–2 часа. Эскиз согласуем с вами — только потом начинаем.'],[3,'Брови «выравниваются»','Первые ~3 дня возможны «проплешинки»: корочка ярче пигмента в коже. Это нормально.'],[28,'Оцениваем итог','Окончательный результат — через 28–30 дней. В коже остаётся 30–70% пигмента.'],[45,'Открывается окно коррекции','Коррекция — через 1,5–2,5 месяца после процедуры. Мастер скорректирует оттенок, яркость и насыщенность.'],[75,'Последний срок коррекции','Позже — уже по цене обновления. Лучше записаться заранее.']],
  lips:[[0,'Процедура · губы','Эскиз кистями и консилером — согласуем с вами, потом начинаем.'],[2,'Губы «выравниваются»','Первые ~2 дня возможны «проплешинки». Увлажняйте — корочки сойдут быстрее.'],[28,'Оцениваем итог','Итог — через 2–4 недели. В коже остаётся 30–50% пигмента.'],[45,'Окно коррекции — если нужна','Коррекция — через 1,5–2,5 месяца. Нравится результат — коррекция не требуется.'],[75,'Последний срок коррекции','Позже — уже по цене обновления.']],
  eyes:[[0,'Процедура · межресничка','Эскиз кистями или карандашом — согласуем с вами, потом начинаем.'],[2,'Корочки сходят','Первые ~2 дня возможны «проплешинки» — корочка ярче пигмента в коже.'],[14,'Пигмент проявился','За 14 дней цвет постепенно становится ярче — но не так, как сразу после процедуры.'],[28,'Оцениваем итог','Итог — через 2–4 недели. В коже остаётся 30–50% пигмента.'],[45,'Окно коррекции — если нужна','Коррекция — через 1,5–2,5 месяца. Если всё устраивает — она не требуется.'],[75,'Последний срок коррекции','Позже — уже по цене обновления.']]};
 document.addEventListener('seg:cal-p',function(e){cp=e.detail;run()});
 var run=function(){
  var d=inp.value?new Date(inp.value+'T12:00:00'):null;if(!d||isNaN(d)){dl.hidden=true;out.replaceChildren();return}
  ev=EV[cp];
  out.innerHTML=ev.map(function(e){return'<li><b>'+f(addDay(d,e[0]))+'</b><span><strong>'+e[1]+'</strong>'+e[2]+'</span></li>'}).join('');
  dl.hidden=false;dl._d=d;
 };
 inp.addEventListener('change',run);
 var t=new Date(Date.now()+10800000);inp.value=t.toISOString().slice(0,10);run();
 dl.addEventListener('click',function(){
  var d=dl._d,p=function(n){return(n<10?'0':'')+n},ds=function(x){return x.getFullYear()+p(x.getMonth()+1)+p(x.getDate())};
  var s='BEGIN:VCALENDAR\r\nVERSION:2.0\r\nPRODID:-//KUKHTA//care//RU\r\n'+ev.map(function(e,i){var x=addDay(d,e[0]);return'BEGIN:VEVENT\r\nUID:kukhta-'+ds(x)+'-'+i+'\r\nDTSTAMP:'+ds(new Date())+'T000000Z\r\nDTSTART;VALUE=DATE:'+ds(x)+'\r\nDTEND;VALUE=DATE:'+ds(addDay(x,1))+'\r\nSUMMARY:KUKHTA · '+e[1]+'\r\nDESCRIPTION:'+e[2]+'\r\nEND:VEVENT'}).join('\r\n')+'\r\nEND:VCALENDAR';
  var a=document.createElement('a');a.href=URL.createObjectURL(new Blob([s],{type:'text/calendar'}));a.download='kukhta-'+cp+'.ics';document.body.appendChild(a);a.click();setTimeout(function(){URL.revokeObjectURL(a.href);a.remove()},500);
 });
}

/* ---------- booking ---------- */
var BK={svc:null,m:null,day:null,time:null};
var bk,bkLast;
var GROUPS=[['Брови',['brows-powder','brows-real']],['Губы',['lips-aqua','lips-lip','lips-3d']],['Веки',['eyes-inter','eyes-classic','eyes-shade']],['Коррекция',['corr-powder','corr-real','corr-lips','corr-inter','corr-classic','corr-shade']],['Удаление и исправление',['rm-laser','rm-remover','rm-light','rm-eyes','rm-cover']],['Другое',['consult','laser','school-free','school','model']]];
var minP=function(id){var p=S[id].p,v=Object.keys(p).map(function(k){return p[k]});if(!v.length)return S[id].note;if(S[id].free)return'бесплатно';var m=Math.min.apply(0,v);return(v.length>1||S[id].from?'от ':'')+fmt(m)};
function bkBuild(){
 bk=document.createElement('div');bk.className='bk';bk.setAttribute('role','dialog');bk.setAttribute('aria-modal','true');bk.setAttribute('aria-label','Запись в студию');
 bk.innerHTML='<div class="shade"></div><div class="pn"><div class="hd"><b>Запись в KUKHTA</b><button class="x" aria-label="Закрыть">✕</button></div><div class="prog"><i></i><i></i><i></i><i></i></div><div class="bd"></div><div class="ft"></div></div>';
 document.body.appendChild(bk);
 $('.shade',bk).onclick=bkClose;$('.x',bk).onclick=bkClose;
 bk.addEventListener('keydown',function(e){if(e.key==='Escape')bkClose();if(e.key==='Tab'){var f=$$('button:not([disabled]),input,textarea,a[href]',$('.pn',bk)).filter(function(x){return x.offsetParent});var i=f.indexOf(document.activeElement);if(e.shiftKey&&i<=0){e.preventDefault();f[f.length-1].focus()}else if(!e.shiftKey&&i===f.length-1){e.preventDefault();f[0].focus()}}});
}
function mastersFor(id){var p=S[id].p;return['ek','ar','li'].filter(function(k){return p[k]})}
function bkStep(n){
 if(BK.svc&&S[BK.svc])Studio.select(BK.svc);
 BK.step=n;var bd=$('.bd',bk),ft=$('.ft',bk);
 $$('.prog i',bk).forEach(function(x,i){x.classList.toggle('on',i<=n)});
 var back=n>0&&n<4?'<button class="btn btn-g bkb" data-back aria-label="Назад">‹</button>':'';
 if(n===0){
  bd.innerHTML='<h3>Что делаем?</h3><p class="sub">Не уверены — выберите консультацию: она бесплатна, вместе с эскизом тенями.</p>'+GROUPS.filter(function(g){return !BK.zone||g[1].some(id=>id.startsWith(BK.zone+'-'))}).map(function(g){return'<div class="grp"><span>'+g[0]+'</span><div class="ch full">'+g[1].map(function(id){return'<button data-s="'+id+'" aria-pressed="'+(BK.svc===id)+'">'+S[id].n+'<em>'+minP(id)+'</em></button>'}).join('')+'</div></div>'}).join('');
  ft.innerHTML='<button class="btn btn-o" data-next disabled>Дальше</button>';
  $$('[data-s]',bd).forEach(function(b){b.onclick=function(){if(BK.svc!==b.dataset.s){BK.calc='';BK.total=0;BK.first=false;BK.kind='booking'}BK.svc=b.dataset.s;Studio.select(BK.svc);$$('[data-s]',bd).forEach(function(x){x.setAttribute('aria-pressed',x===b)});$('[data-next]',ft).disabled=false}});
  $('[data-next]',ft).disabled=!BK.svc;
  $('[data-next]',ft).onclick=function(){if(['school','school-free','model'].includes(BK.svc)){bkClose();document.dispatchEvent(new CustomEvent('ku:academy',{detail:BK.svc}));return}var ms=mastersFor(BK.svc);if(!ms.length){BK.m=null;bkStep(2)}else{if(ms.indexOf(BK.m)<0)BK.m=ms.length===1?ms[0]:null;bkStep(1)}};
 }
 if(n===1){
  var ms=mastersFor(BK.svc);
  bd.innerHTML='<h3>К кому?</h3><p class="sub">'+S[BK.svc].n+'. Цена зависит от опыта мастера.</p><div class="mpick">'+ms.map(function(k){return'<button data-m="'+k+'" aria-pressed="'+(BK.m===k)+'"><img src="ph/'+M[k].img+'-s.webp" alt="" width="56" height="56"><div><b>'+M[k].f+'</b><span>'+M[k].r+'</span></div><em>'+(S[BK.svc].from?'от ':'')+fmt(S[BK.svc].p[k])+'</em></button>'}).join('')+'</div>';
  ft.innerHTML=back+'<button class="btn btn-o" data-next>Дальше</button>';
  $$('[data-m]',bd).forEach(function(b){b.onclick=function(){BK.m=b.dataset.m;$$('[data-m]',bd).forEach(function(x){x.setAttribute('aria-pressed',x===b)});$('[data-next]',ft).disabled=false}});
  $('[data-next]',ft).disabled=!BK.m;$('[data-next]',ft).onclick=function(){bkStep(2)};
 }
 if(n===2){
  var days=[],t=new Date(new Date(Date.now()+10800000).toISOString().slice(0,10)+'T12:00:00');for(var i=1;i<=14;i++){var d=new Date(t);d.setDate(t.getDate()+i);days.push(d)}
  var DW=['вс','пн','вт','ср','чт','пт','сб'],MO=['янв','фев','мар','апр','мая','июн','июл','авг','сен','окт','ноя','дек'];
  if(BK.day==null)BK.day=0;
  var slots=['10:00','11:00','12:00','13:00','14:00','15:00','16:00','17:00','18:00'];

  var drawT=function(){return slots.map(function(s){return'<button data-t="'+s+'" aria-pressed="'+(BK.time===s)+'">'+s+'</button>'}).join('')};
  bd.innerHTML='<h3>Когда удобно?</h3><p class="sub">Укажите желаемое время по Москве. Администратор проверит расписание и подтвердит запись.</p><div class="grp"><span>'+MO[days[BK.day].getMonth()]+' · ближайшие 2 недели</span><div class="days">'+days.map(function(d,i){return'<button data-d="'+i+'" aria-label="'+d.getDate()+' '+MO[d.getMonth()]+'" aria-pressed="'+(BK.day===i)+'">'+DW[d.getDay()]+'<b>'+d.getDate()+'</b></button>'}).join('')+'</div></div><div class="grp"><span>Время</span><div class="times">'+drawT()+'</div></div>';
  ft.innerHTML=back+'<button class="btn btn-o" data-next>Дальше</button>';
  var bindT=function(){$$('[data-t]',bd).forEach(function(b){b.onclick=function(){BK.time=b.dataset.t;$$('[data-t]',bd).forEach(function(x){x.setAttribute('aria-pressed',x===b)});$('[data-next]',ft).disabled=false}})};
  $$('[data-d]',bd).forEach(function(b){b.onclick=function(){BK.day=+b.dataset.d;BK.time=null;$$('[data-d]',bd).forEach(function(x){x.setAttribute('aria-pressed',x===b)});$('.times',bd).innerHTML=drawT();bindT();$('[data-next]',ft).disabled=true;$('.grp>span',bd).textContent=MO[days[BK.day].getMonth()]+' · ближайшие 2 недели'}});
  bindT();BK._days=days;
  $('[data-next]',ft).disabled=!BK.time;$('[data-next]',ft).onclick=function(){bkStep(3)};
 }
 if(n===3){
  var sv=S[BK.svc],d=BK._days[BK.day],pr=BK.m?sv.p[BK.m]:(sv.p.any!=null?sv.p.any:null);
  var MO2=['января','февраля','марта','апреля','мая','июня','июля','августа','сентября','октября','ноября','декабря'];
  var when=d.getDate()+' '+MO2[d.getMonth()]+' '+d.getFullYear()+', '+BK.time+' МСК';
  var title=BK.calc||sv.n, master=BK.m?M[BK.m].f:'Подберём';
  var promo=!sv.free&&BK.svc!=='model'&&!BK.calc.includes('пакет «3 в 1»');
  if(BK.total)pr=BK.total;
  bd.innerHTML='<div class="bk-form"><h3>Проверьте заявку</h3><p class="sub">Администратор согласует время и стоимость.</p>'+
   '<div class="recap"><div><span>Услуга</span><b>'+esc(title)+'</b></div><div><span>Мастер</span><b>'+master+'</b></div><div><span>Когда</span><b>'+when+'</b></div><div><span>Стоимость</span><b id="bk-price"></b></div></div>'+
   '<div class="field"><label for="bk-n">Имя</label><input class="inp" id="bk-n" maxlength="60" autocomplete="given-name" placeholder="Как к вам обращаться"></div>'+
   '<div class="field"><label for="bk-p">Телефон</label><input class="inp" id="bk-p" maxlength="24" type="tel" autocomplete="tel" placeholder="+7 900 000-00-00"></div>'+
   (promo?'<label class="check"><input type="checkbox" id="bk-c"><span>Я впервые в KUKHTA. Хочу карту номиналом 4 000 ₽. Одно списание на первом визите, без срока и совмещения с акциями. Сумму подтвердит администратор.</span></label>':'')+
   '<label class="check"><input type="checkbox" id="bk-a"><span>Даю согласие на '+Studio.policy+' для связи со мной</span></label><div class="err" role="alert"></div></div>';
  ft.innerHTML=back+'<button class="btn btn-o" data-next>Оставить заявку</button>';
  var ph=$('#bk-p',bd),nm=$('#bk-n',bd),ck=$('#bk-c',bd),price=$('#bk-price',bd),root=$('.bk-form',bd);
  nm.value=BK.name||Studio.draft.name||'';ph.value=BK.phone||Studio.draft.phone||'';
  if(ck)ck.checked=!!BK.first;
  var recalc=function(){price.textContent=sv.free?'Бесплатно':pr!=null?(sv.from?'от ':'')+fmt(pr):sv.note};
  recalc();
  root.oninput=function(){BK.name=nm.value;BK.phone=ph.value;BK.first=ck&&ck.checked;BK.key=Studio.id();recalc()};
  var key=Studio.id();BK.key=key;
  $('[data-next]',ft).onclick=async function(){
   var err=$('.err',bd),ok=$('#bk-a',bd).checked;
   err.textContent=Studio.validate(nm.value,ph.value,ok);
   if(err.textContent){err.scrollIntoView({block:'nearest'});return}
   var msg='Хочу записаться. '+title+' · '+master+'. Удобно '+when+'. '+price.textContent+'.'+(ck&&ck.checked?' Я впервые в KUKHTA. Хочу воспользоваться картой привилегий. Подскажите сумму списания.':'');
   var btn=this;if(btn.disabled)return;btn.disabled=true;var prev=$('[data-back]',ft);prev.disabled=true;
   try{
    await Studio.submit({id:BK.key,kind:BK.kind,name:nm.value.trim(),phone:ph.value,consent:true,detail:msg},root,msg);
    if(!root.isConnected)return;
    ft.innerHTML='<button class="btn btn-w" data-close>Закрыть</button>';$('[data-close]',ft).onclick=bkClose;bd.scrollTop=0;
   }catch(x){Studio.retry(err,msg);btn.disabled=prev.disabled=false;err.scrollIntoView({block:'nearest'})}
  };
 }
 if(n===3)bd.querySelector('.bk-form').onkeydown=function(e){if(e.key==='Enter'&&e.target.tagName==='INPUT')$('[data-next]',ft).click()};
 var bb=$('[data-back]',ft);if(bb)bb.onclick=function(){var p=n-1;if(p===1&&BK.calc){bkClose();return}if(p===1&&!mastersFor(BK.svc).length)p=0;bkStep(p)};
 bd.scrollTop=0;
}
function bkOpen(svc,m,trigger){
 if(!bk)bkBuild();bkLast=document.activeElement;
 BK={svc:svc&&S[svc]?svc:null,m:m&&M[m]?m:null,day:null,time:null,
 first:false,calc:trigger?.dataset.calc||'',total:Number(trigger?.dataset.total)||0,
 kind:trigger?.closest('#quiz')?'quiz':trigger?.closest('#calc')?'calc':svc==='laser'?'laser':'booking'};
 var start=0;
 if(!BK.svc&&trigger?.dataset.zone){
  BK.zone=trigger.dataset.zone;
 }
 if(BK.svc){var ms=mastersFor(BK.svc);if(!ms.length){BK.m=null;start=2}else if(BK.m&&ms.indexOf(BK.m)>=0)start=2;else{BK.m=ms.length===1?ms[0]:null;start=BK.m?2:1}}
 bkStep(start);
 bk.classList.add('open');document.body.style.overflow='hidden';
 setTimeout(function(){$('.x',bk).focus()},60);
}
function bkClose(){
 if(BK?.name){Studio.draft.name=BK.name;Studio.draft.phone=BK.phone}
 bk.classList.remove('open');document.body.style.overflow='';if(bkLast&&bkLast.focus)bkLast.focus()}
document.addEventListener('click',function(e){var t=e.target.closest('[data-book]');if(!t)return;e.preventDefault();document.body.classList.remove('menu-open');bg.setAttribute('aria-expanded','false');bkOpen(t.dataset.book,t.dataset.master,t)});
function directBook(){
 if(location.hash==='#book'&&!bk?.classList.contains('open')&&!$('dialog[open],.lbx.open,input:focus,textarea:focus,select:focus'))bkOpen()
}
addEventListener('hashchange',directBook);
if(location.hash==='#book')setTimeout(directBook,300);

/* ---------- responsive image sizes ---------- */
(function(){var fx=function(){$$('img[srcset]').forEach(function(i){var w=i.getBoundingClientRect().width;if(w>0){var s=Math.ceil(w)+'px';if(i.sizes!==s)i.sizes=s}})};var t;addEventListener('load',fx);addEventListener('resize',function(){clearTimeout(t);t=setTimeout(fx,200)});
 if('IntersectionObserver' in window){var o=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){var w=e.target.getBoundingClientRect().width;if(w>0)e.target.sizes=Math.ceil(w)+'px'}})},{rootMargin:'400px'});$$('img[srcset]').forEach(function(i){o.observe(i)})}})();

var y=$('[data-year]');if(y)y.textContent=new Date().getFullYear();
})();
