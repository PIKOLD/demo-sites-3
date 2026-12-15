(()=>{
 const button=document.querySelector('.concierge');
 button.onclick=()=>document.getElementById('ask').click();
 const show=()=>button.classList.toggle('seen',scrollY>380&&document.querySelector('footer').getBoundingClientRect().top>innerHeight-65);
 addEventListener('scroll',show,{passive:true});show();
 const hero=document.querySelector('.portraitshow');if(!hero)return;
 const en=document.documentElement.lang==='en';
 const data=en?[['Shakhida Karimova','Cosmetology & PMU'],['In the studio','Brighton Beach, NY'],['Baira','Skin treatments & facial care']]:[['Шахида Каримова','Косметология и перманент'],['В студии','Брайтон-Бич, Нью-Йорк'],['Баира','Аппаратные процедуры и уход']];
 let index=0;
 hero.querySelectorAll('button').forEach((b,i)=>b.onclick=()=>{
 index=(index+(i?1:2))%3;
 hero.querySelectorAll('.person img').forEach((p,j)=>{p.style.opacity=j===index?1:0;p.setAttribute('aria-hidden',String(j!==index))});
 hero.querySelector('.exp').hidden=index!==0;
 hero.querySelector('.pcontrols b').textContent=data[index][0];
 hero.querySelector('.pcontrols small').textContent=data[index][1]
 });
 if(matchMedia('(hover:hover) and (prefers-reduced-motion:no-preference)').matches){
 hero.onpointermove=e=>{let r=hero.getBoundingClientRect();hero.style.setProperty('--x',(e.clientX-r.x-r.width/2)*.032+'px');hero.style.setProperty('--y',(e.clientY-r.y-r.height/2)*.035+'px')};
 hero.onpointerleave=()=>{hero.style.setProperty('--x','0px');hero.style.setProperty('--y','0px')}
 }
})();
(()=>{const sel=document.querySelector('.page-index[data-style=line] #focusarea');if(!sel)return;
 const box=document.createElement('div');box.className='choices';
 document.querySelectorAll('.strip a').forEach(a=>{const b=document.createElement('button'); b.innerHTML=a.innerHTML;b.querySelector('svg').remove();b.dataset.tab=a.getAttribute('href').split('.')[0];b.onclick=()=>{sel.value=b.dataset.tab;sel.dispatchEvent(new Event('change'))};box.appendChild(b)});
 document.querySelector('#services .filters').before(box);
 function sync(){for(const b of box.children)b.setAttribute('aria-pressed',String(!document.querySelector('#find').value&&b.dataset.tab===sel.value))}
 sel.addEventListener('change',sync);document.querySelector('#find').addEventListener('input',sync);document.querySelector('#clear').addEventListener('click',sync);sync()
})();
