const target="loguachris";
const brand='Chris Johnson',opening='С чего начнём?',material=['Материал','','Если известен'],size=['Размер или длина','','Укажите единицы измерения'],note=['Пожелания','','*Детали, бюджет и желаемая дата']
const suggest={'Задача':params.get('task')==='replace'?'Замена вставки':'Новое изделие','Изделие':({1:'Кольцо',2:'Кольцо',5:'Браслет',10:'Подвеска',12:'Подвеска',14:'Кольцо'})[params.get('form')||params.get('color')],'Что важнее':params.get('form')?(params.get('color')?'Всё вместе':'Форма'):'Цвет'}
const paths={
 jewel:['Подбор украшения','Если добавили фото, отдельно отметьте, что хотите изменить в исходной работе.',[['Изделие','Серьги|Кольцо|Подвеска|Браслет|Другое'],['Что важнее','Цвет|Форма|Смысл подарка|Всё вместе']],[material,size,note]],
 stone:['Подбор камня','При подборе к существующему изделию пригодится фото оправы.',[['Задача','Новое изделие|Замена вставки|Для готовой оправы'],['Количество','Одна вставка|Пара|Несколько']],[material,['Размер вставки','','Длина, ширина, глубина в мм'],note]],
 engrave:['Лазерная гравировка','Проверьте написание, пробелы и знаки. Снимите поверхность для надписи рядом с линейкой.',[['Место','Внутри кольца|Снаружи кольца|Подвеска|Другое'],material],[['Текст или уточнение к эскизу','','Можно добавить символы'],['Размер площадки'],note]],
 repair:['Ремонт','Сфотографируйте повреждённую деталь крупно. Приложите снимок к сообщению в Telegram.',[['Предмет','Украшение|Очки|Часы'],material],[['Изделие или модель'],['Повреждение','','*Что требуется восстановить'],note]]
}
function attachments(r){
 let a=[]
 if(r==='jewel'||r==='stone'){
  for(const [k,v] of [['color','Цвет'],['form','Форма']]){
   let id=params.get(k)
   if(/^(15|7|11|12|13|2|6|14|5|10|8|1)$/.test(id))a.push(v+' · фото '+id+' '+localLink(id+'.webp'))
  }
  let color={blue:'синий',green:'зелёный',red:'красный',pink:'розовый',ice:'бесцветный'}[params.get('stone')],shape={round:'круг',cushion:'кушон',oval:'овал'}[params.get('shape')]
  if(color&&shape)a.push('Вставка на эскизе — '+color+' оттенок, форма '+shape)
 }
 if(r==='repair'&&params.get('task')==='lock')a.push('Нужен ремонт застёжки.')
 if(r==='engrave'){
  let font={serif:'с засечками',plain:'прямой',italic:'курсив'}[params.get('script')]
  if(font)a.push('Шрифт — '+font)
  if(params.get('letters'))a.push('Эскиз надписи — «'+params.get('letters').slice(0,50)+'»')
 }
 return a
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
