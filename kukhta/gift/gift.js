/* KUKHTA — конструктор подарочных сертификатов (демо, ничего не отправляет) */
(()=>{
'use strict';
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const COARSE=matchMedia('(hover: none)').matches;
const LIGHT=document.documentElement.classList.contains('light');
const FROM=LIGHT?'b':'a';
['#back','#logo','#logo2'].forEach(s=>{const e=$(s);if(e)e.href='../'+FROM+'/'});
const NB=' ',YEAR=new Date().getFullYear();
const fmt=v=>String(Math.round(v)).replace(/\B(?=(\d{3})+(?!\d))/g,NB)+NB+'₽';
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const clamp=(v,a=0,b=1)=>v<a?a:v>b?b:v;
const isDesk=()=>innerWidth>=1024;

/* ================= DATA (прайс и курсы — со старого сайта студии) ================= */
const SUMS=[5000,10000,15000,20000,30000,50000];
const ZONES=[['brows','Брови'],['lips','Губы'],['eyes','Веки']];
const MASTERS=[['Екатерина','основатель, топ-мастер, 9+ лет'],['Арина','мастер, 4+ года'],['Лиза','мастер']];
const PROC=[
 {id:'powder',z:'brows',n:'Пудровое напыление',card:'Пудровые брови',p:{'Екатерина':19000,'Арина':12000,'Лиза':8000}},
 {id:'hair',z:'brows',n:'Волоски «реализм»',card:'Брови «Волоски реализм»',p:{'Екатерина':30000}},
 {id:'aqua',z:'lips',n:'Акварельная техника',card:'Акварельные губы',p:{'Екатерина':25000,'Арина':12000,'Лиза':8000}},
 {id:'lipstick',z:'lips',n:'Помадная техника',card:'Губы · помадная техника',p:{'Екатерина':25000,'Лиза':8000}},
 {id:'lips3d',z:'lips',n:'Губы 3D',card:'Губы 3D',p:{'Екатерина':25000,'Арина':12000}},
 {id:'lash',z:'eyes',n:'Межресничка',card:'Межресничка',p:{'Екатерина':15000,'Арина':10000,'Лиза':8000}},
 {id:'arrow',z:'eyes',n:'Стрелка классическая',card:'Классическая стрелка',p:{'Екатерина':20000}},
 {id:'shade',z:'eyes',n:'Стрелка с растушёвкой',card:'Стрелка с растушёвкой',p:{'Екатерина':27000}}];
const COURSES=[
 {id:'BASE',g:'t',n:'Тариф BASE',d:'20 дней · брови, губы, межресничка · группа 2–4 чел.',card:'Тариф BASE',cs:'20 дней · брови, губы, межресничка',p:110000},
 {id:'VIP',g:'t',n:'Тариф VIP',d:'30 дней · 3 зоны + урок «Удаление татуажа ремувером»',card:'Тариф VIP',cs:'30 дней · три зоны и удаление ремувером',p:210000},
 {id:'PLATINUM',g:'t',n:'Тариф PLATINUM',d:'80 дней · индивидуальное обучение · 3 зоны',card:'Тариф PLATINUM',cs:'80 дней · индивидуальное обучение',p:320000},
 {id:'LIPS',g:'z',n:'Курс LIPS',d:'10 дней · губы · 3 техники, 3 модели',card:'Курс «LIPS»',cs:'10 дней · губы · три техники',p:90000},
 {id:'BROWS1',g:'z',n:'Курс BROWS 1',d:'10 дней · брови · 3 техники, 3 модели',card:'Курс «BROWS 1»',cs:'10 дней · брови · три техники',p:100000},
 {id:'REALISM',g:'z',n:'Курс REALISM',d:'10 дней · брови, волоски реализм · 2 техники',card:'Курс «REALISM»',cs:'10 дней · волоски реализм',p:100000},
 {id:'BROWS2',g:'z',n:'Курс BROWS 2',d:'16 дней · брови · 5 техник, 5 моделей',card:'Курс «BROWS 2»',cs:'16 дней · брови · пять техник',p:170000}];
const DES={
 velvet:{n:'Бархат-олива',d:'оливковый бархат, золото, кожаная лента',face:'velvet',c0:'#4A5839',c1:'#252E1C',ink:'#F3EBDD',sub:'#CFC6AC',back:'paper',strap:'leather',edge:'#2E3823',rough:240},
 ivory:{n:'Слоновая кость',d:'кремовая бумага, золотое тиснение',face:'paper',c0:'#F1E8D8',c1:'#E4D7C1',ink:'#232A1C',sub:'#6F6A58',back:'paper',strap:null,stripe:'#B25F2E',edge:'#C9A86A',rough:212},
 night:{n:'Ночь',d:'тёмная олива и свет светлячка',face:'night',c0:'#222B1B',c1:'#0B0E09',ink:'#F3EAD7',sub:'#ABA38B',back:'night',strap:null,edge:'#B8955A',rough:232},
 terra:{n:'Терракота',d:'коньячная кожа, золото, бархатная лента',face:'leather',c0:'#BC6A33',c1:'#7C3816',ink:'#FCF3E6',sub:'#F4D8B8',back:'paper',strap:'velvet',edge:'#6E3013',rough:150}};
const DES_ORDER=['velvet','ivory','night','terra'];
const SUGG=['Красота, которая светится изнутри.','Не менять. А раскрывать.','Сиять самой. Помогать сиять другим.','Раскрывать красоту.','Искусство видеть уникальность.'];
const DEF_WISH='Красота, которая светится изнутри.';

/* ================= STATE ================= */
const S={step:1,max:1,kind:'sum',sum:20000,preset:20000,own:false,zone:'brows',proc:'powder',master:'Екатерина',course:'BASE',hide:false,
 des:'velvet',to:'',from:'',wish:'',dl:'e',ew:'mail',eTo:'',pick:'self',addr:'',when:'asap',date:'',bName:'',bTel:'',via:'Звонок',agree:true,no:'',done:false};

function item(){
 if(S.kind==='sum')return{label:'ПОДАРОЧНЫЙ СЕРТИФИКАТ',main:fmt(S.sum),short:'Сертификат на '+fmt(S.sum),sub:'',sumLine:'номинал',price:S.sum,big:true};
 if(S.kind==='proc'){const p=PROC.find(x=>x.id===S.proc);return{label:'СЕРТИФИКАТ НА ПРОЦЕДУРУ',main:p.card,short:p.card,sub:'мастер '+S.master,sumLine:'мастер '+S.master,price:p.p[S.master]}}
 const c=COURSES.find(x=>x.id===S.course);return{label:'СЕРТИФИКАТ НА ОБУЧЕНИЕ',main:c.card,short:'Обучение: '+c.card.replace(/[«»]/g,''),sub:c.cs,sumLine:c.cs,price:c.p};
}
const dateText=()=>{if(S.when!=='date'||!S.date)return'как можно скорее';const[y,m,d]=S.date.split('-').map(Number);return'к '+new Date(y,m-1,d).toLocaleDateString('ru-RU',{day:'numeric',month:'long'})};
const dlText=()=>S.dl==='e'?(S.ew==='mail'?'Электронный, на e-mail':'Электронный, в мессенджер'):(S.pick==='self'?'Конверт, самовывоз':'Конверт, курьер');

/* ================= UI BUILD ================= */
const radio=(name,val,checked,inner,cls='')=>`<label${cls?` class="${cls}"`:''}><input type="radio" name="${name}" value="${val}"${checked?' checked':''}>${inner}</label>`;
$('#sums').innerHTML=SUMS.map(v=>radio('sum',v,v===S.sum,`<span>${fmt(v)}</span>`)).join('');
$('#zones').innerHTML=ZONES.map(([k,n])=>radio('zone',k,k===S.zone,`<span>${n}</span>`)).join('');
const courseOpt=c=>`<label class="opt"><input type="radio" name="course" value="${c.id}"${c.id===S.course?' checked':''}><span><b>${c.n}</b><small>${c.d}</small><em>${fmt(c.p)}</em></span></label>`;
$('#tariffs').innerHTML=COURSES.filter(c=>c.g==='t').map(courseOpt).join('');
$('#zcourses').innerHTML=COURSES.filter(c=>c.g==='z').map(courseOpt).join('');
$('#designs').innerHTML=DES_ORDER.map(k=>radio('des',k,k===S.des,`<span><canvas width="480" height="300" data-sw="${k}" aria-hidden="true"></canvas><b>${DES[k].n}</b><small>${DES[k].d}</small></span>`)).join('');
$('#sugg').innerHTML=SUGG.map(t=>`<button type="button">${t}</button>`).join('');
function drawProcs(){
 $('#procs').innerHTML=PROC.filter(p=>p.z===S.zone).map(p=>{const v=Object.values(p.p),ms=Object.keys(p.p);
  return`<label class="opt"><input type="radio" name="proc" value="${p.id}"${p.id===S.proc?' checked':''}><span><b>${p.n}</b><small>${ms.length===3?'все мастера':ms.join(' · ')}</small><em>${v.length>1?'от'+NB:''}${fmt(Math.min(...v))}</em></span></label>`}).join('');
}
function drawMasters(){
 const p=PROC.find(x=>x.id===S.proc);if(!p.p[S.master])S.master=Object.keys(p.p)[0];
 $('#masters').innerHTML=MASTERS.map(([n,d])=>{const v=p.p[n];return`<label${v?'':' class="na"'}><input type="radio" name="master" value="${n}"${n===S.master?' checked':''}${v?'':' disabled'}><span><b>${n}</b><small>${d}</small><em>${v?fmt(v):'не выполняет'}</em></span></label>`}).join('');
}
drawProcs();drawMasters();

const on=(sel,ev,fn)=>$$(sel).forEach(e=>e.addEventListener(ev,fn));
document.addEventListener('change',e=>{
 const t=e.target;if(!t.name&&!t.id)return;
 switch(t.name){
  case'kind':S.kind=t.value;$('#kSum').hidden=S.kind!=='sum';$('#kProc').hidden=S.kind!=='proc';$('#kCourse').hidden=S.kind!=='course';$('#hide').closest('.tog').querySelector('span').textContent=S.kind==='sum'?'Не указывать номинал на сертификате':'Не указывать стоимость на сертификате';showFace('front');break;
  case'sum':S.sum=S.preset=+t.value;S.own=false;$('#own').value='';$('.own-in').classList.remove('on');setErr('#own','');showFace('front');break;
  case'zone':S.zone=t.value;S.proc=PROC.find(p=>p.z===S.zone).id;drawProcs();drawMasters();showFace('front');break;
  case'proc':S.proc=t.value;drawMasters();showFace('front');break;
  case'master':S.master=t.value;showFace('front');break;
  case'course':S.course=t.value;showFace('front');break;
  case'des':S.des=t.value;pulse();break;
  case'dl':S.dl=t.value;$('#dE').hidden=S.dl!=='e';$('#dEnv').hidden=S.dl!=='env';break;
  case'ew':S.ew=t.value;{const m=S.ew==='mail',i=$('#eTo');$('#eToL').textContent=m?'E-mail для отправки':'Телефон или @ник в Telegram / WhatsApp';i.type=m?'email':'text';i.placeholder=m?'name@mail.ru':'+7… или @username';i.autocomplete=m?'email':'off';i.inputMode=m?'email':'text';setErr('#eTo','')}break;
  case'pick':S.pick=t.value;$('#addrF').hidden=S.pick!=='cour';break;
  case'when':S.when=t.value;$('#dateF').hidden=S.when!=='date';if(S.when==='date')setTimeout(()=>$('#date').focus(),30);break;
  case'via':S.via=t.value;break;
 }
 if(t.id==='hide'){S.hide=t.checked;showFace('front')}
 if(t.id==='agree'){S.agree=t.checked;if(t.checked)setErr('#agree','')}
 if(t.id==='date'){S.date=t.value;setErr('#date','')}
 update();
});
/* own amount */
$('#own').addEventListener('input',e=>{
 const raw=e.target.value.replace(/\D/g,'').slice(0,6);const v=parseInt(raw,10)||0;
 e.target.value=raw?String(v).replace(/\B(?=(\d{3})+(?!\d))/g,' '):'';
 if(!raw){S.own=false;S.sum=S.preset;$$('#sums input').forEach(i=>i.checked=+i.value===S.preset);$('.own-in').classList.remove('on');setErr('#own','')}
 else{S.own=true;$$('#sums input').forEach(i=>i.checked=false);$('.own-in').classList.add('on');
  if(v>=3000&&v<=500000){S.sum=v;setErr('#own','')}
  else if(v>500000){S.sum=500000;setErr('#own','Максимум 500 000 ₽ — бо́льшую сумму оформит администратор')}}
 showFace('front');update();
});
$('#own').addEventListener('blur',()=>{if(S.own){const v=parseInt($('#own').value.replace(/\D/g,''),10)||0;if(v<3000)setErr('#own','Минимальная сумма — 3 000 ₽')}});
/* texts */
const cnt=(id,c,max)=>{$(c).textContent=$(id).value.length+'/'+max};
$('#to').addEventListener('input',e=>{S.to=e.target.value;cnt('#to','#toC',24);showFace('front');update()});
$('#from').addEventListener('input',e=>{S.from=e.target.value;cnt('#from','#frC',24);showFace('back');update()});
$('#wish').addEventListener('input',e=>{S.wish=e.target.value;cnt('#wish','#wC',120);markSugg();showFace('back');update()});
$('#to').addEventListener('focus',()=>showFace('front'));
['#from','#wish'].forEach(s=>$(s).addEventListener('focus',()=>showFace('back')));
$('#sugg').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;$('#wish').value=S.wish=b.textContent;cnt('#wish','#wC',120);markSugg();showFace('back');update()});
const markSugg=()=>$$('#sugg button').forEach(b=>b.classList.toggle('on',b.textContent===S.wish.trim()));
['eTo','addr','bName'].forEach(k=>$('#'+k).addEventListener('input',e=>{S[k]=e.target.value;setErr('#'+k,'');update()}));
$('#bTel').addEventListener('input',e=>{
 const del=e.inputType&&e.inputType.startsWith('delete');let d=e.target.value.replace(/\D/g,'');
 if(d[0]==='8')d='7'+d.slice(1);if(d&&d[0]!=='7')d='7'+d;d=d.slice(0,11);
 if(!del||d.length>1){let f='+7';if(d.length>1)f+=' ('+d.slice(1,4);if(d.length>=4)f+=')';if(d.length>4)f+=' '+d.slice(4,7);if(d.length>7)f+='-'+d.slice(7,9);if(d.length>9)f+='-'+d.slice(9,11);e.target.value=d?f:''}
 S.bTel=e.target.value;setErr('#bTel','');
});
{const t=new Date(),p=n=>String(n).padStart(2,'0');$('#date').min=`${t.getFullYear()}-${p(t.getMonth()+1)}-${p(t.getDate())}`}

