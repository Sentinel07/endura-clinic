/* ===== Theme Switcher ===== */
const THEMES = [
  { id: 'modern',  file: 'css/theme-modern.css',  label: '🔵 Modern Minimal' },
  { id: 'dark',    file: 'css/theme-dark.css',     label: '🌑 Bold & Dark' },
  { id: 'earth',   file: 'css/theme-earth.css',    label: '🍂 Warm Earthy' },
  { id: 'ocean',   file: 'css/theme-ocean.css',    label: '🌊 Ocean Breeze' },
  { id: 'royal',   file: 'css/theme-royal.css',    label: '👑 Royal Elegance' },
];

function getThemeLink() {
  return document.getElementById('theme-stylesheet');
}

function setTheme(themeId) {
  const theme = THEMES.find(t => t.id === themeId) || THEMES[0];
  const link = getThemeLink();
  if (link) {
    link.href = theme.file;
  }
  localStorage.setItem('portfolio-theme', theme.id);
  // Update dropdown if present
  const select = document.getElementById('theme-select');
  if (select) select.value = theme.id;
}

function initThemeSwitcher() {
  const select = document.getElementById('theme-select');
  if (!select) return;

  // Populate options
  select.innerHTML = '';
  THEMES.forEach(t => {
    const opt = document.createElement('option');
    opt.value = t.id;
    opt.textContent = t.label;
    select.appendChild(opt);
  });

  // Load saved theme
  const saved = localStorage.getItem('portfolio-theme') || 'modern';
  setTheme(saved);

  select.addEventListener('change', (e) => {
    setTheme(e.target.value);
  });
}

/* ===== Mobile Navigation ===== */
function initMobileNav() {
  const hamburger = document.querySelector('.hamburger');
  const navLinks = document.querySelector('.nav-links');
  if (!hamburger || !navLinks) return;

  // Build the mobile nav overlay + backdrop dynamically
  const backdrop = document.createElement('div');
  backdrop.className = 'mobile-nav-backdrop';
  document.body.appendChild(backdrop);

  const overlay = document.createElement('div');
  overlay.className = 'mobile-nav-overlay';

  // Header (logo + close button)
  const header = document.createElement('div');
  header.className = 'mobile-nav-header';
  const logoEl = document.querySelector('.nav-logo');
  header.innerHTML = `
    <div class="mobile-logo">
      <div class="mobile-logo-icon">NP</div>
      <span>${logoEl ? logoEl.querySelector('span')?.textContent || 'NPACC' : 'NPACC'}</span>
    </div>
    <button class="mobile-nav-close" aria-label="Close menu">✕</button>
  `;
  overlay.appendChild(header);

  // Nav links
  const mobileLinks = document.createElement('div');
  mobileLinks.className = 'mobile-nav-links';
  navLinks.querySelectorAll('a').forEach(a => {
    const link = document.createElement('a');
    link.href = a.href;
    link.textContent = a.textContent;
    if (a.classList.contains('active')) link.classList.add('active');
    mobileLinks.appendChild(link);
  });
  overlay.appendChild(mobileLinks);

  // Theme switcher
  const themeSection = document.createElement('div');
  themeSection.className = 'mobile-nav-theme';
  const mobileSelect = document.createElement('select');
  mobileSelect.id = 'mobile-theme-select';
  THEMES.forEach(t => {
    const opt = document.createElement('option');
    opt.value = t.id;
    opt.textContent = t.label;
    mobileSelect.appendChild(opt);
  });
  const saved = localStorage.getItem('portfolio-theme') || 'modern';
  mobileSelect.value = saved;
  themeSection.innerHTML = '<label>Switch Theme</label>';
  themeSection.appendChild(mobileSelect);
  overlay.appendChild(themeSection);

  document.body.appendChild(overlay);

  // Sync mobile theme select with main theme select
  mobileSelect.addEventListener('change', (e) => {
    setTheme(e.target.value);
    mobileSelect.value = e.target.value;
    const mainSelect = document.getElementById('theme-select');
    if (mainSelect) mainSelect.value = e.target.value;
  });

  // Open / close helpers
  function openMenu() {
    overlay.classList.add('open');
    backdrop.classList.add('open');
    hamburger.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeMenu() {
    overlay.classList.remove('open');
    backdrop.classList.remove('open');
    hamburger.classList.remove('active');
    document.body.style.overflow = '';
  }

  hamburger.addEventListener('click', () => {
    if (overlay.classList.contains('open')) {
      closeMenu();
    } else {
      openMenu();
    }
  });

  // Close button inside overlay
  overlay.querySelector('.mobile-nav-close').addEventListener('click', closeMenu);

  // Close on backdrop click
  backdrop.addEventListener('click', closeMenu);

  // Close when a mobile link is clicked
  mobileLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', closeMenu);
  });
}

/* ===== FAQ Accordion ===== */
function initFAQ() {
  const items = document.querySelectorAll('.faq-item');
  items.forEach(item => {
    const btn = item.querySelector('.faq-question');
    const answer = item.querySelector('.faq-answer');
    if (!btn || !answer) return;

    btn.addEventListener('click', () => {
      const isOpen = item.classList.contains('active');
      // Close all
      items.forEach(i => {
        i.classList.remove('active');
        const a = i.querySelector('.faq-answer');
        if (a) a.style.maxHeight = null;
      });
      // Open clicked
      if (!isOpen) {
        item.classList.add('active');
        answer.style.maxHeight = answer.scrollHeight + 'px';
      }
    });
  });
}

/* ===== Scroll Animations ===== */
function initScrollAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

  document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));
}

/* ===== Active Nav Link ===== */
function setActiveNav() {
  const path = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(a => {
    const href = a.getAttribute('href');
    if (href === path || (path === '' && href === 'index.html')) {
      a.classList.add('active');
    }
  });
}

/* ===== Contact Form ===== */
function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = form.querySelector('button[type="submit"]');
    const origText = btn.textContent;
    btn.textContent = '✓ Message Sent!';
    btn.style.background = 'var(--accent)';
    setTimeout(() => {
      btn.textContent = origText;
      btn.style.background = '';
      form.reset();
    }, 2500);
  });
}

/* ===== Init ===== */
document.addEventListener('DOMContentLoaded', () => {
  initThemeSwitcher();
  initMobileNav();
  initFAQ();
  initScrollAnimations();
  setActiveNav();
  initContactForm();
});
