/* ============================================================
   faq.js – Accessible accordion (one open at a time, keyboard)
   ============================================================ */

(function () {
  'use strict';

  const items = document.querySelectorAll('.faq-item');
  if (!items.length) return;

  items.forEach((item, idx) => {
    const btn  = item.querySelector('.faq-item__btn');
    const body = item.querySelector('.faq-item__body');
    if (!btn || !body) return;

    const bodyId = `faq-body-${idx}`;
    body.id = bodyId;
    btn.setAttribute('aria-controls', bodyId);
    btn.setAttribute('aria-expanded', 'false');
    body.setAttribute('aria-hidden', 'true');
    body.setAttribute('role', 'region');
    body.setAttribute('aria-labelledby', `faq-btn-${idx}`);
    btn.id = `faq-btn-${idx}`;

    btn.addEventListener('click', () => {
      const isOpen = btn.getAttribute('aria-expanded') === 'true';

      // Close all others
      items.forEach((other, otherIdx) => {
        if (otherIdx === idx) return;
        const ob = other.querySelector('.faq-item__btn');
        const ob2 = other.querySelector('.faq-item__body');
        if (ob) ob.setAttribute('aria-expanded', 'false');
        if (ob2) { ob2.classList.remove('open'); ob2.setAttribute('aria-hidden', 'true'); }
      });

      // Toggle current
      btn.setAttribute('aria-expanded', String(!isOpen));
      body.classList.toggle('open', !isOpen);
      body.setAttribute('aria-hidden', String(isOpen));
    });
  });

  /* ── Keyboard navigation (Up/Down arrows within FAQ list) */
  const btns = Array.from(document.querySelectorAll('.faq-item__btn'));
  btns.forEach((btn, i) => {
    btn.addEventListener('keydown', e => {
      if (e.key === 'ArrowDown') { e.preventDefault(); btns[(i + 1) % btns.length].focus(); }
      if (e.key === 'ArrowUp')   { e.preventDefault(); btns[(i - 1 + btns.length) % btns.length].focus(); }
      if (e.key === 'Home')      { e.preventDefault(); btns[0].focus(); }
      if (e.key === 'End')       { e.preventDefault(); btns[btns.length - 1].focus(); }
    });
  });

})();

