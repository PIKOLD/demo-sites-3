(()=>{
'use strict';
const $=q=>document.querySelector(q),all=q=>Array.from(document.querySelectorAll(q));
if(!$('#panel'))return;
 const watch=new IntersectionObserver(entries=>{entries.forEach(e=>{if(e.target.matches('.builder'))document.body.classList.toggle('making',e.isIntersecting);else document.body.classList.toggle('at-footer',e.isIntersecting)})});watch.observe($('footer'));if($('.builder'))watch.observe($('.builder'));
const panel=$('#panel'),inside=$('#inside'),page=document.body.dataset.page,theme=document.body.dataset.theme;
const options={
 brows:['Brows','Powder shading','Hair strokes','A soft veil of color','Individual lines','Brow sketch'],
 lips:['Lips','Sheer tint','Watercolor','A subtle hint of color','A more visible wash','Personal shade card'],
 eyes:['Eyes','Lash line enhancement','Shaded eyeliner','Definition at the lashes','A diffused edge','Liner fitting']
};
let zone=options[page]?page:(theme==='b'?'lips':'brows'),tone='Rosewood',preference='',bonus='',lead=null,source='Website';
const mark=(el,group)=>all(group).forEach(x=>x.setAttribute('aria-pressed',String(x===el)));
function menu(open){
 $('#nav').classList.toggle('active',open);$('.toggle').textContent=open?'Close':'Menu';$('#nav').inert=false;document.body.classList.toggle('menu-open',open);$('.toggle').setAttribute('aria-expanded',String(open))
}
$('.toggle').onclick=()=>menu(!$('#nav').classList.contains('active'));$('#nav').onclick=()=>menu(false);
document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)});
function show(title,html,kicker='Studio preview'){menu(false);
 inside.innerHTML='<small>'+kicker+' · Demo</small><h2 tabindex="-1">'+title+'</h2>'+html;
 if(!panel.open)panel.showModal();
 $('#inside h2').focus({preventScroll:true});panel.scrollTop=0
}
$('.close').onclick=()=>panel.close();panel.onclick=e=>{if(e.target===panel&&e.clientX<panel.getBoundingClientRect().left)panel.close()};
const pick=(text,attr)=>'<button class="pick" '+attr+'>'+text+'</button>';
const go=(text,attr)=>'<button class="btn" '+attr+'>'+text+'<span>↗</span></button>';
const link=(text,url)=>'<a class="textlink" href="'+url+'">'+text+' ↗</a>';
function switchZone(x){if(options[x]&&x!==zone){zone=x;bonus='';preference=''}}
function quiz(x){
 if(!x)return show('What do you reach for?', ['Brow pencil','Tinted balm','Eyeliner'].map((v,i)=>pick('<img class=optionpic alt src=../assets/sizes/'+Object.keys(options)[i]+'-192.webp>'+v,'data-quiz="'+Object.keys(options)[i]+'"')).join('')+go('I’m not sure','data-undecided'),'Style finder / 01');
 switchZone(x);let o=options[zone];
 show('Which finish feels like you?', '<img alt="Stock photograph of '+zone+'" src="../assets/'+zone+'.webp">'+pick(o[3],'data-match="1"')+pick(o[4],'data-match="2"')+pick('Back to features','data-quiz'),'Style finder / 02')
}
function result(i){
 let o=options[zone];preference=o[i];bonus='';
 show(preference,'<p>Ask to see a healed example of this finish and compare it with '+o[i===1?2:1].toLowerCase()+'.</p><div class="summary">Proposed extra for your first visit<br><b>'+o[5]+'</b></div>'+go('Include this extra','data-offer="'+zone+'"')+link('Read about '+zone,zone+'.html')+pick('Try again','data-quiz'),'Style idea')
}
function plan(){
 remember();
 let select=Object.keys(options).map(x=>'<option value="'+x+'" '+(x===zone?'selected':'')+'>'+options[x][0]+'</option>').join('');
 show('Plan a visit','<div class=way><span>01 &nbsp; Preferences</span><span>02 &nbsp; Preview</span></div><form id="plan"><label>Consultation topic<select id="topic">'+select+'</select></label><div id="extra"></div><label>Preferred time<select id="timing"><option>Weekday morning</option><option>Weekday afternoon</option><option>Weekend</option><option>Flexible</option></select></label><label>Reply by<select id="channel"><option>Email</option><option>Phone</option></select></label><label class="check"><input required type="checkbox">Use a sample contact for this preview</label>'+go('Preview request','type="submit"')+'</form><p>Nothing is sent. These are preferences, not available appointments.</p>','Visit planner');
 const extras=()=>{$('#extra').textContent=[preference,brief(),bonus?'Proposed extra · '+bonus:''].filter(Boolean).join(' / ');$('#extra').hidden=!$('#extra').textContent};
 extras();$('#topic').onchange=e=>{switchZone(e.target.value);extras()};
 $('#plan').onsubmit=e=>{
 e.preventDefault();
 lead={topic:options[zone][0],time:$('#timing').value,via:$('#channel').value,extra:bonus,style:[preference,brief()].filter(Boolean).join(" · "),status:0,origin:source};
 show('Your request','<div class=way><span>01 &nbsp; Preferences</span><span class=wayend>02 &nbsp; Preview</span></div><div class="summary"><b>'+lead.topic+' consultation</b>'+[lead.style,lead.extra,lead.time,lead.via].filter(Boolean).join(' · ')+'</div><p>Preview only. No booking was made. In the live flow the studio would confirm the appointment.</p>'+go('See the studio side','data-inbox')+pick('Save my notes','data-download')+pick('Edit preferences','data-edit'),'Request preview')
 }
}
function inbox(){
 const steps=['New','Assigned','Contacted','Booked','Attended'],next=['Take request','Mark contacted','Mark booked','Mark attended'];
 show('Studio inbox','<div class="summary"><small>Telegram notification · Sample</small><b>Request #SK-01 · '+steps[lead.status]+'</b>Source · '+lead.origin+'</div><div class="summary"><small>Private lead view · Sample</small><b>'+lead.topic+' consultation</b>'+[lead.style,lead.extra,lead.time,lead.via].filter(Boolean).join(' · ')+'</div>'+(lead.status<4?go(next[lead.status],'data-next'): '<p>Sample report · 1 request, 1 booking, 1 attended visit.</p>')+pick('Restart simulation','data-restart')+pick('View activity report','data-report')+'<p>No messages or data leave this page.</p>','Owner workflow')
}
function help(){
 show('Ask the studio','<p>This is a scripted assistant preview. Choose a question to see how it would help.</p>'+pick('Which technique fits my style?','data-quiz')+pick('What will it cost?','data-cost')+pick('Can I buy a gift card?','data-gifts')+pick('What if I have previous work?','data-private')+go('Plan a visit','data-assist'),'AI desk concept')
}
document.addEventListener('click',e=>{
 let b=e.target.closest('button'); if(!b)return;
 let d=b.dataset;
 if('preset'in d){switchZone(page);result(+d.preset)}
 if('plan'in d||'offer'in d||'assist'in d||'undecided'in d){
 switchZone(d.offer||d.plan);if('offer'in d)bonus=options[zone][5];
 if('undecided'in d){preference='Open to other features';bonus=''}
 source='assist'in d?'Assistant':('offer'in d?'First visit offer':'Website');plan()
 }
 if('quiz'in d)quiz(d.quiz);
 if(d.match)result(+d.match);
 if('help'in d)help();
 if('cost'in d)show('A full quote','<p>Prices are awaiting approval. Ask the studio to include tax and any separate touch-up charge in your quote.</p>'+go('Ask for a consultation','data-assist')+pick('Other questions','data-help'));
 if('private'in d)show('Talk to the artist','<p>Previous work calls for a private assessment. Please keep personal photos and health information out of chat.</p>'+go('Request a conversation','data-assist')+pick('Other questions','data-help'));
 if('gifts'in d)show('A gift in their name','<p>Try the card designer with a sample name and message. Live payment and email are disabled.</p>'+link('Design a gift','gift.html')+pick('Other questions','data-help'));
 if('owner'in d){
 if(!lead)lead={topic:options[zone][0],time:'Weekday morning',via:'Email',extra:options[zone][5],style:'',status:0,origin:'Instagram · Sample'};
 inbox()
}
 if('inbox'in d&&lead)inbox();
 if('next'in d&&lead){lead.status=Math.min(4,lead.status+1);inbox()}
 if('report'in d&&lead)show('Activity report','<p>One sample request in this tab. Your visit preferences stay in this tab for this preview.</p><div class="summary"><b>'+lead.origin+'</b>Requests &nbsp; 1<br>Contacted &nbsp; '+Number(lead.status>=2)+'<br>Booked &nbsp; '+Number(lead.status>=3)+'<br>Attended &nbsp; '+Number(lead.status===4)+'</div>'+go('Return to inbox','data-inbox'),'Owner workflow');
 if('restart'in d&&lead){lead.status=0;inbox()}
 if('edit'in d&&lead){switchZone(Object.keys(options).find(z=>options[z][0]===lead.topic));preference=lead.style.split(' · ')[0];bonus=lead.extra;plan();$('#timing').value=lead.time;$('#channel').value=lead.via}
 if(d.zone){switchZone(d.zone);mark(b,'[data-zone]');let o=options[zone];$('.focus').innerHTML='<strong>'+o[0]+'</strong><span>'+o[1]+' or '+o[2].toLowerCase()+'</span><a href="'+zone+'.html">Explore '+zone+' ↗</a>'}
 if('tone'in d){switchZone('lips');mark(b,'[data-tone]');tone=b.getAttribute('aria-label');$('#tone').textContent=tone}
 if('shade'in d){switchZone('lips');preference=tone+' color study';show(tone,'<img src="../assets/swatches.webp" alt="Illustrative pigment swatches"><p>'+({Rosewood:'A muted pink with a brown base.',Terracotta:'A warm red with a hint of clay.',Mulberry:'A deep berry with a cool undertone.'})[tone]+' Use this as a conversation starter. It does not predict your healed color.</p>'+go('Add a shade card to my visit','data-offer="lips"')+link('About lip blush','lips.html'),'Color study')}
});
for(const book of all('.book')){
 const fits=[...book.querySelectorAll('.fit')], tabs=[...book.querySelectorAll('[data-area]')];
 function activate(tab){tabs.forEach(t=>t.setAttribute('aria-pressed',String(t===tab)));fits.forEach(f=>f.hidden=f.dataset.fit!==tab.dataset.area)}
 if(tabs.length){activate(tabs[0]);tabs.forEach(t=>t.onclick=()=>activate(t))}
 fits.forEach(f=>{
  const opts=[...f.querySelectorAll('[data-opt]')],z=f.dataset.fit;
  opts.forEach((o,i)=>o.onclick=()=>{
   opts.forEach(t=>t.setAttribute('aria-pressed',String(t===o)));f.classList.toggle('alternate',i===1);
   f.querySelector('.fit-tools span').textContent='0'+(i+1)+' / 02';
  });
  f.querySelector('[data-savefit]').onclick=()=>{switchZone(z);preference=options[z][f.classList.contains('alternate')?2:1];remember();bonus='';source='Technique guide';plan()}
 })
}
all('[data-notes]').forEach(btn=>btn.onclick=()=>{
 const parent=btn.closest('.questions'),list=[...parent.querySelectorAll('input:checked')].map(el=>el.nextElementSibling.innerText);
 if(!list.length){parent.querySelector('.saved').textContent='Choose a question above.';return}
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['Consultation notes\r\n\r\n'+list.map(x=>'• '+x).join('\r\n')],{type:'text/plain;charset=utf-8'}));a.download='My-consultation.txt';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000);parent.querySelector('.saved').textContent='Your list is ready.'
});


