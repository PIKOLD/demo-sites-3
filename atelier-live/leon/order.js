const target="leon_jeweler";
const brand='LEON',opening='Выберите изделие',postId=params.get('post')
const finish=['Металл',params.get('finish')==='gold'?'Золото|Серебро|Нужен совет':'Серебро|Золото|Нужен совет'],city=['Город получения','','Санкт-Петербург'],engrave=['Гравировка и пожелания','','*Текст с учётом регистра, место на замке'],len=['Длина цепи','','В см, вместе с замком'],wrist=['Обхват запястья','','В см, без прибавки'],mass=['Желаемый вес','','В граммах']
const suggest={}
const presetMeasures={}
for(const [id,name] of [['neck','Длина цепи'],['hand','Обхват запястья']]){
 const x=params.get(id)
 if(x&&/^\d{1,4}([.,]\d{1,2})?$/.test(x)&&Number(x.replace(',','.'))>0)presetMeasures[name]=x.replace('.',',')+' см'
}
const paths={
 chain:['Цепь','Свою подвеску сфотографируйте рядом с линейкой. Важно, чтобы застёжка прошла через ушко.',[['Плетение',postId==='114'?'Принц|Рамзес|Другое':'Рамзес|Принц|Другое'],finish,['Как носить','Отдельно|С подвеской|К браслету']],[len,mass,city,engrave]],
 bracelet:['Браслет','Укажите точный обхват. Желаемую свободу посадки отметьте отдельно.',[['Плетение',postId==='127'?'Двойной якорь|Рамзес|Другое':'Рамзес|Двойной якорь|Другое'],finish,['Посадка','Свободная|Плотная|По образцу']],[wrist,mass,city,engrave]],
 set:['Цепь и браслет','Если желаемый вес одинаковый, звенья браслета могут получиться крупнее.',[['Плетение','Рамзес|Другое'],finish,['Ширина','Одинаковая|Разная|Нужен совет']],[len,wrist,['Вес цепи и браслета','','Каждого отдельно, в граммах'],city,engrave]],
 other:['Индивидуальная работа','Можно опираться на готовую работу или свой эскиз.',[['Изделие',postId==='124'?'Серьги|Кольцо|Другой проект':'Кольцо|Серьги|Другой проект'],['Материал','Золото|Серебро|Обсудим']],[['Размер'],['Вставки'],city,['Задача','','*Орнамент, металл, бюджет и другие детали']]]
}
function attachments(r){
 let list=[],title={114:'Цепь «Принц»',124:'Серьги «Шампань»',127:'Браслет «Двойной якорь»',131:'Кольцо с орнаментом',134:'Браслет «Рамзес»',138:'Цепь «Рамзес»'}[postId]
 if(title)list.push('Ориентир — '+title+' https://t.me/leon_m_j/'+postId)
 let letters=params.get('letters'),mass={fine:'тонкое',medium:'среднее',bold:'крупное'}[params.get('mass')]
 if(r!=='other'&&mass)list.push('Звено — '+mass)
 if(r!=='other'&&letters)list.push('Эскиз надписи — '+letters.slice(0,5))
 return list
}

const form=$('#order'),area=$('#fields'),head=$('h2',form),back=$('.back',form),next=$('[type=submit]',form),counts=['Направление','Выбор','Подробности','Сообщение']
let route=Object.hasOwn(paths,params.get('path'))?params.get('path'):Object.keys(paths)[0],step=0,chosen={},edited='',generated='',skipRef=false

