/**
 * KPL Brokerage LLC  |  script.js
 * Navbar · Smooth scroll · Particles · Counters · Form · Back to Top
 * No hash-only hrefs. All CTA buttons scroll to #contact or #section.
 */
'use strict';

document.addEventListener('DOMContentLoaded', () => {
  AOS.init({
    duration: 700,
    once: true,
    easing: 'ease-out-quad',
    offset: 50,
  });

  initNavbar();
  initMobileMenu();
  initSmoothScroll();
  initParticles();
  initCounters();
  initContactForm();
  initBackToTop();
});

/* ─── NAVBAR: scroll effect + active link ─── */
function initNavbar() {
  const nav   = document.getElementById('navbar');
  const links = document.querySelectorAll('.nav-link');

  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 60);
  }, { passive: true });
  nav.classList.toggle('scrolled', window.scrollY > 60);

  // Scroll spy
  const sections = document.querySelectorAll('section[id]');
  const spy = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        const id = e.target.id;
        links.forEach(l => l.classList.toggle('active', l.getAttribute('href') === `#${id}`));
      }
    });
  }, { rootMargin: '-38% 0px -58% 0px' });
  sections.forEach(s => spy.observe(s));
}

/* ─── MOBILE MENU ─── */
function initMobileMenu() {
  const btn  = document.getElementById('hamburger');
  const menu = document.getElementById('nav-menu');
  if (!btn || !menu) return;

  btn.addEventListener('click', () => {
    const open = menu.classList.toggle('open');
    btn.classList.toggle('open', open);
    btn.setAttribute('aria-expanded', String(open));
  });
  menu.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      menu.classList.remove('open');
      btn.classList.remove('open');
      btn.setAttribute('aria-expanded', 'false');
    });
  });
  document.addEventListener('click', e => {
    if (!btn.contains(e.target) && !menu.contains(e.target)) {
      menu.classList.remove('open');
      btn.classList.remove('open');
    }
  });
}

/* ─── SMOOTH SCROLL ─── */
function initSmoothScroll() {
  const NAV = 80;
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', e => {
      const hash = link.getAttribute('href');
      if (!hash || hash === '#') return;
      const target = document.querySelector(hash);
      if (!target) return;
      e.preventDefault();
      const top = target.getBoundingClientRect().top + window.scrollY - NAV;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });
}

/* ─── HERO PARTICLES ─── */
function initParticles() {
  const wrap = document.getElementById('hero-particles');
  if (!wrap) return;
  const N = 24;
  for (let i = 0; i < N; i++) {
    const el = document.createElement('div');
    el.className = 'particle';
    const s = Math.random() * 14 + 4;
    Object.assign(el.style, {
      width:  `${s}px`,
      height: `${s}px`,
      left:   `${Math.random() * 100}%`,
      animationDuration:  `${Math.random() * 22 + 14}s`,
      animationDelay:    `-${Math.random() * 22}s`,
      opacity: `${Math.random() * 0.08 + 0.02}`,
    });
    wrap.appendChild(el);
  }
}

/* ─── ANIMATED COUNTERS ─── */
function initCounters() {
  const els = document.querySelectorAll('[data-count]');
  if (!els.length) return;

  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) { animate(e.target); io.unobserve(e.target); }
    });
  }, { threshold: 0.5 });
  els.forEach(el => io.observe(el));

  function animate(el) {
    const target = +el.dataset.count;
    const dur    = 2000;
    const t0     = performance.now();
    (function tick(now) {
      const p = Math.min((now - t0) / dur, 1);
      const e = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.floor(e * target);
      if (p < 1) requestAnimationFrame(tick);
      else el.textContent = target;
    })(t0);
  }
}

/* ─── CONTACT FORM ─── */
function initContactForm() {
  const form    = document.getElementById('contact-form');
  const overlay = document.getElementById('success-overlay');
  const btn     = document.getElementById('form-btn');
  if (!form) return;

  form.addEventListener('submit', e => {
    e.preventDefault();
    let valid = true;

    // Clear previous errors
    form.querySelectorAll('.fg-error').forEach(el => el.remove());
    form.querySelectorAll('.fg input, .fg select, .fg textarea').forEach(f => {
      f.style.borderColor = '';
    });

    // Validate required fields
    form.querySelectorAll('[required]').forEach(f => {
      if (!f.value.trim()) {
        f.style.borderColor = '#ef4444';
        const err = document.createElement('span');
        err.className = 'fg-error';
        err.style.cssText = 'color:#ef4444;font-size:11.5px;margin-top:3px;display:block;';
        err.textContent = 'This field is required';
        f.parentNode.appendChild(err);
        if (valid) f.focus();
        valid = false;
      }
    });

    // Email validation
    const emailEl = document.getElementById('cf-email');
    if (emailEl && emailEl.value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailEl.value)) {
      emailEl.style.borderColor = '#ef4444';
      const err = document.createElement('span');
      err.className = 'fg-error';
      err.style.cssText = 'color:#ef4444;font-size:11.5px;margin-top:3px;display:block;';
      err.textContent = 'Please enter a valid email address';
      emailEl.parentNode.appendChild(err);
      if (valid) emailEl.focus();
      valid = false;
    }

    if (!valid) return;

    // Show loading
    btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending…';
    btn.disabled  = true;

    // Simulate submit (replace with EmailJS / Formspree / backend endpoint)
    setTimeout(() => {
      btn.innerHTML = '<i class="fas fa-paper-plane"></i> Request a Quote Now';
      btn.disabled  = false;
      form.reset();
      if (overlay) overlay.classList.add('active');
    }, 1500);
  });

  // Live clear error
  form.querySelectorAll('input, select, textarea').forEach(f => {
    f.addEventListener('input', () => {
      f.style.borderColor = '';
      const err = f.parentNode.querySelector('.fg-error');
      if (err) err.remove();
    });
  });
}

/* ─── BACK TO TOP ─── */
function initBackToTop() {
  const btn = document.getElementById('back-top');
  if (!btn) return;
  window.addEventListener('scroll', () => {
    btn.classList.toggle('show', window.scrollY > 400);
  }, { passive: true });
  btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}
