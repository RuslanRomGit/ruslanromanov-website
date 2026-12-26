(() => {
  const route = document.querySelector('#process .steps');
  if (!route || !('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const steps = [...route.children];
  steps.forEach((step, index) => step.style.setProperty('--step', index));
  route.classList.add('route-motion');
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add('route-visible');
        observer.unobserve(entry.target);
      }
    }
  }, { threshold: 0.12 });
  observer.observe(route);
  steps.forEach(step => observer.observe(step));
  const narrow = matchMedia('(max-width:1080px)');
  let pending = false;
  function highlight() {
    pending = false;
    if (!narrow.matches) { steps.forEach(step => step.classList.remove('route-current')); return; }
    const center = innerHeight * 0.45;
    let nearest = null, distance = Infinity;
    for (const step of steps) {
      const rect = step.getBoundingClientRect();
      if (rect.bottom < 0 || rect.top > innerHeight) continue;
      const diff = Math.abs((rect.top + rect.bottom) / 2 - center);
      if (diff < distance) { nearest = step; distance = diff; }
    }
    steps.forEach(step => step.classList.toggle('route-current', step === nearest));
  }
  function schedule() { if (!pending) { pending = true; requestAnimationFrame(highlight); } }
  window.addEventListener('scroll', schedule, {passive:true});
  window.addEventListener('resize', schedule, {passive:true});
  schedule();
})();
