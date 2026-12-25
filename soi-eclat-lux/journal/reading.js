(() => {
 const filters = document.querySelector('.filters');
 if(filters){
   const buttons = filters.querySelectorAll('button');
   const stories = document.querySelectorAll('[data-story]');
   const notice = document.querySelector('.sr');
   function select(key) {
     let total=0;
     for(const btn of buttons) btn.setAttribute('aria-pressed', String(btn.dataset.filter===key));
     for(const story of stories){
        story.hidden = key!=='0' && story.dataset.story!==key;
        if(!story.hidden) total++;
     }
     notice.textContent='Статей в подборке — '+total;
   }
   filters.hidden=false;
   for(const btn of buttons) btn.addEventListener('click',()=>select(btn.dataset.filter));
   window.addEventListener('hashchange',()=>{
     const story=document.getElementById(location.hash.substring(1));
     if(story?.hidden && story.hasAttribute('data-story')){
       select('0');
       story.scrollIntoView();
     }
   });
 }
 const article=document.querySelector('article');
 if(!article) return;
 const progress=document.querySelector('.progress');
 const menu=article.querySelector('details');
 if(window.matchMedia('(max-width:740px)').matches)menu.open=false;
 function measure(){
    const box=article.getBoundingClientRect();
    progress.style.setProperty('--progress', Math.max(0,Math.min(1,(innerHeight-box.top)/box.height)));
 }
 measure();
 addEventListener('scroll',measure,{passive:true});
 addEventListener('resize',measure);
 document.fonts.ready.then(measure);
})();
