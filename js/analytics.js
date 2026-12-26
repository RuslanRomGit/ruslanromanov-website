(() => {
  'use strict';
  const live = ['ruslanromanov.pro','www.ruslanromanov.pro'].includes(location.hostname) && location.protocol === 'https:';
  if (!live) return;
  const id = 112141627;
  window.ym = window.ym || function(){ (window.ym.a = window.ym.a || []).push(arguments); };
  window.ym.l = Date.now();
  const tag = document.createElement('script');
  tag.async = true;
  tag.src = 'https://mc.yandex.ru/metrika/tag.js';
  document.head.appendChild(tag);
  window.ym(id, 'init', {clickmap:true,trackLinks:true,accurateTrackBounce:true,webvisor:true});
  // Event names contain no form values or other personal data.
  window.rrGoal = name => {try{window.ym(id,'reachGoal',name);}catch(_){}};
  document.addEventListener('click', event => {
    const link = event.target.closest('a[href]');
    if (!link) return;
    if (link.getAttribute('href') === '#contact') window.rrGoal('cta_contact');
    else if (link.href.startsWith('https://t.me/RV_ROM')) window.rrGoal('telegram_personal');
    else if (link.href.startsWith('https://t.me/ruslan_v_romanov')) window.rrGoal('telegram_channel');
  });
})();
