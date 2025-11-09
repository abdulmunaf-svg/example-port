// Small, well-documented JS for filters, nav toggle, contact form, and active link
document.addEventListener('DOMContentLoaded', () => {
  /* NAV TOGGLE (mobile) */
  const nav = document.getElementById('nav');
  const toggle = document.getElementById('nav-toggle');
  if(toggle){
    toggle.addEventListener('click', () => nav.classList.toggle('open'));
  }

  /* ACTIVE LINK ON SCROLL */
  const sections = Array.from(document.querySelectorAll('main section, header'));
  const navLinks = Array.from(document.querySelectorAll('.nav-link'));

  function onScroll(){
    const y = window.scrollY + 140;
    for(const sec of sections){
      if(!sec.id) continue;
      const top = sec.offsetTop;
      const bottom = top + sec.offsetHeight;
      if(y >= top && y < bottom){
        navLinks.forEach(l => l.classList.toggle('active', l.getAttribute('href') === '#'+sec.id));
      }
    }
  }
  window.addEventListener('scroll', onScroll);
  onScroll();

  /* PROJECT FILTERS */
  const projectGrid = document.getElementById('projects');
  const filters = document.querySelectorAll('.filter');

  function applyFilter(type){
    const cards = Array.from(projectGrid.querySelectorAll('.card'));
    cards.forEach(card => {
      const matches = (type === '*' || card.dataset.type === type);
      card.style.display = matches ? '' : 'none';
    });
  }

  filters.forEach(btn => {
    btn.addEventListener('click', () => {
      filters.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      applyFilter(btn.dataset.filter);
    });
  });

  /* CONTACT FORM (frontend-only) */
  const form = document.getElementById('contact-form');
  const status = document.getElementById('form-status');
  if(form){
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const data = new FormData(form);
      // Basic validation & fake submit
      const name = data.get('name')?.trim();
      const email = data.get('email')?.trim();
      const message = data.get('message')?.trim();
      if(!name || !email || !message){
        status.textContent = 'Please fill the required fields.';
        return;
      }
      status.textContent = 'Sending...';
      // Simulate network
      setTimeout(() => {
        status.textContent = 'Thanks — your message was sent (demo).';
        form.reset();
      }, 900);
    });
  }

  /* CURRENT YEAR */
  const y = new Date().getFullYear();
  document.getElementById('year').textContent = y;
});
