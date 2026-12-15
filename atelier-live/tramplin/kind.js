'use strict';
const pick=s=>document.querySelector(s),group=s=>Array.from(document.querySelectorAll(s));
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const hero=pick('.figure'),jump=()=>{
 if(reduced.matches){hero.animate([{opacity:.62},{opacity:1}],{duration:180});return}
 if(hero.classList.contains('live'))hero.dispatchEvent(new Event('jump'));
 else hero.animate([{transform:'translateY(0)'},{transform:'translateY(8px)'},{transform:'translateY(-26px)'},{transform:'translateY(0)'}],{duration:690,easing:'ease-in-out'})
};
hero.onclick=pick('#jump').onclick=jump;
const entry=pick('#donate'),confirmPanel=pick('#verify'),amount=pick('#custom'),warn=pick('#warning'),list=group('[data-sum]');
let choice='500';
function checkButtons(buttons,active){for(const b of buttons)b.setAttribute('aria-pressed',String(b===active))}
function resetWarn(){warn.hidden=true;amount.removeAttribute('aria-invalid')}
list.forEach(b=>b.onclick=()=>{
 choice=b.dataset.sum;amount.value='';checkButtons(list,b);resetWarn();jump()
});
amount.oninput=()=>{choice='';resetWarn();checkButtons(list,null)};
entry.onsubmit=e=>{
 e.preventDefault();
 const str=(choice||amount.value).trim().replace(/[\s\u00a0]/g,'').replace(',','.');
 const value=Number(str);
 if(!/^\d+(\.\d{1,2})?$/.test(str)||value<.01||!Number.isFinite(value)){
  amount.setAttribute('aria-invalid','true');warn.textContent='Введите положительную сумму в рублях, например 250 или 250,50.';warn.hidden=false;amount.focus();return
 }
 resetWarn();
 pick('output').textContent=new Intl.NumberFormat('ru-RU',{maximumFractionDigits:2}).format(value)+' ₽';
 entry.hidden=true;confirmPanel.hidden=false;
 confirmPanel.focus({preventScroll:true});
 jump();
 if(confirmPanel.getBoundingClientRect().top<10)pick('#amount').scrollIntoView({block:'center'})
};
pick('#edit').onclick=()=>{
 entry.hidden=false;confirmPanel.hidden=true;
 (choice?pick('[data-sum][aria-pressed="true"]'):amount).focus({preventScroll:true})
};
const colors=group('[data-color]'),phrases=group('.phrases button'),field=pick('#wish'),image=pick('.figure img'),card=pick('.postcard canvas'),logo=pick('.brand img'),ctx=card.getContext('2d'),download=pick('#download');
let color=colors[0].dataset.color;
const measure=s=>ctx.measureText(s).width;
function linesFor(text,px){
 ctx.font='850 '+px+'px Sunny, Arial, sans-serif';
 const lines=[];let row='';
 for(const word of text.split(/\s+/)){
  let next=row?row+' '+word:word;
  if(measure(next)>1030&&row){lines.push(row);next=word}
  row=next
 }
 lines.push(row);return lines
}
function sparkle(x,y,r,fill){
 ctx.save();ctx.translate(x,y);ctx.rotate(.23);ctx.beginPath();
 for(let i=0;i<8;i++){
  const m=i%2?r*.34:r;
  ctx.lineTo(Math.cos(i*Math.PI/4)*m,Math.sin(i*Math.PI/4)*m)
 }ctx.closePath();ctx.fillStyle=fill;ctx.fill();ctx.restore()
}
function render(){
 const phrase=field.value.trim().replace(/\s+/g,' '),str=phrase||'Я рядом!';
 pick('#counter').textContent=field.value.length+' / 46';
 checkButtons(phrases,phrases.find(b=>b.textContent.replaceAll('\u00a0',' ')===phrase));download.disabled=!phrase;
 pick('#tip').textContent=phrase?'':'Добавьте слова поддержки или выберите фразу.';
 ctx.fillStyle=color;ctx.fillRect(0,0,1200,1440);
 ctx.save();ctx.strokeStyle='#fff9ea';ctx.lineWidth=7;ctx.lineCap='round';ctx.setLineDash([4,22]);
 ctx.beginPath();ctx.moveTo(-33,590);ctx.bezierCurveTo(470,360,-5,1215,423,1190);ctx.bezierCurveTo(1240,1180,832,428,1260,774);ctx.stroke();ctx.restore();
 ctx.fillStyle='#102459';ctx.textAlign='center';ctx.textBaseline='middle';
 let px=160,lines=linesFor(str,px);
 while(px>24&&(lines.length>3||lines.length*px>358||lines.some(s=>measure(s)>1030))){px-=3;lines=linesFor(str,px)}
 lines.forEach((line,i)=>ctx.fillText(line,600,222+(i-(lines.length-1)/2)*px*1.04,1040));
 sparkle(98,410,38,'#fffaf1');sparkle(1020,1130,54,'#fffaf1');sparkle(102,916,32,'#ff634b');
 if(image.complete&&image.naturalWidth)ctx.drawImage(image,196,307,808,997);
 ctx.fillStyle='#102459';ctx.font='820 48px Sunny, Arial, sans-serif';
 if(logo.complete&&logo.naturalWidth)ctx.drawImage(logo,445,1305,62,62);
 ctx.fillText('Трамплин',638,1339);card.setAttribute('aria-label','Открытка с надписью «'+str+'»')
}
field.oninput=render;
phrases.forEach(b=>b.onclick=()=>{field.value=b.textContent;render()});
colors.forEach(b=>{
 b.style.backgroundColor=b.dataset.color;
 b.onclick=()=>{color=b.dataset.color;checkButtons(colors,b);render()}
});
render();image.addEventListener('load',render);logo.addEventListener('load',render);
document.fonts.ready.then(render);
download.onclick=async()=>{
 await document.fonts.ready;
 try{
  await image.decode();render();
  card.toBlob(blob=>{
   if(!blob){pick('#tip').textContent='Сохраните изображение через меню браузера.';return}
   const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='Открытка Трамплин.png';a.click();setTimeout(()=>URL.revokeObjectURL(url),3000)
  },'image/png')
 }catch{pick('#tip').textContent='Не удалось открыть иллюстрацию. Обновите страницу.'}
};

