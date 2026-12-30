/* ===== Theme logic removed. Using base default theme. ===== */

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
  const logoIcon = logoEl?.querySelector('.logo-icon')?.textContent || 'ENP';
  const logoText = logoEl?.querySelector('span')?.textContent || 'Endura Clinic';
  header.innerHTML = `
    <div class="mobile-logo">
      <div class="mobile-logo-icon">${logoIcon}</div>
      <span>${logoText}</span>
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

  document.body.appendChild(overlay);

  // Theme switcher removed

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
  initMobileNav();
  initFAQ();
  initScrollAnimations();
  setActiveNav();
  initContactForm();
});
