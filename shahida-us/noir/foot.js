(()=>{
 const map=document.querySelector('#contact .endMap');
 if(!map)return;
 const controls=map.querySelectorAll('[data-dir]'), plan=map.querySelector('.endPlan');
 let level=0;
 controls.forEach(el=>el.addEventListener('click',()=>{
  level=Math.min(3,Math.max(0,level+Number(el.dataset.dir)));
  plan.style.transform='scale('+[1,1.35,1.75,2.15][level]+')';
  controls[0].disabled=level===3;
  controls[1].disabled=level===0;
 }));
})();
