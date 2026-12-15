(()=>{
 const f=$('#estimate'),units=$('#units'), inputs=['unitrub','assemblyrub','deliveryrub'].map(id=>$('#'+id));
 const format=new Intl.NumberFormat('ru-RU',{style:'currency',currency:'RUB',minimumFractionDigits:0,maximumFractionDigits:2});
 function update(){
  const [price,assembly,shipping]=inputs.map(n=>Math.round(n.valueAsNumber*100)||0);
  let qty=units.valueAsNumber,total=qty*(price+assembly)+shipping;
  const valid=units.validity.valid&&inputs.every(i=>i.validity.valid)&&inputs.some(i=>i.value!=='');
  $('#allcost').textContent=valid?format.format(total/100):'—';
  $('#onecost').textContent=valid?format.format(total/(100*qty)):'—';
  $$('.sumBox output').forEach(e=>e.classList.toggle('wide',e.textContent.length>11))
 }
 f.oninput=update;f.onreset=()=>requestAnimationFrame(update);f.onsubmit=e=>e.preventDefault();update()
})();
