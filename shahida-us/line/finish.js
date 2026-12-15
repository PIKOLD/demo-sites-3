(()=>{
 const $=s=>document.querySelector(s), ru=document.documentElement.lang==='ru', t=(en,r)=>ru?r:en;
 const list=$('.brief'),ticket=$('.ticket'),visit=$('#visit'),treatment=$('#treatment');
 if(ticket&&document.body.dataset.category==='prices'){
  const focus=()=>{
   const match=[...document.querySelectorAll('.pricegrid section.table:not([hidden])')];
   const selected=match.find(el=>el.getBoundingClientRect().bottom>150&&el.getBoundingClientRect().top<innerHeight*.55);
   ticket.dataset.interest=match.length===1?match[0].id:selected&&scrollY>180?selected.id:'';
  };
  addEventListener('scroll',focus,{passive:true});$('#find').addEventListener('input',focus);focus();
 }
 const note=document.createElement('div');
 note.className='timePick';
 note.innerHTML='<span>'+t('Preferred time (optional)','Когда удобно прийти')+'</span><div></div>';
 let time=null;
 for(const s of [t('Any time','Неважно'),t('Morning','Утром'),t('Afternoon','Днём'),t('Evening','Вечером')]){
  const b=document.createElement('button');b.type='button';b.textContent=s;
  b.onclick=()=>{for(const x of b.parentElement.children)x.setAttribute('aria-pressed',x===b);time=b===b.parentElement.firstChild?null:s};
  note.lastElementChild.append(b);
 }
 note.querySelector('button').click();
 $('#language').parentElement.after(note);
 $('#review').addEventListener('click',()=>{if(time)$('#request').append('\n'+t('Preferred time: ','Удобное время: ')+time)});
 if(!document.querySelector('#giftStudio')){
  const gift=document.createElement('a');gift.className='alsoGift';
  $('#review').after(gift);
  const refresh=()=>{
   const price=treatment.selectedOptions[0]?.text.split(' · ').pop().trim();
   const exact=price&&/^\$\d+$/.test(price);
   gift.hidden=!exact;
   if(exact){gift.href='gift.html?amount='+price.slice(1);gift.textContent=t('Make a gift card for ','Создать сертификат на ')+price}
  };
  new MutationObserver(refresh).observe(visit,{attributeFilter:['open']});
  treatment.addEventListener('change',refresh);$('#group').addEventListener('change',refresh);refresh()
 }
 const finder=$('#find');
 if(finder){
  const box=document.createElement('div');
  box.className='findHelp';
  const reset=document.createElement('button'),help=document.createElement('button');
  reset.textContent=t('Show all','Сбросить поиск');help.textContent=t('Ask the studio','Спросить в студии');
  reset.onclick=()=>$('#clear').click();help.onclick=()=>window.startVisit('general');
  box.append(reset,help);
  $('.count').after(box);
  const update=()=>{
   const empty=finder.value.trim()&&!document.querySelector('.table:not([hidden]) button[data-visit]:not([hidden])');
   box.hidden=!empty;
   if($('#compare'))$('#compare').hidden=!!empty;
  };
  finder.addEventListener('input',update);$('#clear').addEventListener('click',update);update();
 }
 const addr=$('.endAddress');
 const copy=document.createElement('button');
 copy.className='copyPlace';copy.textContent=t('Copy address','Скопировать адрес');
 addr.after(copy);
 copy.onclick=async()=>{
   const value=addr.innerText.replace(/\n/g,', ');
   try{await navigator.clipboard.writeText(value);copy.textContent=t('Address copied','Адрес скопирован')}
   catch{const r=document.createRange();r.selectNodeContents(addr);const s=getSelection();s.removeAllRanges();s.addRange(r);copy.textContent=t('Select Copy','Нажмите «Копировать»')}
   setTimeout(()=>copy.textContent=t('Copy address','Скопировать адрес'),2400)
 };
})();
