// Pages are complete without this file. It adds the theme picker, remembers the chosen language, and copies the email address.
(() => {
  const icons = {
    light: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/>',
    dark: '<path d="M20.5 13A8.5 8.5 0 0 1 11 3.5 8.5 8.5 0 1 0 20.5 13Z"/>',
    system: '<rect x="3" y="4" width="18" height="13" rx="2"/><path d="M8 21h8m-4-4v4"/>',
  };
  const picker = document.querySelector('.theme-picker');
  const select = picker.querySelector('select');
  function showTheme() {
    const preference = window.PawkiTheme.getPreference();
    select.value = preference;
    picker.querySelector('svg').innerHTML = icons[preference];
    picker.title = `${select.getAttribute('aria-label')}: ${select.selectedOptions[0].textContent}`;
  }
  select.addEventListener('change', () => { window.PawkiTheme.setPreference(select.value); showTheme(); });
  showTheme();

  const remember = lang => { try { localStorage.setItem('pawki-language', lang); } catch {} };
  document.querySelectorAll('[data-lang]').forEach(link => link.addEventListener('click', () => {
    remember(link.dataset.lang);
    link.hash = location.hash; // Stay on the same section in the other language.
  }));

  const copyButton = document.querySelector('[data-copy-email]');
  if (copyButton) {
    const address = document.querySelector('.contact-email');
    const status = document.querySelector('.copy-status');
    let clearStatus;
    copyButton.hidden = false;
    copyButton.addEventListener('click', async () => {
      let message = copyButton.dataset.copied;
      try {
        await navigator.clipboard.writeText(address.textContent);
      } catch {
        getSelection().selectAllChildren(address); // No clipboard: leave it ready to copy by hand.
        message = copyButton.dataset.selected;
      }
      clearTimeout(clearStatus);
      status.textContent = message;
      clearStatus = setTimeout(() => { status.textContent = ''; }, 5000);
    });
  }
})();
