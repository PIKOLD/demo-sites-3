'use strict';

const $ = (s, root = document) => root.querySelector(s);
const all = (s, root = document) => Array.from(root.querySelectorAll(s));
const pressed = (el, yes) => el.setAttribute('aria-pressed', String(yes));
const clamp = (val, min, max) => Math.max(min, Math.min(max, val));
const menu = $('.menu');

function showMenu(open) {
  document.body.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', String(open));
}
menu.onclick = () => showMenu(!document.body.classList.contains('open'));
document.addEventListener('click', e => {
  if (!menu.contains(e.target)) showMenu(false);
});
document.addEventListener('focusin', e => {
  if (!e.target.closest('header')) showMenu(false);
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && document.body.classList.contains('open')) {
    showMenu(false);
    menu.focus();
  }
});
matchMedia('(min-width:960px)').onchange = () => showMenu(false);

function magnifier(button) {
  const lens = $('.lens');
  let active = false, x = .55, y = .48;
  function move(u,v) {
    const w = button.clientWidth, h = button.clientHeight;
    x = clamp(u,.20,.83);
    y = clamp(v,.20,.80);
    const z = 2.25;
    lens.style.left = 100*x + '%';
    lens.style.top = 100*y + '%';
    lens.style.backgroundSize = w*z+'px '+h*z+'px';
    lens.style.backgroundPosition = (lens.clientWidth/2 - w*x*z)+'px '+(lens.clientHeight/2 - h*y*z)+'px';
  }
  function point(e) {
    const r = button.getBoundingClientRect();
    move((e.clientX-r.left)/r.width,(e.clientY-r.top)/r.height);
  }
  function toggle(on) {
    active = on;
    pressed(button,on);
    $('.annotation b').textContent = on ? 'Убрать лупу' : 'Рассмотреть';
    button.setAttribute('aria-label',on?'Убрать лупу. Перемещение стрелками':'Рассмотреть эскиз под лупой');
    if (on) move(.54,.45);
  }
  let start,dragged=false;
  button.onpointerdown=e=>{
    start=[e.clientX,e.clientY];
    dragged=false;
    if(active) button.setPointerCapture(e.pointerId);
  };
  button.onpointermove=e=>{
    if(!active || e.target.closest('.annotation')) return;
    if(start && Math.hypot(start[0]-e.clientX,start[1]-e.clientY)>5) dragged=true;
    point(e);
  };
  button.onclick=e=>{
    if (active && e.detail && dragged) return;
    toggle(!active);
    if(active && e.detail && !e.target.closest('.annotation')) point(e);
  };
  button.onkeydown=e=>{
    if(!active)return;
    if(e.key==='Escape')toggle(false);
    const d={ArrowLeft:[-.045,0],ArrowRight:[.045,0],ArrowUp:[0,-.05],ArrowDown:[0,.05]}[e.key];
    if(d){e.preventDefault();move(x+d[0],y+d[1]);}
  };
  button.onblur=()=>toggle(false);
  new ResizeObserver(()=>{if(active)move(x,y)}).observe(button);
}
if($('.sketch')) magnifier($('.sketch'));

const key='atelier15-'+location.pathname.split('/').slice(-2,-1)[0];
const state={art:0,size:8,place:0,angle:0,arm:0,detail:0,ref:0,name:''};
try {Object.assign(state,JSON.parse(sessionStorage.getItem(key)));} catch {}
function remember() {
  try {sessionStorage.setItem(key,JSON.stringify(state));} catch {}
}
function sync(key,value) {
  for (const b of all('[data-set="'+key+'"]')) pressed(b,+b.dataset.v===value);
}

