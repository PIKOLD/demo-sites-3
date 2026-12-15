'use strict';
const $=s=>document.querySelector(s),all=s=>Array.from(document.querySelectorAll(s)),bind=(s,ev,f)=>$(s)?.addEventListener(ev,f),click=(s,f)=>bind(s,'click',f);
const c=JSON.parse($('#info').textContent),key='selection-v2-'+c.slug,params=new URLSearchParams(location.search),idx=Number(document.body.className.match(/p-option-(\d)/)?.[1]||0)-1,reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
let state={cat:0,opt:-1,choice:-1,questions:[],pics:[],fields:['','',''],comment:''};
try{Object.assign(state,JSON.parse(sessionStorage.getItem(key)||'{}'))}catch{}
const store=()=>{try{sessionStorage.setItem(key,JSON.stringify(state))}catch{}};
const cat=n=>{if(n!==state.cat){state.cat=n;state.choice=-1;state.opt=-1;state.questions=[];store()}};
if(idx>=0)cat(idx);else if(/^[012]$/.test(params.get('type')))cat(+params.get('type'));
let timer;
function toast(v){$('#toast').textContent=v;clearTimeout(timer);timer=setTimeout(()=>$('#toast').textContent='',2400)}
function press(b,active){b.setAttribute('aria-pressed',String(active))}
click('#open',()=>$('#menu').showModal());
all('dialog').forEach(d=>{d.onclick=e=>{if(e.target===d||e.target.closest('a,.close'))d.close()}});
const big=$('#light');let current=0,filter=params.has('saved');
function memory(){
 all('[data-count]').forEach(b=>b.textContent=state.pics.length);
 $('.saved')?.classList.toggle('filled',!!state.pics.length);
 all('[data-like]').forEach(b=>press(b,state.pics.includes(+b.dataset.like)));press($('#keep'),state.pics.includes(current));
 if($('.wall')){
  all('.wall .snap').forEach((el,i)=>el.hidden=filter&&!state.pics.includes(i));
  $('#empty').hidden=!filter||state.pics.length>0;press($('#fav'),filter);press($('#all'),!filter)
 }
 if($('#collection')){
  $('#collection').replaceChildren(...state.pics.map(n=>{const b=document.createElement('button');b.type='button';b.setAttribute('aria-label','Убрать фото '+(n+1));b.innerHTML='<img src="'+c.pics[n]+'" alt=""><svg class="ico" viewBox="0 0 24 24"><path d="M5 5l14 14M19 5 5 19"/></svg>';b.onclick=()=>toggle(n);return b}))
 }
}
function toggle(n,keep=false){
 let is=state.pics.includes(n);
 if(keep&&is)return true;
 if(!is&&state.pics.length>=3){if(big.open)big.close();toast('Можно выбрать три фото. Сначала уберите одно.');return false}
 state.pics=is?state.pics.filter(x=>x!==n):[...state.pics,n];store();memory();
 if(!big.open)toast(is?'Фото убрано':'В избранном · '+state.pics.length+' из 3');
 return true
}
function zoom(n){
 let len=c.pics.length;current=(n+len)%len;
 $('#big').src=c.pics[current];$('#number').textContent=(current+1)+' / '+len;$('#big').alt=c.title+' · '+(current+1);
 press($('#keep'),state.pics.includes(current));if(!big.open)big.showModal();
}
all('[data-zoom]').forEach(b=>b.onclick=()=>zoom(+b.dataset.zoom));all('[data-like]').forEach(b=>b.onclick=()=>toggle(+b.dataset.like));
click('#keep',()=>toggle(current));click('#prev',()=>zoom(current-1));click('#next',()=>zoom(current+1));click('#want',()=>{if(toggle(current,true))location.href='request.html'});
click('#all',()=>{filter=false;memory()});click('#fav',()=>{filter=true;memory()});
memory();
function deep(){let m=location.hash.match(/^#photo-(\d+)$/);if(m&&+m[1]>0&&+m[1]<=c.pics.length)zoom(+m[1]-1)}
deep();addEventListener('hashchange',deep);
addEventListener('keydown',ev=>{if(big.open&&ev.key.startsWith('Arrow'))zoom(current+(ev.key==='ArrowRight'?1:-1))});
let slide=0;
function moveTo(n){
 let ts=all('[data-slide]'),target=$('.heroimg');if(!target)return;slide=(n+ts.length)%ts.length;
 let p=ts[slide].dataset.slide;target.dataset.zoom=p;target.firstChild.src=c.pics[p];target.firstChild.alt=c.title+' · '+(+p+1);ts.forEach((b,i)=>press(b,slide===i));
 if(!reduce)target.firstChild.animate([{opacity:.15,scale:'1.05'},{opacity:1,scale:'1'}],{duration:470,easing:'ease-out'})
}
all('[data-slide]').forEach((b,i)=>b.onclick=()=>moveTo(i));click('#advance',()=>moveTo(slide+1));
function swipe(sel,fn){let x=0,y=0;bind(sel,'touchstart',e=>{x=e.touches[0].clientX;y=e.touches[0].clientY});bind(sel,'touchend',e=>{let dx=e.changedTouches[0].clientX-x,dy=e.changedTouches[0].clientY-y;if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy)*1.5)fn(dx<0?1:-1)})}
swipe('#big',n=>zoom(current+n));swipe('.heroimg',n=>moveTo(slide+n));
const day=new Date();day.setMinutes(day.getMinutes()-day.getTimezoneOffset());
const iso=day.toISOString().slice(0,10),money=n=>n.toLocaleString('ru-RU',{maximumFractionDigits:2}),date=s=>s.split('-').reverse().join('.');
let form=$('#book'),fs=[0,1,2].map(n=>$('#f'+n));
function claim(a){if(a>110)return 'Больше 110 гостей. Вместимость уточните у площадки.';return 'Подходит — '+['банкет','кабаре','фуршет или концерт','вечеринка с баром'].filter((s,k)=>a<=[50,60,70,110][k]).join(', ')}
function calc(){
 let [x,y,z]=fs, [a,b,d]=state.fields.map(v=>Number(v)||0),result='',error='';
 fs.forEach(f=>{if(f)f.setCustomValidity('')});
 if(c.kind==='fence'&&y&&z){
  y.disabled=state.cat===1;y.parentElement.hidden=y.disabled;
  z.disabled=state.opt===2;z.parentElement.hidden=z.disabled;
 }
 for(let f of fs)if(f&&!f.disabled&&f.type==='number'&&!f.validity.valid)error='Проверьте значение в поле «'+f.parentElement.firstChild.nodeValue+'».';
 if(c.kind==='nights'&&x&&y){
  if($('#arrival')){$('#arrival').textContent=x.value?date(x.value).slice(0,5):'—';$('#departure').textContent=y.value?date(y.value).slice(0,5):'—'}
  if(x.value&&y.value){let n=(y.valueAsNumber-x.valueAsNumber)/86400000;if(n<1){error='Выберите выезд позже заезда.';y.setCustomValidity(error)}else result='Ночей · '+n}
 }
 if(c.id===72&&form&&(+state.reserve>0&&+state.reserve>=b)){error='Проверьте бюджет с учётом резерва '+money(+state.reserve)+' ₽.';y.setCustomValidity(error)}
 if(c.kind==='party'&&b&&d)result='Ваш бюджет на стол · '+money(b*d)+' ₽';
 if(c.kind==='hall'&&a)result=(form&&a>[50,60,110][state.cat]?'Для выбранного формата гостей слишком много. ':'')+claim(a);
 if(c.kind==='area'&&a&&b)result='Площадь пола · '+money(a*b)+' м²';
 if(c.kind==='window'&&a&&b)result='Площадь проёма · '+money(a*b/1e4)+' м²';
 if(c.id===61&&a&&b)result='Размеры · '+money(a)+' × '+money(b)+' см';
 if(c.kind==='fence'&&a&&(b||state.cat===1)&&z){
  let m=(state.cat===0?2*(a+b):state.cat===1?a:a+b)-(z.disabled?0:d);
  if(m<=0){error='Проёмы должны быть короче всей линии ограждения.';z.setCustomValidity(error)}else result='Длина ограждения · '+money(m)+' м'
 }
 if($('#seats')){$('#seats').innerHTML='<i></i>'.repeat(Math.max(0,Math.min(110,a)));$('#people').value=a||1}
 if($('#table'))$('#table').innerHTML='<i></i>'.repeat(Math.max(0,Math.min(60,b)));
 if($('#shape')){
  let one=c.id===63&&state.cat===1;let ratio=Math.max(.4,Math.min(2.5,(a||4)/(b||3))),el=$('#shape');
  el.style.width=Math.min(76,48*ratio)+'%';el.style.height=one?'3px':Math.min(62,78/ratio)+'%';
  let units=[61,96].includes(c.id)?' см':' м';$('#dimx').textContent=a?money(a)+units:c.labels[0];$('#dimy').textContent=one?'':b?money(b)+units:c.labels[1];
  if(c.id===63)$('#shape i').style.width=z.disabled||!a?0:Math.max(0,Math.min(78,d/a*100))+'%';
 }
 if($('.result'))$('.result').textContent=error||result;
 return !error
}
function sync(){
 const ui=$('#askmore');
 if(ui){
  ui.replaceChildren(...c.asks[state.cat].map((t,n)=>{
   const q=document.createElement('button');q.type='button';q.textContent=t;press(q,state.questions.includes(n));q.onclick=()=>{
    if(state.questions.includes(n))state.questions=state.questions.filter(x=>x!==n);else state.questions.push(n);
    store();press(q,state.questions.includes(n));
   };return q
  }))
 }
 all('[data-cat]').forEach(b=>press(b,+b.dataset.cat===state.cat));
 all('[data-opt]').forEach(b=>press(b,+b.dataset.opt===state.opt));
 if($('#details')){
  let g=document.createElement('div');g.className='pick';c.choices[state.cat].forEach((v,j)=>{let b=document.createElement('button');b.type='button';b.textContent=v;b.dataset.branch=j;g.append(b)});
  $('#details').replaceChildren(g)
 }
 const renderChoice=()=>all('[data-branch]').forEach(b=>press(b,+b.dataset.branch===state.choice));
 all('[data-branch]').forEach(b=>b.onclick=()=>{let n=+b.dataset.branch;state.choice=state.choice===n?-1:n;store();renderChoice();updateInfo()});
 renderChoice();updateInfo()
}
function updateInfo(){
 if($('#overlay')){
   $('#overlay').textContent=c.choices[state.cat][state.choice]||c.products[state.cat][0];
   const image=$('.examples img'),pic=c.preview[state.cat];
   image.style.opacity=pic?'1':'0';if(pic){image.src=pic;image.alt=c.title+' · '+c.products[state.cat][0]}
 }
 if($('#clue'))$('#clue').textContent=c.id===1?'Вместимость зависит от формата. Схема условная.':c.products[state.cat][1];
 if($('#picked')){$('#picked').textContent=c.products[state.cat][0];$('#tip').textContent=c.products[state.cat][1]}
 calc()
}
all('[data-cat]').forEach(b=>b.onclick=()=>{cat(+b.dataset.cat);sync()});
all('[data-opt]').forEach(b=>b.onclick=()=>{let k=+b.dataset.opt;state.opt=state.opt===k?-1:k;store();press(b,state.opt===k);all('[data-opt]').filter(u=>b!==u).forEach(u=>press(u,false));calc()});
fs.forEach((f,n)=>{
 if(!f)return;
 if(f.type==='date'){f.min=iso;if(state.fields[n]&&state.fields[n]<iso)state.fields[n]=''}
 f.value=state.fields[n];
 if(c.id===1&&n===0&&!form&&!f.value){f.value=45;state.fields[n]='45';state.cat=0}
 f.oninput=()=>{state.fields[n]=f.value;if(c.id===72&&n===1)state.maxcost=f.value;if($('#fast'+n))$('#fast'+n).value=f.value;if(!form&&c.id===1)state.cat=f.value>60?2:f.value>50?1:0;store();calc()};
});
bind('#people','input',()=>{fs[0].value=$('#people').value;fs[0].oninput()});
['comment','etchtext','together','maxcost','reserve'].forEach(k=>{
 let input=$('#'+k);if(!input)return;input.value=state[k]||'';
 input.oninput=()=>{state[k]=input.value;store();if(k==='etchtext')$('#etch').textContent=input.value.trim()||c.title;
 if($('#ceiling')){let left=Number(state.maxcost||0)-Number(state.reserve||0);$('#ceiling').textContent=state.maxcost?(left>0&&Number(state.reserve||0)>=0?'На автомобиль · '+money(left)+' ₽':'Проверьте обе суммы'):'';
 if(+state.maxcost>0||state.maxcost===''){state.fields[1]=state.maxcost;store()}}};input.oninput()
});
bind('#username','input',()=>{
 let names={pavel_g13_auto:'Павел · техника BRP',igor_dudin_g13:'Игорь · техника BRP',evgenii_g13:'Евгений · автомобили'},id=$('#username').value.trim().replace(/^(@|https:\/\/t\.me\/)/i,'').toLowerCase();
 $('#verdict').textContent=Object.hasOwn(names,id)?names[id]+'. Совпадение по публикации 14.12.2026, проверьте свежий пост.':'Совпадения нет. Сверьте адрес с официальной публикацией.'
});
sync();
click('.go',e=>{
 if(!calc()||fs.some(f=>f&&!f.reportValidity())){e.preventDefault();return}
 if($('#ceiling')&&(+state.reserve<0||+state.maxcost<0||(state.maxcost&&+state.reserve>=+state.maxcost))){e.preventDefault();$('#maxcost').focus();return}
 store()
});
addEventListener('pageshow',ev=>{if(ev.persisted)location.reload()});
if(form){
 let msg=$('#message'),dirty=false,steps=all('.step'),bar=all('.progress button');
 function link(){ $('.send').href=c.tg+'?text='+encodeURIComponent(msg.value);$('#copy').textContent='Копировать'}
 function phase(n,go=true){
  steps.forEach((v,k)=>v.hidden=k!==n);bar.forEach((b,j)=>{b.disabled=j>n;b.classList.toggle('active',j===n)});
  if(go){$('.paper').scrollIntoView({block:'start'});bar[n].focus({preventScroll:true})}
 }
 all('[data-step]').forEach(b=>b.onclick=()=>phase(+b.dataset.step));phase(0,false);
 click('.clear',()=>{try{sessionStorage.removeItem(key)}catch{}location.replace('request.html')});
 form.onsubmit=ev=>{
  ev.preventDefault();if(steps[1].hidden||!calc()||!form.reportValidity())return;
  let lines=['Здравствуйте! Интересует вариант «'+c.products[state.cat][0]+'».'];
  if(state.choice>=0)lines.push(c.choices[state.cat][state.choice]+'.');
  if(state.opt>=0)lines.push(c.picks[state.opt]+'.');
  fs.forEach((f,k)=>{if(!f.disabled&&f.value.trim())lines.push(c.labels[k]+' — '+(f.type==='date'?date(f.value):f.value.trim()))});
  if(state.etchtext)lines.push('Надпись — '+state.etchtext);
  if(state.together)lines.push('Добавить к визиту — '+state.together);
  if(state.reserve)lines.push('Из бюджета оставить на расходы '+state.reserve+' ₽');
  if($('.result').textContent&&c.kind!=='hall')lines.push($('.result').textContent);
  state.questions.forEach(n=>lines.push(c.asks[state.cat][n]));
  if(state.comment.trim())lines.push(state.comment.trim());
  state.pics.forEach(i=>lines.push('Фото '+(i+1)+' · '+c.url+'examples.html#photo-'+(i+1)));
  lines.push('Подскажите, пожалуйста, условия и стоимость.');
  if(!dirty||window.confirm('Заменить отредактированный текст данными из формы?')){msg.value=lines.join('\n');dirty=false}
  link();phase(2)
 };
 msg.oninput=()=>{dirty=true;link()};
 click('#copy',async()=>{try{await navigator.clipboard.writeText(msg.value);$('#copy').textContent='Скопировано'}catch{msg.focus();msg.select();$('#copy').textContent='Текст выделен'}})
}
if(!reduce){
 let ticking=false;
 function frame(){
  ticking=false;
  $('.intro')?.style.setProperty('--spin',Math.min(scrollY*.06,38)+'deg');
  let ph=$('.storypic');if(ph){let t=ph.getBoundingClientRect();ph.style.setProperty('--drift',Math.max(-6,Math.min(6,((t.top+t.height*.5)/innerHeight-.5)*12))+'%')}
 }
 addEventListener('scroll',()=>{if(!ticking){requestAnimationFrame(frame);ticking=true}},{passive:true});frame();
 bind('.jewel','pointermove',ev=>{let el=ev.currentTarget,b=el.getBoundingClientRect();el.style.setProperty('--pitch',((ev.clientY-b.top)/b.height-.5)*-18+'deg');el.style.setProperty('--yaw',((ev.clientX-b.left)/b.width-.5)*20+'deg')});
 bind('.jewel','pointerleave',e=>{e.currentTarget.style.cssText=''});
}


