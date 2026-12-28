(() => {
 const d=document, root=d.documentElement, head=d.getElementById('hd');
 const menu=d.getElementById('mm'), burger=d.querySelector('.burger');
 const options=d.getElementById('options'), eye=d.querySelector('.vision');
 const tablet=matchMedia('(max-width:1180px)');
 const update=()=>head.classList.toggle('is-s',scrollY>8);
 root.classList.add('js');
 requestAnimationFrame(()=>requestAnimationFrame(()=>d.body.classList.add('go')));
 addEventListener('scroll',update,{passive:true});
 update();
 function toggleMenu(on){
   d.body.classList.toggle('menu-open',on);
   burger.setAttribute('aria-expanded',String(on));
   burger.setAttribute('aria-label',on?'Закрыть меню':'Открыть меню');
   for(const el of d.querySelectorAll('main,footer'))el.inert=on;
   if(on){
     reading(false);
     menu.style.paddingTop=Math.max(16,Math.ceil(head.getBoundingClientRect().bottom)+12)+'px';
     menu.scrollTop=0;
   }
 }
 function reading(open){
   options.hidden=!open;
   eye.setAttribute('aria-expanded',String(open));
   if(open)toggleMenu(false);
 }
 eye.hidden=false;
 eye.addEventListener('click',()=>reading(options.hidden));
 d.getElementById('end-read').onclick=()=>{reading(false);eye.focus()};
 burger.addEventListener('click',()=>toggleMenu(!d.body.classList.contains('menu-open')));
 menu.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>toggleMenu(false)));
 tablet.addEventListener('change',()=>toggleMenu(false));
 d.addEventListener('click',ev=>{if(!head.contains(ev.target))reading(false)});
 d.addEventListener('keydown',ev=>{
    if(ev.key!=='Escape')return;
    if(d.body.classList.contains('menu-open')){toggleMenu(false);burger.focus()}
    else if(!options.hidden){reading(false);eye.focus()}
 });
 for(const button of d.querySelectorAll('[data-option]')){
   const flag=button.dataset.option;
   const key='soi-lux-read-'+flag;
   function set(on){
      root.classList.toggle(flag,on);
      button.setAttribute('aria-pressed',String(on));
   }
   try{set(localStorage.getItem(key)==='1')}catch{}
   button.onclick=()=>{
     const on=!root.classList.contains(flag);
     set(on);
     try{on?localStorage.setItem(key,'1'):localStorage.removeItem(key)}catch{}
   };
 }
 const contents=d.querySelector('aside details');
 if(contents&&matchMedia('(max-width:840px)').matches)contents.open=false;
 const rail=d.getElementById('rail');
 if(!rail)return;
 d.querySelectorAll('.arr button').forEach(btn=>btn.onclick=()=>{

    const positions=Array.from(rail.children,e=>e.offsetLeft-rail.children[0].offsetLeft);
    const direction=Number(btn.dataset.dir);
    const next=(direction>0?positions:[...positions].reverse()).find(p=>(p-rail.scrollLeft)*direction>6);
    rail.scrollTo({left:next??(direction>0?0:rail.scrollWidth),behavior:root.classList.contains('still')||matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth'});
 });
 let dragging=false,sx,sl;
 rail.addEventListener('pointerdown',e=>{
   if(e.pointerType!=='mouse')return;
   dragging=true;sx=e.clientX;sl=rail.scrollLeft;
   rail.setPointerCapture(e.pointerId);rail.classList.add('drag');
 });
 rail.onpointermove=e=>{if(dragging)rail.scrollLeft=sl-(e.clientX-sx)};
 rail.onlostpointercapture=()=>{dragging=false;rail.classList.remove('drag')};
})();
