(()=>{
'use strict';
const root=document.getElementById('giftStudio');
if(!root)return;
const ru=document.documentElement.lang==='ru',L=(a,b)=>ru?b:a;
const kind=root.dataset.edition||'line',noir=kind==='noir',line=kind==='line';
const $=s=>root.querySelector(s), all=s=>[...root.querySelectorAll(s)];
const themeList=[
 [L('Rose silk','Розовый шёлк'),'#530e30','#c33860','#fff2ec','#ffbad1','#ae194b','#f6d9df'],
 [L('Pearl','Жемчуг'),'#fbf9f0','#b7c1cc','#192137','#fffaf5','#7a7796','#e7e6eb'],
 [L('Gold thread','Золотая нить'),'#151115','#382a27','#ffecce','#f5c283','#986334','#ddc8ae'],
 [L('Red satin','Красный атлас'),'#430611','#bc002a','#fffbef','#ffd1c9','#ac1230','#efdbd3']
];
const recipient=L('For you','Для вас'),sample=L('SAMPLE ONLY','ОБРАЗЕЦ'),currency=L('Gift card','Сертификат');
const wishes=[L('A little time just for you.','Пусть это будет время только для тебя.'),L('Happy birthday! Enjoy a day of your own.','С днём рождения! Побалуй себя тем, о чём давно мечтала.'),L('Thank you for being there for me.','Спасибо, что ты рядом.'),L('With love, just because.','Просто так. С любовью!')];
const first=()=>({amt:150,look:line?3:noir?2:1,step:0,name:'',from:'',wish:0,text:'',mode:0,ref:0});
let state=first(),back=false,grab=null;
const storeKey='sense:gift12:'+kind;
try{
 const saved=sessionStorage.getItem(storeKey);
 sessionStorage.removeItem(storeKey);
 if(saved){const value=JSON.parse(saved);if(Date.now()-value.at<30000&&value.to===location.pathname)state=value.state}
}catch{}
const icons={arrow:'M3 12h17m-7-7 7 7-7 7',back:'M21 12H4m7-7-7 7 7 7',flip:'M4 10a8 8 0 0 1 14-4l2 4M15 10h5V5M20 14a8 8 0 0 1-14 4l-2-4M4 19v-5h5',save:'M12 3v12m-5-5 5 5 5-5M4 17v4h16v-4',yes:'M4 12l5 5L20 6',edit:'M4 16l12-12 4 4-12 12H4v-4zm9-9 4 4',reset:'M4 4v6h6M5 9a8 8 0 1 1 0 7'};
function ic(k){return '<svg viewBox="0 0 24 24" class="gx-icon" aria-hidden="true"><path d="'+icons[k]+'"/></svg>'}
const names=[L('Card','Оформление'),L('Message','Пожелание'),L('Preview','Итог')];
const refs=[['facials-0',150],['facials-1',200],['permanent-makeup-1',350],['permanent-makeup-6',400]].map(([k,amt])=>[document.querySelector('#treatment option[value="'+k+'"]')?.text.replace(/ · [^·]+$/,'')||'',amt]);
const W=1500,H=900;
const canvas=()=>{const c=document.createElement('canvas');c.width=W;c.height=H;return c};
const metal=(d,x1,y1,x2,y2,col)=>{const r=d.createLinearGradient(x1,y1,x2,y2);col.forEach((v,i)=>r.addColorStop(i/(col.length-1),v));return r};
function bg(i,rear=false){
 const c=canvas(),d=c.getContext('2d'),[,lo,hi,ink,light,mid]=themeList[i];
 const grad=(x0,y0,x1,y1,colors)=>metal(d,x0,y0,x1,y1,colors);
 const foil=grad(230,0,1370,825,['#a6643c','#feead0','#da9464','#fffae6','#bc7741','#fff9da']);
 d.fillStyle=grad(0,0,W,H,[lo,hi,lo]);d.fillRect(0,0,W,H);
 if(!rear && (i===3 || i===0)){
   const palette=i===3?['#280209','#57000e','#ab0022','#f22541','#ff7d84','#df0022','#900014','#410213']:['#621334','#b74565','#fc9ba5','#ffcec3','#fb858d','#a82d57','#650a29'];
   for(let j=0;j<4;j++){
     d.save();d.translate(990+j*133,435-j*90);d.rotate(-.36+.17*j);
     d.beginPath();d.moveTo(-40,-960);d.bezierCurveTo(740,-210,-652,170,-165,1080);d.lineTo(770,1120);d.lineTo(760,-900);d.closePath();d.clip();
     d.fillStyle=grad(-265,-440,361,420,j%2?palette:[...palette].reverse());d.fillRect(-800,-1200,1900,2500);
     for(let z=0;z<460;z++){d.strokeStyle='rgba(255,225,210,'+(.027+.05*Math.sin(z*.045)**2)+')';d.beginPath();d.moveTo(-38+z*1.8,-960);d.bezierCurveTo(740+z*1.55,-210,-652+z*1.23,170,-165+z*2.2,1080);d.stroke()}
     d.restore()
   }
   d.fillStyle=grad(330,0,1120,0,[lo+'aa',lo+'40',lo+'00']);d.fillRect(0,0,W,H);
 }
 if(!rear&&i===1){
  for(const [x,y,r] of [[1200,338,330],[874,692,125],[1398,844,222],[878,76,46],[1142,690,30]]){
   const pearl=d.createRadialGradient(x-r*.39,y-r*.52,1,x,y,r);
   ['#fff','#fdf3ec','#c4cbd4','#efdcd6','#b9c8c8','#917589','#f6ebe3'].forEach((c,k)=>pearl.addColorStop([0,.15,.44,.61,.74,.91,1][k],c));
   d.save();d.shadowColor='#4b334449';d.shadowBlur=56;d.shadowOffsetY=35;d.fillStyle=pearl;d.beginPath();d.arc(x,y,r,0,7);d.fill();d.restore()
  }
 }
 if(!rear&&i===2){
   d.lineWidth=2.2;d.strokeStyle=foil;
   for(let j=0;j<145;j++){d.beginPath();d.ellipse(1250+72*Math.sin(j*.04),446,654-1.7*j,267-j*.92,j*.012-1.52,0,7);d.stroke()}
 }
 if(rear){d.strokeStyle=ink+'26';d.lineWidth=1.5;d.beginPath();d.moveTo(84,161);d.lineTo(1416,161);d.moveTo(84,747);d.lineTo(1416,747);d.stroke()}
 d.strokeStyle=foil;d.lineWidth=2.5;d.beginPath();d.roundRect(26,26,W-52,H-52,38);d.stroke();
 return c
}
const cache=new Map();
function base(i,b){const key=i+'-'+b;if(!cache.has(key))cache.set(key,bg(i,b));return cache.get(key)}
function draw(c,i,b,mini=false){
 const d=c.getContext('2d'),[,lo,hi,ink,light]=themeList[i];
 d.save();d.scale(c.width/W,c.height/H);d.drawImage(base(i,b),0,0);
 d.fillStyle=ink;d.textBaseline='middle';
 function say(s,x,y,size,weight=650,max=1250,font='M,Arial',align='left'){
  d.font=weight+' '+size+'px '+font;d.textAlign=align;d.fillText(s,x,y,max)
 }
 const name=state.name.trim()||recipient;
 if(!b){
   const word=document.querySelector('header .signature path');
   if(word){d.save();d.translate(85,65);d.scale(2.37,2.37);d.strokeStyle=ink;d.lineCap='round';d.lineWidth=1.7;d.stroke(new Path2D(word.getAttribute('d')));d.restore()}
   else say('Sense',88,150,100,570,550,'S,serif');
   say('AESTHETIC &',466,130,23,650);say('COSMETOLOGY',466,160,23,650);say('STUDIO',466,190,23,650);
   say(currency.toUpperCase().split('').join(' '),93,326,31,690,657);
   say(state.amt?'$'+state.amt:'$',78,469,222,530,702,'S,Georgia,serif');
   say(name,92,657,name.length>16?45:56,585,716);
   say('BROOKLYN   /   NYC',92,793,28,700,404);
   d.textAlign='right';d.fillStyle=i===1?'#311e2a':'#fff7ea';say(sample,1403,795,26,730,351,'M,Arial','right');
 }else{
   say('Sense of Beauty',88,96,54,560,610,'S,Georgia,serif');
   say('$'+state.amt,1410,96,47,700,490,'M,Arial','right');
   say(name,750,244,65,720,1250,'M,Arial','center');
   const msg=(state.wish===-1?state.text:wishes[state.wish]).trim();
   let lines=[],s='';d.font='550 48px M,Arial';
   for(const token of msg.split(/\s+/)){
     if(d.measureText(s+token).width>1160&&s){lines.push(s);s=''}
     for(const char of token){if(d.measureText(s+char).width>1160){lines.push(s);s=''}s+=char}
     s+=' '
   }
   if(s.trim())lines.push(s.trim());
   const step=Math.min(68,290/Math.max(1,lines.length));
   lines.forEach((l,j)=>say(l.trim(),750,438+(j-(lines.length-1)/2)*step,Math.min(48,step*.78),550,1230,'M,Arial','center'));
   say(state.from.trim(),750,669,54,700,1190,'M,Arial','center');
   say('SENSE OF BEAUTY     /     BROOKLYN, NY',90,805,27,680);
   say(sample,1410,805,28,750,415,'M,Arial','right');
 }
 d.restore();
}

root.innerHTML=`<div class="gx">
<div class="gx-top"><h1>${L('Gift card','Подарочный сертификат')}</h1><span>${L('Sample only · No payments','Демо без оплаты')}</span></div>
<div class="gx-columns">
<section class="gx-view">
<div class="gx-surface">
<div class="gx-envelope" aria-hidden="true"><div class="gx-liner"></div></div>
<button class="gx-scene" type="button" aria-label="${L('Flip gift card','Перевернуть сертификат')}">
<span class="gx-depth"><span class="gx-card"><canvas class="gx-front" width="1500" height="900"></canvas>
<canvas class="gx-back" width="1500" height="900"></canvas></span></span></button>
<div class="gx-pocket" aria-hidden="true"><span></span><i></i></div>
<button class="gx-seal" type="button" aria-label="${L('Open the envelope','Открыть конверт')}"><span>S</span></button>
</div>
<div class="gx-tool"><button class="gx-flip" type="button">${ic('flip')}<span></span></button><button type="button" class="gx-pack"><svg width="20" height="18" viewBox="0 0 24 20" fill="none" stroke="currentColor" stroke-width="1.55"><rect x="1" y="2.5" width="22" height="15" rx="3"/><path d="m2 4 10 8 10-8"/></svg><span></span></button></div>
</section>
<section class="gx-settings"><div class="gx-steps">${names.map((n,j)=>'<button data-step="'+j+'"><span>'+(j+1)+'</span>'+n+'</button>').join('')}</div>
<div class="gx-body"></div><div class="gx-actions"></div><p role="status" class="gx-status"></p></section>
</div></div>`;
const scene=$('.gx-scene'),pane=$('.gx-body'),action=$('.gx-actions');
let packed=false;
function pack(on){
 packed=on;root.classList.toggle('wrapped',on);
 $('.gx-seal').tabIndex=on?0:-1;
 $('.gx-pack span').textContent=on?L('Open the envelope','Открыть конверт'):L('Wrap it','В конверт');
 $('.gx-pack').setAttribute('aria-pressed',String(on));
}
$('.gx-pack').onclick=()=>{if(!packed)turn(false);pack(!packed)};
$('.gx-seal').onclick=()=>pack(false);
function turn(rear){
 pack(false);
 back=rear;
 scene.classList.toggle('gx-turned',rear);
 $('.gx-flip span').textContent=rear?L('Show front','Лицевая сторона'):L('Show message','Показать оборот');
}
function paint(){
 const t=themeList[state.look];
 root.dataset.finish=state.look;
 root.style.setProperty('--tint',t[6]);
 root.style.setProperty('--coat',t[1]);root.style.setProperty('--edgecolor',t[2]);
 if($('.gx-lookname'))$('.gx-lookname').textContent=t[0];
 draw($('.gx-front'),state.look,false);
 draw($('.gx-back'),state.look,true);
 all('[data-look] canvas').forEach(c=>{if(!c.dataset.done){draw(c,+c.parentElement.dataset.look,false,true);c.dataset.done='1'}});
 scene.setAttribute('aria-label',currency+' $'+state.amt+' · '+(state.name||recipient)+' · '+L('Flip','Перевернуть'));
}
function press(list,selected){
 all('[data-'+list+']').forEach(btn=>btn.setAttribute('aria-pressed',String(+btn.dataset[list]===selected)))
}
function cleanAmount(){
 const ok=Number.isInteger(state.amt)&&state.amt>=1&&state.amt<=9999;
 $('.gx-next').disabled=!ok;
 $('.gx-status').textContent=ok?'':L('Use a whole dollar amount between $1 and $9,999 for this preview.','Для макета введите целую сумму от $1 до $9 999.');
}
const title=s=>'<h2 tabindex="-1">'+s+'</h2>';
const next=()=>go(state.step+1);
function go(step){
 if(step!==0&&(!state.amt||state.amt>9999))return;
 state.step=step;
 render();
 pane.querySelector('h2').focus({preventScroll:true});
 if(root.getBoundingClientRect().top<-20)root.scrollIntoView({block:'start'});
}
function render(){
 const j=state.step;root.dataset.edit=j;
 $('.gx-status').textContent='';
 all('[data-step]').forEach((b,i)=>{
   if(j===i)b.setAttribute('aria-current','step');else b.removeAttribute('aria-current');
   b.classList.toggle('gx-done',i<j);
   b.onclick=()=>go(i);
 });
 action.innerHTML=(j?'<button class="gx-prev" aria-label="'+L('Back','Назад')+'">'+ic('back')+'</button>':'')+
 '<button class="gx-next">'+[L('Write a note','Добавить пожелание'),L('Preview gift','Посмотреть итог'),L('Save sample PNG','Сохранить макет PNG')][j]+ic(j===2?'save':'arrow')+'</button>';
 if(j)$('.gx-prev').onclick=()=>go(j-1);
 $('.gx-next').onclick=j===2?save:next;
 if(j===0){
   pane.innerHTML=title(L('Choose the amount','На какую сумму?'))+
    '<div class="gx-tabs"><button data-mode="0">'+L('Amount','Номинал')+'</button><button data-mode="1">'+L('By treatment price','По цене услуги')+'</button></div>'+
    (state.mode===0?'<div class="gx-amounts">'+[100,150,250,350].map(n=>'<button data-amt="'+n+'">$'+n+'</button>').join('')+'</div><label>'+L('Or enter a different amount, USD','Или своя сумма, USD')+'<input inputmode="numeric" id="gx-amt" maxlength="4" placeholder="'+L('e.g. 200','Например, 200')+'"></label>':
    '<div class="gx-refs">'+refs.map(([n,amt],i)=>'<button data-ref="'+i+'"><span>'+n+'</span><b>$'+amt+'</b></button>').join('')+'</div><p>'+L('These prices are a guide to the amount. The card is not tied to a treatment.','Цена из прайса помогает выбрать сумму. Сертификат не привязан к процедуре.')+'</p>');
   pane.insertAdjacentHTML('beforeend','<div class="gx-finishes"><b>'+L('Design','Дизайн')+'</b><span class="gx-lookname"></span></div><div class="gx-options">'+[3,1,2,0].map(i=>'<button data-look="'+i+'" aria-label="'+themeList[i][0]+'"><canvas width="288" height="173"></canvas>'+ic('yes')+'</button>').join('')+'</div>');
   press('look',state.look);
   all('[data-look]').forEach(b=>b.onclick=()=>{state.look=+b.dataset.look;press('look',state.look);turn(false);paint()});
   press('mode',state.mode);press('ref',state.ref);
   all('[data-mode]').forEach(b=>b.onclick=()=>{state.mode=+b.dataset.mode;if(state.mode)state.amt=refs[state.ref][1];render()});
   all('[data-ref]').forEach(b=>b.onclick=()=>{state.ref=+b.dataset.ref;state.amt=refs[state.ref][1];press('ref',state.ref);paint()});
   if(!state.mode){
     const custom=$('#gx-amt');
     const standard=[100,150,250,350].includes(state.amt);
     if(!standard&&state.amt)custom.value=state.amt;
     press('amt',state.amt);
     all('[data-amt]').forEach(b=>b.onclick=()=>{state.amt=+b.dataset.amt;custom.value='';press('amt',state.amt);cleanAmount();paint()});
     custom.oninput=()=>{custom.value=custom.value.replace(/[^0-9]/g,'').slice(0,4);state.amt=+custom.value;press('amt',-1);cleanAmount();paint()};
     custom.onkeydown=e=>{if(e.key==='Enter'&&state.amt)next()};
   }
   cleanAmount()
 }
 if(j===1){
   pane.innerHTML=title(L('Add a personal note','Пара тёплых слов'))+'<div class="gx-pair"><label>'+L('To','Кому')+'<input autocomplete="off" maxlength="30" id="gx-name" placeholder="'+recipient+'"></label><label>'+L('From','От кого')+'<input autocomplete="off" maxlength="30" id="gx-from" placeholder="'+L('Your name','Ваше имя')+'"></label></div><div class="gx-wish">'+[L('Just for you','Для тебя'),L('Birthday','День рождения'),L('Thank you','Спасибо'),L('With love','С любовью')].map((n,i)=>'<button data-wish="'+i+'">'+n+'</button>').join('')+'</div><label>'+L('Your message','Ваше пожелание')+'<textarea maxlength="140" rows="3"></textarea></label>';
   for(const k of ['name','from']){
     const el=$('#gx-'+k);el.value=state[k];el.oninput=()=>{state[k]=el.value;paint()};el.onfocus=()=>turn(k==='from')
   }
   const msg=$('textarea');
   msg.value=state.wish<0?state.text:wishes[state.wish];
   msg.onfocus=()=>turn(true);
   msg.oninput=()=>{state.text=msg.value;state.wish=-1;press('wish',-1);paint()};
   press('wish',state.wish);
   all('[data-wish]').forEach(b=>b.onclick=()=>{state.wish=+b.dataset.wish;msg.value=wishes[state.wish];press('wish',state.wish);turn(true);paint()});
 }
 if(j===2){
   pane.innerHTML=title(L('Your gift card','Ваш сертификат'))+'<div class="gx-overview">'+[L('Amount','Сумма'),L('Design','Дизайн'),L('To','Кому')].map((v,i)=>'<button data-change="'+i+'"><span>'+v+'</span><b></b>'+ic('edit')+'</button>').join('')+'</div><p>'+L('Save both sides in one image. This sample has no value and cannot be redeemed.','Обе стороны сохранятся одной картинкой. Это образец, оплатить им услуги нельзя.')+'</p><button class="gx-reset">'+ic('reset')+L('Start over','Собрать заново')+'</button>';
   all('[data-change]').forEach((b,i)=>{b.querySelector('b').textContent=['$'+state.amt,themeList[state.look][0],state.name.trim()||recipient][i];b.onclick=()=>go(i<2?0:1)});
   $('.gx-reset').onclick=()=>{state=first();render()};
 }
 turn(j===1);paint();
}
function save(){
 const c=document.createElement('canvas');c.width=W+130;c.height=H*2+220;
 const d=c.getContext('2d');d.fillStyle=themeList[state.look][6];d.fillRect(0,0,c.width,c.height);
 [$('.gx-front'),$('.gx-back')].forEach((face,i)=>{
    d.save();d.beginPath();d.roundRect(65,65+i*(H+44),W,H,49);d.clip();d.drawImage(face,65,65+i*(H+44));d.restore()
 });
 d.fillStyle='#251824';d.textAlign='center';d.font='700 28px M,Arial';d.fillText(L('DESIGN SAMPLE ONLY   /   NOT VALID FOR PAYMENT','ОБРАЗЕЦ ДИЗАЙНА   /   НЕ ДЛЯ ОПЛАТЫ'),c.width/2,c.height-45);
 c.toBlob(blob=>{
   if(!blob){$('.gx-status').textContent=L('Could not create the image. Please try again.','Не удалось собрать изображение. Попробуйте ещё раз.');return}
   const a=document.createElement('a');a.download='Sense-of-Beauty-sample.png';a.href=URL.createObjectURL(blob);document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),40000)
 },'image/png')
}
$('.gx-flip').onclick=()=>turn(!back);
scene.onclick=()=>packed?pack(false):turn(!back);
const relax=()=>{scene.style.setProperty('--x','0deg');scene.style.setProperty('--y','0deg')};
if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
 scene.onpointermove=e=>{
  if(e.pointerType!=='mouse')return;
  const r=scene.getBoundingClientRect();
  scene.style.setProperty('--y',((e.clientX-r.left)/r.width-.5)*22+'deg');scene.style.setProperty('--x',(.5-(e.clientY-r.top)/r.height)*16+'deg');
 };
 scene.onpointerleave=relax;
}
document.querySelectorAll('a[hreflang],a[data-switch]').forEach(a=>a.addEventListener('click',()=>{
 if(a.href.includes('gift.html'))try{sessionStorage.setItem(storeKey,JSON.stringify({state,at:Date.now(),to:new URL(a.href).pathname}))}catch{}
}));
const preset=Number(new URLSearchParams(location.search).get('amount'));
if(state.step===0&&state.amt===150&&preset>0&&preset<=9999&&Number.isInteger(preset))state.amt=preset;
render();
Promise.all([document.fonts.load('530 168px S'),document.fonts.load('600 60px M','Для вас')]).then(paint);
})();
