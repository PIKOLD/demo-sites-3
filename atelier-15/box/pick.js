const $=x=>document.querySelector(x), fmt=x=>x.d.join(' × ')+' мм', cats=['Четырёхклапанные ящики','Для маркетплейсов','Для пиццы','Для фруктов и овощей','Для кондитерских изделий'],els=['len','wid','hei'],store='cpd.draft1';
let draft=[];try{draft=JSON.parse(localStorage[store]||'[]')}catch{}
function persist(){try{localStorage[store]=JSON.stringify(draft)}catch{}$('#count').textContent=draft.length}persist();
function add(title,qty){let row=draft.find(e=>e.title==title);if(row)row.qty=Math.min(row.qty+qty,9999999);else draft.push({title,qty});persist();location.href='brief.html'}
if($('#lines')){
 $('#lines').innerHTML=cats.map((c,i)=>'<a href="sizes.html?group='+i+'"><span>0'+(i+1)+'</span><img src="'+products.find(p=>p.i==i).p+'" alt="">'+c+'<svg viewBox="0 0 24 24"><path d="M2 12h18m-8-8 8 8-8 8"/></svg></a>').join('');
 $('#build').onsubmit=e=>{e.preventDefault();add('Короб по размерам '+els.map(id=>+$('#'+id).value).join(' × ')+' мм',+$('#pcs').value)}
}
function openCard(k){
 let x=products[k];$('#card div').innerHTML='<img src="'+x.p+'" alt=""><small>'+cats[x.i]+'</small><h3>'+x.title.replace(/(\d)[*хx](?=\d)/g,'$1 × ')+'</h3><form><label>Тираж, шт.<input type="number" value="100" min="1" max="9999999" required></label><button class="cta">В заявку +</button></form><a href="https://centerpacks.ru'+x.u+'" target="_blank" rel="noopener">Цена и характеристики у производителя</a>';
 $('#card form').onsubmit=e=>{e.preventDefault();add(x.title+' ('+x.u.split('-').at(-1).split('.')[0]+')',+$('#card input').value)};$('#card').showModal()
}
if($('#list')){
 let cat=Number(new URLSearchParams(location.search).get('group')??-1)
 function render(){
 $('#chips').innerHTML=['Все',...cats].map((c,i)=>'<button aria-pressed="'+(cat==i-1)+'" data-n="'+(i-1)+'">'+c+'</button>').join('');
 const mm=['l','w','h'].map(id=>+$('#'+id).value)
 $('#list').innerHTML=products.map((x,i)=>(cat==-1||x.i==cat)&&x.d.every((v,j)=>v>=mm[j])?'<button onclick="openCard('+i+')"><img src="'+x.p+'" alt=""><small>'+cats[x.i]+'</small><h3>'+fmt(x)+'</h3><span>'+x.title.replace(/(\d)[*хx](?=\d)/g,'$1 × ')+'</span><b>Выбрать тираж +</b></button>':'').join('')
 $('#nc').textContent=$('#list').children.length?'Подходит по габаритам: '+$('#list').children.length:'Совпадений нет. Попробуйте другой формат или отправьте свой размер.'
 }
 $('#chips').onclick=e=>{if(e.target.dataset.n){cat=+e.target.dataset.n;render()}};$('.control').oninput=render;$('#clear').onclick=()=>{cat=-1;document.querySelectorAll('input').forEach(i=>i.value='');render()};render()
}
if($('#order')){
 const letter=()=>{const msg='Добрый день! Прошу рассчитать тираж и сообщить сроки.\n'+draft.map(x=>x.title+' — '+x.qty+' шт.').join('\n')+'\n'+$('#comment').value;$('#letter').value=msg;$('#mail').href='mailto:headsales@centerpacks.ru?subject='+encodeURIComponent('Запрос на гофроупаковку')+'&body='+encodeURIComponent(msg);$('#copy').textContent='Копировать';persist()}
 function paint(){
 $('#order').innerHTML=draft.map((x,k)=>'<section><strong></strong><label>Кол-во<input type="number" data-x="'+k+'" min="1" max="9999999" value="'+x.qty+'"></label><button data-x="'+k+'" aria-label="Удалить">×</button></section>').join('')||'<p>Пока нет позиций. Добавьте нужные форматы или опишите задачу ниже.</p>';document.querySelectorAll('#order strong').forEach((t,k)=>t.textContent=draft[k].title);letter()
 }
 $('#order').onclick=e=>{if(e.target.matches('button')){draft.splice(+e.target.dataset.x,1);paint()}};
 $('#order').oninput=e=>{let i=e.target;draft[i.dataset.x].qty=Math.max(1,Math.min(9999999,Math.floor(+i.value)));letter()};$('#order').onchange=paint;
 $('#comment').oninput=letter;$('#copy').onclick=async()=>{try{await navigator.clipboard.writeText($('#letter').value);$('#copy').textContent='Скопировано'}catch{$('#letter').select();$('#copy').textContent='Текст выделен'}};paint()
}
