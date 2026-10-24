// Form handler removed from main.js until a form service is set up.
(function () {
  // -------- Form: client-side thank-you --------
  const form = document.getElementById('contactForm');
  const wrap = document.getElementById('contactWrap');
  const thanks = document.getElementById('contactThanks');

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    // Minimal validation — required fields
    const name = form.elements['name'].value.trim();
    const email = form.elements['email'].value.trim();
    const level = form.elements['level'].value;

    if (!name || !email || !level) {
      // Trigger native invalid styling but stay polite — no backend.
      [...form.elements].forEach(el => {
        if (el.required && !el.value) {
          el.style.borderColor = 'oklch(0.7 0.08 30)';
          el.addEventListener('input', function once() {
            el.style.borderColor = '';
            el.removeEventListener('input', once);
          });
        }
      });
      return;
    }

    wrap.classList.add('is-sent');
    // Move focus to the thank-you region for screen readers
    thanks.setAttribute('tabindex', '-1');
    thanks.focus({ preventScroll: false });
  });

})();
