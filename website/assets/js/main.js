'use strict';

/* ── Mobile navigation ───────────────────────────────────────── */
const burger  = document.querySelector('.burger');
const siteNav = document.getElementById('site-nav');
const header  = document.getElementById('header');

if (burger && siteNav) {
  burger.addEventListener('click', () => {
    const open = siteNav.classList.toggle('open');
    burger.setAttribute('aria-expanded', String(open));
  });

  siteNav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      siteNav.classList.remove('open');
      burger.setAttribute('aria-expanded', 'false');
    });
  });

  document.addEventListener('click', e => {
    if (header && !header.contains(e.target)) {
      siteNav.classList.remove('open');
      burger.setAttribute('aria-expanded', 'false');
    }
  });
}

/* ── Footer year ─────────────────────────────────────────────── */
const yr = document.getElementById('yr');
if (yr) yr.textContent = new Date().getFullYear();

/* ── Forms → mailto (static site; set data-email on each form) ─ */
function initMailtoForms() {
  document.querySelectorAll('form.js-mailto-form').forEach(function (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var email = form.getAttribute('data-email') || 'info@manvillepizzaest1969.com';
      var subject = form.getAttribute('data-subject') || 'Website inquiry — Manville Pizza';
      var fd = new FormData(form);
      var lines = [];
      fd.forEach(function (value, key) {
        lines.push(key + ': ' + String(value).trim());
      });
      window.location.href =
        'mailto:' + email +
        '?subject=' + encodeURIComponent(subject) +
        '&body=' + encodeURIComponent(lines.join('\n'));
    });
  });
}
initMailtoForms();

/* ── Category nav active state (menu page) ───────────────────── */
(function () {
  const catLinks    = document.querySelectorAll('.cat-nav__inner a');
  const menuSecs    = document.querySelectorAll('.msec[id]');
  if (!catLinks.length || !menuSecs.length) return;

  const obs = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      catLinks.forEach(l => l.classList.remove('is-active'));
      const active = document.querySelector(
        `.cat-nav__inner a[href="#${entry.target.id}"]`
      );
      if (active) {
        active.classList.add('is-active');
        active.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
      }
    });
  }, { rootMargin: '-110px 0px -55% 0px', threshold: 0 });

  menuSecs.forEach(s => obs.observe(s));
})();
