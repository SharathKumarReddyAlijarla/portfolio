(() => {
  const storageKey = 'sharath-portfolio-theme';
  const root = document.documentElement;
  const themeColor = document.querySelector('meta[name="theme-color"]');

  function applyTheme(theme) {
    root.dataset.theme = theme;
    themeColor.content = theme === 'dark' ? '#111827' : '#f5f7fc';
  }

  try {
    if (localStorage.getItem(storageKey) === 'dark') applyTheme('dark');
  } catch {
    // Theme controls still work during this visit if storage is unavailable.
  }

  document.addEventListener('DOMContentLoaded', () => {
    const toggle = document.querySelector('.theme-toggle');
    toggle.setAttribute('aria-pressed', String(root.dataset.theme === 'dark'));
    toggle.hidden = false;

    toggle.addEventListener('click', () => {
      const theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
      applyTheme(theme);
      toggle.setAttribute('aria-pressed', String(theme === 'dark'));

      try {
        localStorage.setItem(storageKey, theme);
      } catch {
        // The current page keeps the selected theme.
      }
    });
  });
})();