const tabs=group('[data-way]'),sheets=group('[data-sheet]'),prev=pick('#previous'),next=pick('#forward');
let step=0;
function viewStep(i,keepVisible=false){
 step=i;
 tabs.forEach((tab,n)=>tab.setAttribute('aria-pressed',String(n===i)));
 sheets.forEach((sheet,n)=>sheet.hidden=n!==i);
 pick('#currentStep').textContent='Шаг '+(step+1)+' из 4';prev.disabled=step===0;
 next.innerHTML=step===3?'К началу <span>↺</span>':'Дальше <span>→</span>';
 if(keepVisible&&pick('.notebook').getBoundingClientRect().top<8)pick('.notebook').scrollIntoView({block:'start'})
}
prev.onclick=()=>viewStep(Math.max(0,step-1),true);
next.onclick=()=>viewStep((step+1)%4,true);
tabs.forEach((tab,i)=>tab.onclick=()=>viewStep(i));
function showChosen(){
 const raw=(choice||amount.value).trim().replace(/[\s\u00a0]/g,'').replace(',','.');
 pick('#planSum').textContent=/^\d+(\.\d{1,2})?$/.test(raw)&&Number(raw)>.009?new Intl.NumberFormat('ru-RU',{maximumFractionDigits:2}).format(+raw)+' ₽':'Не выбрана';
}
list.forEach(b=>b.addEventListener('click',showChosen));
amount.addEventListener('input',showChosen);
pick('#changeSum').onclick=()=>{if(!confirmPanel.hidden)pick('#edit').click()};
pick('[data-ask]').onclick=()=>viewStep(1);
pick('[data-review]').onclick=()=>viewStep(1);
pick('#askCopy').onclick=async ev=>{
 const b=ev.currentTarget,el=pick('#askText');
 try{await navigator.clipboard.writeText(el.textContent);b.textContent='Вопросы скопированы'}
 catch{const range=document.createRange();range.selectNodeContents(el);window.getSelection().removeAllRanges();window.getSelection().addRange(range);b.textContent='Текст выделен для копирования'}
 setTimeout(()=>b.textContent='Скопировать вопросы',2600)
};
const messages=[
 ['Я рядом!','Верю в тебя!','Ты справишься!'],
 ['Спасибо, что ты есть!','Ценю твою поддержку','Ты делаешь мой день теплее'],
 ['Обнимаю тебя','Хочешь, поговорим?','Можно просто побыть рядом'],
 ['Я горжусь тобой!','Пусть всё получится!','Радуюсь вместе с тобой!']
];
pick('#mood').onchange=ev=>{
 const keep=field.value.trim()&&!phrases.some(b=>b.textContent.replaceAll('\u00a0',' ')===field.value.trim().replaceAll('\u00a0',' '));
 phrases.forEach((b,i)=>b.textContent=messages[ev.target.selectedIndex][i]);
 if(!keep)field.value=phrases[0].textContent;
 render()
};
group('.faqs details').forEach(d=>d.addEventListener('toggle',()=>{
 if(!d.open)return;
 group('.faqs details').forEach(a=>{if(a!==d)a.open=false});
 if(d.getBoundingClientRect().top<0)d.scrollIntoView({block:'start'})
}));
