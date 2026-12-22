/* Perfect Place — web companion. Only public service choices move to Telegram.
   Conversation text stays out of URLs, web storage, analytics and the callback form. */
(() => {
  'use strict';
  if(document.getElementById('mayaBox'))return;
  const base = new URL('.',document.currentScript.src);
  const api = 'https://bba8ifkksa4v3tlqsf4r.containers.yandexcloud.net';
  const gg = 'https://perfectplacestudio.glossgenius.com/';
  const page = location.pathname.split('/').pop().replace(/\.html$/,'') || 'index';
  const entry=document.documentElement.dataset.ppSource;
  const source=['profile','qr','maps','reels'].includes(entry)?entry:'site';
  const tg = 'https://t.me/PerfectPlacePAAdminBot?start=web_';
  const official = 'perfectplacepmu@gmail.com';
  const timeKey='pp.privilege.dismissed.v1';
  const asset = name => new URL('maya/'+name+'.jpg',base).href;
  const icon = (path) => '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.7" aria-hidden="true"><path d="'+path+'"/></svg>';
  const arrow=icon('M5 12h14m-6-6 6 6-6 6');
  const ext=icon('M6 18 18 6M7 6h11v11');
  const close=icon('m6 6 12 12M18 6 6 18');
  const node=(tag,c,txt)=>{const x=document.createElement(tag);if(c)x.className=c;if(txt!=null)x.textContent=txt;return x};
  const put=(p,...nodes)=>{for(const x of nodes)p.append(x);return p};
  const btn=(txt,fn,c='ma-chip')=>{const x=node('button',c,txt);x.type='button';x.onclick=fn;return x};
  const link=(txt,url,c='ma-chip')=>{
    const x=node('a',c,txt);
    if(!/^(https:\/\/(t\.me|perfectplacestudio\.glossgenius\.com|www\.perfectplacebeauty\.com|www\.google\.com)\/|tel:\+14452147232|mailto:perfectplacepmu@gmail\.com\?)/.test(url))throw new Error('Unsupported destination');
    const channel=source==='site'?'':source+'_';
    const locale=lang==='ru'?'ru_':languageSelected?'en_':'';
    x.href=url.startsWith(tg)?tg+channel+locale+url.slice(tg.length):url;
    if(url.startsWith('https:')){x.target='_blank';x.rel='noopener noreferrer';x.insertAdjacentHTML('beforeend',ext)}
    return x;
  };
  const rememberDismissal=()=>{try{localStorage.setItem(timeKey,String(Date.now()))}catch{}};
  const snoozed=()=>{try{return Date.now()-Number(localStorage.getItem(timeKey)||0)<30*86400000}catch{return false}};
  const allowedPhotos=new Set('nano powder eyes lips brows lashes makeup laser men sugar removal'.split(' '));
  let lang='en',mode='menu',state={},previousContext=0,sourceView='',busy=false,stage=0,controller,history=[],userInteracted=false;
  let mainCard=tg+'card',continueUrl=tg+'menu',lastFocus,languageSelected=false;
  const t=(en,ru)=>lang==='ru'?ru:en;
  const landing={pmu:'pmu',laser:'packages',prices:'prices',portfolio:'works',gift:'gift',care:'visit',contact:'where',journal:'prepare'}[page]||'menu';
  const dock=node('div','maya-dock');
  const launch=btn('',()=>open('resume'),'ma-launch');
  launch.innerHTML='<img width="39" height="39" alt="" src="'+asset('avatar')+'"><span>Ask Maya</span>';
  launch.setAttribute('aria-label','Ask Maya, virtual assistant');
  const cardTab=btn('$50 card',()=>open('card'),'ma-card-tab');
  cardTab.setAttribute('aria-label','Open the $50 privilege card');
  const box=node('dialog','ma-box');box.id='mayaBox';box.setAttribute('aria-labelledby','maName');
  box.innerHTML='<div class="ma-pane"><div class="ma-top"><img width="40" height="40" src="'+asset('avatar')+'" alt=""><div class="ma-id"><strong id="maName">Maya</strong><small></small></div><button type="button" class="ma-lang"></button><button type="button" aria-label="Close" class="ma-x" autofocus>'+close+'</button></div><nav class="ma-nav"></nav><div class="ma-scroll" tabindex="-1"></div><form class="ma-type" method="dialog"><div><input maxlength="340" name="question" autocomplete="off" required><button type="submit">'+arrow+'</button></div><small></small></form></div>';
  const $=sel=>box.querySelector(sel);
  const nav=$('.ma-nav'),body=$('.ma-scroll'),composer=$('.ma-type'),field=composer.elements.question,post=composer.querySelector('button');
  if(page!=='gift')document.body.append(put(dock,launch,cardTab));
  document.body.append(box);
  const translation=()=>{
    box.lang=lang;
    $('#maName').textContent=t('Maya','Майя');
    $('.ma-id small').textContent=t('Perfect Place · virtual assistant','Perfect Place · виртуальный администратор');
    $('.ma-x').setAttribute('aria-label',t('Close','Закрыть'));
    $('.ma-lang').textContent=t('RU','EN');
    $('.ma-lang').setAttribute('aria-label',t('На русском','Switch to English'));
    nav.replaceChildren();
    for(const [key,txt] of [['menu',t('Menu','Меню')],['card',t('$50 card','Карта $50')],['visit',t('My visit','Визит')],['gift',t('Gifts','Подарки')]]){
      const tab=btn(txt,()=>open(key),'ma-tab');tab.setAttribute('aria-pressed',String(mode===key));nav.append(tab);
    }
    field.placeholder=t('Ask about a service…','Вопрос об услуге…');field.setAttribute('aria-label',t('Question for Maya','Вопрос Майе'));
    post.setAttribute('aria-label',t('Send question','Отправить вопрос'));
    composer.querySelector('small').textContent=t('Alice AI helps with suggestions. Leave out personal and health details.','Алиса помогает с подбором. Не указывайте контакты и сведения о здоровье.');
  };
  const anchor=()=>{body.scrollTop=0};
  const mark=()=>{userInteracted=true};
  function stop(){
    stage++;if(controller)controller.abort();controller=null;busy=false;post.disabled=false;
    body.removeAttribute('aria-busy');body.removeAttribute('data-wait');
  }
  const hide=()=>{if(box.open)box.close()};
  box.addEventListener('close',()=>{
    stop();document.documentElement.classList.remove('maya-open');field.value='';
    if(mode==='card'){rememberDismissal();body.replaceChildren()}
    if(lastFocus?.isConnected)lastFocus.focus({preventScroll:true});
  });
  $('.ma-x').onclick=hide;
  box.addEventListener('click',e=>{if(e.target===box)hide()});
  $('.ma-lang').onclick=()=>{
    languageSelected=true;
    lang=lang==='en'?'ru':'en';
    if(mode==='card'){offer();return}
    const a=history.at(-1)?.action;
    send(a||((state.prev&&/^\d{1,3}$/.test(state.prev))?'s:'+state.prev:'menu'),'','',true);
  };
  function open(key){
    mark();
    if(!box.open){
      lastFocus=document.activeElement;document.documentElement.classList.add('maya-open');box.showModal();
    }
    if(key==='card'){rememberDismissal();offer();return}
    if(key==='resume'&&mode!=='card'&&history.length&&Date.now()-previousContext<900000){
      translation();return;
    }
    if(key==='resume'&&mode==='card'&&history.length){restore(history.at(-1));return}
    send(key==='resume'?landing:key);
  }
  document.addEventListener('click',e=>{
    const item=e.target.closest('[data-maya]');
    if(!item)return;
    e.preventDefault();open(item.dataset.maya||'menu');
  });
  function send(action,question='',label='',replace=false){
    if(busy&&!action)return;
    if(action==='card'){offer();return}
    if(Date.now()-previousContext>900000){state={};history=[];mainCard=tg+'card';continueUrl=tg+'menu'}
    stop();
    busy=true;mode=action||'answer';translation();post.disabled=true;
    const id=stage;
    const c=new AbortController();controller=c;
    const expiry=setTimeout(()=>c.abort(),13000);
    composer.hidden=false;box.classList.remove('ma-offer');
    body.setAttribute('aria-busy','true');
    const wait=node('p','ma-loading',t('Checking the studio menu…','Сверяюсь с прайсом…'));wait.setAttribute('role','status');
    if(!history.length||body.querySelector('.ma-offer-intro'))body.replaceChildren();
    body.append(wait);body.scrollTop=body.scrollHeight;
    const payload={lang,state,...(question?{q:question}:{action})};
    fetch(api+'/guide',{signal:c.signal,method:'POST',cache:'no-store',credentials:'omit',referrerPolicy:'no-referrer',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload)})
      .then(async r=>{if(!r.ok)throw Error();return r.json()})
      .then(d=>{
        if(stage!==id)return;
        if(!d.ok||typeof d.text!=='string'||!Array.isArray(d.actions))throw Error();
        if(question)field.value='';
        const frame={data:d,action,label:label||question};
        if(replace)history.pop();
        history.push(frame);if(history.length>9)history.shift();
        restore(frame);
      }).catch(()=>{
        if(stage!==id)return;
        const title=node('h2','ma-title',t('Let’s reach the studio','Напишем в студию'));
        const info=node('p','ma-txt',t('The assistant is unavailable right now. Try again, call the studio, or choose a time in GlossGenius.',
                                        'Сейчас мне не удалось ответить. Можно повторить запрос, позвонить или выбрать время в GlossGenius.'));
        const buttons=node('div','ma-choices');
        put(buttons,btn(t('Try again','Повторить'),()=>send(action,question,label),'ma-chip ma-solid'),
          link(t('Book online','Записаться'),gg+'services'),link('(445) 214-7232','tel:+14452147232'),link(t('Maya on Telegram','Майя в Telegram'),continueUrl));
        body.replaceChildren(title,info,buttons);anchor();
      }).finally(()=>{clearTimeout(expiry);if(stage===id)stop()});
  }
  function restore(frame){
    stop();
    const {data:d,action,label}=frame;
    mode=action||'answer';state=d.state;lang=d.lang;previousContext=Date.now();
    mainCard=d.card;continueUrl=d.tg;
    composer.hidden=false;box.classList.remove('ma-offer');translation();body.replaceChildren();
    const trail=node('div','ma-trail');
    if(history.length>1)trail.append(btn(t('Back','Назад'),()=>{history.pop();restore(history.at(-1))},'ma-back'));
    if(label)trail.append(node('span','',label));
    if(trail.childElementCount)body.append(trail);
    if(d.photo&&allowedPhotos.has(d.photo)){
      const img=node('img','ma-sample');img.src=asset(d.photo);img.alt=d.text.split('\n')[0];img.width=424;img.height=272;body.append(img);
    }
    const lines=d.text.split('\n');
    const title=node('h2','ma-title',lines.shift());
    const desc=node('p','ma-txt',lines.join('\n').trim());
    const ready=node('div','ma-reply');ready.setAttribute('role','status');
    put(ready,title);if(desc.textContent)ready.append(desc);
    body.append(ready);
    const buttons=node('div','ma-choices');
    for(const a of d.actions){
      const val=a.value;
      let control;
      if(val.startsWith('copy:')){
        control=btn(a.label,async()=>{
          try{await navigator.clipboard.writeText(val.slice(5));control.textContent=t('Copied','Скопировано')}
          catch{control.replaceWith(node('p','ma-txt',val.slice(5)))}
        });
      }else if(/^(https:|tel:)/.test(val)){
        control=link(a.label,val);
      }else{
        control=btn(a.label,()=>send(val,'',a.label));control.dataset.choice=val;
      }
      if(a.primary)control.classList.add('ma-solid');
      buttons.append(control);
    }
    body.append(buttons);
    const next=node('div','ma-footlinks');
    if(!d.actions.some(a=>a.value===gg+'services'||a.value.startsWith(gg+'book?')))
      next.append(link(t('Book online','Записаться'),gg+'services','ma-minilink'));
    if(!d.actions.some(a=>a.value.startsWith(tg)))
      next.append(link(t('Continue in Telegram','Продолжить в Telegram'),continueUrl,'ma-minilink'));
    if(!d.actions.some(a=>a.value===gg+'contact'))
      next.append(link(t('Contact studio','Связаться'),gg+'contact','ma-minilink'));
    body.append(next);anchor();
  }
  composer.onsubmit=e=>{
    e.preventDefault();
    if(busy)return;
    const q=field.value.trim();if(!q)return;
    if(/@|https?:|(?:\d[\s().+/-]*){7}|\bpp[\s-]?[0-9a-f]{5}[\s-]?[0-9a-f]{5}\b|my name is|меня зовут/i.test(q)){
      field.setCustomValidity(t('Please remove your name, contact details or card code.','Уберите имя, контакты и код карты.'));field.reportValidity();return;
    }
    field.blur();send('',q);
  };
  field.oninput=()=>field.setCustomValidity('');
  function offer(){
    stop();mark();rememberDismissal();
    mode='card';translation();composer.hidden=true;box.classList.add('ma-offer');
    const hero=node('img','ma-card-photo');hero.src=asset('offer-'+lang);
    hero.alt=t('Perfect Place $50 privilege card','Карта привилегий Perfect Place на $50');hero.width=1200;hero.height=760;
    const inner=node('div','ma-offer-intro');
    const heading=node('h2','ma-title',t('Your personal $50 card','Ваша карта на $50'));
    const context=state.prev&&/^\d{1,3}$/.test(state.prev)&&mainCard.includes('card_')?history.at(-1)?.data?.text?.split('\n')[0]:'';
    const once=btn(t('Without Telegram','Без Telegram'),()=>{openRequest(inner,context);once.remove()},'ma-back');
    const later=btn(t('Maybe later','Позже'),hide,'ma-back');
    const book=link(t('Just book a visit','Сразу записаться'),gg+'services','ma-minilink');
    const row=node('div','ma-switch');
    const get=link(t('Open my card in Telegram','Открыть карту в Telegram'),mainCard,'ma-chip ma-solid');
    const help=node('p','ma-txt',t('Show Maya’s code before you pay. The studio confirms how much you can use. Your balance never expires and cannot be combined with other offers.',
                       'Покажите код Майи до оплаты. Сумму для вашей услуги подтвердит студия. Остаток бессрочный. С другими акциями карта не суммируется.'));
    put(inner,heading,help);
    if(context)inner.append(node('p','ma-topic',context));
    put(inner,get,put(row,once,later),book);
    if(history.length)inner.append(btn(t('Back to my question','Вернуться к вопросу'),()=>open('resume'),'ma-back'));
    body.replaceChildren(hero,inner);anchor();
  }
  async function openRequest(inner,topic){
    const request=node('div','ma-options');inner.append(request);
    const draft=(ref='')=>t('Hi! I’d like to ask about the $50 Perfect Place privilege card.','Здравствуйте! Хочу уточнить условия карты Perfect Place на $50.')+(topic?' '+topic+'.':'')+(ref?' #'+ref:'');
    const otherWays=(ref='')=>{
      const active=node('div','ma-choices');
      put(active,link(t('Email a draft','Черновик в почте'),'mailto:'+official+'?subject=Perfect%20Place&body='+encodeURIComponent(draft(ref))),
        link(t('Studio contact form','Форма студии'),gg+'contact'),link('(445) 214-7232','tel:+14452147232'));
      return active;
    };
    request.textContent=t('Checking availability…','Проверяю доступность…');
    request.scrollIntoView({block:'nearest'});
    const id=stage;
    let ready=false;
    try{
      const r=await fetch(api+'/availability',{cache:'no-store',credentials:'omit',referrerPolicy:'no-referrer',signal:AbortSignal.timeout(5000)});
      ready=r.ok&&(await r.json()).ready===true;
    }catch{}
    if(!request.isConnected||!box.open||id!==stage)return;
    request.replaceChildren();
    if(!ready){
      put(request,node('p','ma-txt',t('Email the team with a ready-to-send note or use the studio form. You’ll send the message yourself.',
                      'Откройте готовое письмо или форму студии. Сообщение отправите вы.')),otherWays());request.scrollIntoView({block:'nearest'});return;
    }
    const f=node('form','ma-request');f.method='dialog';
    const submit=btn(t('Request a reply','Попросить связаться'),null,'ma-chip ma-solid');submit.type='submit';
    const result=node('p','ma-status');result.setAttribute('role','status');
    f.append(node('p','ma-txt',t('Ask the team how to use the card without Telegram. No visit or card is created here.',
                                'Уточните у студии, как воспользоваться картой без Telegram. Эта заявка не выпускает карту и не бронирует время.')));
    for(const [fieldName,txt,type,complete] of [['guest',t('First name','Имя'),'text','given-name'],['phone',t('Phone','Телефон'),'tel','tel'],['email',t('Email','Почта'),'email','email']]){
      const label=node('label','',txt);
      const input=node('input');Object.assign(input,{name:fieldName,type,required:true,autocomplete:complete,maxLength:type==='tel'?28:type==='text'?60:120});
      label.append(input);f.append(label);
    }
    const consent=node('label','ma-consent');const checkbox=node('input');
    Object.assign(checkbox,{type:'checkbox',required:true,name:'consent'});
    put(consent,checkbox,node('span','',t('I agree to share my name, phone, email and request with Iryna and Danya in the studio’s private Telegram desk for a reply.',
    'Согласен передать имя, телефон, почту и запрос Ирине и Дане в закрытый Telegram студии для ответа.')));
    put(f,consent,submit,result);
    let key='',oldBody='',pending=false;
    f.oninput=e=>e.target.setCustomValidity('');
    f.onsubmit=async e=>{
      e.preventDefault();if(pending||!f.reportValidity())return;
      const phone=f.elements.phone,guest=f.elements.guest;
      const invalid=(x,msg)=>{x.setCustomValidity(msg);x.reportValidity()};
      if(!/\p{L}/u.test(guest.value)||/[<>]/.test(guest.value))return invalid(guest,t('Please check your name.','Проверьте имя.'));
      const digits=phone.value.replace(/\D/g,'');
      if(!/^\+?[\d() .-]+$/.test(phone.value.trim())||digits.length<10||digits.length>15)return invalid(phone,t('Enter your full phone number.','Укажите телефон полностью.'));
      const contact=digits.length===10?'+1'+digits:'+'+digits;
      const data={name:guest.value.trim(),contact,email:f.elements.email.value.trim(),source,kind:'card_request',page,
                  topic:topic||'Perfect Place · $50',consent:checkbox.checked};
      const bodyKey=JSON.stringify(data);
      if(oldBody!==bodyKey){key=crypto.randomUUID();oldBody=bodyKey}
      pending=submit.disabled=true;result.textContent=t('Sending…','Отправляю…');
      try{
        const res=await fetch(api+'/leads',{method:'POST',body:JSON.stringify({...data,id:key}),headers:{'Content-Type':'application/json'},
          cache:'no-store',credentials:'omit',referrerPolicy:'no-referrer',signal:AbortSignal.timeout(20000)});
        const out=await res.json();
        if(!res.ok||!out.ok||!out.ref)throw Error(String(res.status));
        const note=node('p','ma-txt',t('Request #'+out.ref+' was saved for the studio. It’s separate from booking or activating a card. Use this draft only if you want to follow up.',
                      'Запрос № '+out.ref+' сохранён для студии. Карта ещё не выпущена, время не забронировано. При желании продолжите разговор по почте.'));
        note.setAttribute('role','status');f.reset();request.replaceChildren(note,otherWays(out.ref));
      }catch(error){
        result.textContent=error.message==='400'?t('Check the phone and email.','Проверьте телефон и почту.'):
          t('We couldn’t confirm receipt. Retry or call (445) 214-7232.','Не удалось подтвердить получение. Повторите или позвоните (445) 214-7232.');
        if(!request.querySelector('.ma-choices'))request.append(otherWays());
      }finally{pending=submit.disabled=false;request.scrollIntoView({block:'nearest'})}
    };
    request.append(f);request.scrollIntoView({block:'start'});
  }
  const draw=()=>dock.classList.toggle('ma-raised',!!document.querySelector('.mbar.is-shown'));
  const mobileBar=document.getElementById('ppMbar');
  if(mobileBar)new MutationObserver(draw).observe(mobileBar,{attributes:true,attributeFilter:['class']});
  draw();
  const hashKey=()=>({'#privilege':'card','#maya':'menu','#my-visit':'visit','#maya-prices':'prices','#maya-find':'find','#after-visit':'after'}[location.hash]);
  function deepLink(){
    if(!hashKey())return;
    const pick=hashKey();
    try{window.history.replaceState(null,'',location.pathname+location.search)}catch{}
    open(pick);
  }
  addEventListener('hashchange',deepLink);deepLink();
  // An idle first-time visitor, not someone in a form, comparing services, or leaving to book.
  if(page==='index'&&!location.hash&&!snoozed()&&!userInteracted&&!document.hidden){
    const interaction=e=>{
      if(e.target.closest('input,select,textarea,a,button,form,details,summary,[role=button],[tabindex="0"],[contenteditable=true]'))mark();
    };
    ['click','focusin','input'].forEach(k=>document.addEventListener(k,interaction,true));
    const leave=()=>{if(document.hidden)mark()};
    document.addEventListener('visibilitychange',leave);
    setTimeout(()=>{
      ['click','focusin','input'].forEach(k=>document.removeEventListener(k,interaction,true));
      document.removeEventListener('visibilitychange',leave);
      if(userInteracted||document.hidden||snoozed()||window.scrollY>innerHeight*1.8||
        document.querySelector('dialog[open],.no-scroll,.is-open,[aria-modal="true"],input:focus,textarea:focus,select:focus'))return;
      open('card');
    },12000);
  }
})();