if($('#builder')){
 const card=$('.card'),front=()=>card.classList.remove('turned');
 card.dataset.style=String('abc'.indexOf(theme));$('.flip').onclick=()=>card.classList.toggle('turned');
 all('[data-color]').forEach(b=>b.onclick=()=>{mark(b,'[data-color]');card.dataset.style=b.dataset.color;front()});
 all('[data-amount]').forEach(b=>b.onclick=()=>{mark(b,'[data-amount]');$('#value').textContent=b.textContent;front()});
 $('#recipient').oninput=e=>{$('#to').textContent=e.target.value.trim()||'you';front();$('#to').style.fontSize=$('#to').textContent.length>11?'6cqw':'9cqw'};
 $('#message').oninput=e=>{$('#note').textContent=e.target.value.trim()||'With love';card.classList.add('turned')};
 $('#builder').onsubmit=e=>{e.preventDefault();
 show($('#delivery').selectedIndex?'Print preview':'Email preview','<button class="envelope" aria-label="Open gift preview" aria-pressed="false"><span class="letter"><b id="gname"></b><span id="gnote"></span><b id="gvalue"></b></span><span class="pocket"></span><span class="flap"></span><span class="seal">S</span></button><button class="unseal">Open gift ↓</button><p>Demo only. No purchase, email or redeemable code.</p>'+go('Preview checkout','data-checkout')+pick('Edit my card','data-back'),'Gift card');
 $('#gname').textContent='For '+$('#to').textContent;$('#gnote').textContent=$('#note').textContent;$('#gvalue').textContent=$('#value').textContent+' · '+$('[data-color][aria-pressed=true]').textContent;
 const openGift=()=>{let on=$('.envelope').classList.toggle('opened');$('.envelope').setAttribute('aria-pressed',String(on));$('.unseal').textContent=on?'Close gift ↑':'Open gift ↓'};
 $('.envelope').onclick=openGift;$('.unseal').onclick=openGift;
 $('[data-back]').onclick=()=>panel.close();$('[data-checkout]').onclick=()=>{show('Order preview','<div class="summary">Digital gift card · '+$('#delivery').value+'<b>Total · '+$('#value').textContent+' USD</b></div><p>At launch, a secure checkout would open here. A card would only be issued after verified payment. This preview cannot charge you.</p>'+pick('Return to designer','data-end'),'Checkout');$('[data-end]').onclick=()=>panel.close()}
 }
}

