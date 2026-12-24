// Runs before the stylesheet so returning visitors see their theme on first paint.
(() => {
  const storageKey = 'pawki-theme';
  const preferences = ['light', 'dark', 'system'];
  const systemTheme = window.matchMedia('(prefers-color-scheme: dark)');
  let preference = 'system';

  try {
    const saved = localStorage.getItem(storageKey);
    if (preferences.includes(saved)) preference = saved;
  } catch {
    // Theme controls also work when browser storage is unavailable.
  }

  function applyTheme() {
    const resolved = preference === 'system'
      ? (systemTheme.matches ? 'dark' : 'light')
      : preference;
    document.documentElement.dataset.theme = resolved;
    document.querySelector('meta[name="theme-color"]').content = resolved === 'dark' ? '#101624' : '#f7f8fb';
  }

  window.PawkiTheme = Object.freeze({
    getPreference: () => preference,
    setPreference(value) {
      if (!preferences.includes(value)) return;
      preference = value;
      try { localStorage.setItem(storageKey, value); } catch {}
      applyTheme();
    },
  });

  systemTheme.addEventListener('change', () => {
    if (preference === 'system') applyTheme();
  });
  applyTheme();
})();
