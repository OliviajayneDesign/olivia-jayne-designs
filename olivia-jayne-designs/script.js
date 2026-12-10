const menuToggle = document.querySelector('.menu-toggle');
const navItems = document.querySelectorAll('.nav');

if (menuToggle) {
  menuToggle.addEventListener('click', () => {
    const isOpen = menuToggle.getAttribute('aria-expanded') !== 'true';
    navItems.forEach(nav => nav.classList.toggle('mobile-open', isOpen));
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    menuToggle.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
  });
  navItems.forEach(nav => nav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navItems.forEach(item => item.classList.remove('mobile-open'));
      menuToggle.setAttribute('aria-expanded', 'false');
      menuToggle.setAttribute('aria-label', 'Open navigation');
    });
  }));
}

const filters = document.querySelectorAll('.filter');
const cards = document.querySelectorAll('.project-card');
filters.forEach(button => {
  button.addEventListener('click', () => {
    filters.forEach(item => item.classList.remove('active'));
    button.classList.add('active');
    const selected = button.dataset.filter;
    cards.forEach(card => {
      const matches = selected === 'All' || card.dataset.category === selected;
      card.classList.toggle('is-hidden', !matches);
    });
  });
});

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll('.reveal').forEach(element => observer.observe(element));
}

const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();