const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
const storeKey='sk.demo.'+theme+'.visit';
function remember(){
 try{sessionStorage.setItem(storeKey,JSON.stringify({zone,preference,bonus}))}catch{}
}
try{
 const v=JSON.parse(sessionStorage.getItem(storeKey));
 if(v&&Object.hasOwn(options,v.zone)&&(!Object.hasOwn(options,page)||page===v.zone)){
  const permitted=[...options[v.zone],'Rosewood color study','Terracotta color study','Mulberry color study','Open to other features',''];
  if(permitted.includes(v.preference)&&(!v.bonus||v.bonus===options[v.zone][5])){zone=v.zone;bonus=v.bonus;preference=v.preference}
 }
}catch{}
const nav=document.querySelector('header');
const dock=$('.dock');
let lastY=0,tick=false;
const hero=$('.cinema');
const sample=$('.teaser .perspective');
const scroll=()=>{
 const y=window.scrollY;tick=false;
 const clash=innerWidth<=760&&[...document.querySelectorAll('main .actions,main article>.btn,main .spinrow,main button[data-notes],main .casegrid,main .listen,main .techniques,main details,main .tabs')].some(el=>{const rect=el.getBoundingClientRect();return rect.height>0&&rect.top<innerHeight-3&&rect.bottom>innerHeight-90});
 const hide=clash||y<Math.min(innerHeight*.72,600)||document.body.classList.contains('at-footer')||!!$('#builder')||panel.open||document.body.classList.contains('menu-open');
 dock.inert=hide; dock.classList.toggle('is-showing',!hide);
 nav.classList.toggle('lifted',y>44);
 if(!reduced){
  if(hero&&y<innerHeight*1.5)hero.style.setProperty('--roll',Math.round(y*.18)+'px');
  if(sample){let rect=sample.parentNode.getBoundingClientRect(); if(rect.top<=innerHeight&&rect.bottom>0){
   let t=(rect.top+rect.height/2-innerHeight*.5)/innerHeight;sample.style.setProperty('--lean',(-13+22*t)+'deg'); sample.style.setProperty('--height',(t*-22)+'%')
  }}
 }
 lastY=y;
};
const request=()=>{if(!tick){tick=true;requestAnimationFrame(scroll)}};
addEventListener('scroll',request,{passive:true});addEventListener('resize',request);
panel.addEventListener('close',request);document.addEventListener('click',request);
new MutationObserver(request).observe(document.body,{attributes:true,attributeFilter:['class']});request();
const bits=all('.sectiontop,.fit-pics,.pair,.guide figure,.motion-product article,.guide article,.gifting article,.process article,.press article,.notes article,.casegrid button,.service,.objectbox,.delivery>div,.rates>div');
if(!reduced){
 const obs=new IntersectionObserver(entries=>{for(let e of entries)if(e.isIntersecting){
 e.target.classList.add('arrived');obs.unobserve(e.target)
 }},{rootMargin:'0px 0px -4% 0px',threshold:0});
 bits.forEach((el,i)=>{el.classList.add('entrance');obs.observe(el)});
}
if($('.toggle')){document.addEventListener('focusin',ev=>{if(document.body.classList.contains('menu-open')&&!nav.contains(ev.target))menu(false)})}
function swipe(element,fn){
 let sx=0,sy=0;element.addEventListener('touchstart',e=>{sx=e.touches[0].clientX;sy=e.touches[0].clientY},{passive:true});
 element.addEventListener('touchend',e=>{const x=e.changedTouches[0].clientX-sx;const y=e.changedTouches[0].clientY-sy;if(Math.abs(x)>45&&Math.abs(x)>Math.abs(y)*1.55)fn(x>0?-1:1)},{passive:true})
}
if(hero){
 const plates=all('.plate'),btns=all('[data-story]');
 let pos=0;
 function activate(i){
  pos=(i+3)%3;plates.forEach((p,j)=>p.classList.toggle('active',j===pos));mark(btns[pos],'[data-story]');hero.dataset.current=pos;
  const s=$('.rail .sketch');if(s)s.hidden=pos!==0;
  const controls=$('.wordstage [data-quiz]');controls.dataset.quiz=['brows','lips','eyes'][pos];controls.firstChild.nodeValue=['Find my brow style','Find my lip color','Find my liner style'][pos];
  $('.wordstage p').textContent=['Filling in your brows each morning? Compare soft shading with fine hair strokes.','Start with the color you wear most. Compare a sheer tint with a watercolor finish.','A line close to the lashes or a softer shadow? Compare two ways to frame your eyes.'][pos];switchZone(['brows','lips','eyes'][pos])
 }
 btns.forEach((el,j)=>el.onclick=()=>activate(j));
 swipe(hero,d=>activate(pos+d));
 let map=$('.tracing');
 if(map){
  const button=$('.sketch');
  const align=()=>{
   const im=plates[0].querySelector('img'),w=im.offsetWidth,h=im.offsetHeight;
   const s=Math.max(w/620,h/413);let a=innerWidth<=760?.63:.5;
   Object.assign(map.style,{width:(620*s)+'px',height:(413*s)+'px',left:((w-620*s)*a)+'px',top:((h-413*s)*.42)+'px'});
  };
  new ResizeObserver(align).observe(plates[0]);align();
  button.onclick=()=>{const yes=hero.classList.toggle('mapped');button.setAttribute('aria-pressed',String(yes));button.firstChild.nodeValue=yes?'Hide brow sketch':'Show brow sketch'}
 }
}
if($('.collage')){
 let buttons=all('[data-zone]');swipe($('.collage'),delta=>{let idx=buttons.findIndex(x=>x.getAttribute('aria-pressed')==='true');buttons[(idx+delta+3)%3].click()})
}
for(let panel of all('.fit'))swipe(panel.querySelector('figure'),d=>panel.querySelector('[data-opt="'+(d>0?1:0)+'"]').click());
const stage=$('.model');
if(stage){
 const inject=()=>{let script=document.createElement('script');script.src='../assets/object.js?v=4';document.head.append(script)};
 const loadModel=()=>{try{const probe=document.createElement('canvas').getContext('webgl2',{failIfMajorPerformanceCaveat:false});if(probe){probe.getExtension('WEBGL_lose_context')?.loseContext();inject()}}catch{}};
 const lazy=new IntersectionObserver(entries=>{if(entries.some(e=>e.isIntersecting)){lazy.disconnect();loadModel()}},{rootMargin:'260px'});lazy.observe(stage);
 const signal=detail=>stage.dispatchEvent(new CustomEvent('modelchange',{detail}));
 stage.querySelector('canvas').addEventListener('webglcontextlost',()=>stage.classList.remove('lit'));const spin=$('[data-spin]');spin.onclick=()=>{signal({turn:true});if(!stage.classList.contains('lit'))stage.classList.toggle('tilted')};
 const cap=$('[data-cap]');
 cap.onclick=()=>{const on=stage.classList.toggle('shut');cap.setAttribute('aria-pressed',on);cap.textContent=on?'Cap off':'Cap on';signal({})};
 const color=['#bf5264','#c86b48','#872746'];
 all('[data-tone]').forEach(el=>el.addEventListener('click',()=>{
  const i=Number(el.dataset.tone);stage.dataset.tone=i;document.body.style.setProperty('--ruby',color[i]);signal({color:color[i],turn:!reduced});if(stage.classList.contains('shut'))cap.click()
 }));
 new MutationObserver(()=>{if(stage.classList.contains('lit'))signal({color:color[Number(stage.dataset.tone)||0]})}).observe(stage,{attributeFilter:['class']});
}
if(sample){sample.onclick=()=>{const on=$('.sample').classList.toggle('flipped');sample.setAttribute('aria-pressed',String(on))}}
if($('.stage .card')){
 const surface=$('.stage .perspective');
 swipe(surface,()=>$('.flip').click());
 if(!reduced){
 surface.addEventListener('pointermove',e=>{if(e.pointerType==='touch')return;const r=surface.getBoundingClientRect();surface.style.transform='perspective(950px) rotateX('+((.5-(e.clientY-r.top)/r.height)*21)+'deg) rotateY('+(((e.clientX-r.left)/r.width-.5)*28)+'deg)'});
 surface.onpointerleave=()=>surface.style.transform=''
 }
}
for(let group of all('.intro article,.guide article'))group.addEventListener('click',e=>{if(e.target.matches('summary'))group.querySelectorAll('details').forEach(el=>{if(el!==e.target.parentElement)el.open=false});request()});



