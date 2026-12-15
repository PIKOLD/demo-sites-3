(()=>{
 const works=[...document.querySelectorAll('.folio a')],tabs=[...document.querySelectorAll('[data-set]')],more=document.querySelector('#showworks'),area=document.querySelector('#focusarea'),ru=document.documentElement.lang==='ru';
 let full=false;
 function filter(n){
  tabs.forEach(t=>t.setAttribute('aria-pressed',String(+t.dataset.set===n)));
  works.forEach((a,i)=>a.hidden=n?a.dataset.cat!=n:!full&&i>=8);
  more.hidden=!!n;
  more.setAttribute('aria-expanded',String(full));
  more.firstChild.data=full?(ru?'Свернуть':'Show fewer'):(ru?'Все 16 работ':'View all 16');
 }
 tabs.forEach(t=>t.onclick=()=>{full=false;filter(+t.dataset.set)});
 more.onclick=()=>{full=!full;filter(0);if(!full)document.querySelector('#results').scrollIntoView()};

 document.querySelectorAll('[data-detail]').forEach(button=>button.addEventListener('click',()=>{
   document.getElementById(button.dataset.detail).showModal();
 }));
})();
