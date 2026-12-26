(() => {
  const tabs=[...document.querySelectorAll('.format-choice')];
  if(!tabs.length)return;
  const panels=tabs.map(t=>document.getElementById(t.getAttribute('aria-controls')));
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  let motion;
  function show(i,animate=true){
    motion?.cancel();tabs.forEach((t,j)=>{t.setAttribute('aria-selected',String(j===i));t.tabIndex=j===i?0:-1;panels[j].hidden=j!==i;});
    if(animate&&!reduced.matches)motion=panels[i].animate([{opacity:.35,transform:'translateY(6px)'},{opacity:1,transform:'translateY(0)'}],{duration:280,easing:'ease-out'});
  }
  tabs.forEach((t,i)=>{t.addEventListener('click',()=>show(i));t.addEventListener('keydown',e=>{let j;if(['ArrowDown','ArrowRight'].includes(e.key))j=(i+1)%tabs.length;else if(['ArrowUp','ArrowLeft'].includes(e.key))j=(i+tabs.length-1)%tabs.length;else if(e.key==='Home')j=0;else if(e.key==='End')j=tabs.length-1;else return;e.preventDefault();show(j);tabs[j].focus()})});
  show(0,false);
})();
