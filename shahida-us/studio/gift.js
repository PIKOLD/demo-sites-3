(()=>{
'use strict';
const root=document.getElementById('giftStudio');
if(!root)return;
const ru=document.documentElement.lang==='ru',L=(a,b)=>ru?b:a;
const kind=root.dataset.edition||'line',noir=kind==='noir',line=kind==='line';
const $=s=>root.querySelector(s), all=s=>[...root.querySelectorAll(s)];
const themeList=[
 [L('Peony','Пион'),'#530e30','#c33860','#fff2ec','#ffbad1','#ae194b','#f6d9df'],
 [L('Magnolia','Магнолия'),'#fbf9f0','#f6dbcd','#192137','#fffaf5','#7a7796','#e7e6eb'],
 [L('Eclipse','Затмение'),'#151115','#382a27','#ffecce','#f5c283','#986334','#ddc8ae'],
 [L('Camellia','Камелия'),'#430611','#bc002a','#fffbef','#ffd1c9','#ac1230','#efdbd3']
];
const recipient=L('For you','Для вас'),sample=L('SAMPLE ONLY','ОБРАЗЕЦ'),currency=L('Gift card','Сертификат');
const wishes=[L('A little time just for you.','Пусть это будет время только для тебя.'),L('Happy birthday! Enjoy a day of your own.','С днём рождения! Побалуй себя тем, о чём давно мечтала.'),L('Thank you for being there for me.','Спасибо, что ты рядом.'),L('With love, just because.','Просто так. С любовью!')];
const first=()=>({amt:150,look:line?3:noir?2:1,step:0,name:'',from:'',wish:0,text:'',mode:0,ref:0});
let state=first(),back=false,grab=null;
const storeKey='sense:gift13:'+kind;
try{
 const saved=sessionStorage.getItem(storeKey);
 sessionStorage.removeItem(storeKey);
 if(saved){const value=JSON.parse(saved);if(Date.now()-value.at<30000&&value.to===location.pathname){state=value.state;state.resumed=true}}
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
 const metallic=i===1?['#93574b','#ac6a47','#ce865d','#73392a','#b6744d']:['#a46544','#fde3c4','#d59668','#fffadc','#c18454','#fff8ce'];
 const foil=grad(240,50,1360,820,metallic);
 d.fillStyle=grad(0,0,W,H,[lo,hi,lo]);d.fillRect(0,0,W,H);
 d.save();
 if(rear){d.globalAlpha=.18;d.translate(630,530);d.scale(.82,.82)}
 const centerX=i===0?1270:1190;
 d.translate(centerX,410);
 if(i===2){
  for(let j=0;j<23;j++){
   d.save();d.rotate(j*.143);
   d.beginPath();d.ellipse(56,0,540-j*3,365-j*1.45,.4,0,2*Math.PI);
   d.strokeStyle=grad(-380,-420,310,350,metallic);d.lineWidth=j%6===1?7:1.6;d.stroke();d.restore()
  }
  for(let j=0;j<400;j++){
   let r=248+160*Math.pow(Math.sin(7*j),2);let a=37*j;
   d.fillStyle=foil;d.beginPath();d.arc(Math.cos(a)*r,Math.sin(a)*r,1+j%3,0,7);d.fill()
  }
  const halo=d.createRadialGradient(0,0,0,0,0,304);
  ['#fffcda','#ffedc8','#f1ae67','#b26832','#452615'].forEach((s,j)=>halo.addColorStop(j/4,s));
  d.fillStyle=halo;d.beginPath();d.arc(0,0,241,0,7);d.fill();
  d.fillStyle=grad(-160,-210,190,260,['#644132','#201718','#100d11']);d.beginPath();d.arc(-33,-11,219,0,7);d.fill();
 }else{
  const petals=i===3?['#35000e','#79001c','#db1837','#fd8680','#ab072a','#41000e']:i===1?['#c4998a','#f3cebf','#fffefb','#fff6f0','#f0c4af','#bd968c']:['#611a34','#9b3750','#e8858e','#ffddc4','#bd5f75','#641631'];
  const count=i===0?9:i===1?7:6;
  for(let y=0;y<5;y++){
   for(let j=0;j<count;j++){
    const r=(i===0?662:552)*Math.pow(.715,y),dx=r*(i===0?.4:.32);
    d.save();d.rotate((j/count+.05*y)*Math.PI*2+(i===1?.4:.05));d.scale(dx/170,r/500);
    d.beginPath();d.moveTo(-3,2);
    d.bezierCurveTo(-155,-108,-298,-393,-124,-477);
    d.bezierCurveTo(29,-549,225,-431,143,-246);
    d.bezierCurveTo(104,-144,57,-85,-3,2);d.closePath();
    d.fillStyle=grad(-223,-271,158,-356,petals);d.shadowColor='#2a000943';d.shadowBlur=29;d.shadowOffsetY=13;d.fill();d.shadowColor='transparent';
    d.strokeStyle=grad(-205,-499,87,-10,metallic);d.lineWidth=3;d.stroke();
    d.clip();d.globalAlpha*=i===1?.4:.58;
    for(let z=-52;z<=52;z++){
     d.beginPath();d.moveTo(0,8);d.bezierCurveTo(z*1.5-88,-86,z*4-93,-248,z*5.6,-537);d.lineWidth=z%4===0?1.9:.85;d.stroke()
    }
    d.restore()
   }
  }
  const pearl=d.createRadialGradient(-22,-28,1,0,0,73);
  ['#fff','#f2d4b1','#a65e3b','#fdeccd'].forEach((c,k)=>pearl.addColorStop([0,.45,.87,1][k],c));
  d.fillStyle=pearl;d.beginPath();d.arc(0,0,72,0,7);d.fill()
 }
 d.restore();
 if(!rear){
  d.fillStyle=grad(430,0,899,0,[lo+'ef',lo+'b9',lo+'00']);d.fillRect(0,0,950,H);
  d.fillStyle=grad(0,646,0,900,[lo+'00',lo+'ea']);d.fillRect(0,646,W,260);
 }
 d.strokeStyle=foil;d.lineWidth=2;d.beginPath();d.roundRect(25,25,W-50,H-50,38);d.stroke();
 d.fillStyle=foil;d.fillRect(91,rear?163:591,rear?1318:530,2);
 if(rear)d.fillRect(91,740,1318,2);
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
   say(state.amt?'$'+state.amt:'$',78,454,219,530,702,'S,Georgia,serif');
   say(name,92,693,name.length>16?52:67,545,735,'S,Georgia,serif');
   say('BROOKLYN   /   NYC',92,793,28,700,404);
   d.textAlign='right';d.fillStyle=ink;say(sample,1403,795,26,730,351,'M,Arial','right');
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

const reduced=matchMedia('(prefers-reduced-motion:reduce)').matches;
const srcLogo=document.querySelector('header .signature');
const skip=L('Skip intro','Сразу к оформлению');
const playIcon='<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4L20 12L7 20Z" fill="currentColor"/></svg>';
root.innerHTML='<div class="light"></div><div class="air" aria-hidden="true"></div>'+
'<div class="bar"><div class="word"></div><div class="hair"><i></i></div><div class="tongue"></div><a class="exit" href="./" aria-label="'+L('Back to the studio','Вернуться в студию')+'"><svg width="24" height="24" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.4"><path d="m5 5 14 14M19 5 5 19"/></svg></a></div>'+
'<div class="show"><section class="view">'+
'<button class="scene" type="button"><div class="visual"></div><div class="standin"><img src="'+(ru?'../':'')+'assets/coffret.webp" alt=""><div class="duplex"><canvas class="gx-front" width="1500" height="900"></canvas><canvas class="gx-back" width="1500" height="900"></canvas></div></div></button>'+
'<div class="tools"><button class="gx-flip">'+ic('flip')+'<span></span></button><button class="preview">'+playIcon+L('Play unboxing','Смотреть вручение')+'</button></div></section>'+
'<section class="intro"><div class="tag">'+L('Digital gift card','Подарочный сертификат')+'</div><h1>'+L('Give the gift <em>of time.</em>','Подарите <em>время для себя</em>')+'</h1><p>'+L('Choose the amount and design, then write a few words just for them.','Выберите сумму и дизайн, добавьте имя и несколько тёплых слов.')+'</p>'+
'<button class="begin">'+L('Create a gift','Собрать подарок')+ic('arrow')+'</button><button class="play">'+playIcon+L('Play unboxing','Смотреть вручение')+'</button></section>'+
'<section class="gx-settings"><div class="gx-steps">'+names.map((n,j)=>'<button data-step="'+j+'"><span>0'+(j+1)+'</span>'+n+'</button>').join('')+'</div><div class="gx-body"></div><div class="gx-actions"></div><p role="status" class="gx-status"></p></section></div>'+
'<div class="credits"><small>'+L('Preview only · No payments','Демо без оплаты')+'</small><button class="skip">'+skip+ic('arrow')+'</button><small>Brooklyn &nbsp; / &nbsp; New York</small></div>'+
'<section class="screen"><div class="dedication"></div><div class="ending"><button class="replay">'+ic('reset')+L('Replay','Ещё раз')+'</button><button class="resume">'+L('Back to editor','К оформлению')+ic('arrow')+'</button></div></section>';
$('.word').append(srcLogo.cloneNode(true));
$('.bar').insertBefore(Object.assign(document.createElement('button'),{className:'sound'}),$('.tongue'));
let actx=null,soundOn=false;
function chime(){
 if(!actx)return;
 const start=actx.currentTime;
 for(const [t,n,amp] of [[0,293.66,.037],[.31,440,.039],[.62,554.37,.03],[1,659.26,.034],[1.56,880,.02],[2.36,739.99,.025],[3.49,554,.02],[3.66,880,.017]]){
  const o=actx.createOscillator(),g=actx.createGain();o.frequency.value=n;
  o.connect(g);g.connect(actx.destination);g.gain.value=0;
  g.gain.setValueAtTime(0,start+t);g.gain.linearRampToValueAtTime(amp,start+t+.04);g.gain.exponentialRampToValueAtTime(.0001,start+t+2.2);
  o.start(start+t);o.stop(start+t+2.21)
 }
}
function soundState(){
 const b=$('.sound');
 b.innerHTML='<svg width="23" height="23" viewBox="0 0 24 24" stroke="currentColor" fill="none" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9h4l5-4v14l-5-4H3Z"/><path d="'+(soundOn?'M16 8q4 4 0 8M19 5q7 7 0 14':'M16 10l5 5m-5 0 5-5')+'"/></svg>';
 b.setAttribute('aria-label',L('Sound','Звук'));b.setAttribute('aria-pressed',String(soundOn));
}
soundState();
$('.sound').onclick=()=>{
 try{if(!actx)actx=new(window.AudioContext||window.webkitAudioContext)();soundOn=!soundOn;if(soundOn){actx.resume();chime()}else{actx.close();actx=null};soundState()}catch{$('.sound').hidden=true}
};
if(!(window.AudioContext||window.webkitAudioContext))$('.sound').hidden=true;
$('.tongue').append(document.querySelector('header .langs').cloneNode(true));
const scene=$('.scene'),pane=$('.gx-body'),action=$('.gx-actions');
let engine=null,mode='intro',startStep=0,timeout=[],playing=false;
for(let k=0;k<72;k++){
 const dot=document.createElement('i');
 dot.style.cssText='left:'+Math.random()*100+'%;top:'+Math.random()*100+'%;--r:'+(Math.random()*2.8+1)+'px;animation-delay:-'+Math.random()*12+'s;animation-duration:'+(Math.random()*8+6)+'s';
 $('.air').append(dot);
}
function stage(m){
 root.dataset.stage=mode=m;
 $('.hair i').style.width=(mode==='intro'?0:mode==='movie'?100:(state.step+1)*100/3)+'%';
 window.scrollTo(0,0);
}
function turn(rear){
 back=rear;engine?.flip(rear);
 scene.classList.toggle('rear',rear);
 $('.gx-flip span').textContent=rear?L('Show front','Лицевая сторона'):L('Show message','Показать оборот');
}
function move(open,ms){
 engine?.transition(+open,ms);scene.classList.toggle('open',open)
}
function begin(now=false){
 if(mode==='movie'&&actx){actx.close();actx=null}
 timeout.forEach(clearTimeout);timeout=[];playing=false;$('.burst')?.remove();
 $('.exit').setAttribute('aria-label',L('Back to the studio','Вернуться в студию'));stage('edit');move(true,now?0:1680);
 turn(state.step===1);
 $('.gx-body h2').focus({preventScroll:true});paint()
}
function later(ms,fn){timeout.push(setTimeout(fn,reduced?0:ms))}
function movie(){
 if(playing)return;
 if(soundOn){actx?.close();actx=new(window.AudioContext||window.webkitAudioContext)();actx.resume()}
 timeout.forEach(clearTimeout);timeout=[];playing=true;
 engine?.tilt(0,0);stage('movie');
 if(!reduced){
  const burst=document.createElement('div');burst.className='burst';root.append(burst);
  for(let j=0;j<60;j++){
   const a=j*2.4,r=20+Math.random()*41,dot=document.createElement('i');
   dot.style.cssText='--a:'+Math.round(r*Math.cos(a))+'vmin;--b:'+Math.round(r*Math.sin(a))+'vmin;animation-delay:'+(1.75+Math.random()*.5)+'s';burst.append(dot);
  }
  later(5400,()=>burst.remove());
 }
 root.classList.remove('ended');turn(false);move(false,0);
 $('.exit').setAttribute('aria-label',L('Back to editor','К оформлению'));$('.exit').focus({preventScroll:true});
 $('.dedication').textContent=L('Just for you','Для тебя');
 $('.resume').textContent= L('Back to editor','К оформлению');
 later(1150,()=>{move(true,2260);if(soundOn)chime()});
 later(4660,()=>turn(true));
 later(5750,()=>{root.classList.add('ended');playing=false});
}
$('.begin').onclick=()=>begin();
$('.skip').onclick=()=>begin(true);
$('.play').onclick=$('.preview').onclick=$('.replay').onclick=movie;
$('.resume').onclick=()=>begin(true);
$('.exit').onclick=e=>{if(mode==='movie'){e.preventDefault();begin(true)}};
document.addEventListener('keydown',e=>{if(e.key==='Escape'){if(mode==='movie')begin(true);else if(mode==='edit'){stage('intro');turn(false);move(false,720);$('.begin').focus({preventScroll:true})}else location.href='./'}});
$('.gx-flip').onclick=()=>turn(!back);
let down=null,dragged=false;
scene.onpointerdown=e=>{down=[e.clientX,e.clientY];dragged=false;scene.setPointerCapture(e.pointerId)};
scene.onpointermove=e=>{
 if(reduced)return;
 if(down&&Math.abs(down[0]-e.clientX)>6)dragged=true;
 if(e.pointerType!=='mouse'&&!down)return;
 const r=scene.getBoundingClientRect();
 if(!playing)engine?.tilt((e.clientX-r.x)/r.width-.5,(e.clientY-r.y)/r.height-.5);
};
scene.onpointerleave=scene.onpointerup=scene.onpointercancel=()=>{down=null;engine?.tilt(0,0)};
scene.onclick=e=>{if(dragged&&e.detail)return;if(mode==='intro')begin();else if(!playing)turn(!back)};

function paint(){
 const t=themeList[state.look];
 root.dataset.finish=state.look;
 root.style.setProperty('--tint',t[6]);
 root.style.setProperty('--coat',t[1]);root.style.setProperty('--edgecolor',t[2]);
 if($('.gx-lookname'))$('.gx-lookname').textContent=t[0];
 draw($('.gx-front'),state.look,false);
 draw($('.gx-back'),state.look,true);
 all('[data-look] canvas').forEach(c=>{if(!c.dataset.done){draw(c,+c.parentElement.dataset.look,false,true);c.dataset.done='1'}});
 engine?.update();
 scene.setAttribute('aria-label',mode==='intro'?L('Open gift','Открыть подарок'):currency+' $'+state.amt+' · '+(state.name||recipient)+' · '+L('Flip','Перевернуть'));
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
 state.step=step;stage('edit');
 render();
 pane.querySelector('h2').focus({preventScroll:true});
 if(root.getBoundingClientRect().top<-20)root.scrollIntoView({block:'start'});
}
function render(){
 const j=state.step;root.dataset.edit=j;
 $('.hair i').style.width=(j+1)*100/3+'%';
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
   $('.gx-reset').onclick=()=>{state=first();go(0)};
 }
 if(j===2){
 const preview=document.createElement('button');preview.className='finalPlay';preview.innerHTML=playIcon+L('Play your gift','Смотреть вручение');preview.onclick=movie;pane.prepend(preview);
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
document.querySelectorAll('a[hreflang],a[data-switch]').forEach(a=>a.addEventListener('click',()=>{
 if(a.href.includes('gift.html'))try{sessionStorage.setItem(storeKey,JSON.stringify({state,at:Date.now(),to:new URL(a.href).pathname}))}catch{}
}));
const preset=Number(new URLSearchParams(location.search).get('amount'));
if(state.step===0&&state.amt===150&&preset>0&&preset<=9999&&Number.isInteger(preset))state.amt=preset;
stage('intro');render();
try{
 engine=SenseFilm.cinema($('.visual'),$('.gx-front'),$('.gx-back'),srcLogo.querySelector('path').getAttribute('d'),kind,reduced);
 scene.classList.add('hasModel');
}catch(e){$('.visual').replaceChildren()}
if(preset||state.resumed)begin(true);
Promise.all([document.fonts.load('530 168px S'),document.fonts.load('600 60px M','Для вас')]).then(paint);
})();