const bindWords=s=>s.replace(/(^|\s)(а|и|в|с|к|у|на|за|до|от|для|по|из|о|не|или) (?=\S)/gi,'$1$2\u00a0')
const create=(tag,cls,txt)=>{const el=document.createElement(tag);el.className=cls;el.textContent=bindWords(txt);return el}
const localLink=f=>new URL(f,location.href).href
function opt(name,items,current){
 let group=create('div','choices','')
 for(const [k,label] of Object.entries(items)){
  const el=create('label','',''),field=document.createElement('input');field.name=name;field.type='radio';field.value=k;field.checked=k===current;field.required=true
  el.append(field,create('span','',label));group.append(el)
 }
 return group
}
function data(){
 return paths[route]
}
function show(focus=false){
 const [name,desc,parts,details]=data(),ref=skipRef?[]:attachments(route)
 const strip=$$('.stack img')
 strip.forEach((img,j)=>img.classList.toggle('current',j===(Object.keys(paths).indexOf(route)%strip.length)))
 $('#count').textContent=(step+1)+' / 4  ·  '+counts[step]
 $('progress').value=step+1
 back.hidden=step===0;next.hidden=step===3
 next.firstChild.textContent=step===2?'Собрать сообщение ':'Далее '
 head.textContent=bindWords([opening,name,'Что важно учесть?','Ваше сообщение'][step])
 area.replaceChildren()
 if(!step){
  area.append(opt('route',Object.fromEntries(Object.entries(paths).map(([k,v])=>[k,v[0]])),route),create('p','tip',desc))
  if(ref.length){
   const added=create('div','attached',ref.map(x=>x.split('https:')[0]).join('\n'))
   const rm=create('button','remove','Убрать из заявки');rm.type='button';rm.onclick=()=>{skipRef=true;show()}
   const shots=create('div','samples-order','')
   const files=ref.map(x=>x.match(/\/(\d+\.webp)$/)?.[1]).filter(Boolean)
   for(const file of new Set(files)){
    const picture=new Image();picture.src=file;picture.dataset.sample='';picture.alt='Выбранная работа';shots.append(picture)
   }
   if(files.length)added.append(shots)
   added.append(rm);area.append(added)
  }
 }else if(step===1||step===2){
  const list=step===1?parts:details
  area.append(create('p','tip',step===1?desc:'Заполните только те поля, которые уже можете. Остальное обсудите с мастером.'))
  for(let [k,items,example] of list){
   const fieldset=document.createElement('fieldset')
   fieldset.append(create('legend','',k))
   if(items){
    const values=items.split('|')
    fieldset.append(opt(k,Object.fromEntries(values.map(s=>[s,s])),chosen[k]||(!skipRef&&values.includes(suggest[k])?suggest[k]:values[0])))
   }else{
    const input=document.createElement(example?.startsWith('*')?'textarea':'input')
    input.name=k;input.value=chosen[k]??(typeof presetMeasures==='object'&&presetMeasures[k]||'');input.maxLength=input.tagName==='INPUT'?86:350;input.placeholder=(example||'').replace(/^\*/,'')
    input.setAttribute('aria-label',k)
    if(example==='ДД.ММ.ГГГГ'){
     input.type='date';let date=new Date();date.setMinutes(date.getMinutes()-date.getTimezoneOffset());input.min=date.toISOString().slice(0,10)
    }
    fieldset.append(input)
   }
   area.append(fieldset)
  }
 }else{
  const msg=['Здравствуйте! Хочу обратиться в '+brand+'.','Интересует: '+name+'.',...ref,...[...parts,...details].flatMap(([k])=>chosen[k]?.trim()?[k+': '+(chosen[k].match(/^\d{4}-\d\d-\d\d$/)?chosen[k].split('-').reverse().join('.'):chosen[k])]:[]),'Подскажите, пожалуйста, возможные сроки и стоимость.'].join('\n')
  if(generated!==msg){edited=generated=msg}
  const box=create('textarea','draft','');box.setAttribute('aria-label','Текст для Telegram');box.maxLength=2000
  box.value=edited
  const launch=create('a','cta','Открыть в Telegram'),copy=create('button','copy','Скопировать текст')
  copy.type='button';launch.target='_blank';launch.rel='noopener noreferrer'
  const sync=()=>{
   edited=box.value
   if(edited.trim()){launch.href='https://t.me/'+target+'?text='+encodeURIComponent(edited);launch.removeAttribute('aria-disabled')}
   else{launch.removeAttribute('href');launch.setAttribute('aria-disabled',true)}
   copy.disabled=!edited.trim();copy.textContent='Скопировать текст'
  }
  box.oninput=sync;sync()
  copy.onclick=async()=>{
   try{await navigator.clipboard.writeText(edited);copy.textContent='Скопировано'}catch{box.focus();box.select();copy.textContent='Выделено для копирования'}
  }
  area.append(create('p','tip','Можно изменить текст здесь или в Telegram. Сообщение отправите вы. Если есть фото или набросок, приложите его в переписке.'),box,launch,copy)
 }
 if(focus){
  head.focus({preventScroll:true})
  if($('#steps').getBoundingClientRect().top<0 || window.innerWidth<801)$('#steps').scrollIntoView({block:'start'})
 }
}
area.addEventListener('change',e=>{
 if(e.target.name==='route'){
  const k=e.target.value
  if(route!==k){route=k;chosen={};show();$('input:checked',area).focus({preventScroll:true})}
 }
})
function remember(){if(step===1||step===2)Object.assign(chosen,Object.fromEntries(new FormData(form)))}
form.onsubmit=e=>{e.preventDefault();if(step===3)return;remember();step++;show(true)}
back.onclick=()=>{remember();step--;show(true)}
show()
