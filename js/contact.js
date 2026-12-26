(() => {
  'use strict';
  const form=document.querySelector('#contactForm');
  if(!form) return;
  const status=document.querySelector('#formStatus');
  const btn=form.querySelector('button[type="submit"]');
  const boxes=[...form.querySelectorAll('input[type="checkbox"][required]')];
  const initial=btn.textContent;
  const live=['ruslanromanov.pro','www.ruslanromanov.pro'].includes(location.hostname) && location.protocol === 'https:';
  let submitting=false;
  const agreed=()=>boxes.every(box=>box.checked);
  const update=()=>{btn.disabled=submitting||!agreed();};
  const notify=(message,state)=>{status.textContent=message;status.dataset.state=state;};
  boxes.forEach(box=>box.addEventListener('change',update));
  update();
  form.addEventListener('submit',async event=>{
    event.preventDefault();
    if(submitting||!agreed()||!form.reportValidity()){update();return;}
    if(!live){notify('Предпросмотр: данные проверены, но не были отправлены.','success');return;}
    submitting=true; update(); btn.textContent='Отправляю…'; status.textContent='';
    form.setAttribute('aria-busy','true');
    const controller=new AbortController();
    const timeout=setTimeout(()=>controller.abort(),15000);
    try {
      const response=await fetch(form.action,{method:'POST',body:new FormData(form),headers:{Accept:'application/json'},signal:controller.signal});
      if(!response.ok) {
        if(response.status===429) throw new Error('rate');
        throw new Error('send');
      }
      form.reset();
      notify('Спасибо! Сообщение отправлено. Отвечу в течение одного-двух рабочих дней.','success');
      if(typeof window.rrGoal==='function') window.rrGoal('lead_sent');
    }catch(error){
      notify(error.message==='rate'?'Слишком много попыток. Попробуйте чуть позже или напишите мне в Telegram.':'Не удалось подтвердить отправку. Попробуйте ещё раз или напишите мне в Telegram.','error');
    }finally{
      clearTimeout(timeout); submitting=false; form.removeAttribute('aria-busy'); btn.textContent=initial;update();
    }
  });
})();
