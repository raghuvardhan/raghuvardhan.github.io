(function () {
  var root = document.documentElement;

  // Theme toggle
  var btn = document.getElementById('themeToggle');
  function isDark() { return root.getAttribute('data-theme') === 'dark'; }
  function sync() { if (btn) btn.setAttribute('aria-pressed', String(isDark())); }
  if (btn) {
    btn.addEventListener('click', function () {
      var next = isDark() ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      try { localStorage.setItem('theme', next); } catch (e) {}
      sync();
    });
  }
  sync();

  // Header gets a hairline once the page scrolls
  var header = document.querySelector('.site-header');
  function onScroll() { if (header) header.classList.toggle('scrolled', window.scrollY > 8); }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Gentle fade-up as sections enter the viewport
  var items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    items.forEach(function (el) {
      var idx = Array.prototype.indexOf.call(el.parentNode.children, el);
      el.style.transitionDelay = Math.min(idx, 3) * 70 + 'ms';   // small stagger in grids
      io.observe(el);
    });
  } else {
    items.forEach(function (el) { el.classList.add('in'); });
  }

  // Keep the numbers current (career began July 2018)
  var years = document.getElementById('years');
  if (years) {
    years.textContent = Math.floor((new Date() - new Date(2018, 6, 1)) / 31557600000) + '+';
  }
  var yr = document.getElementById('year');
  if (yr) yr.textContent = new Date().getFullYear();
})();
