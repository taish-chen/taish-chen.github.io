(() => {
  const root = document.documentElement;
  const key = 'site-theme';
  const applyTheme = (theme) => {
    if (theme === 'light' || theme === 'dark') root.dataset.theme = theme;
    else delete root.dataset.theme;
  };

  try {
    applyTheme(localStorage.getItem(key));
  } catch {
    // System preference still applies when storage is unavailable.
  }

  document.addEventListener('DOMContentLoaded', () => {
    const button = document.getElementById('theme-toggle');
    const systemDark = matchMedia('(prefers-color-scheme: dark)');
    const isDark = () => root.dataset.theme ? root.dataset.theme === 'dark' : systemDark.matches;
    const updateButton = () => {
      const dark = isDark();
      button.dataset.mode = dark ? 'dark' : 'light';
      button.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
    };

    updateButton();
    button.hidden = false;
    systemDark.addEventListener('change', updateButton);
    button.addEventListener('click', () => {
      const theme = isDark() ? 'light' : 'dark';
      applyTheme(theme);
      updateButton();
      try {
        localStorage.setItem(key, theme);
      } catch {
        // The manual choice is still applied for the current page.
      }
    });
  });
})();
