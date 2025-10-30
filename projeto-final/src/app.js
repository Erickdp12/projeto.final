// Acessibilidade: suporte para teclado, foco e toggles de tema/contraste.
(function(){
  const main = document.getElementById('main');
  const themeToggle = document.getElementById('theme-toggle');
  const contrastToggle = document.getElementById('contrast-toggle');

  // Skip link like behavior: focus main on load for screen reader users
  window.addEventListener('load', ()=> main.setAttribute('tabindex', '-1'));

  // Keyboard navigation: make nav links reachable by tab (already by default) and support ArrowLeft/Right
  const nav = document.getElementById('main-nav');
  nav.addEventListener('keydown', (e)=>{
    const links = Array.from(nav.querySelectorAll('.nav-link'));
    const idx = links.indexOf(document.activeElement);
    if(e.key === 'ArrowRight') { e.preventDefault(); links[(idx+1) % links.length].focus(); }
    if(e.key === 'ArrowLeft') { e.preventDefault(); links[(idx-1 + links.length) % links.length].focus(); }
  });

  // Theme toggle
  themeToggle.addEventListener('click', ()=>{
    const pressed = themeToggle.getAttribute('aria-pressed') === 'true';
    document.body.classList.toggle('dark', !pressed);
    themeToggle.setAttribute('aria-pressed', String(!pressed));
    localStorage.setItem('prefers-dark', String(!pressed));
  });

  // High contrast toggle
  contrastToggle.addEventListener('click', ()=>{
    const pressed = contrastToggle.getAttribute('aria-pressed') === 'true';
    document.body.classList.toggle('high-contrast', !pressed);
    contrastToggle.setAttribute('aria-pressed', String(!pressed));
    localStorage.setItem('high-contrast', String(!pressed));
  });

  // Restore preferences
  if(localStorage.getItem('prefers-dark') === 'true') document.body.classList.add('dark');
  if(localStorage.getItem('high-contrast') === 'true') document.body.classList.add('high-contrast');

  // Simple form submission accessible handling
  const form = document.querySelector('form');
  form.addEventListener('submit', (e)=>{
    e.preventDefault();
    const nome = form.nome.value || '';
    alert('Obrigado, ' + nome);
  });
})();
