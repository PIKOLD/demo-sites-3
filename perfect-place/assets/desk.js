/* Perfect Place • only send a request after the studio has joined Reports. */
(() => {
  'use strict';
  const server = 'https://bba8ifkksa4v3tlqsf4r.containers.yandexcloud.net';
  const section = location.pathname.split('/').pop().replace(/\.html$/, '') || 'index';
  const booking = 'https://perfectplacestudio.glossgenius.com/services';
  const topic = ({gift:'gift',laser:'laser',pmu:'pmu',prices:'prices',contact:'contact',care:'visit',portfolio:'works',journal:'prepare'})[section] || 'menu';
  const sourceTag = (new URLSearchParams(location.search).get('utm_source')||'').toLowerCase();
  const channels = ['profile','maps','qr','reels'];
  let source = channels.includes(sourceTag)?sourceTag: ['ig','vk','instagram'].includes(sourceTag)?'profile':'site';
  // A tab can cross several pages. Only a source category and timestamp are retained.
  try {
    const key='pp.entry.v1';
    if (!sourceTag) {
      const prev=JSON.parse(sessionStorage.getItem(key)||'null');
      if(prev && channels.includes(prev.id) && prev.until>Date.now())source=prev.id;
    } else if (source==='site') sessionStorage.removeItem(key);
    else sessionStorage.setItem(key,JSON.stringify({id:source,until:Date.now()+1800000}));
  } catch {}
  document.documentElement.dataset.ppSource=source;
  const botURL = 'https://t.me/PerfectPlacePAAdminBot?start=web_'+(source==='site'?'':source+'_');
  const tg = botURL + topic;
  const connect = (where, kind) => {
    const link = document.createElement('a');
    link.className = 'desk-tg';
    link.href = tg;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.innerHTML = '<svg width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.55" viewBox="0 0 24 24" aria-hidden="true"><path d="M21 11.5A9 9 0 0 1 8 19.6L3 21l1.5-5A9 9 0 1 1 21 11.5Z"/><path d="M8 10h8m-8 4h5"/></svg>' + (kind ? 'Ask about a gift on Telegram' : 'Ask our assistant on Telegram');
    const picker = document.createElement('a');
    picker.dataset.maya=kind?'gift':topic==='studio'?'menu':topic==='laser'?'packages':topic==='contact'?'ask':topic;
    picker.href='#maya';
    picker.textContent=kind?'Ask about a gift here':'Ask Maya on this page';
    where.append(picker,link);
    const selectTarget=()=>{
      if(kind){
        const budget=Number(document.getElementById('gaCard3d')?.dataset.amount);
        link.href=botURL+(Number.isInteger(budget)&&budget>=25&&budget<=5000?'gift_'+budget:'gift');
      }else{
        const f=where.closest('form');
        const value=f?.elements.namedItem('service')?.value||f?.elements.namedItem('topic')?.value||'';
        const pick=/removal|correction.*pmu/i.test(value)?'item_38':/men[’']?s laser/i.test(value)&&!/women/i.test(value)?'item_116':/laser/i.test(value)?'menu_laser':/permanent|pmu/i.test(value)?'pmu':/lashes/i.test(value)?'menu_lashes':/makeup/i.test(value)?'menu_makeup':topic;
        link.href=botURL+pick;
      }
    };
    for(const k of ['focus','pointerdown','click'])link.addEventListener(k,selectTarget);
  };
  const availability = fetch(server + '/availability', {cache:'no-store', credentials:'omit', referrerPolicy:'no-referrer',signal:AbortSignal.timeout(10000)})
    .then(async r => r.ok && (await r.json()).ready === true).catch(() => false);
  const clean = s => String(s || '').replace(/\s+/g, ' ').trim();
  function bind(form, status, gift=false) {
    const el = form.elements;
    const submit = form.querySelector('[type=submit]');
    const box = document.createElement('div');
    box.className = 'desk-extras';
    box.innerHTML = '<label class="desk-consent"><input type="checkbox" name="consent" required><span>I agree to share my contact details and request with the studio team via Telegram so they can reply. Please leave out health information.</span></label><label class="desk-hp" aria-hidden="true">Company<input name="company" tabindex="-1" autocomplete="off"></label>';
    submit.before(box);
    form.noValidate = false;
    form.method = 'post';
    form.addEventListener('submit', send);
    status.hidden = false;
    status.setAttribute('role','status');
    status.classList.add('desk-status');
    const info = document.createElement('div');
    info.className='desk-links';
    connect(info,gift);
    if (!gift && form.id !== 'ppDrawerForm') {
      const a=document.createElement('a');
      a.textContent='Book on GlossGenius';
      a.href=booking;a.target='_blank';a.rel='noopener noreferrer';
      info.append(a);
    }
    form.append(info);
    el.namedItem('name').maxLength = 60;
    el.namedItem('contact').maxLength = 120;
    const note=el.namedItem('note');
    if(note){note.maxLength=210;note.placeholder='Preferred days or times only';}
    let id = '', lastPayload = '', pending=false;
    const fields = [...form.querySelectorAll('.field, .desk-extras, .gift-callback-fields')];
    const group=submit.closest('.btn-row')||submit;
    const toggle = active => {
      fields.concat(group).forEach(item=>{item.hidden=!active;item.classList.toggle('desk-hidden',!active);});
      submit.disabled = !active;
    };
    toggle(false);
    status.textContent='Checking callback availability…';
    availability.then(ready => {
      toggle(ready);
      status.textContent=ready ? (gift ? 'The studio will confirm details before payment.' : 'Your preferred time is a request. Book online to reserve a time.') : 'For a personal reply, call (445) 214-7232 or message the studio.';
      if(!ready){
        const a=document.createElement('a');
        a.href='https://perfectplacestudio.glossgenius.com/contact';
        a.textContent='Message the studio';a.target='_blank';a.rel='noopener noreferrer';
        info.prepend(a);
      }
    });
    form.addEventListener('input',e => {
      if(e.target.setCustomValidity)e.target.setCustomValidity('');
      if(status.dataset.done){status.textContent='';delete status.dataset.done;}
    });
    async function send(e) {
      e.preventDefault();
      if(pending || submit.disabled || !form.reportValidity())return;
      const f=new FormData(form), contact=clean(f.get('contact')), name=clean(f.get('name'));
      const invalid=(field,msg)=>{const n=el.namedItem(field);n.setCustomValidity(msg);n.reportValidity();};
      if(!/\p{L}/u.test(name)||/[<>]/.test(name))return invalid('name','Please enter your name.');
      if(!/^[^@\s]+@[\w.-]+\.[a-zA-Z]{2,24}$/.test(contact)&&!(/^\+?[\d() .-]+$/.test(contact)&&/^\d{10,15}$/.test(contact.replace(/\D/g,''))))return invalid('contact','Please enter a full phone number or email.');
      const giftCard=gift ? document.querySelector('#gaCard3d').dataset : {};
      const data={
        name,contact,source,consent:f.has('consent'),company:f.get('company'),page:section,
        kind:gift?'gift':'consult',
        amount:gift ? Number(giftCard.amount) : null,
        topic:gift ? clean(giftCard.description) : clean(f.get('topic') || f.get('service')).slice(0,180),
        window:clean(f.get('window')),note:clean(f.get('note'))
      };
      const payload=JSON.stringify(data);
      if(lastPayload!==payload){id=crypto.randomUUID();lastPayload=payload;}
      pending=true;submit.disabled=true;status.textContent='Sending your request…';
      try {
        const res=await fetch(server+'/leads',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({...data,id}),credentials:'omit',referrerPolicy:'no-referrer',signal:AbortSignal.timeout(25000)});
        if(!res.ok)throw new Error(String(res.status));
        const answer=await res.json();
        if(!answer.ok||!answer.ref)throw new Error('unknown');
        status.textContent='Thank you, '+name+'. Request '+answer.ref+' received. '+(gift?'The studio will contact you. No payment has been taken.':'The studio will reach out to confirm the details. No appointment has been booked yet.');
        status.dataset.done='1';
        form.reset();
        if(el.namedItem('service')?.type==='hidden')el.namedItem('service').value=data.topic;
      } catch (error) {
        status.textContent=error.message==='400'?'Please check your details and remove any links.':error.message==='429'?'Please wait before trying again or call (445) 214-7232.':'We couldn’t confirm receipt. Your details are still here. Try again or call (445) 214-7232.';
      } finally {
        pending=false;submit.disabled=false;
      }
    }
  }
  for(const [id,status] of [['ppConsultForm','ppConsultNote'],['ppDrawerForm','ppDrawerMsg'],['consultForm','consultStatus'],['ppGiftForm','giftRequestStatus']]){
    const form=document.getElementById(id);
    if(form)bind(form,document.getElementById(status),id==='ppGiftForm');
  }
})();
