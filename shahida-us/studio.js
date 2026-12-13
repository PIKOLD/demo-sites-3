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
 $('#nav').classList.toggle('active',open);$('.toggle').textContent=open?'Close':'Menu';$('.toggle').setAttribute('aria-expanded',String(open))
}
$('.toggle').onclick=()=>menu(!$('#nav').classList.contains('active'));$('#nav').onclick=()=>menu(false);
document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)});
function show(title,html,kicker='Studio preview'){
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
 if(!x)return show('What do you reach for?', ['Brow pencil','Tinted balm','Eyeliner'].map((v,i)=>pick(v,'data-quiz="'+Object.keys(options)[i]+'"')).join('')+go('I’m not sure','data-undecided'),'Style finder / 01');
 switchZone(x);let o=options[zone];
 show('Which finish feels like you?', '<img alt="Stock photograph of '+zone+'" src="../assets/'+zone+'.webp">'+pick(o[3],'data-match="1"')+pick(o[4],'data-match="2"')+pick('Back to features','data-quiz'),'Style finder / 02')
}
function result(i){
 let o=options[zone];preference=o[i];bonus='';
 show(preference,'<p>Ask to see a healed example of this finish and compare it with '+o[i===1?2:1].toLowerCase()+'.</p><div class="summary">Proposed extra for your first visit<br><b>'+o[5]+'</b></div>'+go('Include this extra','data-offer="'+zone+'"')+link('Read about '+zone,zone+'.html')+pick('Try again','data-quiz'),'Style idea')
}
function plan(){
 let select=Object.keys(options).map(x=>'<option value="'+x+'" '+(x===zone?'selected':'')+'>'+options[x][0]+'</option>').join('');
 show('Plan a visit','<form id="plan"><label>Consultation topic<select id="topic">'+select+'</select></label><div id="extra"></div><label>Preferred time<select id="timing"><option>Weekday morning</option><option>Weekday afternoon</option><option>Weekend</option><option>Flexible</option></select></label><label>Reply by<select id="channel"><option>Email</option><option>Phone</option></select></label><label class="check"><input required type="checkbox">Use a sample contact for this preview</label>'+go('Preview request','type="submit"')+'</form><p>Nothing is sent. These are preferences, not available appointments.</p>','Visit planner');
 const extras=()=>{$('#extra').textContent=[preference,bonus?'Proposed extra · '+bonus:''].filter(Boolean).join(' / ');$('#extra').hidden=!$('#extra').textContent};
 extras();$('#topic').onchange=e=>{switchZone(e.target.value);extras()};
 $('#plan').onsubmit=e=>{
 e.preventDefault();
 lead={topic:options[zone][0],time:$('#timing').value,via:$('#channel').value,extra:bonus,style:preference,status:0,origin:source};
 show('Your request','<div class="summary"><b>'+lead.topic+' consultation</b>'+[lead.style,lead.extra,lead.time,lead.via].filter(Boolean).join(' · ')+'</div><p>Preview only. No booking was made. In the live flow the studio would confirm the appointment.</p>'+go('See the studio side','data-inbox')+pick('Edit preferences','data-edit'),'Request preview')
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
 if('report'in d&&lead)show('Activity report','<p>One sample request in this tab. Nothing is stored after you leave the page.</p><div class="summary"><b>'+lead.origin+'</b>Requests &nbsp; 1<br>Contacted &nbsp; '+Number(lead.status>=2)+'<br>Booked &nbsp; '+Number(lead.status>=3)+'<br>Attended &nbsp; '+Number(lead.status===4)+'</div>'+go('Return to inbox','data-inbox'),'Owner workflow');
 if('restart'in d&&lead){lead.status=0;inbox()}
 if('edit'in d&&lead){plan();$('#timing').value=lead.time;$('#channel').value=lead.via}
 if(d.zone){switchZone(d.zone);mark(b,'[data-zone]');let o=options[zone];$('.focus').innerHTML='<strong>'+o[0]+'</strong><span>'+o[1]+' or '+o[2].toLowerCase()+'</span><a href="'+zone+'.html">Explore '+zone+' ↗</a>'}
 if('tone'in d){mark(b,'[data-tone]');tone=b.getAttribute('aria-label');$('#tone').textContent=tone}
 if('shade'in d){preference=tone+' color study';show(tone,'<img src="../assets/swatches.webp" alt="Illustrative pigment swatches"><p>'+({Rosewood:'A muted pink with a brown base.',Terracotta:'A warm red with a hint of clay.',Mulberry:'A deep berry with a cool undertone.'})[tone]+' Use this as a conversation starter. It does not predict your healed color.</p>'+go('Add a shade card to my visit','data-offer="lips"')+link('About lip blush','lips.html'),'Color study')}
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
  f.querySelector('[data-savefit]').onclick=()=>{switchZone(z);preference=options[z][f.classList.contains('alternate')?2:1];bonus='';source='Technique guide';plan()}
 })
}
all('[data-notes]').forEach(btn=>btn.onclick=()=>{
 const parent=btn.closest('.questions'),list=[...parent.querySelectorAll('input:checked')].map(el=>el.nextElementSibling.innerText);
 if(!list.length){parent.querySelector('.saved').textContent='Choose a question above.';return}
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['Consultation notes\r\n\r\n'+list.map(x=>'• '+x).join('\r\n')],{type:'text/plain;charset=utf-8'}));a.download='My-consultation.txt';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000);parent.querySelector('.saved').textContent='Your list is ready.'
});


if($('.sketch')){
 const frame=$('.portrait div'),art=$('.mapping');
 const align=()=>{let w=frame.clientWidth,h=frame.clientHeight,s=Math.max(w/620,h/413);Object.assign(art.style,{width:(620*s)+'px',height:(413*s)+'px',left:((w-620*s)*(matchMedia('(max-width:700px)').matches?.63:.61))+'px',top:((h-413*s)*.5)+'px'})};
 new ResizeObserver(align).observe(frame);align();
 $('.sketch').onclick=e=>{let on=frame.classList.toggle('mapped');e.target.setAttribute('aria-pressed',String(on));e.target.textContent=on?'−   Hide brow sketch':'＋   Show brow sketch'}
}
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
})();
(()=>{
const help=document.querySelector('.help');if(!help)return;
const controls=[...document.querySelectorAll('main button, main a, summary, main input, main select, main p, main h2, main h3, main .notice, .samplecard')];
let pending=false;
function checkChat(){pending=false;const box=help.getBoundingClientRect();
const hit=controls.some(el=>{const b=el.getBoundingClientRect();return b.width&&b.left<box.right+4&&b.right>box.left-4&&b.top<box.bottom+4&&b.bottom>box.top-4});
help.classList.toggle('busy',hit);help.inert=hit}
function refresh(){if(!pending){pending=true;requestAnimationFrame(checkChat)}}
addEventListener('resize',refresh);addEventListener('scroll',refresh,{passive:true});addEventListener('load',refresh);document.fonts.ready.then(refresh);document.addEventListener('click',refresh);
})();

