// Общий клиент для сайта и конструктора. Ключей в браузере нет.
window.Studio=(()=>{
 const local=location.protocol==='file:';
 const api=location.hostname==='pikold.github.io'?'https://functions.yandexcloud.net/d4eb1s39a4qg7vccl4iv?route=':'/api/';
 async function fetchTimed(url,options,ms){
   const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),ms);
   try{return await fetch(url,{...options,signal:controller.signal})}finally{clearTimeout(timer)}
 }
 const configure=()=>local?Promise.resolve(null):fetchTimed(api+'config',{},11000).then(r=>r.json()).then(c=>c.studio==='KUKHTA'?c:null).catch(()=>null);
 let ready=configure();
 async function config(){
   if(!await ready && !local)ready=configure();
   return ready;
 }
 const query=new URLSearchParams(location.search);
 let attr='';
 try{
   const fields=['utm_source','utm_medium','utm_campaign','utm_content','utm_term'];
   if(fields.some(k=>query.has(k)))sessionStorage.setItem('ku.source',fields.filter(k=>query.has(k)).map(k=>k.slice(4)+'='+query.get(k).slice(0,42)).join(' · '));
   attr=sessionStorage.getItem('ku.source')||'';
 }catch{}
 function source(){return [location.pathname.split('/').filter(Boolean).pop()||'Главная',attr].filter(Boolean).join(' · ').slice(0,345)}
 function id(){return Array.from(crypto.getRandomValues(new Uint8Array(18)),b=>b.toString(16).padStart(2,'0')).join('')}
 async function post(path,data){
   if(!await config())throw Error('Связаться со студией можно в мессенджере.');
   let res;
   try{
     const r=await fetchTimed(api+path,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)},20000);
     res=await r.json();if(!r.ok)res.ok=false;
   }catch{throw Error('Нет ответа сервера. Проверьте связь и повторите попытку.')}
   if(res?.ok!==true)throw Error(res?.error||'Не удалось получить ответ. Попробуйте ещё раз.');
   return res;
 }
 const policy='<a href="https://e-kukhta.ru/privacy-policy/" target="_blank" rel="noopener">обработку персональных данных</a>';
 function contacts(root,message){
   const box=document.createElement('div');box.className='ku-links';
   const text=document.createElement('p');text.textContent=message;box.append(text);
   for(const [name,url] of [['Telegram','https://t.me/katekukhta?text='],['WhatsApp','https://wa.me/79111595936?text=']]){
     const a=document.createElement('a');a.className='btn '+(name==='Telegram'?'btn-o':'btn-g');a.textContent=name;a.href=url+encodeURIComponent(message);a.target='_blank';a.rel='noreferrer';box.append(a);
   }
   const copy=document.createElement('button');copy.type='button';copy.textContent='Скопировать текст';
   copy.onclick=async()=>{try{await navigator.clipboard.writeText(message);copy.textContent='Текст скопирован'}catch{const s=getSelection();s.selectAllChildren(text);copy.textContent='Текст выделен — скопируйте его'}};
   box.append(copy);root.append(box)
 }
 function validate(name,p,ok){
   if(!name.trim()||name.trim().length>60)return 'Укажите имя до 60 символов';
   if(!/^(?:[78])?[3489]\d{9}$/.test(p.replace(/\D/g,'')))return 'Проверьте номер телефона с кодом +7';
   if(!ok)return 'Подтвердите согласие на обработку данных';
   return '';
 }
 // Contacts live only in this document. Never put them into a link or storage.
 const draft={};
 const labels={brows:'Брови',lips:'Губы',eyes:'Веки',remove:'Удаление',laser:'Лазерная эпиляция',correction:'Коррекция',school:'Обучение',advanced:'Повышение квалификации',model:'Модель'};
 function select(key){
   if(key&&!Object.hasOwn(labels,key)&&!Object.hasOwn(window.KUKHTA?.S||{},key))return;
   try{sessionStorage.setItem('ku.service',key||'')}catch{}
   draft.service=key||'';
 }
 function choice(){
   let key=draft.service;
   if(key===undefined)try{key=sessionStorage.getItem('ku.service')}catch{}
   const svc=Object.hasOwn(window.KUKHTA?.S||{},key)?window.KUKHTA.S[key]:null;
   const zone=svc?({rm:'remove',corr:'correction'}[key.split('-')[0]]||key.split('-')[0]):key;
   return {id:svc?key:'',zone:Object.hasOwn(labels,zone)?zone:'',label:svc?.n||(Object.hasOwn(labels,zone)?labels[zone]:'')};
 }
 const attempts=new Map();
 function attempt(data){
   const signature=JSON.stringify({...data,id:undefined,source:undefined});
   if(!attempts.has(signature))attempts.set(signature,{key:data.id||id()});
   return attempts.get(signature);
 }
 async function submit(data,root,msg){
   const state=attempt(data);
   draft.name=data.name;draft.phone=data.phone;
   const fields=root.querySelectorAll('input,select');
   fields.forEach(el=>el.disabled=true);
   try{
     if(!state.result){
       if(!state.pending)state.pending=(async()=>{
         const cfg=await config();
         if(!cfg?.reports)throw Error('Автоматическая отправка недоступна.');
         const res=await post('lead',{...data,id:state.key,source:source()});
         if(!/^[A-Za-z0-9_-]{1,64}$/.test(String(res.id||'')))throw Error('Нет номера заявки.');
         return res;
       })().finally(()=>{state.pending=null});
       state.result=await state.pending;
     }
   }catch(error){
     fields.forEach(el=>el.disabled=false);
     throw error;
   }
   if(!root.isConnected)return;
   root.innerHTML='<div class="ku-result" role="status"><div class="eb">KUKHTA · Петербург</div><h3></h3><p></p></div>';
   const out=root.firstChild;
   out.querySelector('h3').textContent='Заявка №'+state.result.id+' сохранена';
   out.querySelector('p').textContent=(data.kind==='offer'?'Сумму списания согласуйте с администратором. ':'')+'Время визита ещё не подтверждено. Выберите мессенджер и отправьте подготовленный текст в чате.';
   contacts(out,'Здравствуйте! '+msg);
   try{localStorage.setItem('ku.offer',Date.now())}catch{}
 }
 function retry(el,msg){
   el.textContent='Отправка не подтверждена. Повторите попытку или ';
   const link=document.createElement('a');
   link.href='https://t.me/katekukhta?text='+encodeURIComponent('Здравствуйте! '+msg);
   link.rel='noreferrer';link.target='_blank';link.textContent='напишите Екатерине в Telegram';
   el.append(link);
 }
 return {choice,select,get ready(){return ready},config,post,source,id,submit,contacts,validate,policy,draft,retry};
})();