/* errors */
function setErr(sel,msg){const i=$(sel),e=$(sel+'E');if(e)e.textContent=msg;if(i)i.setAttribute('aria-invalid',msg?'true':'false')}

/* ================= STEPS ================= */
const NEXT_T={1:'Далее: оформление',2:'Далее: вручение',3:'<span class="l2"><b>Оформить</b><small>через администратора</small></span>'};
function validate(step){
 let first=null;const bad=(sel,msg)=>{setErr(sel,msg);if(!first)first=$(sel)};
 if(step===1&&S.kind==='sum'&&S.own){const v=parseInt($('#own').value.replace(/\D/g,''),10)||0;if(v<3000)bad('#own','Минимальная сумма — 3 000 ₽')}
 if(step===3){
  if(S.dl==='e'){const v=S.eTo.trim();if(S.ew==='mail'?!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v):(v.replace(/\D/g,'').length<10&&!/^@[\w]{4,}$/.test(v)))bad('#eTo',S.ew==='mail'?'Проверьте e-mail':'Укажите телефон или @ник')}
  if(S.dl==='env'&&S.pick==='cour'&&S.addr.trim().length<6)bad('#addr','Укажите адрес доставки');
  if(S.when==='date'){if(!S.date)bad('#date','Выберите дату');else if(S.date<$('#date').min)bad('#date','Дата не может быть в прошлом')}
  if(S.bName.trim().length<2)bad('#bName','Как к вам обращаться?');
  if(S.bTel.replace(/\D/g,'').length<11)bad('#bTel','Проверьте номер телефона');
  if(!S.agree)bad('#agree','Нужно согласие, чтобы администратор мог связаться');
 }
 if(first){first.focus({preventScroll:true});first.scrollIntoView({block:'center',behavior:RM?'auto':'smooth'});return false}
 return true;
}
function goStep(n,{scroll=true}={}){
 if(n>S.step){for(let s=S.step;s<n;s++){if(!validate(s)){if(s!==S.step)goStep(s);return}}}
 S.step=n;S.max=Math.max(S.max,n);
 [1,2,3].forEach(i=>{$('#pane'+i).hidden=i!==n});
 $$('#steps button').forEach(b=>{const i=+b.dataset.go;if(i===n)b.setAttribute('aria-current','step');else b.removeAttribute('aria-current');b.classList.toggle('ok',i<n||(i<=S.max&&i!==n))});
 $('#prog').style.width=(n/3*100)+'%';
 $('#nextT').innerHTML=NEXT_T[n];$('#next').setAttribute('aria-label',n===3?'Оформить через администратора':NEXT_T[n]);$('#prev').disabled=n===1;
 if(n===2)paintSwatches(true);
 if(n===2)showFace(S.wish||S.from?'back':'front');else showFace('front');
 if(scroll)scrollToPanel();
 const h=$('#pane'+n+' h1');if(h){h.tabIndex=-1;h.focus({preventScroll:true})}
}
function scrollToPanel(){
 if(isDesk()){const p=$('#panel');if(p.scrollTop>0)p.scrollTo({top:0,behavior:RM?'auto':'smooth'});if(scrollY>0)scrollTo({top:0,behavior:RM?'auto':'smooth'});return}
 const st=$('#stage').offsetHeight,hh=parseInt(getComputedStyle(document.documentElement).getPropertyValue('--hh'))||56;
 const y=$('#panel').getBoundingClientRect().top+scrollY-hh-st;
 if(Math.abs(scrollY-y)>4)scrollTo({top:Math.max(0,y),behavior:RM?'auto':'smooth'});
}
$('#steps').addEventListener('click',e=>{const b=e.target.closest('button');if(b)goStep(+b.dataset.go)});
$('#prev').addEventListener('click',()=>S.step>1&&goStep(S.step-1));
$('#next').addEventListener('click',()=>{if(S.step<3)goStep(S.step+1);else submit()});

/* ================= SUMMARY ================= */
function rows(){
 const it=item(),d=DES[S.des],w=S.wish.trim();
 return[
  ['Подарок',esc(it.short),S.kind==='sum'?'на услуги студии':esc(it.sumLine)],
  ['Кому',S.to.trim()?esc(S.to.trim()):'<span style="opacity:.55">имя не указано</span>',S.from.trim()?'подпись: '+esc(S.from.trim()):''],
  ['Оформление',esc(d.n),w?'«'+esc(w.length>38?w.slice(0,36)+'…':w)+'»':'пожелание студии'],
  ['Вручение',S.dl==='e'?'Электронный':'Бархатный конверт',esc((S.dl==='e'?(S.ew==='mail'?'e-mail':'мессенджер'):(S.pick==='self'?'самовывоз':'курьер'))+' · '+dateText())],
  ['Итого',fmt(it.price),S.dl==='env'&&S.pick==='cour'?'+ доставка [уточняется]':(S.hide?'не указано на карте':'')]];
}
function update(){
 const r=rows(),cls=['sd-gift','sd-to','sd-des','sd-dl','tt'];
 $('#sumBar').innerHTML=r.map((x,i)=>`<div class="${cls[i]}"><dt>${x[0]}</dt><dd>${x[1]}${x[2]?`<small>${x[2]}</small>`:''}</dd></div>`).join('');
 const dl=r.map((x,i)=>`<div class="${cls[i]}"><dt>${x[0]}</dt><dd>${x[1]}${x[2]?`<small>${x[2]}</small>`:''}</dd></div>`).join('');
 $('#sheetSum').innerHTML=dl;if(S.done)$('#dSum').innerHTML=dl;
 $('#tot').textContent=fmt(item().price);
 markDirty();
}

