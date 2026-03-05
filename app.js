/**
 * KPL Brokerage  |  app.js
 * Shared across all pages.
 * Handles: navbar scroll, mobile menu, reveal animations, counters, active nav
 */
'use strict';

document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initMobileMenu();
  initActiveNav();
  initReveal();
  initCounters();
  initForm();
});

/* ── NAVBAR scroll effect ── */
function initNavbar() {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;
  const tick = () => navbar.classList.toggle('scrolled', window.scrollY > 36);
  window.addEventListener('scroll', tick, { passive: true });
  tick();
}

/* ── MOBILE MENU ── */
function initMobileMenu() {
  const btn  = document.getElementById('hamburger');
  const menu = document.getElementById('mobile-menu');
  if (!btn || !menu) return;

  btn.addEventListener('click', () => {
    const open = menu.classList.toggle('open');
    btn.classList.toggle('open', open);
    btn.setAttribute('aria-expanded', String(open));
    menu.setAttribute('aria-hidden', String(!open));
  });
  menu.querySelectorAll('.mob-link').forEach(l =>
    l.addEventListener('click', () => {
      menu.classList.remove('open');
      btn.classList.remove('open');
      btn.setAttribute('aria-expanded', 'false');
      menu.setAttribute('aria-hidden', 'true');
    })
  );
  document.addEventListener('click', e => {
    if (!btn.contains(e.target) && !menu.contains(e.target)) {
      menu.classList.remove('open');
      btn.classList.remove('open');
    }
  });
}

/* ── ACTIVE NAV LINK from data-page on <body> ── */
function initActiveNav() {
  const page = document.body.dataset.page;
  if (!page) return;
  document.querySelectorAll('.nav-link[data-nav], .nav-cta[data-nav]').forEach(link => {
    if (link.dataset.nav === page) link.classList.add('active');
  });
}

/* ── SCROLL REVEAL (IntersectionObserver) ── */
function initReveal() {
  const els = document.querySelectorAll('.reveal');
  if (!els.length) return;
  const io = new IntersectionObserver(
    entries => entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }),
    { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
  );
  els.forEach(el => io.observe(el));
}

/* ── ANIMATED COUNTERS ── */
function initCounters() {
  const els = document.querySelectorAll('[data-count]');
  if (!els.length) return;
  const io = new IntersectionObserver(
    entries => entries.forEach(e => { if (e.isIntersecting) { runCounter(e.target); io.unobserve(e.target); } }),
    { threshold: 0.5 }
  );
  els.forEach(el => io.observe(el));
}
function runCounter(el) {
  const target = +el.dataset.count;
  const dur = 1800;
  const t0 = performance.now();
  const tick = now => {
    const p = Math.min((now - t0) / dur, 1);
    const e = 1 - Math.pow(1 - p, 3);
    el.textContent = Math.floor(e * target);
    if (p < 1) requestAnimationFrame(tick); else el.textContent = target;
  };
  requestAnimationFrame(tick);
}

/* ── FORM (contact page) ── */
function initForm() {
  const form = document.getElementById('quote-form');
  const overlay = document.getElementById('success-overlay');
  const submit = document.getElementById('form-submit');
  if (!form) return;

  form.addEventListener('submit', e => {
    e.preventDefault();
    let ok = true;
    form.querySelectorAll('[required]').forEach(f => {
      f.style.borderColor = '';
      if (!f.value.trim()) { f.style.borderColor = 'rgba(239,68,68,.6)'; ok = false; }
    });
    if (!ok) return;
    if (submit) { submit.textContent = 'Sending…'; submit.disabled = true; }
    setTimeout(() => {
      if (submit) { submit.innerHTML = '<svg viewBox="0 0 20 20" fill="none"><path d="M3 10h14M10 4l6 6-6 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>Get My Quote Now'; submit.disabled = false; }
      form.reset();
      if (overlay) overlay.classList.add('show');
    }, 1200);
  });
  form.querySelectorAll('input,select,textarea').forEach(f =>
    f.addEventListener('input', () => f.style.borderColor = '')
  );
}

/* ── SUCCESS OVERLAY close ── */
window.closeOverlay = () => {
  const o = document.getElementById('success-overlay');
  if (o) o.classList.remove('show');
};
