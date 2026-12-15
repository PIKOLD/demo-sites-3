(() => {
  const gift = document.getElementById('gifts');
  if (!gift || !window.IntersectionObserver || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const view = gift.querySelector('.env-show');
  const observer = new IntersectionObserver(entries => {
    if (!entries.some(item => item.isIntersecting && item.intersectionRatio > .22)) return;
    observer.disconnect();
    gift.classList.replace('env-wait', 'env-reveal');
    setTimeout(() => gift.classList.remove('env-reveal'), 1510);
  }, {threshold: .23});
  gift.classList.add('env-wait');
  observer.observe(view);
})();
