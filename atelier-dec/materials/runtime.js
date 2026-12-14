const $=(q,c=document)=>c.querySelector(q),all=(q,c=document)=>Array.from(c.querySelectorAll(q)),rub=n=>Math.round(n).toLocaleString('ru-RU')+' ₽',num=id=>Number($(id).value)||0,txt=(id,s)=>$(id).textContent=s,html=(id,s)=>$(id).innerHTML=s
const navTrigger=$('.burger'),links=$('.links'),popup=$('#ticket'),reduced=matchMedia('(prefers-reduced-motion:reduce)').matches
function toggleMenu(open){navTrigger.setAttribute('aria-expanded',open);links.classList.toggle('open',open)}
navTrigger.onclick=e=>{toggleMenu(!links.classList.contains('open'));if(e.detail===0&&links.classList.contains('open'))$('a',links).focus()}
links.onclick=()=>toggleMenu(false)
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&links.classList.contains('open')){toggleMenu(false);navTrigger.focus()}})
$('#close').onclick=()=>popup.close()
popup.onclick=e=>{let r=popup.getBoundingClientRect();if(e.target===popup&&(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom))popup.close()}
$('#save').onclick=async()=>{try{await navigator.clipboard.writeText($('#memo').textContent);txt('#save','Скопировано')}catch{getSelection().selectAllChildren($('#memo'));txt('#save','Текст выделен')}}
function give(blob,name){if(!blob)return;let a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),30000)}
$('#file').onclick=()=>give(new Blob([$('#memo').textContent],{type:'text/plain;charset=utf-8'}),'plan.txt')
function offerDownload(label,fn){$('#addon')?.remove();const el=document.createElement('button');el.id='addon';el.className='chip';el.textContent=label;el.onclick=fn;popup.append(el)}
document.addEventListener('pointerdown',e=>{if(!links.contains(e.target)&&!navTrigger.contains(e.target))toggleMenu(false)})
document.addEventListener('focusin',e=>{if(!links.contains(e.target)&&!navTrigger.contains(e.target))toggleMenu(false)})
all('.links a').forEach(a=>{if(a.pathname===location.pathname&&!a.hash)a.setAttribute('aria-current','page')})
function show(title,body,note='Демонстрация. Можно сохранить выбранные параметры. Данные никуда не отправляются.'){$('#addon')?.remove();txt('#caption',title);txt('#memo',body);txt('#note',note);txt('#save','Скопировать');popup.showModal();popup.scrollTop=0}
function pick(sel,fn,init=0){const el=$(sel);const clicks=all('button',el);const set=i=>{clicks.forEach((b,j)=>b.setAttribute('aria-pressed',i===j));fn(i,clicks[i].innerText)};clicks.forEach((b,i)=>b.onclick=()=>set(i));set(init);return set}
function listen(q,fn){all(q).forEach(el=>el.addEventListener('input',fn));fn()}
function wire(id,fn){all(id).forEach((el,i)=>el.onclick=()=>fn(i,el))}
function jump(q){$(q).scrollIntoView({block:'start',behavior:reduced?'instant':'smooth'})}
function store(k,v){try{localStorage.setItem(location.pathname.replace(/[^/]*$/,'')+k,JSON.stringify(v))}catch{}}
function read(k,def){try{return JSON.parse(localStorage.getItem(location.pathname.replace(/[^/]*$/,'')+k))??def}catch{return def}}
function move(q,fn){const el=$(q);if(reduced||!el)return;let pending=false;const frame=()=>{pending=false;let r=el.getBoundingClientRect();if(r.bottom>=0&&r.top<=innerHeight)fn(Math.min(1,Math.max(0,(innerHeight-r.top)/(innerHeight+r.height))),el)};addEventListener('scroll',()=>{if(!pending){pending=true;requestAnimationFrame(frame)}},{passive:true});frame()}
function seq(q,seconds=3000){const el=$(q);if(!el||reduced)return;let i=0,arr=all('img',el);const flip=()=>{if(el.getBoundingClientRect().bottom>0&&el.getBoundingClientRect().top<innerHeight){arr[i].classList.remove('lit');i=(i+1)%arr.length;arr[i].classList.add('lit')}};let interval=setInterval(flip,seconds);setTimeout(()=>clearInterval(interval),seconds*(arr.length-1)+100)}
function radio(id,labels,callback,i=0){html(id,labels.map(s=>'<button>'+s+'</button>').join(''));return pick(id,callback,i)}

