'use strict';
const $=s=>document.querySelector(s),all=s=>Array.from(document.querySelectorAll(s)),star='<svg viewBox="0 0 24 24"><path d="m12 2 3.1 6.5 7 .9-5.1 5 1.25 7.25L12 18.2l-6.25 3.45L7 14.4l-5.1-5 7-.9z"/></svg>',pencil='<svg viewBox="0 0 24 24"><path d="M3 21l5-1L22 6l-4-4L4 16zM15 5l4 4"/></svg>',arrow='<svg viewBox="0 0 24 24"><path d="M4 20 20 4M4 4h16v16"/></svg>';
const fresh=new Set(['karaoke','altai','avangard','discount','gallery','ink','kamin']),key='kd.works.15',tabs=['Все','Обновлены',...new Set(items.map(x=>x.cat)),'Отмеченные'];let memory={},current,chosen=$('#notes');
try{memory=JSON.parse(localStorage.getItem(key)||'{}')}catch{}
let params=new URLSearchParams(location.search),cat=params.get('new')==='7'?'Обновлены':tabs.includes(params.get('tag'))?params.get('tag'):'Все',size=params.get('view')==='mobile'?'mobile':'wide';
function persist(){try{localStorage.setItem(key,JSON.stringify(memory))}catch{}}
function reflect(){
 const p=new URLSearchParams();if(size==='mobile')p.set('view',size);if(cat==='Обновлены')p.set('new','7');else if(cat!=='Все')p.set('tag',cat);if($('#q').value)p.set('q',$('#q').value);
 try{history.replaceState(null,'',location.pathname+(p.size?'?'+p:''))}catch{}
}
function render(){
 $('#types').innerHTML=tabs.map((t,i)=>'<button data-tag="'+i+'">'+(t==='Отмеченные'?star:'')+t+' <span></span></button>').join('');
 $('#cards').innerHTML=items.map((x,i)=>'<article data-id="'+x.s+'"><a class="shot" href="'+x.s+'/" aria-label="Открыть сайт '+x.name+'"><img alt="Главная страница '+x.name+'" loading="'+(i<4?'eager':'lazy')+'"></a><div class="description"><div class="line"><div><div class="place">'+String(i+1).padStart(2,'0')+' &nbsp;/&nbsp; '+x.city+' &nbsp;·&nbsp; '+x.pages+' стр.</div><h2><a href="'+x.s+'/">'+x.name+'</a></h2></div><div class="buttons"><button class="mark" aria-label="Отметить '+x.name+'">'+star+'</button><button class="pen" aria-label="Заметка о проекте '+x.name+'">'+pencil+'</button></div></div><p>'+x.info+'</p><div class="links"><a href="'+x.s+'/" class="main">Открыть сайт '+arrow+'</a><a href="'+x.s+'/'+x.url+'">'+x.action+' '+arrow+'</a></div></div></article>').join('');
 all('article').forEach((a,i)=>{
  const x=items[i],m=memory[x.s]??={};
  a.querySelector('.mark').onclick=()=>{m.pin=!m.pin;persist();update()};
  a.querySelector('.pen').onclick=()=>{current=x;$('#notes h2').textContent=x.name;$('#notes textarea').value=m.note||'';chosen.returnValue='';chosen.showModal();$('#notes textarea').focus()}
 });
 all('[data-tag]').forEach((t,i)=>t.onclick=()=>{cat=tabs[i];update()});update()
}
function update(){
 document.body.classList.toggle('mob',size==='mobile');
 all('[data-size]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.size===size));
 all('[data-tag]').forEach((b,i)=>{b.setAttribute('aria-pressed',cat===tabs[i]);if(tabs[i]==='Обновлены')b.querySelector('span').textContent=fresh.size;if(tabs[i]==='Отмеченные')b.querySelector('span').textContent=items.filter(x=>memory[x.s]?.pin).length});
 const norm=s=>s.toLowerCase().replace(/ё/g,'е').replace(/[^\da-zа-я]/g,''),q=norm($('#q').value);
 let visible=0;
 all('article').forEach((a,i)=>{
  const x=items[i],m=memory[x.s];
  a.hidden=!((cat==='Все'||x.cat===cat||cat==='Обновлены'&&fresh.has(x.s)||cat==='Отмеченные'&&m.pin)&&norm([x.name,x.city,x.info,x.s].join(' ')).includes(q));
  if(!a.hidden)visible++;
  a.querySelector('.mark').setAttribute('aria-pressed',!!m.pin);a.querySelector('.pen').setAttribute('aria-pressed',!!m.note);
  const img=a.querySelector('img'),src='previews/'+x.s+(size==='mobile'?'-m':'')+'.jpg'+(fresh.has(x.s)?'?v=2':'');if(img.getAttribute('src')!==src)img.src=src
 });
 $('#none').hidden=!!visible;reflect()
}
chosen.onclose=()=>{if(chosen.returnValue==='save'){memory[current.s].note=$('#notes textarea').value.trim();persist();update()}};
$('#q').value=params.get('q')||'';$('#q').oninput=update;
$('#reset').onclick=()=>{cat=tabs[0];$('#q').value='';update()};
all('[data-size]').forEach(b=>b.onclick=()=>{size=b.dataset.size;update()});
$('#download').onclick=()=>{
 const marked=items.filter(x=>memory[x.s].pin||memory[x.s].note);
 const lines=(marked.length?marked:items).map(x=>[x.name+(memory[x.s].pin?'  +':''),new URL(x.s+'/',location.href).href,memory[x.s].note||''].join('\n')).join('\n\n');
 const link=document.createElement('a');link.href=URL.createObjectURL(new Blob(['\ufeff'+lines],{type:'text/plain;charset=utf-8'}));link.download='Проекты — заметки.txt';link.click();setTimeout(()=>URL.revokeObjectURL(link.href),3000)
};
render()
