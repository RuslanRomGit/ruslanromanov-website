(() => {
  'use strict';
  const panels=[...document.querySelectorAll('#cases .case')];
  if(!panels.length || !('IntersectionObserver' in window)) return;
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const states=panels.map(panel=>{
    const results=panel.querySelector('.case-results');
    const numbers=[...results.querySelectorAll('strong')].flatMap(el=>{
      const final=el.textContent, m=final.match(/^([+−×]?)([0-9]+(?:,[0-9]+)?)(.*)$/);
      if(!m) return [];
      const [,prefix,amount,suffix]=m, target=Number(amount.replace(',','.'));
      const decimal=prefix==='×'||suffix.includes('млн');
      el.setAttribute('role','img');el.setAttribute('aria-label',final);
      return [{el,final,prefix,suffix,target,from:prefix==='×'?1:0,decimal}];
    });
    return {panel,results,numbers,frame:0,armed:true};
  });
  const reset=s=>{cancelAnimationFrame(s.frame);s.numbers.forEach(n=>n.el.textContent=n.final);};
  function show(s){
    reset(s);s.armed=false;
    if(reduced.matches||!s.numbers.length)return;
    const start=performance.now(),duration=900;
    function draw(e){
      s.numbers.forEach(n=>{
        const v=n.from+(n.target-n.from)*e;
        const val=n.decimal?v.toFixed(1).replace('.',','):String(Math.round(v));
        const prefix=n.prefix==='−'&&Number(val.replace(',','.'))===0?'':n.prefix;
        n.el.textContent=prefix+val+n.suffix;
      });
    }
    draw(0);
    function tick(now){const t=Math.min(1,(now-start)/duration);draw(1-Math.pow(1-t,3));if(t<1)s.frame=requestAnimationFrame(tick);else reset(s);}
    s.frame=requestAnimationFrame(tick);
  }
  const obs=new IntersectionObserver(changes=>changes.forEach(c=>{
    const s=states.find(x=>x.results===c.target);if(!s)return;
    if(!c.isIntersecting||c.intersectionRatio<.12){s.armed=true;reset(s);}
    else if(c.intersectionRatio>=.5&&s.armed)show(s);
  }),{threshold:[0,.12,.5]});
  states.forEach(s=>obs.observe(s.results));
  document.querySelectorAll('#cases .case-tab').forEach(t=>t.addEventListener('click',()=>{
    const s=states.find(x=>x.panel.id===t.getAttribute('aria-controls'));
    if(!s)return;
    const r=s.results.getBoundingClientRect();
    if(r.height>0&&Math.max(0,Math.min(innerHeight,r.bottom)-Math.max(0,r.top))>=r.height*.5)show(s);
  }));
  reduced.addEventListener?.('change',()=>{if(reduced.matches)states.forEach(reset);});
})();
