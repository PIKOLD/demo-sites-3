// Общий клиент для сайта и конструктора. Ключей в браузере нет.
window.Studio=(()=>{
 const local=location.protocol==='file:';
 const api=location.hostname==='pikold.github.io'?'https://functions.yandexcloud.net/d4eb1s39a4qg7vccl4iv?route=':'/api/';
 async function fetchTimed(url,options,ms){
   const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),ms);
   try{return await fetch(url,{...options,signal:controller.signal})}finally{clearTimeout(timer)}
 }
 const ready=local?Promise.resolve(null):fetchTimed(api+'config',{},11000).then(r=>r.json()).then(c=>c.studio==='KUKHTA'?c:null).catch(()=>null);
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
   if(!await ready)throw Error('Связаться со студией можно в мессенджере.');
   let res;
   try{
     const r=await fetchTimed(api+path,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)},20000);
     res=await r.json();
   }catch{throw Error('Нет ответа сервера. Проверьте связь и повторите попытку.')}
   if(!res.ok)throw Error(res.error||'Не удалось получить ответ. Попробуйте ещё раз.');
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
 async function submit(data,root,msg){
   const c=await ready;
   const res=c?await post('lead',{...data,source:source()}):null;
   if(!root.isConnected)return;
   root.innerHTML='<div class="ku-result" role="status"><div class="eb">KUKHTA · Петербург</div><h3></h3><p></p></div>';
   const out=root.firstChild;
   out.querySelector('h3').textContent=c?.reports?'Заявка №'+res.id+' принята':'Напишите в студию';
   out.querySelector('p').textContent=(c?.reports?'Чтобы обсудить детали, выберите мессенджер. ':'Автоматическая отправка в студию недоступна. ')+'Мы подготовили текст. Нажмите «Отправить» в чате. Время подтвердит администратор.';
   contacts(out,'Здравствуйте! Меня зовут '+data.name+'. '+msg+(c?.reports?' Заявка №'+res.id+'.':''));
   try{localStorage.setItem('ku.offer',Date.now())}catch{}
 }
 return {ready,post,source,id,submit,contacts,validate,policy};
})();
