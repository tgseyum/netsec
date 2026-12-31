// Set to the verified official company email before public launch.

const menu=document.querySelector('.menu');const nav=document.querySelector('#navlinks');menu?.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));});document.querySelector('#year').textContent=new Date().getFullYear();
