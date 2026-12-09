const menu=document.querySelector('.menu-toggle'),nav=document.querySelector('nav');menu.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')!=='true';menu.setAttribute('aria-expanded',open);nav.classList.toggle('open',open)});const dialog=document.querySelector('dialog');const messages={Events:'The event lineup will be announced here. Check back for the full Udhayam experience.',Departments:'Department details will be announced with the event lineup.',Passes:'Pass registration is not open yet. Booking details will be announced here.',Devs:'The team behind the Udhayam experience will be introduced here.',Contact:'Official contact details will be announced here.'};document.querySelectorAll('[data-panel]').forEach(b=>b.addEventListener('click',()=>{dialog.querySelector('h2').textContent=b.dataset.panel==='Passes'?'Your pass to Udhayam':b.dataset.panel;dialog.querySelector('p').textContent=messages[b.dataset.panel];dialog.showModal();nav.classList.remove('open');menu.setAttribute('aria-expanded','false')}));document.querySelectorAll('.close,.dismiss').forEach(b=>b.addEventListener('click',()=>dialog.close()));dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}});const motion=document.querySelector('#motion');let paused=matchMedia('(prefers-reduced-motion: reduce)').matches;function sync(){document.documentElement.classList.toggle("motion-paused",paused);motion.setAttribute('aria-pressed',String(paused));motion.textContent=paused?'Play motion ▷':'Pause motion Ⅱ';window.setInkPaused?.(paused)}sync();motion.addEventListener('click',()=>{paused=!paused;sync()});matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',e=>{paused=e.matches;sync()});


// Keep the desktop hands responsive to the pointer without a startup timeline.
{
  const hero = document.querySelector('.hero');
  const left = hero.querySelector('.spider-hand');
  const right = hero.querySelector('.gwen-hand');
  const enabled = matchMedia('(min-width:851px) and (prefers-reduced-motion:no-preference)');
  function resetHands() {
    left.style.translate = right.style.translate = '';
  }
  hero.addEventListener('pointermove', event => {
    if (paused || !enabled.matches || event.pointerType === 'touch') return;
    const x = 2 * event.clientX / innerWidth - 1;
    const y = 2 * event.clientY / innerHeight - 1;
    left.style.translate = (9*x) + 'px ' + (6*y) + 'px';
    right.style.translate = (-12*x) + 'px ' + (-8*y) + 'px';
  });
  hero.addEventListener('pointerleave', resetHands);
  enabled.addEventListener('change', resetHands);
  motion.addEventListener('click', resetHands);
}
