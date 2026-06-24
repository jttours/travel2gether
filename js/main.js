// ===== NAV TOGGLE (mobile) =====
const navToggle = document.querySelector('.nav__toggle');
const navLinks  = document.querySelector('.nav__links');

if (navToggle && navLinks) {
  navToggle.addEventListener('click', () => navLinks.classList.toggle('open'));
}

document.querySelectorAll('.nav__item > .nav__link').forEach(link => {
  if (!link.nextElementSibling) return;
  link.addEventListener('click', e => {
    if (window.innerWidth <= 840) {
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

// ===== HERO MOSAIC — tesserae assemble, then dissolve to reveal the photo =====
(function buildHeroMosaic() {
  const host = document.getElementById('heroMosaic');
  if (!host) return;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Tessera palette (CSS custom-property values), weighted toward dark tiles
  const TILES = [
    'var(--petrol)','var(--petrol)','var(--grout)','var(--teal-lo)',
    'var(--teal)','var(--petrol-2)','var(--grout)','var(--ember)',
    'var(--petrol)','var(--gold)','var(--teal-lo)','var(--petrol-2)'
  ];

  function layout() {
    const cell = 64; // px tessera
    const cols = Math.ceil(host.clientWidth / cell);
    const rows = Math.ceil(host.clientHeight / cell);
    host.style.gridTemplateColumns = `repeat(${cols}, 1fr)`;
    host.style.gridTemplateRows = `repeat(${rows}, 1fr)`;
    host.innerHTML = '';
    const total = cols * rows;
    for (let i = 0; i < total; i++) {
      const t = document.createElement('span');
      t.className = 'tess';
      t.style.setProperty('--c', TILES[(i * 7 + (i % 5)) % TILES.length]);
      // diagonal stagger so the image "assembles" from one corner
      const col = i % cols, row = Math.floor(i / cols);
      // normalized diagonal stagger, capped so the whole image assembles by ~1.6s
      const diag = (col + row) / (cols + rows);
      t.style.setProperty('--d', reduce ? '0s' : (diag * 0.95 + Math.random() * 0.1).toFixed(2) + 's');
      host.appendChild(t);
    }
  }

  layout();
  // re-tile on resize (debounced) so it always covers the hero
  let rT;
  window.addEventListener('resize', () => { clearTimeout(rT); rT = setTimeout(layout, 250); });
})();

// ===== SCROLL REVEAL =====
if ('IntersectionObserver' in window) {
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll('.reveal').forEach(el => obs.observe(el));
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
