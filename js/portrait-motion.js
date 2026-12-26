(() => {
  'use strict';
  const proof = document.querySelector('.hero .proof');
  const revenue = proof?.querySelector('[data-counter="revenue"]');
  const costs = proof?.querySelector('[data-counter="costs"]');
  if (!proof || !revenue || !costs || !('IntersectionObserver' in window)) return;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const finalValues = () => { revenue.textContent = '×3,2'; costs.textContent = '−27%'; };
  let frame = 0, armed = true;
  function animate() {
    cancelAnimationFrame(frame);
    if (reduced.matches) { finalValues(); return; }
    const start = performance.now(), duration = 1050;
    revenue.textContent = '×1,0'; costs.textContent = '0%';
    function tick(now) {
      const t = Math.min(1, (now - start) / duration);
      const e = 1 - Math.pow(1 - t, 3);
      revenue.textContent = '×' + (1 + 2.2 * e).toFixed(1).replace('.', ',');
      const n = Math.round(27 * e);
      costs.textContent = n ? '−' + n + '%' : '0%';
      if (t < 1) frame = requestAnimationFrame(tick);
      else finalValues();
    }
    frame = requestAnimationFrame(tick);
  }
  const observer = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) {
      armed = true;
      cancelAnimationFrame(frame);
      finalValues();
    } else if (entry.intersectionRatio >= 0.6 && armed) {
      armed = false;
      animate();
    }
  }, {threshold:[0,0.6]});
  observer.observe(proof);
  reduced.addEventListener?.('change', () => { if (reduced.matches) {cancelAnimationFrame(frame);finalValues();} });
})();
