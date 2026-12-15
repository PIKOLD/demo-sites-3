(() => {
'use strict';
const root = document.querySelector('#giftStudio');
if (!root) return;
const ru = document.documentElement.lang.startsWith('ru');
const t = (en,rus) => ru ? rus : en;
const themes = [
  { label:t('Cherry','Вишня'), primary:'#6d1830', light:'#ab385d', dark:'#451226', type:'#fff6ec', foil:'#f0cd96', env:'#e3b6ad', crease:'#bb8079', paper:'#fbdfcf' },
  { label:t('Pearl','Жемчуг'), primary:'#e3d6c8', light:'#fff9f0', dark:'#ceb6a2', type:'#432523', foil:'#865233', env:'#885061', crease:'#572338', paper:'#b57684' },
  { label:t('Onyx','Оникс'), primary:'#25232d', light:'#45424e', dark:'#12121a', type:'#fff8e8', foil:'#eac998', env:'#cbb99e', crease:'#927963', paper:'#f0e1c5' }
];
const icon = d => '<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-linecap="round" stroke-width="1.6"><path d="'+d+'"/></svg>';
const boxIcon = icon('M3 12h18V7H3ZM5 12v9h14v-9M12 21V7C11 1 5 1 6 5Q6 7 12 7C13 1 19 1 18 5Q18 7 12 7');
const flipIcon = icon('M3 8a9 9 0 0 1 16-1l2 3m0-6v6h-6m6 6A9 9 0 0 1 5 17l-2-3m0 6v-6h6');
const arrow = icon('M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5');
const title = t('Gift card','Подарочный сертификат');
const stamp = t('PREVIEW ONLY · NO CASH VALUE','ОБРАЗЕЦ · НЕ ДЛЯ ОПЛАТЫ');
const defaults = t('A little time just for you.','Пусть это будет время только для тебя.');
const qs = s => root.querySelector(s);
const items = s => Array.from(root.querySelectorAll(s));
const wrapText = t('Wrap the gift','Упаковать в конверт');
const openText = t('Open envelope','Открыть конверт');
const nameLabel = t('Recipient','Кому');
const cardLabel = t('Turn card over','Перевернуть карту');
root.innerHTML = `
<section class="sg-inner">
  <div class="sg-heading">
    <div class="sg-kicker">Sense of Beauty <span>/</span> NYC</div>
    <h1>${title}</h1>
    <p>${t('A design preview. No payment, delivery or redemption.','Демо оформления. Покупка, отправка и оплата услуг недоступны.')}</p>
  </div>
  <div class="sg-view">
    <button type="button" class="sg-scene" aria-label="${cardLabel}">
      <span class="sg-env" aria-hidden="true">
        <span class="sg-base"></span>
        <span class="sg-lid"></span>
        <span class="sg-folds"><span></span><span></span><span></span></span>
        <span class="sg-seal"><span>S<i>B</i></span></span>
        <span class="sg-position"><span class="sg-rotate">
          <canvas width="1500" height="912" class="sg-face"></canvas>
          <canvas width="1500" height="912" class="sg-face sg-back"></canvas>
        </span></span>
      </span>
    </button>
    <div class="sg-tools">
      <button type="button" class="sg-flip">${flipIcon}<span>${cardLabel}</span></button>
      <button type="button" class="sg-save">${arrow}<span>${t('Save PNG','Скачать PNG')}</span></button>
    </div>
    <span class="sg-status" role="status"></span>
  </div>
  <div class="sg-editor">
    <fieldset class="sg-design"><legend>${t('Card design','Оформление')}</legend>
    <div class="sg-options">${themes.map((th,i)=>`<button type="button" aria-pressed="${i===0}" style="--sg-c:${th.primary}">${th.label}</button>`).join('')}</div></fieldset>
    <fieldset class="sg-amount"><legend>${t('Gift amount','Номинал')} <small>USD</small></legend>
    <div class="sg-options">${[100,150,250,500].map(n=>`<button type="button" aria-pressed="${n===150}">$${n}</button>`).join('')}</div></fieldset>
    <label>${nameLabel}<input class="sg-name" type="text" maxlength="28" autocomplete="off" placeholder="${t('Recipient’s name','Имя получателя')}"></label>
    <label>${t('Message on the back','Пожелание на обороте')}<textarea class="sg-text" rows="2" maxlength="140" autocomplete="off" placeholder="${defaults}"></textarea></label>
    <button type="button" class="sg-pack">${boxIcon}<span>${wrapText}</span></button>
    <p class="sg-note">${t('Your message stays on this device. The PNG is a sample, not a valid gift card.','Текст останется на вашем устройстве. PNG содержит образец без права на получение услуг.')}</p>
  </div>
</section>`;
const scene=qs('.sg-scene'), card=qs('.sg-rotate'), intro=qs('.sg-name'), msg=qs('.sg-text'), pack=qs('.sg-pack');
const canvases=items('canvas');
const status=qs('.sg-status');
let theme=themes[0], amount='$150', packed=false, side=0, queued=false, exporting=false;
const paper=document.createElement('canvas');
paper.width=paper.height=240;
const texture=paper.getContext('2d');
const grain=texture.createImageData(240,240);
for(let i=0;i<grain.data.length;i+=4){
  const grey=Math.random()>0.5 ? 255:0;
  grain.data[i]=grain.data[i+1]=grain.data[i+2]=grey;
  grain.data[i+3]=Math.random()*14;
}
texture.putImageData(grain,0,0);
function printed(c, back) {
  const g=c.getContext('2d');
  g.setTransform(1.5,0,0,1.5,0,0);
  function grad(x,y,u,v,colors){
    const p=g.createLinearGradient(x,y,u,v);
    colors.forEach((col,i)=>p.addColorStop(i/(colors.length-1),col));
    return p;
  }
  const isLight=theme===themes[1];
  const gold=grad(60,0,945,610,isLight?['#976137','#6f3a1d','#b78748','#6e3c2d','#ad7b41']:['#e3ab69','#fff7c9','#be8947','#fff3cb','#e9b976','#fffbdc']);
  function label(str,x,y,font,color,align='left',max=850,spacing=0) {
    g.save();
    g.font=font;
    g.letterSpacing=spacing+'px';
    g.textAlign=align;
    g.fillStyle=color;
    g.fillText(str,x,y,max);
    g.restore();
  }
  g.fillStyle=grad(10,30,970,560,[theme.light,theme.primary,theme.dark,theme.primary]);
  g.fillRect(0,0,1000,608);
  g.fillStyle=g.createPattern(paper,'repeat');
  g.fillRect(0,0,1000,608);
  // Fine engraved, overlapping petal lines.
  g.save();
  g.translate(back?1045:871,back?145:141);
  g.rotate(-0.48);
  g.globalAlpha=back?.3:.81;
  g.strokeStyle=grad(-255,-120,280,250,['#99623b',isLight?'#b99563':'#fff1c1','#b27b43',isLight?'#895938':'#fff6d5','#c68f4d']);
  g.lineWidth=.95;
  for(let j=0;j<8;j++){
    g.rotate(Math.PI/4);
    for(let i=0;i<17;i++){
      const r=302-i*7, s=i*1.7;
      g.beginPath();
      g.moveTo(0,0);
      g.bezierCurveTo(-93+s,-r*.39,-97+s,-r*.82,0,-r);
      g.bezierCurveTo(54+s,-r*.84,132-s,-r*.25,0,0);
      g.stroke();
    }
  }
  for(let i=1;i<=6;i++){g.beginPath();g.arc(0,0,5+i*3,0,2*Math.PI);g.stroke();}
  g.restore();
  g.strokeStyle=gold;
  g.lineWidth=1.4;
  g.strokeRect(23,23,954,562);
  g.lineWidth=.6;
  g.strokeRect(30,30,940,548);
  const name=intro.value.trim();
  if(!back){
    label('SENSE OF BEAUTY  /  NYC',69,94,'650 19px M, sans-serif',gold,'left',560,4.6);
    label(t('Gift Card','Подарочный'),66,242,'550 98px S, Georgia, serif',theme.type,'left',554);
    label(t('Brooklyn','сертификат'),67,321,'italic 530 87px S, Georgia, serif',gold,'left',550);
    label(amount,62,489,'500 131px S, Georgia, serif',theme.type,'left',344);
    if (name) {
      label(nameLabel.toUpperCase(),929,422,'650 17px M, sans-serif',gold,'right',370,3.1);
      label(name,930,487,'italic 560 66px S, Georgia, serif',theme.type,'right',487);
    }
  } else {
    label(name || t('Just for you','Для тебя'),70,136,'italic 550 78px S, Georgia, serif',gold,'left',695);
    const text=(msg.value.trim() || defaults).replace(/\s+/g,' ');
    const lines=[];
    g.font='520 44px S, Georgia, serif';
    let line='';
    for(const word of text.split(' ')){
      if (g.measureText((line+' '+word).trim()).width>812 && line){lines.push(line);line=''}
      for (const ch of (line?' ':'')+word) {
        if(g.measureText(line+ch).width>812){lines.push(line);line=''}
        line+=ch;
      }
    }
    if(line)lines.push(line);
    const gap=Math.min(55,247/Math.max(1,lines.length-1));
    lines.forEach((s,i)=>label(s.trim(),70,214+i*gap,'520 '+Math.min(44,gap*.93)+'px S, Georgia, serif',theme.type,'left',820));
    label('Sense of Beauty NYC',930,510,'italic 540 36px S, Georgia, serif',gold,'right',420);
  }
  label(stamp,70,552,'700 18px M, sans-serif',theme.type,'left',835,2.6);
}
function draw(){
  queued=false;
  canvases.forEach((c,i)=>printed(c,i===1));
}
function repaint(){if(!queued){queued=true;requestAnimationFrame(draw)}}
function themeSet(th){
  theme=th;
  for(const prop of ['env','crease','paper'])scene.style.setProperty('--sg-'+prop,theme[prop]);
  repaint();
}
function turn(n){
  side=n;
  card.style.transform='rotateY('+(180*n)+'deg)';
  status.textContent=n===0?t('Front','Лицевая сторона'):t('Back','Оборотная сторона');
}
function wrap(on){
  if(on===packed)return;
  packed=on;
  const lab=on?openText:wrapText;
  scene.classList.toggle('sg-closed',on);
  scene.classList.toggle('sg-unfold',!on);
  scene.setAttribute('aria-label',on?openText:cardLabel);
  pack.querySelector('span').textContent=lab;
  qs('.sg-flip span').textContent=on?openText:cardLabel;
  status.textContent=on?t('Envelope sealed','Конверт запечатан'):t('Envelope open','Конверт открыт');
}
function preview(n){
  wrap(false);
  turn(n);
}
function selectAll(css,fn){
  const buttons=items(css+' button');
  buttons.forEach((button,i)=>button.onclick=()=>{
    buttons.forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
    fn(button,i);
    preview(0);
  });
}
selectAll('.sg-design',(_,i)=>themeSet(themes[i]));
selectAll('.sg-amount',b=>{amount=b.textContent;repaint()});
for(const [i,input] of [intro,msg].entries()){
  input.onfocus=()=>preview(i);
  input.oninput=()=>{if(packed||side!==i)preview(i);repaint()};
}
pack.onclick=()=>{
  wrap(!packed);
  const view=scene.getBoundingClientRect();
  if(view.top<0||view.bottom>innerHeight) scene.scrollIntoView({block:'center',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
};
function flip(){if(packed)wrap(false);else turn(1-side)}
qs('.sg-flip').onclick=flip;
let touch=null,ignoreClick=false;
scene.onpointerdown=e=>{
  if(packed||!e.isPrimary||e.button!==0)return;
  touch={id:e.pointerId,x:e.clientX};
  ignoreClick=false;
  scene.setPointerCapture(e.pointerId);
};
scene.onpointermove=e=>{
  if(!touch||touch.id!==e.pointerId)return;
  const dx=e.clientX-touch.x;
  if(Math.abs(dx)<7 && !ignoreClick)return;
  ignoreClick=true;
  card.style.transition='none';
  const delta=Math.max(-1,Math.min(1,dx/(scene.clientWidth*.56)));
  card.style.transform='rotateY('+(180*side+delta*152)+'deg)';
};
function lift(e){
  if(!touch||touch.id!==e.pointerId)return;
  card.style.transition='';
  const dx=e.clientX-touch.x;
  touch=null;
  if(!ignoreClick)return;
  if(e.type==='pointerup' && Math.abs(dx)>scene.clientWidth*.12){
    const end=side*180+Math.sign(dx)*180;
    side=1-side;
    card.style.transform='rotateY('+end+'deg)';
    status.textContent=side?t('Back','Оборотная сторона'):t('Front','Лицевая сторона');
    if(end!==side*180){
      card.ontransitionend=()=>{
        card.ontransitionend=null;
        card.style.transition='none';
        card.style.transform='rotateY('+(180*side)+'deg)';
        void card.offsetWidth;
        card.style.transition='';
      };
    }
  } else turn(side);
  setTimeout(()=>{ignoreClick=false},350);
}
scene.onpointerup=scene.onpointercancel=lift;
scene.onclick=e=>{if(!ignoreClick||e.detail===0)flip()};
qs('.sg-save').onclick=async()=>{
  if(exporting)return;
  exporting=true;
  try {
    await document.fonts.ready;
    draw();
    const out=document.createElement('canvas');
    out.width=1640;out.height=2028;
    const c=out.getContext('2d');
    c.fillStyle='#f7f5f2'; c.fillRect(0,0,out.width,out.height);
    c.drawImage(canvases[0],70,68);
    c.drawImage(canvases[1],70,1048);
    const blob=await new Promise(resolve=>out.toBlob(resolve,'image/png'));
    if(!blob)throw new Error('PNG');
    const url=URL.createObjectURL(blob), a=document.createElement('a');
    a.href=url;a.download='Sense-of-Beauty-sample.png';
    root.append(a);a.click();a.remove();
    setTimeout(()=>URL.revokeObjectURL(url),60000);
  }catch{
    status.textContent=t('Unable to save. Please retry in your browser.','Не удалось сохранить. Повторите в браузере.');
  }finally{exporting=false}
};
themeSet(theme);
Promise.all(['520 44px S','italic 550 68px S','650 19px M'].map(f=>document.fonts.load(f,'Gift Сертификат'))).then(repaint).catch(repaint);
})();
