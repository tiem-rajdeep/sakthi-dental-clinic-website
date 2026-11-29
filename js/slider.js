/* ============================================================
   slider.js – Testimonial carousel with auto-rotate, touch/swipe, keyboard
   ============================================================ */

(function () {
  'use strict';

  document.querySelectorAll('.slider').forEach(initSlider);

  function initSlider(slider) {
    const track   = slider.querySelector('.slider__track');
    const slides  = slider.querySelectorAll('.slider__slide');
    const prevBtn = slider.querySelector('.slider__btn--prev');
    const nextBtn = slider.querySelector('.slider__btn--next');
    const dotsWrap = slider.querySelector('.slider__dots');

    if (!track || slides.length === 0) return;

    let current   = 0;
    let autoTimer = null;
    const total   = slides.length;

    /* ── Dots ─────────────────────────────────────────── */
    const dots = [];
    slides.forEach((_, i) => {
      const dot = document.createElement('button');
      dot.className = 'slider__dot' + (i === 0 ? ' active' : '');
      dot.setAttribute('aria-label', `Go to slide ${i + 1}`);
      dot.addEventListener('click', () => goTo(i));
      dotsWrap && dotsWrap.appendChild(dot);
      dots.push(dot);
    });

    /* ── Move ─────────────────────────────────────────── */
    function goTo(index) {
      current = (index + total) % total;
      track.style.transform = `translateX(-${current * 100}%)`;
      dots.forEach((d, i) => d.classList.toggle('active', i === current));
      slides.forEach((s, i) => s.setAttribute('aria-hidden', String(i !== current)));
    }

    function next() { goTo(current + 1); }
    function prev() { goTo(current - 1); }

    /* ── Auto-rotate ──────────────────────────────────── */
    function startAuto() {
      stopAuto();
      autoTimer = setInterval(next, 4500);
    }

    function stopAuto() {
      clearInterval(autoTimer);
      autoTimer = null;
    }

    startAuto();
    slider.addEventListener('mouseenter', stopAuto);
    slider.addEventListener('mouseleave', startAuto);
    slider.addEventListener('focusin',    stopAuto);
    slider.addEventListener('focusout',   startAuto);

    /* ── Buttons ──────────────────────────────────────── */
    prevBtn && prevBtn.addEventListener('click', () => { prev(); startAuto(); });
    nextBtn && nextBtn.addEventListener('click', () => { next(); startAuto(); });

    /* ── Keyboard ─────────────────────────────────────── */
    slider.setAttribute('tabindex', '0');
    slider.addEventListener('keydown', e => {
      if (e.key === 'ArrowLeft')  { prev(); startAuto(); }
      if (e.key === 'ArrowRight') { next(); startAuto(); }
    });

    /* ── Touch / Swipe ────────────────────────────────── */
    let touchStartX = 0;
    let touchEndX   = 0;
    const SWIPE_THRESHOLD = 50;

    slider.addEventListener('touchstart', e => {
      touchStartX = e.changedTouches[0].clientX;
    }, { passive: true });

    slider.addEventListener('touchend', e => {
      touchEndX = e.changedTouches[0].clientX;
      const diff = touchStartX - touchEndX;
      if (Math.abs(diff) > SWIPE_THRESHOLD) {
        diff > 0 ? next() : prev();
        startAuto();
      }
    }, { passive: true });

    /* ── ARIA ─────────────────────────────────────────── */
    slider.setAttribute('role', 'region');
    slider.setAttribute('aria-label', 'Patient Testimonials');
    track.setAttribute('aria-live', 'polite');
    slides.forEach((s, i) => {
      s.setAttribute('role', 'group');
      s.setAttribute('aria-label', `Slide ${i + 1} of ${total}`);
      s.setAttribute('aria-hidden', String(i !== 0));
    });

    goTo(0);
  }

})();