/* sheet (mobile summary) */
const sheet=$('#sheet');let lastFocus=null;
$('#totBtn').addEventListener('click',()=>{if(isDesk())return;lastFocus=document.activeElement;sheet.hidden=false;$('#totBtn').setAttribute('aria-expanded','true');$('.x',sheet).focus()});
const closeSheet=()=>{if(sheet.hidden)return;sheet.hidden=true;$('#totBtn').setAttribute('aria-expanded','false');lastFocus&&lastFocus.focus()};
sheet.addEventListener('click',e=>{if(e.target.closest('[data-close]'))closeSheet()});
addEventListener('keydown',e=>{if(e.key==='Escape')closeSheet();if(e.key==='Tab'&&!sheet.hidden){e.preventDefault();$('.x',sheet).focus()}});

/* toast */
const toast=t=>{const e=$('#toast');e.textContent=t;e.classList.add('on');clearTimeout(e._t);e._t=setTimeout(()=>e.classList.remove('on'),2600)};

/* ================= SUBMIT / DONE ================= */
function submit(){
 if(!validate(3))return;
 S.no='KU-'+YEAR+'-'+String(Math.floor(1000+Math.random()*9000));S.done=true;
 const it=item(),d=DES[S.des];
 $('#dNo').textContent=S.no;
 const via={'Звонок':'по телефону','WhatsApp':'в WhatsApp','Telegram':'в Telegram'}[S.via];
 const dt=dateText();
 const third=S.dl==='e'?`Сертификат придёт ${S.ew==='mail'?'на e-mail':'в мессенджер'} ${dt==='как можно скорее'?'сразу после оплаты':dt} — в высоком качестве, с вашим пожеланием на обороте.`
  :S.pick==='self'?`Подготовим сертификат в бархатном конверте с кожаной лентой — заберёте в студии на Московском пр., 199 ${dt==='как можно скорее'?'в удобный день':dt}.`
  :`Курьер привезёт бархатный конверт по указанному адресу ${dt==='как можно скорее'?'в согласованный день':dt}. Стоимость доставки — [уточняется].`;
 $('#dNext').innerHTML=[`Администратор свяжется с вами ${via} в рабочее время студии — ежедневно с 10:00 до 20:00.`,
  'Подтвердит детали и подскажет способ оплаты — [уточнить у студии].',third,
  'Получатель записывается к мастеру по номеру сертификата: 8 (911) 159-59-36.'].map(t=>`<li>${esc(t).replace(/ (в|и|с|к|о|у|на|не|по|за|от|до|для|—) /g,' $1 ')}</li>`).join('');
 $('#dWa').href='https://wa.me/79111595936?text='+encodeURIComponent(`Здравствуйте! Оформляю подарочный сертификат, заявка ${S.no}: ${it.short}, дизайн «${d.n}».`);
 $('#app').classList.add('fin');[1,2,3].forEach(i=>$('#pane'+i).hidden=true);$('#done').hidden=false;
 update();markDirty(true);
 if(!isDesk())scrollTo({top:0,behavior:RM?'auto':'smooth'});
 $('#done').focus({preventScroll:true});
 api.finale();
}
$('#again').addEventListener('click',()=>{
 S.done=false;S.no='';S.to=S.from=S.wish='';['#to','#from','#wish'].forEach(s=>$(s).value='');cnt('#to','#toC',24);cnt('#from','#frC',24);cnt('#wish','#wC',120);markSugg();
 $('#app').classList.remove('fin');$('#done').hidden=true;S.max=1;api.reset();goStep(1);update();
});