// A drawn reference for the consultation. Never draw over a client photo.
const levels=['Soft','Balanced','Defined'];
const care=()=>{try{sessionStorage.setItem(storeKey+'.finish',JSON.stringify(finish))}catch{}};
const finish={};
try{
 const state=JSON.parse(sessionStorage.getItem(storeKey+'.finish'));
 for(const z of Object.keys(options))if(state&&state[z]&&[1,2].includes(state[z].opt)&&[0,1,2].includes(state[z].level))finish[z]=state[z]
}catch{}
function sketchLayer(el){
 const z=el.dataset.fit,opts=[...el.querySelectorAll('[data-opt]')],scale=el.querySelector('[data-intensity]'),surface=el.querySelector('.diagram'),ctx=surface.getContext('2d'),indicator=el.querySelector('output');
 let variation=0;
 let value=finish[z]?.level??1;
 scale.value=value;
 if(finish[z]?.opt===2)opts[1].click();
 let seed=1;const random=()=>{seed=seed*16807%2147483647;return seed/2147483647};
 function draw(){
 seed=245;
 const a=el.classList.contains('alternate'),v=+scale.value,s=[.52,.76,1][v];
 indicator.textContent=levels[v];
 scale.setAttribute('aria-valuetext',levels[v]);
 ctx.setTransform(2,0,0,2,0,0);ctx.clearRect(0,0,258,86);
 ctx.lineCap='round';ctx.lineJoin='round';
 const line=(p,color,w)=>{ctx.strokeStyle=color;ctx.lineWidth=w;ctx.stroke(new Path2D(p))};
 if(z==='brows'){
  const arch=t=>58-35*Math.sin((.07+t*.90)*Math.PI)-10*t*t+8*Math.sin(t*5.9);
  const spread=t=>(.72+.42*s)*(16+8*Math.sin(t*Math.PI))*(1-Math.pow(t,2.9));
  if(!a){
   for(let h=0;h<5700;h++){
    const x=random(),k=random();ctx.fillStyle='rgba(98,53,29,'+((.09+.31*random())*s*(.3+x))+')';
    ctx.beginPath();ctx.arc(15+x*226,arch(x)+spread(x)*(k-.52)+(random()-.5)*2,.3+random()*.48,0,6.29);ctx.fill()
   }
  }
  for(let j=0;j<(a?119:74);j++){
   const t=(j+random())/(a?119:74),x=14+215*t,bot=arch(t)+spread(t)*(.44-.54*random()),dir=Math.min(27,6+29*t)*(1-.44*t),y=arch(t+dir/250)-spread(t)*(.5-.36*random());
   ctx.beginPath();ctx.strokeStyle='rgba(63,36,22,'+((.3+.56*random())*s)+')';ctx.lineWidth=.25+random()*.8;
   ctx.moveTo(x,bot);ctx.quadraticCurveTo(x+dir*.28,bot-8*(1-t),x+dir,y);ctx.stroke()
  }
 }else if(z==='lips'){
  ctx.translate(0,-2);
  const upper=new Path2D('M40 43C66 39 92 14 109 15Q119 16 129 21Q139 16 149 15C164 14 195 38 218 43Q168 46 141 42Q130 40 117 42Q79 47 40 43Z');
  const lower=new Path2D('M40 44Q82 48 116 45Q129 42 144 45Q180 48 218 44C195 54 180 75 129 75C79 75 62 56 40 44Z');
  let gradient=ctx.createLinearGradient(0,11,0,76);
  const mix=a?1:.68;
  for(let [p,c] of [[0,.54],[.35,.95],[.48,1],[.78,.67],[1,.76]])gradient.addColorStop(p,'rgba(164,49,63,'+c*mix*s+')');
  for(const f of [upper,lower]){
   ctx.fillStyle=gradient;ctx.fill(f);ctx.save();ctx.clip(f);ctx.fillStyle='#fffaf035';
   for(let i=0;i<1000;i++)ctx.fillRect(44+random()*170,14+random()*65,.55,.55);ctx.restore()
  }
  line('M42 43 Q82 47 116 44 Q128 40 142 44 Q178 47 216 43','#80333e97',1.1)
 }else{
  line('M42 54 Q106 -13 196 36 Q152 88 66 58','#713d2e8f',.9);
  line('M45 43 Q104 -19 195 27','#a865484f',1.2);
  const eye=new Path2D('M43 54 Q104 -13 197 36 Q154 87 43 54');
  ctx.save();ctx.clip(eye);ctx.fillStyle='#a37853';ctx.beginPath();ctx.arc(125,37,23,0,6.29);ctx.fill();ctx.fillStyle='#30271f';ctx.beginPath();ctx.arc(125,37,11,0,6.29);ctx.fill();ctx.fillStyle='#fff8ef';ctx.beginPath();ctx.arc(131,31,4,0,6.29);ctx.fill();ctx.restore();
  for(let i=0;i<16;i++){let x=78+7.35*i,y=21+.00297*Math.pow(x-119,2);line('M'+x+' '+y+' q6 -1 '+(3+i*.79)+' '+(-4-i*.45),'#42241a85',.8)}
  ctx.fillStyle='#2d211d';ctx.globalAlpha=.65+s*.35;
  const wing=a?14+13*s:0,w=a?3+6*s:1+2*s;
  const p=new Path2D('M42 54Q107 -13 197 36 L'+(197+wing)+' '+(36-wing*.73)+' Q191 '+(37-w*1.4)+' 171 '+(25-w*.6)+' Q99 '+(-6-w)+' 42 54Z');
  if(a){ctx.shadowBlur=5;ctx.shadowColor='#85543b9f'}
  ctx.fill(p);ctx.shadowBlur=0;ctx.globalAlpha=1;
  line('M42 54 Q107 -13 197 36','#31241d',1+s)
 }
 ctx.setTransform(1,0,0,1,0,0);
 }
 opts.forEach(o=>o.addEventListener('click',()=>{variation++;draw()}));
 scale.addEventListener('input',draw);
 el.querySelector('[data-savefit]').addEventListener('click',()=>{
 const sel=el.classList.contains('alternate')?2:1;
 finish[z]={opt:sel,level:+scale.value};care();
 },{capture:true});
 draw()
}
all('[data-fit]').forEach(sketchLayer);
function brief(){
 const f=finish[zone];return f&&preference===options[zone][f.opt]?levels[f.level]+' finish':''
}
function keepNotes(){
 const message=['Shakhida K.  /  My consultation notes','',lead.topic+' consultation',lead.style,lead.extra,lead.time,'','Questions','• Can I see healed results?','• What is the full price, including any touch-up?','• Can we try the shape first?','','Design preview. No appointment was booked.'].filter(v=>v!==undefined).join('\r\n');
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([message],{type:'text/plain;charset=utf-8'}));a.download='My-style-notes.txt';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000);
}
document.addEventListener('click',e=>{const save=e.target.closest('[data-download]');if(save&&lead){keepNotes();save.textContent='Your notes are ready'}});


})();