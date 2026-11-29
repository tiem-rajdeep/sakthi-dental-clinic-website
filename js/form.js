/* ============================================================
   form.js – Contact form client-side validation & success state
   ============================================================ */

(function () {
  'use strict';

  const form = document.getElementById('contact-form');
  if (!form) return;

  /* ── Helpers ──────────────────────────────────────────── */
  function getField(name)  { return form.querySelector(`[name="${name}"]`); }
  function getError(name)  { return form.querySelector(`[data-error="${name}"]`); }

  function showError(name, msg) {
    const field = getField(name);
    const err   = getError(name);
    if (field) { field.classList.add('error'); field.classList.remove('success'); }
    if (err)   { err.textContent = msg; err.classList.add('visible'); }
  }

  function clearError(name) {
    const field = getField(name);
    const err   = getError(name);
    if (field) { field.classList.remove('error'); field.classList.add('success'); }
    if (err)   { err.classList.remove('visible'); }
  }

  function clearAll() {
    ['name', 'email', 'phone'].forEach(n => {
      const f = getField(n);
      const e = getError(n);
      if (f) { f.classList.remove('error', 'success'); }
      if (e) { e.classList.remove('visible'); }
    });
  }

  /* ── Live validation on blur ──────────────────────────── */
  ['name', 'email', 'phone'].forEach(fieldName => {
    const field = getField(fieldName);
    if (!field) return;
    field.addEventListener('blur', () => validate(fieldName));
    field.addEventListener('input', () => {
      if (field.classList.contains('error')) validate(fieldName);
    });
  });

  function validate(fieldName) {
    const val = getField(fieldName)?.value.trim() ?? '';

    if (fieldName === 'name') {
      if (!val) return showError('name', 'Please enter your full name.');
      if (val.length < 2) return showError('name', 'Name must be at least 2 characters.');
      clearError('name');
    }

    if (fieldName === 'email') {
      const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!val) return showError('email', 'Please enter your email address.');
      if (!emailRe.test(val)) return showError('email', 'Please enter a valid email address.');
      clearError('email');
    }

    if (fieldName === 'phone') {
      const phoneRe = /^(\+91[\s-]?)?[6-9]\d{9}$/;
      if (!val) return showError('phone', 'Please enter your phone number.');
      if (!phoneRe.test(val.replace(/\s/g, '')))
        return showError('phone', 'Enter a valid 10-digit Indian mobile number (optionally with +91).');
      clearError('phone');
    }

    return true;
  }

  /* ── Form submit ──────────────────────────────────────── */
  form.addEventListener('submit', e => {
    e.preventDefault();
    clearAll();

    const nameOk  = validate('name');
    const emailOk = validate('email');
    const phoneOk = validate('phone');

    if (!nameOk || !emailOk || !phoneOk) {
      // Focus first error
      const firstErr = form.querySelector('.form-control.error');
      if (firstErr) firstErr.focus();
      return;
    }

    /* Simulate submission (replace with fetch/Formspree/EmailJS) */
    const btn     = form.querySelector('[type="submit"]');
    const success = document.getElementById('form-success');

    btn.disabled = true;
    btn.textContent = 'Sending…';

    setTimeout(() => {
      form.reset();
      clearAll();
      btn.disabled = false;
      btn.textContent = 'Send Message';
      if (success) success.classList.add('visible');
      setTimeout(() => success && success.classList.remove('visible'), 6000);
    }, 1200);
  });

})();

