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

// ===== FLOATING "MESSAGE US" WIDGET =====
// Visitor writes to us → delivered privately to sales@jttours.com via Formspree.
// No phone/WhatsApp number is ever shown. When a WhatsApp Business number is
// ready, connect this same Formspree form → automation → WhatsApp (see README).
(function buildMessageWidget() {
  if (document.querySelector('.t2g-chat')) return;
  const FORM_ENDPOINT = 'https://formspree.io/f/meebedlv';

  const wrap = document.createElement('div');
  wrap.className = 't2g-chat';
  wrap.setAttribute('data-open', 'false');
  wrap.innerHTML = `
    <div class="t2g-chat__panel" role="dialog" aria-label="Message Travel2Gether" aria-modal="false">
      <div class="t2g-chat__head">
        <div>
          <p class="t2g-chat__title">Message us</p>
          <p class="t2g-chat__sub">Typically replies in 1 business day</p>
        </div>
        <button type="button" class="t2g-chat__close" aria-label="Close message panel">&times;</button>
      </div>
      <form class="t2g-chat__form" novalidate>
        <input type="hidden" name="_subject" value="New website message — Travel2Gether">
        <input type="hidden" name="source" value="Floating message widget">
        <input type="text" name="name" placeholder="Your name" autocomplete="name" required>
        <input type="email" name="email" placeholder="Your email" autocomplete="email" required>
        <textarea name="message" placeholder="How can we help? Tell us about your trip…" required></textarea>
        <button type="submit" class="t2g-chat__send">Send message</button>
        <p class="t2g-chat__hint">Prefer email? <a href="mailto:sales@jttours.com">sales@jttours.com</a></p>
      </form>
      <div class="t2g-chat__success" hidden>
        <span class="tick" aria-hidden="true">&#10003;</span>
        <strong>Message sent!</strong>
        Thank you — our team will reply within one business day.
      </div>
    </div>
    <button type="button" class="t2g-chat__fab" aria-expanded="false" aria-haspopup="dialog">
      <svg viewBox="0 0 24 24" fill="none" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M21 11.5a8.38 8.38 0 0 1-8.5 8.5 8.5 8.5 0 0 1-3.8-.9L3 21l1.9-5.7a8.5 8.5 0 0 1-.9-3.8A8.38 8.38 0 0 1 12.5 3 8.38 8.38 0 0 1 21 11.5z"></path>
      </svg>
      <span class="t2g-chat__fab-label">Message us</span>
    </button>`;
  document.body.appendChild(wrap);

  const fab      = wrap.querySelector('.t2g-chat__fab');
  const closeBtn = wrap.querySelector('.t2g-chat__close');
  const form     = wrap.querySelector('.t2g-chat__form');
  const success  = wrap.querySelector('.t2g-chat__success');
  const firstField = form.querySelector('[name="name"]');

  const isOpen = () => wrap.getAttribute('data-open') === 'true';
  function open()  { wrap.setAttribute('data-open','true');  fab.setAttribute('aria-expanded','true');  setTimeout(() => firstField && firstField.focus(), 60); }
  function close() { wrap.setAttribute('data-open','false'); fab.setAttribute('aria-expanded','false'); }

  fab.addEventListener('click', () => isOpen() ? close() : open());
  closeBtn.addEventListener('click', () => { close(); fab.focus(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && isOpen()) { close(); fab.focus(); } });
  document.addEventListener('click', e => { if (isOpen() && !e.target.closest('.t2g-chat')) close(); });

  form.addEventListener('submit', async e => {
    e.preventDefault();
    if (!form.checkValidity()) { form.reportValidity(); return; }
    const btn = form.querySelector('.t2g-chat__send');
    btn.disabled = true;
    btn.textContent = 'Sending…';
    try {
      const res = await fetch(FORM_ENDPOINT, { method:'POST', body:new FormData(form), headers:{ Accept:'application/json' } });
      if (!res.ok) throw new Error('bad response');
      form.hidden = true;
      success.hidden = false;
    } catch (err) {
      btn.disabled = false;
      btn.textContent = 'Send message';
      alert('Sorry, something went wrong. Please email us directly at sales@jttours.com');
    }
  });
})();