/* ================= CARD PAINTING (canvas → textures) ================= */
const CW=2048,CH=1280;
const mkc=(w=CW,h=CH)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
const CV={fc:mkc(),fm:mkc(),fe:mkc(),fh:mkc(),bc:mkc(),bm:mkc(),be:mkc(),bh:mkc()};
// procedural material sources
const rnd=(()=>{let s=1337;return()=>(s=(s*16807)%2147483647)/2147483647})();
const NOISE=mkc(512,512);{const x=NOISE.getContext('2d'),d=x.createImageData(512,512);for(let i=0;i<d.data.length;i+=4){const v=rnd()*255;d.data[i]=d.data[i+1]=d.data[i+2]=v;d.data[i+3]=255}x.putImageData(d,0,0)}
const FIBER=mkc(1024,1024);{const x=FIBER.getContext('2d');for(let i=0;i<2600;i++){x.strokeStyle=`rgba(120,98,66,${rnd()*.07})`;x.lineWidth=.6+rnd()*1.2;const a=rnd()*1024,b=rnd()*1024,l=14+rnd()*44,t=rnd()*6.283;x.beginPath();x.moveTo(a,b);x.quadraticCurveTo(a+Math.cos(t+.6)*l*.5,b+Math.sin(t+.6)*l*.5,a+Math.cos(t)*l,b+Math.sin(t)*l);x.stroke()}}
const GRAIN=mkc(512,512);{const x=GRAIN.getContext('2d');x.fillStyle='#808080';x.fillRect(0,0,512,512);for(let i=0;i<5200;i++){const v=rnd()>.5?255:0;x.fillStyle=`rgba(${v},${v},${v},${.05+rnd()*.08})`;x.beginPath();x.ellipse(rnd()*512,rnd()*512,1+rnd()*3.5,1+rnd()*2.5,rnd()*3,0,7);x.fill()}}
const STARS=mkc(CW,CH);{const x=STARS.getContext('2d');for(let i=0;i<120;i++){x.fillStyle=`rgba(255,222,160,${.15+rnd()*.5})`;x.beginPath();x.arc(rnd()*CW,rnd()*CH,.8+rnd()*2.2,0,7);x.fill()}}
const tile=(x,src,a,op,w=CW,h=CH,s=1)=>{x.save();x.globalAlpha=a;x.globalCompositeOperation=op;const tw=src.width*s,th=src.height*s;for(let i=0;i<w;i+=tw)for(let j=0;j<h;j+=th)x.drawImage(src,i,j,tw,th);x.restore()};
function rr(x,X,Y,w,h,r){x.beginPath();x.moveTo(X+r,Y);x.arcTo(X+w,Y,X+w,Y+h,r);x.arcTo(X+w,Y+h,X,Y+h,r);x.arcTo(X,Y+h,X,Y,r);x.arcTo(X,Y,X+w,Y,r);x.closePath()}
function spaced(x,t,X,Y,sp,al='left'){const ch=[...t],ws=ch.map(c=>x.measureText(c).width),w=ws.reduce((a,b)=>a+b,0)+sp*(ch.length-1);let s=al==='right'?X-w:al==='center'?X-w/2:X;const ta=x.textAlign;x.textAlign='left';ch.forEach((c,i)=>{x.fillText(c,s,Y);s+=ws[i]+sp});x.textAlign=ta;return w}
function fitFont(x,t,tpl,max,min,maxW){let s=max;x.font=tpl(s);while(s>min&&x.measureText(t).width>maxW){s-=2;x.font=tpl(s)}return s}
function wrap(x,t,maxW){const out=[];let l='';for(let w of t.split(/\s+/).filter(Boolean)){while(x.measureText(w).width>maxW){let k=w.length;while(k>1&&x.measureText(w.slice(0,k)).width>maxW)k--;if(l){out.push(l);l=''}out.push(w.slice(0,k));w=w.slice(k)}const tt=l?l+' '+w:w;if(x.measureText(tt).width>maxW&&l){out.push(l);l=w}else l=tt}if(l)out.push(l);return out}
const GOLD=x=>{const g=x.createLinearGradient(0,0,CW,CH*.9);[['#9C7533',0],['#E6CB8A',.16],['#B48C48',.3],['#F2DDA2',.46],['#A98140',.6],['#EBD394',.78],['#A07A38',1]].forEach(([c,o])=>g.addColorStop(o,c));return g};
const FOILM='rgb(255,58,255)';
// pass: 'c' colour, 'm' mask (R=height, G=roughness, B=metalness), 'e' emissive
function foil(x,p){if(p==='e')return false;x.fillStyle=x.strokeStyle=p==='m'?FOILM:GOLD(x);return true}
const zoneF=d=>d.strap?[150,1520]:[150,1898];
const zoneB=d=>d.strap?[520,1898]:[150,1898];
const STRAP_X=1700,STRAP_W=196;
function paintBase(x,d,p,face,side){
 let sd=97;const r1=()=>(sd=(sd*16807)%2147483647)/2147483647;
 const back=side==='b'&&d.back==='paper';
 if(p==='e'){x.fillStyle='#000';x.fillRect(0,0,CW,CH);return}
 if(p==='m'){const r=back?212:d.rough;x.fillStyle=`rgb(0,${r},0)`;x.fillRect(0,0,CW,CH);return}
 if(back||face==='paper'){x.fillStyle=back?'#F1E8DA':d.c0;x.fillRect(0,0,CW,CH);if(!back){const g=x.createLinearGradient(0,0,CW,CH);g.addColorStop(0,'rgba(255,255,255,.35)');g.addColorStop(1,'rgba(214,196,166,.35)');x.fillStyle=g;x.fillRect(0,0,CW,CH)}
  tile(x,FIBER,.55,'source-over');tile(x,NOISE,.035,'multiply');
  const v=x.createRadialGradient(CW*.5,CH*.45,CH*.2,CW*.5,CH*.5,CW*.72);v.addColorStop(0,'rgba(255,255,255,0)');v.addColorStop(1,'rgba(150,120,80,.12)');x.fillStyle=v;x.fillRect(0,0,CW,CH);return}
 const g=x.createRadialGradient(CW*.32,CH*.28,60,CW*.5,CH*.55,CW*.78);g.addColorStop(0,d.c0);g.addColorStop(1,d.c1);x.fillStyle=g;x.fillRect(0,0,CW,CH);
 if(face==='velvet'){tile(x,NOISE,.22,'overlay');tile(x,NOISE,.10,'soft-light',CW,CH,4);
  const s=x.createLinearGradient(0,CH,CW,0);s.addColorStop(.18,'rgba(255,255,255,0)');s.addColorStop(.42,'rgba(230,240,200,.07)');s.addColorStop(.62,'rgba(255,255,255,0)');x.fillStyle=s;x.fillRect(0,0,CW,CH)}
 if(face==='leather'){tile(x,GRAIN,.55,'overlay',CW,CH,1.4);tile(x,NOISE,.10,'soft-light',CW,CH,3);
  for(let i=0;i<14;i++){const r=x.createRadialGradient(0,0,0,0,0,1);x.save();x.translate(r1()*CW,r1()*CH);x.scale(220+r1()*260,140+r1()*200);r.addColorStop(0,`rgba(${r1()>.5?'255,210,170':'60,20,5'},.07)`);r.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=r;x.beginPath();x.arc(0,0,1,0,7);x.fill();x.restore()}}
 if(face==='night'){x.drawImage(STARS,0,0);tile(x,NOISE,.08,'overlay')}
}
function paintStrap(x,d,p,cx){
 if(!d.strap||p==='e')return;
 const X=cx-STRAP_W/2;
 if(p==='m'){x.fillStyle=d.strap==='leather'?'rgb(0,140,0)':'rgb(0,242,0)';x.fillRect(X,0,STRAP_W,CH);return}
 x.save();const g=x.createLinearGradient(X,0,X+STRAP_W,0);
 if(d.strap==='leather'){g.addColorStop(0,'#6E3316');g.addColorStop(.12,'#9C4E26');g.addColorStop(.5,'#A9582B');g.addColorStop(.88,'#984B23');g.addColorStop(1,'#6A3115')}
 else{g.addColorStop(0,'#1E2618');g.addColorStop(.15,'#36412A');g.addColorStop(.5,'#3D4930');g.addColorStop(.85,'#333E28');g.addColorStop(1,'#1B2216')}
 x.fillStyle=g;x.fillRect(X,0,STRAP_W,CH);x.beginPath();x.rect(X,0,STRAP_W,CH);x.clip();tile(x,d.strap==='leather'?GRAIN:NOISE,d.strap==='leather'?.5:.2,'overlay');
 x.strokeStyle=d.strap==='leather'?'rgba(250,228,196,.55)':'rgba(201,168,106,.55)';x.lineWidth=3;x.setLineDash([16,12]);
 [X+20,X+STRAP_W-20].forEach(sx=>{x.beginPath();x.moveTo(sx,0);x.lineTo(sx,CH);x.stroke()});x.restore();
}
function firefly(x,X,Y,s,p,rot=-.38){
 x.save();x.translate(X,Y);x.scale(s,s);x.rotate(rot);
 if(p==='e'){const g=x.createRadialGradient(30,0,0,30,0,90);g.addColorStop(0,'rgba(255,226,150,1)');g.addColorStop(.3,'rgba(255,180,80,.45)');g.addColorStop(1,'rgba(255,170,70,0)');x.fillStyle=g;x.beginPath();x.arc(30,0,90,0,7);x.fill();x.restore();return}
 const f=foil(x,p);if(!f){x.restore();return}
 x.lineWidth=2.4;
 for(const k of[-1,1]){x.save();x.rotate(k*.42);if(p==='c'){x.fillStyle='rgba(245,230,195,.16)';x.beginPath();x.ellipse(-12,k*-40,50,17,k*.32,0,7);x.fill()}foil(x,p);x.beginPath();x.ellipse(-12,k*-40,50,17,k*.32,0,7);x.stroke();
  x.lineWidth=1.4;x.beginPath();x.moveTo(-52,k*-36);x.quadraticCurveTo(-10,k*-46,26,k*-40);x.stroke();x.restore();
  x.save();x.rotate(k*.78);if(p==='c'){x.fillStyle='rgba(245,230,195,.12)';x.beginPath();x.ellipse(-22,k*-22,34,11,k*.2,0,7);x.fill()}foil(x,p);x.beginPath();x.ellipse(-22,k*-22,34,11,k*.2,0,7);x.stroke();x.restore()}
 foil(x,p);x.beginPath();x.ellipse(-6,0,22,8,0,0,7);x.fill();x.beginPath();x.arc(-30,0,8,0,7);x.fill();
 x.lineWidth=2;x.beginPath();x.moveTo(-36,-4);x.quadraticCurveTo(-54,-22,-66,-20);x.moveTo(-36,4);x.quadraticCurveTo(-54,22,-66,20);x.stroke();
 if(p==='c'){const g=x.createRadialGradient(26,0,2,26,0,24);g.addColorStop(0,'#FFF4D6');g.addColorStop(.6,'#F2CF84');g.addColorStop(1,'#C89A4C');x.fillStyle=g}
 x.beginPath();x.ellipse(26,0,20,12,0,0,7);x.fill();x.restore();
}
function trail(x,p,pts,w,alpha=1,glow=false){
 if(p==='e'&&!glow)return;x.save();x.lineCap='round';const path=()=>{x.beginPath();x.moveTo(pts[0],pts[1]);x.bezierCurveTo(pts[2],pts[3],pts[4],pts[5],pts[6],pts[7])};
 if(p==='e'){x.shadowColor='rgba(255,190,90,1)';x.shadowBlur=40;x.strokeStyle='rgba(255,206,120,.85)';x.lineWidth=w*2.2;path();x.stroke();x.shadowBlur=0;x.strokeStyle='rgba(255,244,214,1)';x.lineWidth=w*.8;path();x.stroke()}
 else if(p==='m'){x.globalAlpha=.85;x.strokeStyle=FOILM;x.lineWidth=w;path();x.stroke()}
 else{const g=x.createLinearGradient(pts[0],pts[1],pts[6],pts[7]);g.addColorStop(0,'rgba(226,196,130,0)');g.addColorStop(.45,`rgba(230,200,136,${.55*alpha})`);g.addColorStop(1,`rgba(246,224,168,${alpha})`);x.strokeStyle=g;x.lineWidth=w;path();x.stroke()}
 x.restore();
}
function frame(x,p){if(!foil(x,p))return;x.lineWidth=3;rr(x,44,44,CW-88,CH-88,46);x.stroke();x.lineWidth=1.6;rr(x,62,62,CW-124,CH-124,32);x.stroke()}
const ink=(x,c,p)=>{if(p!=='c')return false;x.fillStyle=c;return true};

