'use strict';
(()=>{
 const hero=$('#home'), frames=$$('.keynote'), pictures=['Вишня','Молочная вуаль','Эспрессо']
 let frame=0,down=0
 function cover(n){
  frame=(n+3)%3
  hero.dataset.frame=String(frame)
  $('.issue').innerHTML='0'+(frame+1)+' <i></i> 03'
  frames.forEach((im,i)=>{im.classList.toggle('active',i===frame);im.setAttribute('aria-hidden',i!==frame)})
  pressed($('.strips'),frame)
  const b=$('.seal')
  b.dataset.look=String(frame)
  b.setAttribute('aria-label','Примерить образ «'+pictures[frame]+'»')
  $('.next-frame small').textContent='0'+(frame+1)+' / 03'
  $('.next-frame b').textContent=pictures[frame]
  if(!reduce())$('.next-frame span').animate([{opacity:.15,translate:'0 8px'},{opacity:1,translate:'0'}],{duration:450})
 }
 $$('.strips button').forEach((b,i)=>b.onclick=()=>cover(i))
 $('.next-frame').onclick=()=>cover(frame+1)
 const pane=$('.cover')
 pane.onpointerdown=e=>{down=e.clientX;pane.setPointerCapture(e.pointerId)}
 pane.onpointerup=e=>{if(Math.abs(e.clientX-down)>40)cover(frame+Math.sign(down-e.clientX))}
 cover(0)

 const strip=$('#paintStrip')
 for(let j=0;j<2;j++){
  const row=document.createElement('div')
  row.className='paintLoop'
  if(j)row.setAttribute('aria-hidden','true')
  palette.forEach(([label,col],i)=>{
   const b=document.createElement('button')
   if(j)b.tabIndex=-1
   b.innerHTML='<svg viewBox="0 0 40 52" aria-hidden="true"><use href="#shine"/></svg><i style="--c:'+col+'"></i>'+label
   b.setAttribute('aria-label','Примерить оттенок '+label)
   b.onclick=()=>choose([i,choice[1],choice[2]])
   row.append(b)
  })
  strip.append(row)
  if(!j)row.onfocusin=e=>{if(e.target.matches(':focus-visible'))e.target.scrollIntoView({block:'nearest',inline:'center',behavior:'instant'})}

 }
 // Choose one look according to occasion, tone and shape.
 const questions=[
  ['Какое сегодня <em>настроение?</em>',['Нежное и спокойное','Яркое, хочу акцент','Сдержанное и тёмное']],
  ['К чему тянет <em>больше?</em>',['К чистому цвету','К тонкому френчу','К мягкому сиянию']],
  ['Какую форму <em>примерим?</em>',forms]
 ]
 const match=[[4,3,5],[0,2,1],[8,11,10]]
 const notes=[
 'Глубокий красный с холодным подтоном. Особенно выразителен рядом с серебром.',
 'Ягодный розовый с прохладным отблеском. Красивый акцент к светлой одежде.',
 'Тёплый красный с каплей оранжевого. Примерьте его рядом с золотом.',
 'Пудровый розовый. На френче линия получается мягкой и едва заметной.',
 'Нежный светло-розовый для спокойного маникюра на каждый день.',
 'Сливочный оттенок с жемчужным бликом. Попробуйте его на овальной форме.',
 'Приглушённая роза с сероватым подтоном. Особенно красиво в тонкой линии по краю.',
 'Тёплый коричневый с карамельным подтоном. Попробуйте мягкий квадрат.',
 'Тёмный шоколад с красным подтоном. Здорово сочетается с гладкими кольцами.',
 'Тёплый оливковый с золотистым отливом. Примерьте с тонким френчем.',
 'Холодный серо-голубой с серебристым бликом. Цвет Невы в сумерках.',
 'Очень тёмный синий. Оставьте на кончиках узкую чернильную полосу.'
 ]
 const ask=$('#ask'),still=$('#still'),back=$('#backPoll')
 let answers=[],last=0
 function tint(n){
  const [name,c]=palette[n]
  still.style.setProperty('--lac',c)
  still.style.setProperty('--print',[4,5].includes(n)?'#47091c':'#fff9ef')
  $('#bottleColor').textContent=name
  $('#shadeID').textContent=String(n+1).padStart(2,'0')
  if(last!==n)still.dispatchEvent(new CustomEvent('tint',{detail:c}))
  last=n
 }
 function step(){
  const k=answers.length
  const col=k?match[answers[0]][answers[1]??0]:0
  tint(col)
  $('#steps').textContent=k===3?'Готово':'0'+(k+1)+' / 03'
  $$('.ticks i').forEach((el,i)=>el.classList.toggle('lit',i<=k))
  back.hidden=!k
  if(k===3){
   const look=[col,answers[2],answers[1]]
   ask.innerHTML='<h2>Ваш оттенок<br><em>'+palette[col][0]+'</em></h2><p>'+notes[col]+'</p><div class="myanswer">'+forms[answers[2]]+' · '+finishes[answers[1]]+'</div><button class="btn light" id="wear">Примерить <svg class="ico"><use href="#ar"/></svg></button><button id="again" class="plain">Заново</button>'
   $('#wear').onclick=()=>choose(look)
   $('#again').onclick=()=>{answers=[];step()}
  }else{
   ask.innerHTML='<h2>'+questions[k][0]+'</h2>'
   questions[k][1].forEach((answer,i)=>{
    const b=document.createElement('button')
    const shade=k===0?match[i][0]:match[answers[0]][k===1?i:answers[1]]
    b.className='choice-row'
    b.innerHTML='<span>'+answer+'</span><svg class="ico"><use href="#ar"/></svg>'
    b.onpointerenter=e=>{if(e.pointerType==='mouse')tint(shade)}
    b.onpointerleave=()=>tint(col)
    b.onfocus=()=>tint(shade)
    b.onclick=e=>{answers.push(i);step();
     const bounds=$('#mood').getBoundingClientRect()
     if(bounds.top>$('.head').offsetHeight+12 || (k===2 && $('#wear').getBoundingClientRect().bottom>innerHeight)){
      window.scrollBy({top:Math.min(bounds.bottom-innerHeight+5,bounds.top-$('.head').offsetHeight+Math.max(0,bounds.height-innerHeight+$('.head').offsetHeight)),behavior:reduce()?'instant':'smooth'})
     }
     if(e.detail===0)ask.querySelector('button').focus({preventScroll:true})}
    ask.append(b)
   })
  }
  if(!reduce())ask.animate([{opacity:0,transform:'translateY(13px)'},{opacity:1,transform:'none'}],{duration:450,easing:'ease-out'})
 }
 back.onclick=()=>{answers.pop();step()}
 step()
 $('.spin').onclick=()=>{still.dispatchEvent(new Event('spin'));if(!reduce())$('.stand').animate([{rotate:'-14deg'},{rotate:'346deg'}],{duration:850})}
 const bottleObserver=new IntersectionObserver(entries=>{
  if(!entries[0].isIntersecting)return
  bottleObserver.disconnect()
  if(location.protocol!=='file:')import('./vial.js').then(m=>m.start(still,reduce)).catch(()=>still.classList.add('simple'))
 },{rootMargin:'560px'})
 bottleObserver.observe(still)

 const beds=$('.compareBeds'),control=$('#vs')
 let pinned=null
 function compare(){
  const on=!!pinned
  control.setAttribute('aria-pressed',on)
  $('#stage').classList.toggle('comparing',on)
  beds.hidden=!on;samples.hidden=on
  control.querySelector('span').textContent=on?'Готово':'Сравнить'
  $('#shadeH').textContent=on?'Справа ваш новый вариант':'Оттенок'
  if(!on)return
  ;[pinned,choice].forEach((v,i)=>{
   const el=beds.children[i]
   render(el.querySelector('canvas'),v)
   el.querySelector('span').textContent=palette[v[0]][0]
   el.querySelector('canvas').setAttribute('aria-label',nameOf(v))
  })
 }
 function stopCompare(){pinned=null;compare()}
 control.onclick=()=>{
  if(pinned){stopCompare();return}
  pinned=choice.slice()
  const alt=saved.find(s=>!equal(s,pinned))
  choice=alt?alt.slice():[norm(choice[0]+1),choice[1],choice[2]]
  compare();display()
 }
 const left=beds.firstElementChild
 left.setAttribute('role','button');left.tabIndex=0;left.setAttribute('aria-label','Поменять варианты местами')
 left.onclick=()=>{[pinned,choice]=[choice.slice(),pinned.slice()];display()}
 left.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();left.click()}}
 document.addEventListener('polishchange',()=>{if(pinned)compare()})
 document.addEventListener('click',e=>{if(pinned&&e.target.closest('[data-look],[data-town],.paintLoop,#wear,#kept'))stopCompare()},true)
 const city=[[5,1,2],[10,2,0],[0,0,0]]
 $$('[data-town]').forEach((b,i)=>b.onclick=()=>choose(city[i]))
 // Keep the spatial rhythm tied to the actual scroll position.
 let waiting=false
 const spread=$('#petersburg'),prints=$$('.prints button'),sticker=$('.seal text')
 function move(){
  waiting=false
  const simple=reduce()
  const y=hero.getBoundingClientRect().top
  if(y+hero.offsetHeight>=-20){
   const dy=simple?0:Math.max(0,-y)
   pane.style.setProperty('--par',dy*.17+'px')
   sticker.style.rotate=dy*.26+'deg'
  }
  const top=spread.getBoundingClientRect().top
  if(top<innerHeight+90&&top>-spread.offsetHeight){
   const r=simple?0:Math.max(-1,Math.min(1,(top+spread.offsetHeight*.5-innerHeight*.5)/innerHeight))
   prints.forEach((el,i)=>el.style.setProperty('--drift',r*[68,-53,86][i]+'px'))
  }
 }
 const tick=()=>{if(!waiting){waiting=true;requestAnimationFrame(move)}}
 window.addEventListener('scroll',tick,{passive:true});window.addEventListener('resize',tick);move()
 const reveal=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('inframe');reveal.unobserve(e.target)}}),{rootMargin:'0px 0px -4% 0px'})
 for(const item of $$('.poll,.prints,.bigend,.workbench,.faq,.spread')){item.classList.add('take');reveal.observe(item)}
})()

;(()=>{
 const card=$('#pass')
 const update=()=>{
  $('#picked').textContent=palette[choice[0]][0]
  $('#desc').textContent=forms[choice[1]]+' · '+finishes[choice[2]]
  $('.stub small').textContent='№ '+String(choice[0]+1).padStart(2,'0')
  card.style.setProperty('--stock',palette[choice[0]][2])
  render($('.stub canvas'),choice)
 }
 update()
 document.addEventListener('polishchange',update)
 card.onclick=()=>$('#download').click()
 $('#another').onclick=()=>stage.scrollIntoView({block:'start',behavior:reduce()?'instant':'smooth'})
 card.onpointermove=e=>{
  if(reduce()||e.pointerType==='touch')return
  const r=card.getBoundingClientRect()
  const x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5
  card.style.transform='perspective(950px) rotateX('+(-y*23)+'deg) rotateY('+(x*22)+'deg)'
 }
 card.onpointerleave=()=>card.style.removeProperty('transform')
})()