function album(){
  const dialog=$('dialog'), items=all('.item'), preview=$('.spread img');
  let current;
  const visible=()=>items.filter(el=>!el.hidden);
  function show(b){
    current=b;
    const img=$('img',b);
    preview.src=img.src;
    preview.alt=img.alt;
    $('#work-name').textContent=img.alt;
    $('#position').textContent=(visible().indexOf(b)+1)+' из '+visible().length;
    if(!dialog.open) dialog.showModal();
  }
  function step(d){
    const list=visible();
    show(list[(list.indexOf(current)+d+list.length)%list.length]);
  }
  all('.browse button').forEach((b,j)=>b.onclick=()=>step(j?1:-1));
  dialog.onkeydown=e=>{
    if(e.key==='ArrowRight')step(1);
    if(e.key==='ArrowLeft')step(-1);
  };
  dialog.onclick=e=>{if(e.target===dialog || e.target.closest('.exit'))dialog.close()};
  $('.pick .btn').onclick=()=>{
    state.ref=+current.dataset.number;
    state.name=preview.alt;
    remember();
  };
  all('[data-set=filter]').forEach(b=>b.onclick=()=>{
    const f=+b.dataset.v;
    items.forEach(el=>el.hidden=!!f && +el.dataset.category!==f-1);
    const n=visible().length;
    $('#count').textContent=n+(n>=2&&n<=4?' работы':' работ');
    sync('filter',f);
  });
  sync('detail',state.detail);
  all('[data-set=detail]').forEach(b=>b.onclick=()=>{
    state.detail=+b.dataset.v;
    sync('detail',state.detail);
  });
  const id=+new URLSearchParams(location.search).get('show');
  items.forEach(b=>{
    b.onclick=()=>show(b);
    if(+b.dataset.number===id) show(b);
  });
}

function fitting(){
  const stage=$('.stage'), controls=all('input[type=range]');
  const motifs=all('.symbols button');
  const caption=$('#status')?.textContent;
  const variants=motifs.map(b=>{
    const svg=$('svg',b).cloneNode(true);
    svg.setAttribute('width',512);
    svg.setAttribute('height',512);
    return new XMLSerializer().serializeToString(svg);
  });
  const copy=$('#copy');
  function render(){
    const {art,arm,place,size,angle,ref,name,detail}=state;
    sync('arm',arm);
    sync('art',art);
    remember();
    const svg=$('svg',motifs[art]).cloneNode(true);
    $('.still div').replaceChildren(svg);
    svg.style.transform='translateY('+(-place*9)+'%) scale('+size/14+') rotate('+angle+'deg)';
    $('.still div').style.transform='rotate('+(arm?-9:9)+'deg)';
    stage.info={...state,svg:variants[art]};
    stage.refresh?.();
    if(!copy)return;
    const offset=place?Math.abs(place)+' см '+(place>0?'к локтю':'к запястью'):'по центру';
    const labels={size:size+' см',place:offset,angle:angle+'°'};
    for (const el of controls){
      el.value=state[el.id];
      el.setAttribute('aria-valuetext',labels[el.id]);
      $('output',el.parentElement).value=labels[el.id];
    }
    $('.ref').hidden=!ref;
    if(ref){
      $('.ref img').src='m'+ref+'.webp';
      $('.ref img').alt=name;
    }
    const motif=motifs[art].getAttribute('aria-label');
    $('#result').textContent='Здравствуйте! Хочу татуировку на '+(arm?'правом':'левом')+' предплечье. Мотив «'+motif+'», ширина около '+size+' см. '+
      (place?'От середины предплечья на '+offset+'. ':'По центру предплечья. ')+
      (angle?'Наклон на '+Math.abs(angle)+'° '+(angle>0?'по часовой стрелке. ':'против часовой стрелки. '):'')+
      (ref?'Из работы «'+name+'» хочу взять за ориентир '+['сюжет','линию','палитру'][detail]+'. ':'')+
      'Когда можно обсудить эскиз и стоимость?';
    $('#status').textContent=caption;
  }
  for(const b of all('[data-set]'))b.onclick=()=>{state[b.dataset.set]=+b.dataset.v;render()};
  controls.forEach(el=>el.oninput=()=>{state[el.id]=+el.value;render()});
  if(copy){
    $('.ref button').onclick=()=>{state.ref=0;state.name='';render()};
    copy.onclick=async()=>{
      const result=$('#result');
      let ok=false;
      try{await navigator.clipboard.writeText(result.textContent);ok=true}
      catch{
        const range=document.createRange(),s=getSelection();
        range.selectNodeContents(result);
        s.removeAllRanges();
        s.addRange(range);
        try{ok=document.execCommand('copy')}catch{}
      }
      $('#status').textContent=ok?'Текст скопирован. Вставьте его в сообщение мастеру.':'Выделите текст и скопируйте вручную.';
    };
  }
  render();
  new IntersectionObserver(([entry],io)=>{
    if(!entry.isIntersecting)return;
    io.disconnect();
    import('./object.js?v=atelier2').then(m=>m.mount(stage)).catch(()=>{
      $('.turn').textContent='Вид спереди';
      stage.removeAttribute('role');
      stage.removeAttribute('tabindex');
      stage.setAttribute('aria-label','Мотив на предплечье');
    });
  },{rootMargin:'380px'}).observe(stage);
}
if($('.inventory'))album();
if($('.stage'))fitting();