function paintFront(x,p,dk=S.des,opt={}){
 const d=DES[dk],it=item(),[L,R]=zoneF(d);
 x.save();x.textBaseline='alphabetic';x.textAlign='left';
 paintBase(x,d,p,d.face,'f');
 if(d.stripe&&p==='c'){x.fillStyle=d.stripe;x.fillRect(CW-30,0,30,CH);tile(x,GRAIN,.25,'overlay')}
 if(d.face==='night')trail(x,p,[90,CH-80,520,CH-40,560,560,R-180,236],p==='e'?5:4.5,.9,true);
 frame(x,p);
 paintStrap(x,d,p,STRAP_X);
 firefly(x,R-120,226,1.35,p,-.32);
 if(d.face!=='night')trail(x,p,[R-560,370,R-420,380,R-300,330,R-178,250],3,.9);
 if(p==='e'){x.restore();return}
 // logo
 if(foil(x,p)){x.font='600 24px Manrope';spaced(x,'PERMANENT MAKEUP',L+4,196,9);
  x.font='500 152px "Cormorant Garamond"';const kw=spaced(x,'KUKHTA',L-6,338,26);
  x.font='400 112px "Great Vibes"';x.fillText('Ekaterina',L+kw-300,420)}
 // type label
 if(ink(x,d.sub,p)){x.font='600 27px Manrope';spaced(x,it.label,L+4,610,11)}
 // main
 const zW=R-L;let mainY=826;
 if(it.big&&!S.hide){foil(x,p);const s=fitFont(x,it.main,s=>`500 ${s}px "Cormorant Garamond"`,236,120,zW);x.fillText(it.main,L-6,mainY+(236-s)*.2)}
 else{let t=it.main;if(it.big&&S.hide)t='Для вашей красоты';foil(x,p);const s=fitFont(x,t,s=>`italic 500 ${s}px "Cormorant Garamond"`,170,84,zW);x.fillText(t,L-4,mainY-14+(170-s)*.25);
  if(!it.big&&ink(x,d.sub,p)){x.font='italic 400 52px "Cormorant Garamond"';const sub=it.sub+(S.hide?'':' · '+fmt(it.price));fitFont(x,sub,s=>`italic 400 ${s}px "Cormorant Garamond"`,52,34,zW);x.fillText(sub,L,mainY+80)}}
 // divider
 if(foil(x,p)){x.fillRect(L,990,R-L,2)}
 // recipient + number
 const nm=S.to.trim(),no=S.no||('KU-'+YEAR+'-····');
 if(ink(x,d.sub,p)){x.font='600 22px Manrope';spaced(x,'ПОЛУЧАТЕЛЬ',L+4,1062,8);spaced(x,'№ '+no,R,1062,5,'right')}
 if(nm||!opt.clean){if(ink(x,d.ink,p)){const t=nm||'Имя получателя';fitFont(x,t,s=>`italic 500 ${s}px "Cormorant Garamond"`,100,52,R-L-40);x.globalAlpha=nm?1:.32;x.fillText(t,L,1160);x.globalAlpha=1}}
 if(ink(x,d.sub,p)){x.font='italic 400 40px "Cormorant Garamond"';x.textAlign='right';x.fillText('Раскрывать красоту.',R,1158);x.textAlign='left'}
 x.restore();
}
function paintBack(x,p,dk=S.des){
 const d=DES[dk],dark=d.back==='night',[L,R]=zoneB(d),cx=(L+R)/2;
 const inkC=dark?'#F3EAD7':'#232A1C',subC=dark?'#ABA38B':'#6A6553';
 x.save();x.textBaseline='alphabetic';x.textAlign='center';
 paintBase(x,d,p,dark?'night':'paper','b');
 frame(x,p);
 paintStrap(x,d,p,CW-STRAP_X);
 if(dark)trail(x,p,[cx-520,250,cx-300,140,cx-160,210,cx-56,176],3.4,.8,true);
 else trail(x,p,[cx-420,206,cx-280,150,cx-160,212,cx-58,176],2.6,.8);
 firefly(x,cx,176,.95,p,-.2);
 if(p==='e'){x.restore();return}
 const nm=S.to.trim(),w=S.wish.trim()||DEF_WISH,fr=S.from.trim(),mw=R-L-220;
 let ns=0;if(nm){x.font='italic 500 104px "Cormorant Garamond"';ns=fitFont(x,nm+',',s=>`italic 500 ${s}px "Cormorant Garamond"`,104,60,R-L-200)}
 let s=86,lines;do{x.font=`italic 400 ${s}px "Cormorant Garamond"`;lines=wrap(x,w,mw);if(lines.length<=4)break;s-=4}while(s>44);
 lines=lines.slice(0,4);const lh=s*1.27,nameH=nm?ns*1.05+30:0,fromH=fr?92:0,total=nameH+lines.length*lh+fromH;
 let y=300+Math.max(0,(950-300-total)/2);
 if(nm&&ink(x,inkC,p)){x.font=`italic 500 ${ns}px "Cormorant Garamond"`;x.fillText(nm+',',cx,y+ns*.82)}
 y+=nameH;
 if(ink(x,inkC,p)){x.font=`italic 400 ${s}px "Cormorant Garamond"`;lines.forEach((l,i)=>x.fillText(l,cx,y+s*.86+i*lh))}
 y+=lines.length*lh;
 if(fr&&ink(x,subC,p)){fitFont(x,'— '+fr,s=>`italic 400 ${s}px "Cormorant Garamond"`,58,36,R-L-240);x.textAlign='right';x.fillText('— '+fr,R-110,y+64);x.textAlign='center'}
 // footer
 if(foil(x,p)){x.fillRect(cx-60,1010,120,2);x.font='500 46px "Cormorant Garamond"';spaced(x,'KUKHTA',cx,1080,16,'center')}
 if(ink(x,subC,p)){x.font='500 22px Manrope';const a='Московский пр., 199 · м. Московская · 8 (911) 159-59-36 · ежедневно 10:00–20:00';fitFont(x,a,s=>`500 ${s}px Manrope`,22,16,R-L-120);x.fillText(a,cx,1138);
  x.font='500 20px Manrope';x.fillText('Срок действия — [уточнить у студии] · № '+(S.no||'KU-'+YEAR+'-····'),cx,1180)}
 x.restore();
}
/* side keys → repaint only what changed */
let keyF='',keyB='',dirty=true,forceAll=false;
function markDirty(all){dirty=true;if(all)forceAll=true;if(api.kick)api.kick()}
function paintTextures(){
 const it=item();
 const kF=[S.des,S.kind,S.sum,S.proc,S.master,S.course,S.hide,S.to,S.no,S.done].join('|'),kB=[S.des,S.to,S.from,S.wish,S.no].join('|');
 const r={f:false,b:false};
 if(kF!==keyF||forceAll){keyF=kF;r.f=true;paintSide('f')}
 if(kB!==keyB||forceAll){keyB=kB;r.b=true;paintSide('b')}
 forceAll=false;return r;
}
function paintSide(s){
 const fn=s==='f'?paintFront:paintBack,c=CV[s+'c'],m=CV[s+'m'],e=CV[s+'e'],h=CV[s+'h'];
 [c,m,e].forEach(k=>k.getContext('2d').clearRect(0,0,CW,CH));
 fn(c.getContext('2d'),'c',S.des,{clean:S.done});fn(m.getContext('2d'),'m',S.des,{clean:S.done});fn(e.getContext('2d'),'e',S.des);
 // height (R channel used by bumpMap): blurred foil + fine material grain
 const hx=h.getContext('2d');hx.save();hx.fillStyle='#000';hx.fillRect(0,0,CW,CH);hx.filter='blur(2px)';hx.globalCompositeOperation='lighter';hx.drawImage(m,0,0);hx.restore();
 hx.save();hx.fillStyle='rgba(0,0,0,1)';hx.globalCompositeOperation='multiply';hx.fillStyle='rgb(255,0,0)';hx.fillRect(0,0,CW,CH);hx.restore();
 const d=DES[S.des];tile(hx,d.face==='leather'&&s==='f'?GRAIN:NOISE,d.face==='paper'||s==='b'&&d.back==='paper'?.05:.09,'lighter',CW,CH,d.face==='velvet'?1:2);
}
function paintSwatches(force){
 if(S.step!==2&&!force)return;
 $$('#designs canvas').forEach(c=>{const x=c.getContext('2d');x.save();x.clearRect(0,0,c.width,c.height);x.scale(c.width/CW,c.height/CH);rr(x,0,0,CW,CH,70);x.clip();paintFront(x,'c',c.dataset.sw,{clean:false});x.restore()});
}
let swT=0;const swatchSoon=()=>{clearTimeout(swT);swT=setTimeout(()=>paintSwatches(),120)};

/* ================= 3D ================= */
let api={face:()=>{},pulse:()=>{},finale:()=>{},reset:()=>{},kick:null};
function showFace(f){api.face(f)}
function pulse(){api.pulse()}

