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
