try {
  const savedTheme = localStorage.getItem('theme');
  if (savedTheme) {
    document.body.setAttribute('data-theme', savedTheme);
  }
} catch (e) { /* storage unavailable */ }

const toggleButton = document.getElementById('darkModeToggle');

if (toggleButton) {
  toggleButton.checked = document.body.getAttribute('data-theme') === 'dark';
  toggleButton.addEventListener('change', () => {
    const next = toggleButton.checked ? 'dark' : 'light';
    document.body.setAttribute('data-theme', next);
    try { localStorage.setItem('theme', next); } catch (e) { /* ignore */ }
  });
}

// Keep the "years of experience" figure current (career started July 2018).
const years = document.getElementById('years');
if (years) {
  const start = new Date(2018, 6, 1);
  const now = new Date();
  const full = Math.floor((now - start) / (365.25 * 24 * 3600 * 1000));
  years.textContent = full + '+';
}