function initGL(){
 const T=window.THREE,cvs=$('#gl');if(!T)return fallback();
 {const t=document.createElement('canvas');let ok=null;try{ok=t.getContext('webgl2')||t.getContext('webgl')}catch(_){}if(!ok)return fallback()}
 let R;try{R=new T.WebGLRenderer({canvas:cvs,antialias:true,alpha:true,powerPreference:'high-performance'})}catch(e){return fallback()}
 if(!R||!R.getContext())return fallback();
 const DPR=Math.min(devicePixelRatio||1,2);R.setPixelRatio(DPR);
 R.outputEncoding=T.sRGBEncoding;R.toneMapping=T.ACESFilmicToneMapping;R.toneMappingExposure=LIGHT?1.0:1.04;
 const scene=new T.Scene(),cam=new T.PerspectiveCamera(30,1,.1,60);
 // environment: soft studio light boxes → foil reflections
 const pm=new T.PMREMGenerator(R),es=new T.Scene();es.background=new T.Color(LIGHT?0x5c554a:0x16150f);
 const box=(w,h,c,p)=>{const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({color:c,side:T.DoubleSide}));m.position.set(...p);m.lookAt(0,0,0);es.add(m)};
 box(9,5,new T.Color(1.25,1.12,.92),[0,2.6,7]);box(3,7,new T.Color(2.3,1.95,1.5),[-6.5,1.5,2.5]);box(2.2,6,new T.Color(1.5,1.25,.95),[6.5,.5,3]);box(14,3,new T.Color(.32,.3,.22),[0,-6,2]);box(4,3,new T.Color(1.6,1.3,.9),[3,5,-5]);
 scene.environment=pm.fromScene(es,.035).texture;pm.dispose();
 scene.add(new T.HemisphereLight(0xfff1dc,LIGHT?0x8a7f6a:0x39402c,.55));
 const key=new T.DirectionalLight(0xffeedb,.62);key.position.set(-3,4,6);scene.add(key);
 const rim=new T.DirectionalLight(0xffd7a0,.35);rim.position.set(4,2.5,-4);scene.add(rim);
 const ffL=new T.PointLight(0xffc874,.55,4.5,2);scene.add(ffL);
 const maxAn=Math.min(16,R.capabilities.getMaxAnisotropy());
 const tex=(c,srgb)=>{const t=new T.CanvasTexture(c);t.anisotropy=maxAn;if(srgb)t.encoding=T.sRGBEncoding;return t};

 /* card */
 const W=3.2,H=2.0,D=.028,RAD=.09;
 const shape=(w,h,r)=>{const s=new T.Shape();s.moveTo(-w/2+r,-h/2);s.lineTo(w/2-r,-h/2);s.quadraticCurveTo(w/2,-h/2,w/2,-h/2+r);s.lineTo(w/2,h/2-r);s.quadraticCurveTo(w/2,h/2,w/2-r,h/2);s.lineTo(-w/2+r,h/2);s.quadraticCurveTo(-w/2,h/2,-w/2,h/2-r);s.lineTo(-w/2,-h/2+r);s.quadraticCurveTo(-w/2,-h/2,-w/2+r,-h/2);return s};
 const sh=shape(W,H,RAD);
 const bodyG=new T.ExtrudeGeometry(sh,{depth:D,bevelEnabled:false,curveSegments:12});bodyG.translate(0,0,-D/2);
 const faceG=new T.ShapeGeometry(sh,12);{const uv=faceG.attributes.uv,ps=faceG.attributes.position;for(let i=0;i<uv.count;i++)uv.setXY(i,(ps.getX(i)+W/2)/W,(ps.getY(i)+H/2)/H)}
 const tx={fc:tex(CV.fc,1),fm:tex(CV.fm),fe:tex(CV.fe,1),fh:tex(CV.fh),bc:tex(CV.bc,1),bm:tex(CV.bm),be:tex(CV.be,1),bh:tex(CV.bh)};
 const faceMat=s=>new T.MeshStandardMaterial({map:tx[s+'c'],roughnessMap:tx[s+'m'],metalnessMap:tx[s+'m'],roughness:1,metalness:1,bumpMap:tx[s+'h'],bumpScale:.012,emissive:0xffffff,emissiveMap:tx[s+'e'],emissiveIntensity:.0,envMapIntensity:1});
 const mF=faceMat('f'),mB=faceMat('b');
 const mEdge=new T.MeshStandardMaterial({color:0x2e3823,roughness:.6,metalness:.2});
 const card=new T.Group(),inner=new T.Group();card.add(inner);scene.add(card);
 inner.add(new T.Mesh(bodyG,mEdge));
 const fM=new T.Mesh(faceG,mF);fM.position.z=D/2+.0012;inner.add(fM);
 const bM=new T.Mesh(faceG,mB);bM.rotation.y=Math.PI;bM.position.z=-(D/2+.0012);inner.add(bM);
 // strap texture (leather / velvet)
 const strapCanvas=(kind,label)=>{const c=mkc(256,1024),m=mkc(256,1024),x=c.getContext('2d'),y=m.getContext('2d');const g=x.createLinearGradient(0,0,256,0);
  if(kind==='leather'){g.addColorStop(0,'#6A3115');g.addColorStop(.12,'#9A4C25');g.addColorStop(.5,'#A8572A');g.addColorStop(.88,'#954A22');g.addColorStop(1,'#663014')}else{g.addColorStop(0,'#1C2416');g.addColorStop(.15,'#35402A');g.addColorStop(.5,'#3D4930');g.addColorStop(.85,'#323D27');g.addColorStop(1,'#1A2115')}
  x.fillStyle=g;x.fillRect(0,0,256,1024);tile(x,kind==='leather'?GRAIN:NOISE,kind==='leather'?.55:.22,'overlay',256,1024,.6);
  x.strokeStyle=kind==='leather'?'rgba(250,230,200,.6)':'rgba(201,168,106,.6)';x.lineWidth=3;x.setLineDash([14,10]);[22,234].forEach(sx=>{x.beginPath();x.moveTo(sx,0);x.lineTo(sx,1024);x.stroke()});x.setLineDash([]);
  y.fillStyle=`rgb(0,${kind==='leather'?130:240},0)`;y.fillRect(0,0,256,1024);
  if(label){[[x,GOLD(x)],[y,FOILM]].forEach(([k,st])=>{k.save();k.translate(128,512);k.rotate(-Math.PI/2);k.fillStyle=st;k.font='500 58px "Cormorant Garamond"';k.textBaseline='middle';spaced(k,'KUKHTA',0,4,18,'center');k.restore()})}
  return{map:tex(c,1),mask:tex(m)}};
 const stL=strapCanvas('leather'),stV=strapCanvas('velvet');
 const strapMat=new T.MeshStandardMaterial({map:stL.map,roughness:.55,metalness:0,envMapIntensity:.7});
 const strap=new T.Mesh(new T.BoxGeometry(STRAP_W/CW*W,H+.018,D+.02),strapMat);strap.position.x=(STRAP_X/CW-.5)*W;inner.add(strap);
 // soft ground shadow
 const shc=mkc(256,256);{const x=shc.getContext('2d'),g=x.createRadialGradient(128,128,0,128,128,128);g.addColorStop(0,'rgba(0,0,0,.6)');g.addColorStop(.55,'rgba(0,0,0,.22)');g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(0,0,256,256)}
 const SHO=LIGHT?.32:.62;
 const shadow=new T.Mesh(new T.PlaneGeometry(4.6,1.1),new T.MeshBasicMaterial({map:new T.CanvasTexture(shc),transparent:true,depthWrite:false,opacity:SHO}));shadow.rotation.x=-Math.PI/2;shadow.position.y=-1.5;scene.add(shadow);

 /* envelope (finale) */
 const EW=3.62,EH=2.3,EZ=.032;
 const velvetTex=(w,h,mode)=>{const c=mkc(w,h),x=c.getContext('2d');const g=x.createRadialGradient(w*.35,h*.3,20,w*.5,h*.55,w*.8);g.addColorStop(0,'#46533A');g.addColorStop(1,'#232C1B');x.fillStyle=g;x.fillRect(0,0,w,h);tile(x,NOISE,.24,'overlay',w,h);tile(x,NOISE,.1,'soft-light',w,h,3);
  if(mode==='pocket'){const cx=w/2,cy=h*.46;x.save();x.globalAlpha=.09;x.fillStyle='#fff';x.beginPath();x.moveTo(0,0);x.lineTo(cx,cy);x.lineTo(0,h);x.fill();x.beginPath();x.moveTo(w,0);x.lineTo(cx,cy);x.lineTo(w,h);x.fill();x.globalAlpha=.14;x.fillStyle='#000';x.beginPath();x.moveTo(0,h);x.lineTo(cx,cy);x.lineTo(w,h);x.fill();x.restore();
   x.strokeStyle='rgba(0,0,0,.25)';x.lineWidth=3;x.beginPath();x.moveTo(0,h);x.lineTo(cx,cy);x.lineTo(w,h);x.stroke()}
  return tex(c,1)};
 const liningTex=()=>{const c=mkc(1024,640),x=c.getContext('2d');x.fillStyle='#F2EADC';x.fillRect(0,0,1024,640);tile(x,FIBER,.5,'source-over',1024,640,.6);x.strokeStyle='rgba(176,140,80,.55)';x.lineWidth=2;x.strokeRect(28,28,968,584);return tex(c,1)};
 const velM=new T.MeshStandardMaterial({map:velvetTex(1024,640),roughness:.94,metalness:0,envMapIntensity:.55});
 const pocketM=new T.MeshStandardMaterial({map:velvetTex(1024,640,'pocket'),roughness:.94,metalness:0,envMapIntensity:.55});
 const linM=new T.MeshStandardMaterial({map:liningTex(),roughness:.85,metalness:0,envMapIntensity:.6});
 const env=new T.Group();env.visible=false;scene.add(env);
 const backP=new T.Mesh(new T.BoxGeometry(EW,EH,.012),[velM,velM,velM,velM,linM,velM]);backP.position.z=-EZ;env.add(backP);
 const PH=EH-.004,pocketG=new T.PlaneGeometry(EW,PH);const pocket=new T.Mesh(pocketG,pocketM);pocket.position.set(0,-EH/2+PH/2,EZ);env.add(pocket);
 [[-EW/2+.006,0,.012,EH,EZ*2],[EW/2-.006,0,.012,EH,EZ*2],[0,-EH/2+.006,EW,.012,EZ*2]].forEach(([x,y,w,h,dd])=>{const m=new T.Mesh(new T.BoxGeometry(w,h,dd),velM);m.position.set(x,y,0);env.add(m)});
 const FH=EH*.6,fs=new T.Shape();fs.moveTo(-EW/2,0);fs.lineTo(EW/2,0);fs.lineTo(.16,-FH+.06);fs.quadraticCurveTo(0,-FH-.02,-.16,-FH+.06);fs.closePath();
 const flapG=new T.ShapeGeometry(fs,8);{const uv=flapG.attributes.uv,ps=flapG.attributes.position;for(let i=0;i<uv.count;i++)uv.setXY(i,(ps.getX(i)+EW/2)/EW,1+ps.getY(i)/EH)}
 const flap=new T.Group();flap.position.set(0,EH/2,EZ+.004);env.add(flap);
 const flapO=new T.Mesh(flapG,velM);flap.add(flapO);const flapI=new T.Mesh(flapG,linM);flapI.rotation.y=Math.PI;flapI.position.z=-.002;flap.add(flapI);
 const lab=strapCanvas('leather',1);const eStrapM=new T.MeshStandardMaterial({map:lab.map,metalnessMap:lab.mask,roughnessMap:lab.mask,roughness:1,metalness:1,envMapIntensity:.8});
 const ESX=-EW*.24;const eStrap=new T.Mesh(new T.BoxGeometry(.42,EH+.03,EZ*2+.05),eStrapM);eStrap.position.x=ESX;env.add(eStrap);
 const eShadow=shadow.clone();eShadow.material=shadow.material.clone();eShadow.visible=false;scene.add(eShadow);

 /* firefly */
 const gc=mkc(128,128);{const x=gc.getContext('2d'),g=x.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,'rgba(255,248,226,1)');g.addColorStop(.1,'rgba(255,218,140,.95)');g.addColorStop(.35,'rgba(255,176,80,.28)');g.addColorStop(1,'rgba(255,160,60,0)');x.fillStyle=g;x.fillRect(0,0,128,128)}
 const blend=LIGHT?T.NormalBlending:T.AdditiveBlending;
 const ff=new T.Sprite(new T.SpriteMaterial({map:new T.CanvasTexture(gc),blending:blend,depthWrite:false,transparent:true,opacity:LIGHT?.9:1}));scene.add(ff);
 const TN=40,tpos=new Float32Array(TN*3),tGeo=new T.BufferGeometry();tGeo.setAttribute('position',new T.BufferAttribute(tpos,3));
 const tA=new Float32Array(TN);for(let i=0;i<TN;i++)tA[i]=Math.pow(1-i/TN,1.6);tGeo.setAttribute('a',new T.BufferAttribute(tA,1));
 const pShader=(size,col)=>new T.ShaderMaterial({transparent:true,depthWrite:false,blending:blend,uniforms:{uPR:{value:R.getPixelRatio()},uS:{value:size}},
  vertexShader:'attribute float a;varying float vA;uniform float uPR;uniform float uS;void main(){vA=a;vec4 mv=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*mv;gl_PointSize=uS*uPR*(22.*a+3.)*(3./-mv.z);}',
  fragmentShader:`varying float vA;void main(){float d=length(gl_PointCoord-.5);float g=smoothstep(.5,0.,d);gl_FragColor=vec4(${col},g*g*vA*${LIGHT?'.9':'.75'});}`});
 const trailPts=new T.Points(tGeo,pShader(1,LIGHT?'.78,.56,.24':'1.,.8,.46'));scene.add(trailPts);
 const DN=COARSE?50:110,dpos=new Float32Array(DN*3),dvel=new Float32Array(DN*3),dA=new Float32Array(DN);
 for(let i=0;i<DN;i++){dpos[i*3]=(rnd()-.5)*9;dpos[i*3+1]=(rnd()-.5)*5;dpos[i*3+2]=(rnd()-.5)*3-1.2;dA[i]=.12+rnd()*.3}
 const dGeo=new T.BufferGeometry();dGeo.setAttribute('position',new T.BufferAttribute(dpos,3));dGeo.setAttribute('a',new T.BufferAttribute(dA,1));
 scene.add(new T.Points(dGeo,pShader(.42,LIGHT?'.72,.55,.27':'1.,.84,.55')));
 let burstT=-1;
 const burst=(o)=>{burstT=0;for(let i=0;i<DN;i++){const a=rnd()*6.283,b=Math.acos(2*rnd()-1),s=.025+rnd()*.06;dvel[i*3]=Math.sin(b)*Math.cos(a)*s;dvel[i*3+1]=Math.sin(b)*Math.sin(a)*s+.012;dvel[i*3+2]=Math.abs(Math.cos(b))*s;dpos[i*3]=o.x+(rnd()-.5)*.3;dpos[i*3+1]=o.y+(rnd()-.5)*.3;dpos[i*3+2]=o.z;dA[i]=.55+rnd()*.45}};

 let fin=null,outT=-1,running=false,raf=0,onScreen=true;const clk=new T.Clock();
 /* layout / camera fit */
 let vw=1,vh=1,fitTop=0,fitBot=0,fracW=.74,camD=8,camY=0;
 function layout(){const w=cvs.clientWidth,h=cvs.clientHeight;if(!w||!h)return;vw=w;vh=h;R.setSize(w,h,false);cam.aspect=w/h;
  const desk=isDesk();fitTop=desk?118:14;fitBot=desk?150:60;fracW=desk?.72:.84;
  cam.setViewOffset(w,h,0,(fitBot-fitTop)/2,w,h);cam.updateProjectionMatrix();kick()}
 function distFor(ow,oh){const t=Math.tan(cam.fov*Math.PI/360);const aH=(vh-fitTop-fitBot)/vh;return Math.max((ow/2)/(t*cam.aspect*fracW),(oh/2)/(t*aH))}
 new ResizeObserver(layout).observe(cvs);layout();camD=distFor(W*1.06,H*1.12);

 /* interaction */
 let base=0,yaw=RM?0:-1.05,pitch=RM?.06:.3,tilt=0,drag=false,lx=0,ly=0,vx=0,hx=0,hy=0,gyo=null,g0=null,sc=RM?1:.9,tSc=1,lastTap=0,downX=0,downY=0,moved=0,intro=RM?1:0;
 const hint=$('#hint');const hideHint=()=>hint.classList.add('off');setTimeout(hideHint,9000);
 cvs.addEventListener('pointerdown',e=>{if(fin)return;drag=true;lx=downX=e.clientX;ly=downY=e.clientY;moved=0;vx=0;cvs.classList.add('drag');try{cvs.setPointerCapture(e.pointerId)}catch(_){}hideHint();kick()});
 cvs.addEventListener('pointermove',e=>{if(!COARSE){const r=cvs.getBoundingClientRect();hx=(e.clientX-r.left)/r.width-.5;hy=(e.clientY-r.top)/r.height-.5}
  if(!drag)return;const dx=e.clientX-lx,dy=e.clientY-ly;lx=e.clientX;ly=e.clientY;moved+=Math.abs(dx)+Math.abs(dy);vx=dx*.011;base+=vx;if(!COARSE||e.pointerType==='mouse')tilt=clamp(tilt+dy*.005,-.5,.5);kick()});
 const up=e=>{if(!drag)return;drag=false;cvs.classList.remove('drag');base=Math.round((base+vx*7)/Math.PI)*Math.PI;
  if(e&&e.type==='pointerup'&&moved<10&&e.pointerType!=='mouse'){const n=performance.now();if(n-lastTap<320){flip();lastTap=0}else lastTap=n}};
 cvs.addEventListener('pointerup',up);cvs.addEventListener('pointercancel',up);cvs.addEventListener('pointerleave',()=>{hx=hy=0});
 cvs.addEventListener('dblclick',()=>{if(!COARSE)flip()});
 const flip=()=>{if(fin)return;base+=Math.PI;hideHint();kick()};
 $('#flip').addEventListener('click',flip);
 if(window.DeviceOrientationEvent&&COARSE){
  const listen=()=>addEventListener('deviceorientation',e=>{if(e.beta==null)return;if(!g0)g0={b:e.beta,g:e.gamma};gyo={b:e.beta-g0.b,g:e.gamma-g0.g};kick()},{passive:true});
  if(typeof DeviceOrientationEvent.requestPermission==='function'){const b=$('#tilt');b.hidden=false;b.addEventListener('click',()=>DeviceOrientationEvent.requestPermission().then(s=>{if(s==='granted'){listen();b.hidden=true;toast('Наклоняйте телефон — карта повторит движение')}}).catch(()=>toast('Доступ к датчику наклона не получен')))}
  else listen();
 }
 const faceNow=()=>Math.cos(base)>=0?'front':'back';
 let pulseT=0;
 api.face=f=>{if(fin)return;if(faceNow()!==f)base+=Math.PI;kick()};
 api.pulse=()=>{tSc=1.035;clearTimeout(pulseT);pulseT=setTimeout(()=>tSc=1,240);kick()};

 /* finale timeline */
 const EY=-.12;
 const ez=t=>{t=clamp(t);return 1-Math.pow(1-t,3)},ezio=t=>{t=clamp(t);return t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2},lerp=(a,b,t)=>a+(b-a)*t;
 let fromY=0,fromYaw=0;
 api.finale=()=>{base=Math.round(base/(2*Math.PI))*2*Math.PI;fromY=card.position.y;fromYaw=yaw;fin={t:RM?99:0,burst:false};outT=-1;env.visible=true;eShadow.visible=true;flap.rotation.x=-Math.PI;eStrap.scale.y=.001;card.visible=true;kick()};
 api.reset=()=>{if(!fin)return;fin=null;outT=RM?99:0;kick()};

 /* loop control: pause off-screen / hidden tab */
 let t=0,ffp=new T.Vector3(2,.6,1),hist=[];
 function kick(){if(!running)setRun()}
 api.kick=kick;
 function setRun(){const want=!document.hidden&&onScreen;if(want&&!running){running=true;clk.getDelta();raf=requestAnimationFrame(loop)}else if(!want&&running){running=false;cancelAnimationFrame(raf)}}
 document.addEventListener('visibilitychange',setRun);
 new IntersectionObserver(e=>{onScreen=e[0].isIntersecting;setRun()}).observe(cvs);
 cvs.addEventListener('webglcontextlost',e=>{e.preventDefault();running=false;cancelAnimationFrame(raf);fallback()});
 const tmpV=new T.Vector3();
 function loop(){if(!running)return;raf=requestAnimationFrame(loop);step()}
 function step(){
  const dt=Math.min(clk.getDelta(),.05);t+=dt;
  if(dirty){dirty=false;const r=paintTextures();if(r.f){tx.fc.needsUpdate=tx.fm.needsUpdate=tx.fe.needsUpdate=tx.fh.needsUpdate=true}if(r.b){tx.bc.needsUpdate=tx.bm.needsUpdate=tx.be.needsUpdate=tx.bh.needsUpdate=true}
   const d=DES[S.des];mEdge.color.set(d.edge).convertSRGBToLinear();mEdge.metalness=d.edge==='#C9A86A'||d.edge==='#B8955A'?.85:.1;mEdge.roughness=mEdge.metalness>.5?.35:.7;
   strap.visible=!!d.strap;if(d.strap){strapMat.map=d.strap==='leather'?stL.map:stV.map;strapMat.roughness=d.strap==='leather'?.55:.95;strapMat.needsUpdate=true}
   mF.emissiveIntensity=d.face==='night'?1.1:.35;mB.emissiveIntensity=d.back==='night'?1:.25;swatchSoon()}
  if(intro<1)intro=Math.min(1,intro+dt*.7);
  const idle=RM?0:1;
  let gY=0,gX=0;if(gyo){gY=clamp(gyo.g/28,-1,1)*.42;gX=clamp(gyo.b/28,-1,1)*.3}
  const tYaw=base+idle*Math.sin(t*.42)*.13+hx*.42+gY,tPitch=tilt*.6+(RM?.04:.05+Math.sin(t*.57)*.035)+hy*.3+gX;
  // card default pose
  let cy=idle*Math.sin(t*1.05)*.04-(1-ez(intro))*.25,cz=0,cs=sc;
  sc+=(tSc*(RM?1:lerp(.9,1,ez(intro)))-sc)*.14;
  let targetD=distFor(W*1.06,H*1.12),targetY=0;
  if(fin){
   const f=fin;f.t+=dt;const tt=f.t,P=(a,b)=>(tt-a)/(b-a);
   env.position.y=lerp(-4.6,EY,ezio(P(0,1.05)));env.position.x=0;
   const up=lerp(fromY,EY+1.62,ezio(P(0,.95))),down=ezio(P(1.05,1.95));cy=lerp(up,EY+.06,down);cz=0;cs=lerp(1,.84,ezio(P(0,.85)));sc=cs;
   yaw+=(base-yaw)*.12;pitch+=(0-pitch)*.12;
   flap.rotation.x=lerp(-Math.PI,0,ezio(P(2.0,2.85)));
   const sY=Math.max(.001,ezio(P(2.85,3.45)));eStrap.scale.y=sY;eStrap.position.y=(EH+.03)*(1-sY)/2;
   card.visible=tt<2.9;
   const turn=ezio(P(3.45,4.6));env.rotation.y=lerp(0,-.26,turn)+(RM?0:Math.sin(Math.max(0,tt-4.6)*.45)*.06*clamp(tt-4.6));env.rotation.x=lerp(0,.1,turn);
   env.position.y+=RM?0:Math.sin(Math.max(0,tt-4.6)*1.0)*.035*clamp(tt-4.6);
   if(!f.burst&&tt>3.4){f.burst=true;if(!RM){tmpV.set(ESX,EY+.2,.35);burst(tmpV)}}
   const k=ezio(P(1.8,2.7));targetD=lerp(distFor(EW*1.04,4.1),distFor(EW*1.08,EH*1.18),k);targetY=lerp(EY+.95,EY,k);
   eShadow.position.set(0,EY-EH/2-.28,0);eShadow.scale.set(1.05,1,1);eShadow.material.opacity=SHO*clamp(P(.3,1.1));
   shadow.material.opacity=SHO*(1-clamp(P(0,.6)));
  }else if(outT>=0){
   outT+=dt;const k=ezio(outT/.95);env.position.y=lerp(EY,-4.8,k);env.rotation.y=lerp(env.rotation.y,0,.1);card.visible=true;cy=lerp(EY+.06,cy,ezio(outT/1.1));cs=lerp(.84,1,ezio(outT/1.1));sc=cs;
   eShadow.material.opacity=SHO*(1-k);shadow.material.opacity=SHO*k;
   if(outT>1.2){outT=-1;env.visible=false;eShadow.visible=false;flap.rotation.x=-Math.PI;eStrap.scale.y=.001}
  }
  if(!fin){const k=drag?.24:.075;yaw+=(tYaw-yaw)*k;pitch+=(tPitch-pitch)*.07}
  inner.rotation.set(pitch,yaw,0);card.position.set(0,cy,cz);card.scale.setScalar(fin||outT>=0?cs:sc);
  if(!fin&&outT<0){shadow.material.opacity=SHO*(.85-cy*1.5)*clamp(ez(intro)*1.2);shadow.scale.x=.7+.3*Math.abs(Math.cos(yaw))}
  camD+=(targetD-camD)*(RM?1:.06);camY+=(targetY-camY)*(RM?1:.06);cam.position.set(0,camY+.05,camD);cam.lookAt(0,camY,0);
  // firefly
  let fT;
  if(fin&&fin.t>2.9){fT=tmpV.set(ESX+.26+Math.sin(t*1.3)*.05,EY+EH/2+.12+Math.sin(t*2)*.04,.36)}
  else if(RM){fT=tmpV.set(1.75,.95,.6)}
  else{const a=t*.42;fT=tmpV.set(Math.cos(a)*2.2,Math.sin(a*1.6)*.7+.3,Math.sin(a)*1.3+.35)}
  ffp.lerp(fT,RM?1:.06);ff.position.copy(ffp);ffL.position.copy(ffp);
  const fl=RM?1:.86+.14*Math.sin(t*8)+.06*Math.sin(t*21);ff.scale.setScalar((LIGHT?.32:.42)*fl);ffL.intensity=.55*fl;
  hist.unshift(ffp.clone());if(hist.length>TN)hist.pop();for(let i=0;i<TN;i++){const p=hist[Math.min(i,hist.length-1)];tpos[i*3]=p.x;tpos[i*3+1]=p.y;tpos[i*3+2]=p.z}
  trailPts.visible=!RM;tGeo.attributes.position.needsUpdate=true;
  if(burstT>=0){burstT+=dt;for(let i=0;i<DN;i++){dpos[i*3]+=dvel[i*3];dpos[i*3+1]+=dvel[i*3+1];dpos[i*3+2]+=dvel[i*3+2];dvel[i*3]*=.97;dvel[i*3+1]=dvel[i*3+1]*.97-.0003;dvel[i*3+2]*=.97;dA[i]*=.99}
   dGeo.attributes.a.needsUpdate=true;if(burstT>3.2){burstT=-1;for(let i=0;i<DN;i++){dpos[i*3]=(rnd()-.5)*9;dpos[i*3+1]=(rnd()-.5)*5;dpos[i*3+2]=(rnd()-.5)*3-1.2;dA[i]=.12+rnd()*.3}dGeo.attributes.a.needsUpdate=true}}
  else if(!RM){for(let i=0;i<DN;i++){dpos[i*3+1]+=Math.sin(t*.3+i)*.0011;dpos[i*3]+=Math.cos(t*.2+i*1.7)*.0009}}
  dGeo.attributes.position.needsUpdate=true;
  R.render(scene,cam);
  // reduced motion: stop the loop once settled
  if(RM&&!drag&&!dirty&&Math.abs(tYaw-yaw)<.002&&!(fin&&fin.t<99.5)&&outT<0&&burstT<0){running=false;cancelAnimationFrame(raf)}
 }
 setRun();
 window.__gift={R,scene,cam,state:S};
}

