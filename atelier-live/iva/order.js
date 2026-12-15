const target="maaaswyn";
const brand='IVA',opening='Что создадим?',start=['Что у вас есть?','Нужна идея|Фото|Эскиз|Своё изделие'],details=[['Город получения','','Уфа'],['Желаемая дата','','ДД.ММ.ГГГГ'],['Ориентир по бюджету','','Если определились'],['Ваши пожелания','','*Материал, рисунок, размеры и детали']]
const suggest={'Изделие':params.get('post')==='2962'?'Гайтан':['3','8'].includes(params.get('photo'))?'Браслет':'Цепь','Мотив':params.get('post')==='2970'?'Символ':params.get('photo')==='1'?'Образок':'Медальон','Что у вас есть?':params.get('photo')||params.get('post')?'Фото':'Нужна идея','Количество':params.get('photo')==='9'?'Комплект':'Пара','Модель':params.get('photo')==='6'?'Парные':'Гладкое'}
const paths={
 pendant:['Подвеска','Для готовой цепочки укажите ширину застёжки и размер звена.',[['Мотив','Медальон|Символ|Образок|Другой'],start,['Размер подвески','','Высота или диаметр в мм']],details],
 chain:['Цепь или браслет','Замерьте длину украшения от края до края, включая застёжку.',[['Изделие','Цепь|Браслет|Гайтан|Комплект'],start,['Длина и ширина','','Длина в см, ширина звена в мм']],details],
 ear:['Серьги','Если к серьгам нужна подвеска, укажите, какой элемент повторить.',[['Количество','Пара|Одна серьга|Комплект'],start,['Размер и замок','','Высота, ширина, вид замка']],details],
 ring:['Кольцо','Для пары укажите оба размера. Если сомневаетесь в посадке, попросите о замере.',[['Модель','Гладкое|С камнем|Парные|С узором'],start,['Размер','','Внутренний диаметр в мм']],details]
}
function attachments(r){
 const a=[],id=params.get('photo'),n=params.get('post'),tone={green:'зелёный',blue:'синий',red:'вишнёвый',honey:'медовый'}[params.get('stone')]
 if(/^(1|7|14|9|6|8|16|3|13|15)$/.test(id))a.push('Из альбома IVA · фото '+id+' '+localLink(id+'.webp'))
 if(['2962','2970','2977'].includes(n))a.push('Пример из канала IVA · '+n+' https://t.me/ivajeweler/'+n)
 if(r==='pendant'&&+params.get('bail')>0&&+params.get('clasp')>0)a.push('Проём ушка — '+Number(params.get('bail')).toLocaleString('ru')+' мм, ширина замка — '+Number(params.get('clasp')).toLocaleString('ru')+' мм. Хочу уточнить совместимость.')
 if(tone&&r==='pendant')a.push('Оттенок вставки на эскизе — '+tone)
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
