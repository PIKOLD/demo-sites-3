(()=>{
 const buttons=$$('[data-shelf]'),photo=$('.zoomPhoto>img');
 function focus(b){
  const k=+b.dataset.shelf,x=+b.dataset.left,y=+b.dataset.top;
  buttons.forEach(btn=>btn.setAttribute('aria-pressed',String(btn===b)));
  $$('[data-brand]').forEach((panel,i)=>panel.hidden=i!==k);
  let scale=k===0?2.65:k===1?3.4:4.15;
  photo.style.transform='scale('+scale+') translate('+(50-x)+'%, '+(50-y)+'%)'
 }
 buttons.forEach(b=>b.onclick=()=>focus(b));focus(buttons[0]);
 const links=$$('.decoding [data-brand] a');
 function combine(){
  let saved=cart;
  try{
   const items=JSON.parse(localStorage.getItem('puma.list')||'[]');
   if(Array.isArray(items))saved=items.filter(n=>catalogue.includes(n))
  }catch{}
  links.forEach(a=>{
   const id=+(a.dataset.item??=new URL(a.href).searchParams.get('list'));
   const items=Array.from(new Set([...saved,catalogue[id]]));
   a.href='car.html?list='+items.map(item=>catalogue.indexOf(item)).join(',');
   a.onclick=()=>{cart=items;saveList()}
  })
 }
 combine();window.addEventListener('pageshow',combine);window.addEventListener('storage',combine);
 const panButtons=$$('[data-pan]'),msg=$('#soundNote'),hero=$('#play');
 const levels=[$('#leftLevel'),$('#rightLevel')].map((el,i)=>{
  const label=document.createElement('span'),bars=document.createElement('div');
  label.textContent=i?'Правый':'Левый';el.append(label,bars);
  const list=[];
  for(let j=0;j<24;j++)list.push(bars.appendChild(document.createElement('i')));
  return list
 });
 let context=null,active=null,handle=null,finish=0;
 function bar(side,n){
  levels[side].forEach((l,k)=>l.classList.toggle('lit',k<n))
 }
 function stop(){
  clearTimeout(finish);cancelAnimationFrame(handle);
  if(context&&context.state!=='closed')context.close().catch(()=>{});
  active=null;context=null;
  panButtons.forEach(b=>b.setAttribute('aria-pressed','false'));bar(0,0);bar(1,0);
  msg.textContent='Выберите канал · 2 секунды'
 }
 function run(b){
  if(active===b){stop();return}
  if(hero.getAttribute('aria-pressed')==='true')hero.click();
  stop();
  try{
   const ctx=new AudioContext();context=ctx;
   ctx.resume().catch(()=>{if(ctx===context){stop();msg.textContent='Не удалось включить звук'}});
   active=b;b.setAttribute('aria-pressed','true');
   const pan=+b.dataset.pan;
   msg.textContent=(pan===0?'Оба канала':pan===1?'Правый канал':'Левый канал')+' · нажмите ещё раз для остановки';
   const out=ctx.createStereoPanner();out.pan.value=pan;
   const splitter=ctx.createChannelSplitter(2);
   out.connect(ctx.destination);out.connect(splitter);
   const analyzers=[0,1].map(n=>{const a=ctx.createAnalyser();a.fftSize=256;splitter.connect(a,n);return a});
   const start=ctx.currentTime+.025,data=new Float32Array(256);
   for(const [i,f] of [330,440,554.37,659.25].entries()){
    const amp=ctx.createGain(),osc=ctx.createOscillator(),time=start+i*.44;
    osc.frequency.value=f;osc.type='sine';amp.gain.setValueAtTime(.0001,time);amp.gain.linearRampToValueAtTime(.115,time+.025);amp.gain.exponentialRampToValueAtTime(.0001,time+.45);
    osc.connect(amp).connect(out);osc.start(time);osc.stop(time+.46)
   }
   function draw(){
    if(ctx!==context)return;
    analyzers.forEach((a,n)=>{
     a.getFloatTimeDomainData(data);let level=0;
     for(const amp of data)level=Math.max(level,Math.abs(amp));
     bar(n,calm?(pan===(n===0?1:-1)?0:18):Math.min(24,Math.round(Math.sqrt(level)*67)))
    });handle=requestAnimationFrame(draw)
   }
   draw();finish=setTimeout(stop,2000)
  }catch{stop();msg.textContent='Проверка стерео недоступна в этом браузере'}
 }
 panButtons.forEach(b=>b.onclick=()=>run(b));stop();
 hero.addEventListener('click',()=>{if(active)stop()});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});window.addEventListener('pagehide',stop)
})();