if($('#starter')){
 const bar=$('#starter'),quick=[...bar.querySelectorAll('input')],say=bar.querySelector('output');
 quick.forEach((el,n)=>{
  el.value=state.fields[n]||'';if(el.type==='date')el.min=iso;
  el.oninput=()=>{
   say.textContent='';state.fields[n]=el.value;
   if(fs[n]){fs[n].value=el.value;fs[n].oninput()}
   if(c.id===72&&n===1){$('#maxcost').value=el.value;$('#maxcost').oninput()}
   store()
  }
 });
 if($('#maxcost'))$('#maxcost').addEventListener('input',()=>quick[1].value=$('#maxcost').value);
 bar.onsubmit=e=>{
  e.preventDefault();
  if(!calc()){say.textContent=$('.result').textContent;return}
  if(c.id===72&&state.reserve&&+state.reserve>=+state.maxcost){say.textContent='Бюджет должен быть больше суммы на расходы.';return}
  store();
  if([61,96,67,46,58,1,92,91,89,72].includes(c.id)){$('#feature').scrollIntoView({block:'start'});return}
  location.href='request.html'
 }
}
if(!reduce){
 all('.eyeline,.lead h1,.lead p,.lead .row').forEach((el,j)=>el.animate([{opacity:.3,translate:'0 16px'},{opacity:1,translate:'0 0'}],{duration:500,delay:55*j,easing:'cubic-bezier(.2,.7,.2,1)',fill:'backwards'}));
}
