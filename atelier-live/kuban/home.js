(()=>{
 const tabs=$$('[data-focus]'),notes=$$('[data-focus-copy]'),picture=$('.lens img'),all=$('#whole');
 let active=0,zoomed=true;
 function focus(id,apply=true){
  active=id;zoomed=apply;
  const selected=tabs[id];
  tabs.forEach((b,k)=>b.setAttribute('aria-pressed',String(k===id)));
  notes.forEach((p,k)=>p.hidden=k!==id);
  picture.style.transformOrigin=selected.dataset.x+'% '+selected.dataset.y+'%';
  picture.style.transform=zoomed?'scale(1.94)':'scale(1)';
  all.classList.toggle('fullPhoto',!zoomed);all.textContent=zoomed?'Весь скутер':'Увеличить'
 }
 tabs.forEach((b,i)=>b.onclick=()=>focus(i));all.onclick=()=>focus(active,!zoomed);focus(0);
 const inputs=$$('.bagItems input'), box=$('#basketInfo');
 function contents(){
  const things=inputs.filter(i=>i.checked);
  box.textContent=things.length?'Вопросы для продавца · '+things.length:'Выберите вещи из списка';
  $('#askBag').textContent=things.length?'Уточнить вместимость':'Спросить о багаже';
  return things
 }
 inputs.forEach(i=>i.onchange=contents);contents();
 $('#askBag').onclick=()=>{
  const things=contents();
  const models=picked.length?'Рассматриваю варианты с фото — '+picked.map(id=>lookup(id)[1]).join(', ')+'.':'Выбираю скутер для поездок с багажом.';
  const text=things.length?things.map(i=>i.value).join('\n'):'Подскажите, какие варианты с кофром есть сейчас и что можно разместить под сиденьем?';
  compose(models,null,text)
 }
})();
