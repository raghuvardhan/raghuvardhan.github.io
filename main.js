(function () {
  var root = document.documentElement;
  var btn = document.getElementById('darkModeToggle');

  function current() { return root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light'; }

  function paint() {
    if (!btn) return;
    var dark = current() === 'dark';
    btn.textContent = dark ? 'Light' : 'Dark';
    btn.setAttribute('aria-pressed', String(dark));
    btn.setAttribute('aria-label', dark ? 'Switch to light theme' : 'Switch to dark theme');
  }

  if (btn) {
    btn.addEventListener('click', function () {
      var next = current() === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      try { localStorage.setItem('theme', next); } catch (e) { /* storage unavailable */ }
      paint();
    });
  }
  paint();

  // Keep "years of experience" current (career began July 2018).
  var years = document.getElementById('years');
  if (years) {
    var full = Math.floor((new Date() - new Date(2018, 6, 1)) / (365.25 * 24 * 3600 * 1000));
    years.textContent = full + '+';
  }
  var yr = document.getElementById('year');
  if (yr) yr.textContent = new Date().getFullYear();
})();
