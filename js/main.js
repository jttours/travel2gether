// ===== NAV TOGGLE (mobile) =====
const navToggle = document.querySelector('.nav__toggle');
const navLinks  = document.querySelector('.nav__links');

if (navToggle && navLinks) {
  navToggle.addEventListener('click', () => navLinks.classList.toggle('open'));
}

// Mobile: tap to open dropdowns
document.querySelectorAll('.nav__item > .nav__link').forEach(link => {
  if (!link.nextElementSibling) return;
  link.addEventListener('click', e => {
    if (window.innerWidth <= 820) {
      e.preventDefault();
      link.parentElement.classList.toggle('open');
    }
  });
});

document.addEventListener('click', e => {
  if (!e.target.closest('.nav') && navLinks) navLinks.classList.remove('open');
});

// ===== ACTIVE NAV =====
const current = window.location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('.nav__link, .nav__dropdown a').forEach(a => {
  if (a.getAttribute('href') === current || a.getAttribute('href') === './' + current) {
    a.classList.add('active');
  }
});

// ===== SCROLL REVEAL =====
if ('IntersectionObserver' in window) {
  const revealEls = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('visible'); observer.unobserve(e.target); }
    });
  }, { threshold: 0.12 });
  revealEls.forEach(el => observer.observe(el));
}

// ===== FAQ ACCORDION =====
document.querySelectorAll('.faq__question').forEach(btn => {
  btn.addEventListener('click', () => {
    const item = btn.closest('.faq__item');
    const isOpen = item.classList.contains('open');
    document.querySelectorAll('.faq__item.open').forEach(i => i.classList.remove('open'));
    if (!isOpen) item.classList.add('open');
  });
});
