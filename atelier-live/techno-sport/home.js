(()=>{
 const dots=$$('[data-point]'),panels=$$('[data-piece]'),switches=$$('.pieceNav button');
 let i=0;
 function show(n){
  i=(n+dots.length)%dots.length;
  dots.forEach((b,k)=>b.setAttribute('aria-pressed',String(k===i)));
  panels.forEach((el,k)=>el.hidden=k!==i);
  $('#pieceNum').textContent='0'+(i+1)+' / 04'
 }
 dots.forEach((b,n)=>b.onclick=()=>show(n));
 switches[0].onclick=()=>show(i-1);switches[1].onclick=()=>show(i+1);
 const local=new Intl.DateTimeFormat('ru-RU',{timeZone:'Europe/Moscow',weekday:'short',hour:'2-digit',minute:'2-digit',hourCycle:'h23'});
 function clock(){
  let time=new Date();
  const data=Object.fromEntries(local.formatToParts(time).map(x=>[x.type,x.value]));
  $('#seaTime').textContent=data.hour+':'+data.minute;
  $('#seaTime').dateTime=time.toISOString();
  const day=data.weekday.toLowerCase().slice(0,2),h=+data.hour;
  const weekend=day==='сб'||day==='вс';
  $('#seaStatus').textContent=weekend||day==='пт'&&h>=17?'По графику откроемся в понедельник в 10:00':h<10?'По графику откроемся в 10:00':h<17?'По графику открыто до 17:00':'По графику откроемся завтра в 10:00'
 }
 clock();setInterval(clock,30000);document.addEventListener('visibilitychange',clock)
})();