/* ================= FALLBACK (no WebGL) ================= */
let fbOn=false;
function fallback(){
 if(fbOn)return;fbOn=true;document.body.classList.add('nogl');
 const fc=$('#fbF'),bc=$('#fbB'),card=$('#fbCard'),fb=$('#fb');let face='front';
 const draw=()=>{const r=paintTextures();forceAll=false;if(r.f||!fc._ok){fc.getContext('2d').drawImage(CV.fc,0,0,fc.width,fc.height);fc._ok=1}if(r.b||!bc._ok){bc.getContext('2d').drawImage(CV.bc,0,0,bc.width,bc.height);bc._ok=1}swatchSoon()};
 let q=0;api.kick=()=>{cancelAnimationFrame(q);q=requestAnimationFrame(()=>{if(dirty){dirty=false;draw()}})};
 api.face=f=>{face=f;card.classList.toggle('flip',f==='back')};
 api.pulse=()=>{};
 $('#flip').addEventListener('click',()=>api.face(face==='front'?'back':'front'));
 card.addEventListener('dblclick',()=>api.face(face==='front'?'back':'front'));
 api.finale=()=>{api.face('front');paintEnvelope2D($('#fbEnv'));fb.classList.add('fin')};
 api.reset=()=>fb.classList.remove('fin');
 forceAll=true;dirty=true;api.kick();
}
function paintEnvelope2D(c){
 const x=c.getContext('2d'),w=c.width,h=c.height,EW=1000,EH=630,X=(w-EW)/2,Y=h-EH-30;x.clearRect(0,0,w,h);
 x.save();x.shadowColor='rgba(0,0,0,.35)';x.shadowBlur=40;x.shadowOffsetY=20;x.fillStyle='#2E3824';x.fillRect(X,Y,EW,EH);x.restore();
 x.save();x.beginPath();x.rect(X,Y,EW,EH);x.clip();const g=x.createRadialGradient(X+EW*.35,Y+EH*.3,20,X+EW*.5,Y+EH*.55,EW*.8);g.addColorStop(0,'#46533A');g.addColorStop(1,'#232C1B');x.fillStyle=g;x.fillRect(X,Y,EW,EH);tile(x,NOISE,.22,'overlay',w,h);
 x.strokeStyle='rgba(0,0,0,.3)';x.lineWidth=2;x.beginPath();x.moveTo(X,Y+EH);x.lineTo(X+EW/2,Y+EH*.46);x.lineTo(X+EW,Y+EH);x.stroke();
 x.fillStyle='#3A4630';x.beginPath();x.moveTo(X,Y);x.lineTo(X+EW,Y);x.lineTo(X+EW/2,Y+EH*.6);x.closePath();x.fill();tile(x,NOISE,.12,'overlay',w,h);
 x.strokeStyle='rgba(0,0,0,.28)';x.beginPath();x.moveTo(X,Y);x.lineTo(X+EW/2,Y+EH*.6);x.lineTo(X+EW,Y);x.stroke();
 const sx=X+EW*.26,sg=x.createLinearGradient(sx-56,0,sx+56,0);sg.addColorStop(0,'#86411E');sg.addColorStop(.5,'#C26C37');sg.addColorStop(1,'#7A3A18');x.fillStyle=sg;x.fillRect(sx-56,Y,112,EH);
 x.strokeStyle='rgba(250,230,200,.6)';x.setLineDash([12,9]);x.lineWidth=2;[sx-46,sx+46].forEach(v=>{x.beginPath();x.moveTo(v,Y);x.lineTo(v,Y+EH);x.stroke()});x.setLineDash([]);
 x.save();x.translate(sx,Y+EH/2);x.rotate(-Math.PI/2);x.fillStyle=GOLD(x);x.font='500 44px "Cormorant Garamond"';x.textBaseline='middle';spaced(x,'KUKHTA',0,2,14,'center');x.restore();x.restore();
}

