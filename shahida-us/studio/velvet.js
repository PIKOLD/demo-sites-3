(()=>{
 const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)];
 const mast=$('.mast'),opening=$('.opening');
 const tone=()=>mast.classList.toggle('paper',!opening||scrollY>opening.offsetHeight-mast.offsetHeight-2);
 tone();addEventListener('scroll',tone,{passive:true});addEventListener('resize',tone);
 const arts=all('[data-shot]'),items=all('.listings details'),search=$('#find');
 const reveal=i=>{arts.forEach(a=>a.classList.toggle('active',a.dataset.shot===i.dataset.img))};
 if(search){
  const promo=$('[data-first]');
  const context=()=>{const selection=items.filter(i=>i.open&&!i.hidden);if(promo)promo.dataset.interest=selection.length===1?selection[0].id:''};
  items.forEach(i=>i.addEventListener('toggle',context));
  const reset=()=>{for(const i of items){
    i.hidden=i.querySelector('.table').hidden;
    i.open=!i.hidden&&(!!search.value.trim()||!opening);
  }
  reveal(items.find(i=>!i.hidden)||items[0])};
  search.addEventListener('input',reset);$('#clear').addEventListener('click',reset);
  const swap=$('[data-switch]');

  for(const i of items){
    i.querySelector('summary').addEventListener('click',()=>{
     if(!i.open){
      reveal(i);
      if(!search.value&&opening)for(const other of items)other.open=false;
      requestAnimationFrame(()=>{if(i.getBoundingClientRect().top<mast.offsetHeight||i.getBoundingClientRect().top>innerHeight*.62)i.scrollIntoView()});
     }
    });
    i.onmouseenter=()=>{if(!items.some(x=>x.open))reveal(i)};
  }
  reset();
  function pick(hash){
    const i=items.find(a=>hash==='#'+a.id);
    if(!i)return;
    if(search.value){search.value='';search.dispatchEvent(new Event('input'))}
    if(opening)for(const n of items)n.open=n===i;
    i.open=true;reveal(i);i.scrollIntoView();tone();
  }
  addEventListener('hashchange',()=>pick(location.hash));
  for(const a of all('.ribbon a'))a.addEventListener('click',e=>{
   if(e.ctrlKey||e.metaKey)return;
   e.preventDefault();if(location.hash!==a.hash)history.pushState(null,'',a.hash);
   pick(a.hash)
  });
  if(location.hash&&!search.value)pick(location.hash);
  swap.addEventListener('click',()=>{
   const active=items.find(i=>i.open);
   if(scrollY>innerHeight*.4&&scrollY<$('#services').offsetTop+$('#services').offsetHeight){
    swap.hash=active&&!search.value?'#'+active.id:'#services'
   }else if(items.some(i=>'#'+i.id===location.hash))swap.hash='';
  });
 }
 const notes=all('.tm-note');
 if(notes.length){
  let n=0;
  const ctl=document.createElement('div');
  ctl.className='quoteNav';
  const ru=document.documentElement.lang==='ru';
  ctl.innerHTML='<button aria-label="'+(ru?'Предыдущий отзыв':'Previous review')+'"></button><span aria-live="polite"></span><button aria-label="'+(ru?'Следующий отзыв':'Next review')+'"></button>';
  function show(i){n=(i+notes.length)%notes.length;notes.forEach((a,j)=>a.hidden=j!==n);ctl.children[1].textContent=(n+1)+' / '+notes.length}
  for(const [j,b] of [...ctl.querySelectorAll('button')].entries()){
   b.append($('.paths svg').cloneNode(true));b.onclick=()=>show(n+(j?1:-1))
  }
  $('#reviews .tm-shell').append(ctl);show(0)
 }
 const frame=$('#frame');
 if(frame){
  let x,y;
  frame.addEventListener('touchstart',e=>{x=e.touches[0].clientX;y=e.touches[0].clientY},{passive:true});
  frame.addEventListener('touchend',e=>{const dx=e.changedTouches[0].clientX-x;if(Math.abs(dx)>65&&Math.abs(e.changedTouches[0].clientY-y)<45)$(dx>0?'#prevPhoto':'#nextPhoto')?.click()},{passive:true})
 }
})();
