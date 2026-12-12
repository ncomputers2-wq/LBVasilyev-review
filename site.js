const menu=document.querySelector('.menu-toggle'),nav=document.querySelector('#nav');
function closeMenu(){menu.setAttribute('aria-expanded','false');nav.classList.remove('open');menu.querySelector('.menu-icon').textContent='☰'}
menu.addEventListener('click',()=>{const yes=menu.getAttribute('aria-expanded')==='true';if(yes)closeMenu();else{menu.setAttribute('aria-expanded','true');nav.classList.add('open');menu.querySelector('.menu-icon').textContent='×'}});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));
const dialog=document.getElementById('contact-dialog');
window.addEventListener('keydown', event => {
  if (event.key !== 'Escape' || dialog.open || menu.getAttribute('aria-expanded') !== 'true') return;

  closeMenu();
  menu.focus();
});
document.querySelectorAll('[data-open]').forEach(b=>b.addEventListener('click',()=>dialog.showModal()));
dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
