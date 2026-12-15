(()=>{
'use strict';
const {ru,works,groups,page}=window.SENSE,t=(r,e)=>ru?r:e,$=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)];
const home=page==='index',menu=$('#burger'),cap=$('.cap'),guide=$('#guide'),viewer=$('#viewer');
const nav=on=>{menu.setAttribute('aria-expanded',String(on));cap.classList.toggle('menu',on)};
menu.onclick=()=>nav(!cap.classList.contains('menu'));
document.addEventListener('click',e=>{if(!menu.contains(e.target))nav(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&cap.classList.contains('menu')){nav(false);menu.focus()}});
const solid=()=>cap.classList.toggle('solid',scrollY>22);
solid();addEventListener('scroll',solid,{passive:true});
const ask=$('#query'),blocks=all('.rates'),leafs=all('.leaf'),allItems=groups.flatMap(g=>g.items);
const go=el=>{el.scrollIntoView({block:'start'});solid()};
const key=id=>groups.find(g=>id===g.id||id.startsWith(g.id+'-'));
const arrows=$('.btn svg')?.outerHTML||'';
const closeDialog=e=>{const el=e.currentTarget;if(e.target.closest('[data-dismiss]'))el.close();
if(el===e.target){let r=el.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)el.close()}};
[viewer,guide].forEach(d=>d.onclick=closeDialog);
let active='',selection=0;
const arts=all('.story'),frames=all('.portrait');
all('[data-turn]').forEach(x=>x.onclick=()=>{
 selection=(selection+Number(x.dataset.turn)+frames.length)%frames.length;
 frames.forEach((el,i)=>{el.hidden=arts[i].hidden=selection!==i})
});
function norm(s){return s.toLowerCase().replaceAll('ё','е').replaceAll(/[^a-zа-я0-9]+/gi,' ').trim()}
function filter(value='',id=''){
 if(!ask)return;
 const term=norm(value),words=term.split(' ');
 active=term?'':id;
 let count=0,found=null;
 const folded=home&&!term;
 for(const [i,g] of groups.entries()){
  let any=false;
  for(const it of g.items){
   const el=document.querySelector('.rate[data-book="'+it.id+'"]');
   const hay=norm(it.name+' '+it.price+' '+it.search);
   const hit=words.every(w=>hay.includes(w));
   if(hit){count++;any=true;found=found||it.id}
   el.hidden=!hit;
  }
  const chosen=active===g.id;
  blocks[i].hidden=folded?!chosen:!any;
  leafs[i].classList.toggle('active',chosen);
  if(home)leafs[i].setAttribute('aria-expanded',String(!blocks[i].hidden));
 }
 $('.leaves').hidden=!!term;
 $('.found').textContent=term?(count?t('Найдено услуг: ','Treatments found: ')+count:t('Ничего не нашли. Попробуйте «брови» или начните с консультации.','No matches. Try “brows” or start with a consultation.')):'';
 const compare=$('.tools [data-compare]');
 compare.hidden=!!term&&!count;
 compare.dataset.compare=term?found||'':active;
}
function handleCategory(id,toggle=false){
 if(!ask||!key(id))return;
 const next=toggle&&id===active&&home?'':id;
 ask.value='';filter('',next);
 const hash=next||'services';
 if(location.hash!=='#'+hash)history.pushState(null,'','#'+hash);
 go(next?$('#pr-'+next):$('#services'));
}
if(ask){
 ask.addEventListener('input',()=>filter(ask.value));
 for(const a of [...leafs,...arts])a.onclick=e=>{
  if(e.metaKey||e.ctrlKey||e.shiftKey)return;
  e.preventDefault();handleCategory(a.hash.slice(1),a.classList.contains('leaf'));
  if(a.classList.contains('story')&&home){
   const pick=$('.rate[data-book="'+['permanent-makeup-1','facials-0','permanent-makeup-6'][arts.indexOf(a)]+'"]');
   if(pick){pick.classList.add('picked');if(pick.getBoundingClientRect().bottom>innerHeight*.8)pick.scrollIntoView({block:'center'});setTimeout(()=>pick.classList.remove('picked'),3900)}
  }
 };
 const initial=()=>{const h=location.hash.slice(1);if(groups.some(g=>g.id===h))handleCategory(h);else if(h==='services'){ask.value='';filter();go($('#services'))}};
 addEventListener('hashchange',initial);
 filter();initial();
}
const sw=$('.lang');
sw.onclick=()=>{
 const block=all('main>section,footer').find(x=>x.getBoundingClientRect().top<=innerHeight*.37&&x.getBoundingClientRect().bottom>innerHeight*.37);
 const zone=block?.id||'';
 sw.hash=zone==='services'&&active?active:zone;
 if(zone==='services'&&ask?.value)try{sessionStorage.setItem('sense-query',JSON.stringify([Date.now(),ask.value.slice(0,70),page]))}catch{}
};
try{
 const data=JSON.parse(sessionStorage.getItem('sense-query'));
 sessionStorage.removeItem('sense-query');
 if(ask&&data&&data[2]===page&&Date.now()-data[0]<18000){ask.value=data[1];filter(ask.value);go($('#services'))}
}catch{}
const caseBtns=all('.case');
let pool=caseBtns,selected,dept='',expanded=false;
const resultFilter=()=>{
 for(let [i,b] of caseBtns.entries())b.hidden=dept?b.dataset.group!==dept:(!expanded&&i>=4);
 for(let b of all('[data-dept]'))b.setAttribute('aria-pressed',String(b.dataset.dept===dept));
 const btn=$('#more');
 if(btn){btn.hidden=!!dept;btn.firstChild.data=expanded?t('Свернуть','Show fewer'):t('Все 16 работ','View all 16 results');btn.setAttribute('aria-expanded',String(expanded))}
 pool=caseBtns.filter(x=>!x.hidden)
};
resultFilter();
all('[data-dept]').forEach(b=>b.onclick=()=>{expanded=false;dept=b.dataset.dept;resultFilter()});
if($('#more'))$('#more').onclick=()=>{expanded=!expanded;resultFilter();if(!expanded)go($('#results'))};
function showCase(i){
 selected=(i+pool.length)%pool.length;
 const work=works[Number(pool[selected].dataset.i)];
 $('#piece').textContent=work.name;$('#original').href=work.url;
 $('#position').textContent=(selected+1)+' / '+pool.length;
 $('#photobox img').src=work.src;
 Object.assign($('#like').dataset,{book:work.key,work:work.name,ref:work.url});
 if(!viewer.open)viewer.showModal()
}
caseBtns.forEach(b=>b.onclick=()=>showCase(pool.indexOf(b)));
all('[data-view]').forEach(b=>b.onclick=()=>showCase(selected+Number(b.dataset.view)));
viewer.onkeydown=e=>{if(e.key==='ArrowLeft')showCase(selected-1);if(e.key==='ArrowRight')showCase(selected+1)};
let x0,y0;
$('#photobox').addEventListener('touchstart',e=>{x0=e.touches[0].clientX;y0=e.touches[0].clientY},{passive:true});
$('#photobox').addEventListener('touchend',e=>{const dx=e.changedTouches[0].clientX-x0;if(Math.abs(dx)>60&&Math.abs(e.changedTouches[0].clientY-y0)<50)showCase(selected+(dx>0?-1:1))},{passive:true});
const quotes=all('.author figure');let n=0;
all('[data-quote]').forEach(b=>b.onclick=()=>{n=(n+Number(b.dataset.quote)+quotes.length)%quotes.length;quotes.forEach((q,i)=>q.hidden=i!==n)});
const paths=[
 [[t('Чистка лица','Cleansing'),0,1,7],[t('Пилинги и микронидлинг','Peels and microneedling'),2,3,4],[t('Массаж, сияние и увлажнение','Massage, glow and hydration'),5,8,9],[t('Акне или чувствительная кожа','Acne or sensitive skin'),6,10]],
 [[t('Ботокс и филлеры','Botox and fillers'),0,1],[t('Биоревитализация и мезотерапия','Biorevitalization and mesotherapy'),2,7],[t('PRP и экзосомы','PRP and exosomes'),3,5],[t('Другие инъекции и капельницы','Other injections and IVs'),4,6]],
 [[t('Лицо, веки, шея и декольте','Face, eyelids, neck and chest'),0,1,7,10],[t('Чистка и пилинг','Cleansing and peels'),5,8,9],[t('Кожа, волосы и ногти','Skin, hair and nails'),2,3,4],[t('Удаление тату и перманента','Tattoo and PMU removal'),6]],
 [[t('Брови','Brows'),0,1,9],[t('Губы','Lips'),6,7,10,11,12],[t('Веки','Eyes'),2,3,4,5,13],[t('Кожа головы, веснушки и мушки','Scalp, freckles and beauty marks'),8,14],[t('Коррекция и камуфляж','Correction and camouflage'),15,16,17,18]]
];
function journey(i=-1,j=-1){
 const zone=$('.choices');let out='';
 if(i===-1)out+='<h3>'+t('Что вас интересует?','What interests you?')+'</h3>'+groups.map((g,k)=>'<button data-path="'+k+'"><img src="'+g.image+'" alt=""><span>'+g.title+'</span>'+arrows+'</button>').join('');
 else{
  const g=groups[i];
  out+='<button class="earlier" data-return><span class="reverse">'+arrows+'</span>'+t('Назад','Back')+'</button><h3>'+(j===-1?g.title:paths[i][j][0])+'</h3>';
  if(j===-1)out+=paths[i].map((v,k)=>'<button data-path="'+k+'">'+v[0]+arrows+'</button>').join('');
  else out+=paths[i][j].slice(1).map(k=>g.items[k]).map(x=>'<button data-book="'+x.id+'">'+x.name+'<strong>'+x.price+'</strong></button>').join('')+'<a href="'+g.id+'.html">'+t('Всё направление','See full menu')+arrows+'</a>';
 }
 zone.innerHTML=out+'<button data-book="" class="free">'+t('Начать с бесплатной консультации','Start with a free consultation')+arrows+'</button>';
 if(i!==-1)zone.querySelector('[data-return]').onclick=()=>journey(j===-1?-1:i);
 zone.querySelectorAll('[data-path]').forEach(b=>b.onclick=()=>{const k=Number(b.dataset.path);if(i===-1)journey(k);else journey(i,k)});
 guide.scrollTop=0;
 if(guide.open)zone.querySelector('button').focus({preventScroll:true})
}
all('[data-guide]').forEach(b=>b.onclick=()=>{journey();guide.showModal()});
})();
