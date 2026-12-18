// Nav: solid background once scrolled; mobile menu toggle.
(function () {
  var nav = document.getElementById('nav');
  var btn = document.getElementById('navMenuBtn');
  if (!nav) return;
  function onScroll() { nav.classList.toggle('nav--scrolled', window.scrollY > 8); }
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
  if (btn) btn.addEventListener('click', function () {
    var open = nav.classList.toggle('nav--menu-open');
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
})();
