(() => {
  'use strict';
  const cards=[...document.querySelectorAll('#taskTrack .task')];
  if (!cards.length || !('IntersectionObserver' in window)) return;
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const configs=[
    {from:0,to:16,format:v=>'+'+Math.round(v)+'%',label:'Плюс 16 процентов'},
    {from:0,to:17,format:v=>'+'+Math.round(v)+'%',label:'Плюс 17 процентов'},
    {from:0,to:27,format:v=>Math.round(v)?'−'+Math.round(v)+'%':'0%',label:'Минус 27 процентов'},
    {from:1,to:3.2,format:v=>'×'+v.toFixed(1).replace('.',','),label:'В 3,2 раза'}
  ];
  const entries=cards.map((card,i)=>{
    const number=card.querySelector('.task-metric>strong');
    const config=configs[i], final=number.textContent;
    number.setAttribute('role','img');
    number.setAttribute('aria-label',config.label);
    return {card,number,config,final,armed:true,frame:0,animations:[]};
  });
  function reset(s) {
    cancelAnimationFrame(s.frame);
    s.animations.forEach(a=>a.cancel());
    s.animations=[];
    s.number.textContent=s.final;
  }
  function show(s,i) {
    reset(s);
    if(reduced.matches) return;
    s.number.style.minWidth=Math.ceil(s.number.getBoundingClientRect().width)+'px';
    const delay=(i%2)*85, start=performance.now()+delay, duration=900;
    s.number.textContent=s.config.format(s.config.from);
    if(typeof s.card.animate==='function'){
      [s.card.querySelector('.task-title'),s.card.querySelector('p'),s.card.querySelector('.case-link')].filter(Boolean).forEach(el=>{
        s.animations.push(el.animate([{opacity:.72,transform:'translateY(6px)'},{opacity:1,transform:'translateY(0)'}],{duration:350,delay,easing:'ease-out',fill:'backwards'}));
      });
    }
    function tick(now){
      const t=Math.max(0,Math.min(1,(now-start)/duration));
      const ease=1-Math.pow(1-t,3);
      s.number.textContent=s.config.format(s.config.from+(s.config.to-s.config.from)*ease);
      if(t<1)s.frame=requestAnimationFrame(tick);else s.number.textContent=s.final;
    }
    s.frame=requestAnimationFrame(tick);
  }
  const obs=new IntersectionObserver(changes=>{
    changes.forEach(change=>{
      const i=cards.indexOf(change.target),s=entries[i];
      if(!change.isIntersecting || change.intersectionRatio<.12){s.armed=true;reset(s);}
      else if(change.intersectionRatio>=.65 && s.armed){s.armed=false;show(s,i);}
    });
  },{threshold:[0,.12,.65]});
  cards.forEach(c=>obs.observe(c));
  reduced.addEventListener?.('change',()=>{if(reduced.matches)entries.forEach(reset);});
})();
