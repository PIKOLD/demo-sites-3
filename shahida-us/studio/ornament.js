(()=>{
 const line=document.body.dataset.style==='line';
 const reduced=matchMedia('(prefers-reduced-motion:reduce)');
 const q=s=>document.querySelector(s);
 const many=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
 const leaf=(angle,scale,offset)=>'<g transform="rotate('+angle+') scale('+scale+') translate(0 '+offset+')">'+
 '<path d="M0 0C-20 -39 -55 -81 -10 -143C-14 -89 57 -73 0 0Z" fill="url(#blade)" stroke="#bc755e" stroke-width="1.1"/>'+
 many(13,j=>'<path d="M1 0 Q'+(j*5-46)+' -66 -10 -143" fill="none" stroke="#994138" stroke-opacity=".44" stroke-width=".65"/>')+'</g>';
 const petals=(n,off,sca)=>many(n,i=>'<g transform="rotate('+(off+360*i/n)+') scale('+(sca*(1+.062*Math.sin(i*56)))+')">'+
 '<path d="M0 2C-30 -44 -116 -128 -42 -171 C-18 -183 0 -161 25 -174 C58 -189 88 -152 63 -100 Q41 -46 0 2Z" fill="url(#petal)" stroke="#b97565" stroke-width=".94"/>'+
 many(36,j=>'<path d="M0 1 C'+(j*.8-17)+' -41 '+(j*5-92)+' -103 '+(j*2.9-54)+' '+(-156+10*Math.sin(j*.17))+'" fill="none" stroke="'+(j%4?'#aa533c':'#fff8d9')+'" stroke-opacity="'+(j%4?.36:.85)+'" stroke-width=".68"/>')+'</g>');
 const flower=()=>'<g class="blossom">'+petals(7,24,1)+petals(6,0,.7)+petals(5,37,.45)+many(37,i=>'<g transform="rotate('+(360/37*i)+')"><path d="M0 0Q-4 -12 2 -'+(21+i%7*2)+'" stroke="#771825" stroke-width="1.4"/><circle cx="2" cy="-'+(21+i%7*2)+'" r="2.1" fill="#ae6329" stroke="#fff0af" stroke-width=".7"/></g>')+'<circle r="13" fill="url(#pollen)"/></g>';
 const defs=line?'<linearGradient id="gilt"><stop stop-color="#710012"/><stop offset=".24" stop-color="#ff566a"/><stop offset=".41" stop-color="#ffd6a7"/><stop offset=".59" stop-color="#ef3956"/><stop offset=".74" stop-color="#ffb98a"/><stop offset="1" stop-color="#89051e"/></linearGradient>':
 '<radialGradient id="pollen" cx=".38" cy=".3" r=".68"><stop stop-color="#fff8b4"/><stop offset=".5" stop-color="#dc9552"/><stop offset="1" stop-color="#5e1a0c"/></radialGradient>'+
 '<linearGradient id="petal" x1=".47" y1="1" x2=".29" y2="0"><stop stop-color="#870d30"/><stop offset=".32" stop-color="#ce5769"/><stop offset=".74" stop-color="#ffd9c2"/><stop offset=".97" stop-color="#fff6ed"/><stop offset="1" stop-color="#f3cdb1"/></linearGradient>'+
 '<linearGradient id="blade"><stop stop-color="#ab6c57"/><stop offset=".57" stop-color="#ffebce"/><stop offset="1" stop-color="#b36a4d"/></linearGradient><g id="bloomPetal">'+flower()+'</g>';
 const library=document.createElementNS('http://www.w3.org/2000/svg','svg');
 library.style.cssText='width:0;height:0;position:absolute;pointer-events:none';library.setAttribute('aria-hidden','true');library.innerHTML='<defs>'+defs+'</defs>';document.body.prepend(library);
 function art(host,cls,variant=0){
  if(!host)return;
  const el=document.createElement('div');el.className='engrave '+cls;el.setAttribute('aria-hidden','true');
  let drawing='';
  if(line){
   if(variant===1){
    drawing=many(43,i=>'<ellipse transform="rotate('+(i*3.48-45)+' 300 300)" cx="300" cy="300" rx="'+(284-i*.65)+'" ry="'+(61+i*1.08)+'" stroke="url(#gilt)" stroke-width="1.45" fill="none"/>');
   }else{
    drawing=many(48,i=>{
     const x=i/47;
     const d='M -100 '+(467+159*x)+' C '+(90+231*x)+' '+(532-36*x)+' '+(491-113*x)+' '+(82+432*x)+' '+(224-75*x)+' '+(144+69*x)+' C '+(69-85*x)+' '+(186+216*x)+' '+(139+18*x)+' '+(590-352*x)+' '+(380+47*x)+' '+(425-167*x)+' S 604 '+(61+293*x)+' 740 '+(107+194*x);
     return '<path d="'+d+'" fill="none" stroke="url(#gilt)" stroke-width="'+(i%4===0?2.15:1.03)+'" pathLength="1"/>';
    })
   }
  }else{
   drawing='<g fill="none" stroke="#ae6d4a" stroke-width="1.65"><path class="vine" pathLength="1" d="M40 573 C46 338 370 467 324 183 Q310 49 545 62M201 409Q305 361 454 418 Q504 439 548 364 M238 383 Q121 363 119 171"/></g>'+
   '<g transform="translate(113 444)">'+leaf(13,.96,0)+leaf(74,.9,-4)+'</g>'+
   '<g transform="translate(317 194)">'+leaf(-28,.98,0)+leaf(43,1.17,-6)+'</g>'+
   '<g transform="translate(409 401)">'+leaf(41,1.1,0)+leaf(134,.82,-3)+'</g>'+
   '<g transform="translate(116 244)">'+leaf(-27,.87,0)+leaf(17,1,-3)+'</g>'+
   '<use href="#bloomPetal" transform="translate(432 125) scale(.47)"/><use href="#bloomPetal" transform="translate(183 423) scale(.53)"/><g class="flourish"><use href="#bloomPetal" transform="translate(308 295) scale(.94)"/></g>';
   if(variant===1)drawing='<use href="#bloomPetal" transform="translate(300 300) scale(1.57)"/>';
  }
  el.innerHTML='<svg viewBox="0 0 600 600" fill="none" xmlns="http://www.w3.org/2000/svg">'+drawing+'</svg>';
  host.prepend(el)
 }
 art(q('.portraitshow,.lookbook'),'heroMark');
 art(q('.opening,.cover'),'skyMark',1);
 art(q('#firstVisit .fv-art'),'foilMark',1);
 art(q('#services'),'menuMark');
 art(q('.arttop'),'artMark',1);
 art(q('#give'),'giftMark');
 art(q('#team'),'teamMark');
 art(q('.inside'),'localMark',1);
 if(!line)art(q('.deck'),'deckMark',1);
 if(!line)art(q('#firstVisit .fv-card'),'petalCard',1);
 const nav=q('header.wrap');
 if(nav)nav.insertAdjacentHTML('beforeend','<div class="travel" aria-hidden="true"></div>');
 const concierge=q('.concierge');
 const narrow=matchMedia('(max-width:1080px)');
 function pinHelp(){
  if(!nav||!concierge)return;
  if(narrow.matches)nav.querySelector('.openMenu').before(concierge);
  else document.body.append(concierge);
 }
 pinHelp();
 narrow.addEventListener('change',pinHelp);
 function progress(){
  const track=q('.travel');
  if(track)track.style.transform='scaleX('+Math.min(1,Math.max(0,scrollY/(document.documentElement.scrollHeight-innerHeight||1)))+')';

 }
 let tick=false;
 const walk=()=>{if(tick)return;tick=true;requestAnimationFrame(()=>{tick=false;progress()})};
 addEventListener('scroll',walk,{passive:true});addEventListener('resize',walk);addEventListener('click',walk);progress();
 art(q('.pricegrid .brief'),'pageMark');
 art(q('.questions'),'faqMark',1);
 const targets=[...document.querySelectorAll('.engrave')];
 const seen=new Set();
 const io=new IntersectionObserver(entries=>{
  entries.forEach(({target,isIntersecting})=>{
   if(isIntersecting){seen.add(target);target.classList.add('inked')}else seen.delete(target);
   target.classList.toggle('awake',isIntersecting)
  });
  request()
 },{rootMargin:'50px'});
 targets.forEach(t=>io.observe(t));
 let raf=0;
 function request(){
  if(raf||reduced.matches)return;
  raf=requestAnimationFrame(()=>{
   raf=0;
   const h=innerHeight;
   const measure=[...seen].map(t=>[t,t.getBoundingClientRect()]);
   for(const [t,r] of measure){
    const progress=Math.max(-1,Math.min(1,(r.y+r.height/2-h*.5)/h));
    t.firstChild.style.setProperty('--revolve',(line?22:14)*progress+'deg');
   }
  });
 }
 addEventListener('scroll',request,{passive:true});addEventListener('resize',request);
})();
