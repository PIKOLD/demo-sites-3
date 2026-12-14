'use strict';
const $=s=>document.querySelector(s), all=s=>Array.from(document.querySelectorAll(s)),on=(q,f)=>$(q).addEventListener('click',f);
const conf=JSON.parse($('#config').textContent),stages=all('.stage'),shots=all('.shot img'),fields=all('form input');
let phase=0,choice=0,opt=-1,current=0,picked=-1,changed=false;
const menu=show=>{$('.mast').classList.toggle('open',show);$('#menu').setAttribute('aria-expanded',show)};
on('#menu',()=>menu(!$('.mast').classList.contains('open')));
document.addEventListener('click',ev=>{if(!ev.target.closest('#menu')) menu(false)});
const dialog=$('dialog');
document.addEventListener('keydown',ev=>{
 if(ev.key==='Escape')menu(false);
 if(dialog.open&&['ArrowLeft','ArrowRight'].includes(ev.key))view(current+(ev.key==='ArrowLeft'?-1:1));
});
function view(n){
 current=(n+shots.length)%shots.length;
 $('#photo').src=shots[current].src;$('#photo').alt=shots[current].alt;
 $('#counter').textContent=(current+1)+' / '+shots.length;
 if(!dialog.open)dialog.showModal();
}
all('.shot').forEach((b,n)=>b.onclick=()=>view(n));
on('#next',()=>view(current+1));on('#prev',()=>view(current-1));on('#close',()=>dialog.close());
dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
function jump(){
 const el=$('.wizard'); el.scrollIntoView({block:'start'});
 stages[phase].querySelector('h3').focus({preventScroll:true});
}
function photo(n){
 picked=n;
 all('.selected').forEach(a=>a.textContent=n<0?'':'Выбран кадр '+(n+1));
 $('.shotinfo').hidden=n<0;
 $('.side img').src=shots[n<0?1:n].src;
 $('.side img').alt=shots[n<0?1:n].alt;
 if(phase===2)stage(1);
}
on('#choose',()=>{photo(current);dialog.close();jump()});on('#reset',()=>photo(-1));
const shotUrl=()=>{const m=location.hash.match(/^#photo-(\d+)$/);if(m&&m[1]>0&&m[1]<=shots.length)view(+m[1]-1)};
shotUrl();addEventListener('hashchange',shotUrl);
const day=new Date();day.setMinutes(day.getMinutes()-day.getTimezoneOffset());
const iso=day.toISOString().slice(0,10);
fields.forEach(f=>{if(f.type==='date')f.min=iso;f.addEventListener('input',calc)});
const fmt=a=>a.toLocaleString('ru-RU',{maximumFractionDigits:2});
function calc(){
 const [a,b,c]=fields.map(f=>Number(f.value));
 const [x,y,z]=fields;
 const kind=conf.kind;
 let result='',err='';
 fields.forEach(el=>el.setCustomValidity(''));
 if(kind==='party'&&b&&c)result='Ваш ориентир на стол · '+fmt(b*c)+' ₽';
 if(kind==='nights'){
  if(x.value&&y.value){
   let n=(y.valueAsNumber-x.valueAsNumber)/86400000;
   if(n<=0){err='Выезд должен быть позже заезда';y.setCustomValidity(err)}
   else result='Количество ночей · '+n;
  }
 }
 if(kind==='hall'&&a){
  const options=['банкет','кабаре','фуршет или концерт','вечеринка с баром'].filter((v,k)=>[50,60,70,110][k]>=a);
  result=(options.length?'По вместимости подходят — '+options.join(', '):'Больше 110 гостей. Уточните у площадки другой формат.');
 }
 if(kind==='area'&&a&&b)result='Площадь пола · '+fmt(a*b)+' м²';
 if(kind==='window'&&a&&b)result='Площадь проёма · '+fmt(a*b/10000)+' м²';
 if(kind==='fence'){
  y.disabled=choice===1;
  y.parentElement.hidden=y.disabled;
  z.disabled=opt===2;
  z.parentElement.hidden=z.disabled;
  if(a&&(b||y.disabled)){
   let metres=(choice===0?2*(a+b):choice===1?a:a+b)-(z.disabled?0:c);
   if(metres<=0){err='Проверьте ширину проёмов';z.setCustomValidity(err)}
   else result='Примерная длина ограждения · '+fmt(metres)+' м';
  }
 }
 fields.forEach(f=>{if(!f.disabled&&f.type==='number'&&f.value!==''&&f.valueAsNumber<=0&&!(kind==='fence'&&f===z&&c===0)){err='Введите положительное число';f.setCustomValidity(err)}});
 $('#result').textContent=err||result;
}
function stage(k){
 phase=k;stages.forEach((el,n)=>el.hidden=n!==k);
 $('#step').textContent=k+1;all('.progress i').forEach((el,n)=>el.classList.toggle('ok',n<=k));
 if(k===1){$('#tip').textContent=conf.products[choice][1];calc()}
 jump();
}
all('[data-choice]').forEach(b=>b.onclick=ev=>{
 ev.preventDefault();choice=+b.dataset.choice;
 stage(1);
});
all('[data-option]').forEach((b,n)=>b.onclick=()=>{
 opt=n===opt?-1:n;all('[data-option]').forEach((el,j)=>el.setAttribute('aria-pressed',String(opt===j)));calc();
});
all('.back').forEach(b=>b.onclick=()=>stage(Math.max(0,phase-1)));
const msg=$('#msg');
function update(){
 $('.forward').href=conf.tg+'?text='+encodeURIComponent(msg.value);$('#clip').textContent='Скопировать';
}
msg.oninput=()=>{changed=true;update()};
$('form').onsubmit=ev=>{
 ev.preventDefault();calc();
 if(!$('form').reportValidity())return;
 const lines=['Здравствуйте! Интересует вариант «'+conf.products[choice][0]+'».'];
 if(opt>=0)lines.push(conf.picks[opt]+'.');
 for(const [n,f] of fields.entries()){
  if(f.value.trim()&&!f.disabled) lines.push(conf.labels[n]+' — '+(f.type==='date'?f.value.split('-').reverse().join('.'):f.value.trim()));
 }
 if($('#result').textContent)lines.push($('#result').textContent);
 if(picked>=0)lines.push('Пример на фото '+(picked+1)+' · '+conf.url+'#photo-'+(picked+1));
 lines.push('Подскажите, пожалуйста, условия и стоимость.');
 if(!changed||window.confirm('Обновить черновик по выбранным данным? Ваши правки текста заменятся.')){msg.value=lines.join('\n');changed=false}
 update();stage(2);
};
on('#clip',async()=>{
 try{await navigator.clipboard.writeText(msg.value);$('#clip').textContent='Скопировано'}
 catch{msg.focus();msg.select();$('#clip').textContent='Текст выделен'}
});
if($('#check'))$('#check').oninput=()=>{
 const user=$('#check').value.trim().toLowerCase().replace(/^(@|https:\/\/t\.me\/)/,'');
 const who=({pavel_g13_auto:'Павел · техника BRP',igor_dudin_g13:'Игорь · техника BRP',evgenii_g13:'Евгений · автомобили'});
 $('#verdict').textContent=(!user?'Введите имя пользователя.':Object.hasOwn(who,user)?'Совпадение в публикации от 14 декабря — '+who[user]+'. Сверьте профиль в канале.':'Такого адреса в публикации нет. Проверьте актуальный список на канале G13.');
};
if(!matchMedia('(prefers-reduced-motion:reduce)').matches&&matchMedia('(pointer:fine)').matches){
 const floater=$('.cutaway')||$('.stamp');
 $('.hero').addEventListener('pointermove',e=>{
   const t=e.currentTarget.getBoundingClientRect();
   if(floater)floater.style.translate=((e.clientX-t.x)/t.width-.5)*14+'px '+((e.clientY-t.y)/t.height-.5)*14+'px';
 });
 $('.hero').addEventListener('pointerleave',()=>{if(floater)floater.style.translate='0 0'});
}

