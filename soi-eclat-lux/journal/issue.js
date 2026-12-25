(() => {
  const cover = document.querySelector('.se-publication');
  if(!cover || !('IntersectionObserver' in window))return;
  const entrance = new IntersectionObserver(([entry])=>{
    if(!entry.isIntersecting)return;
    if(document.documentElement.dataset.motion!=='off')cover.classList.add('se-on-desk');
    entrance.disconnect();
  },{threshold:.2});
  entrance.observe(cover);
})();

// Keep floating demo controls clear of the journal on narrow screens.
(() => {
  const issue = document.getElementById('journal');
  if (!issue || !('IntersectionObserver' in window)) return;
  new IntersectionObserver(([entry]) => {
    document.body.classList.toggle('reading-issue', entry.isIntersecting);
  }, {rootMargin:'-70px 0px 0px'}).observe(issue);
})();

// A web font can change the height of the sections before a deep link.
(() => {
  if (location.hash !== '#journal') return;
  const section = document.getElementById('journal');
  if (!section) return;
  let interrupted = false;
  const stop = () => { interrupted = true; };
  const events = ['wheel','pointerdown','keydown','touchstart'];
  events.forEach(type => window.addEventListener(type,stop,{once:true,passive:true}));
  const settle = async () => {
    if (document.fonts) await document.fonts.ready;
    requestAnimationFrame(() => {
      events.forEach(type => window.removeEventListener(type,stop));
      if (interrupted || location.hash !== '#journal') return;
      const top = section.getBoundingClientRect().top;
      const offset = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 88;
      if (Math.abs(top-offset)>3 && Math.abs(top)<innerHeight)
        window.scrollBy({top:top-offset,behavior:'instant'});
    });
  };
  if (document.readyState==='complete') settle();
  else window.addEventListener('load',settle,{once:true});
})();