/* ================= PNG ================= */
function exportPNG(){
 forceAll=true;paintTextures();
 const cw=1200,ch=750,pad=90,gap=64,o=mkc(cw*2+gap+pad*2,ch+pad*2+80),x=o.getContext('2d');
 x.fillStyle=LIGHT?'#F4EEE6':'#1F2619';x.fillRect(0,0,o.width,o.height);
 [[CV.fc,pad],[CV.bc,pad+cw+gap]].forEach(([c,X])=>{x.save();x.shadowColor='rgba(0,0,0,.35)';x.shadowBlur=50;x.shadowOffsetY=24;rr(x,X,pad,cw,ch,34);x.fillStyle='#000';x.fill();x.restore();x.save();rr(x,X,pad,cw,ch,34);x.clip();x.drawImage(c,X,pad,cw,ch);x.restore()});
 x.fillStyle=LIGHT?'#6B6758':'#B5AE9A';x.font='500 26px Manrope';x.textAlign='center';
 x.fillText('KUKHTA · подарочный сертификат · превью'+(S.no?' · заявка '+S.no:''),o.width/2,o.height-62);
 o.toBlob(b=>{if(!b)return;const a=document.createElement('a');a.download='KUKHTA-sertifikat'+(S.no?'-'+S.no:'')+'.png';a.href=URL.createObjectURL(b);document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),4000);toast('Превью сохранено')},'image/png');
}
document.addEventListener('click',e=>{if(e.target.closest('[data-png]'))exportPNG()});

/* ================= START ================= */
goStep(1,{scroll:false});$('#pane1 h1').blur();update();
const FONTS=['500 152px "Cormorant Garamond"','italic 500 100px "Cormorant Garamond"','italic 400 60px "Cormorant Garamond"','400 112px "Great Vibes"','600 27px Manrope','500 22px Manrope'];
let started=false;const start=()=>{if(started)return;started=true;initGL();markDirty(true);paintSwatches(true)};
Promise.all(FONTS.map(f=>document.fonts.load(f,'Аа KUKHTA Ekaterina 0 ₽'))).catch(()=>{}).then(()=>{start();document.fonts.ready.then(()=>{markDirty(true);paintSwatches(true)})});
setTimeout(start,2500);
})();
