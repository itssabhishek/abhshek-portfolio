(() => {
  const root = document.documentElement;
  const toggle = document.getElementById('theme-toggle');
  const label = document.getElementById('theme-label');
  const icon = document.getElementById('theme-icon');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const storageKey = 'profile-theme';
  const moon = '<path d="M20.5 14.2A8.5 8.5 0 0 1 9.8 3.5a8.5 8.5 0 1 0 10.7 10.7Z"/>';
  const sun = '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M19 5l-1.5 1.5m-11 11L5 19"/>';
  let activeTransition;
  let fallbackTimer;

  function getInitialTheme() {
    let savedTheme;
    try { savedTheme = localStorage.getItem(storageKey); } catch (_) {}
    if (savedTheme === 'light' || savedTheme === 'dark') return savedTheme;
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }

  function setTheme(theme) {
    const dark = theme === 'dark';
    root.dataset.theme = theme;
    toggle.setAttribute('aria-pressed', String(dark));
    label.textContent = dark ? 'Light mode' : 'Dark mode';
    icon.innerHTML = dark ? sun : moon;
  }

  function saveTheme(theme) {
    try { localStorage.setItem(storageKey, theme); } catch (_) {}
  }

  function revealTheme(theme) {
    if (activeTransition) activeTransition.skipTransition();
    if (reducedMotion.matches) {
      setTheme(theme);
      return;
    }

    if (document.startViewTransition) {
      const rect = toggle.getBoundingClientRect();
      const x = rect.left + rect.width / 2;
      const y = rect.top + rect.height / 2;
      const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
      root.style.setProperty('--reveal-x', x + 'px');
      root.style.setProperty('--reveal-y', y + 'px');
      root.style.setProperty('--reveal-radius', radius + 'px');
      const transition = document.startViewTransition(() => setTheme(theme));
      activeTransition = transition;
      transition.finished.catch(() => {}).then(() => {
        if (activeTransition === transition) activeTransition = null;
      });
    } else {
      root.classList.add('theme-changing');
      setTheme(theme);
      clearTimeout(fallbackTimer);
      fallbackTimer = setTimeout(() => root.classList.remove('theme-changing'), 450);
    }
  }

  let selectedTheme = getInitialTheme();
  setTheme(selectedTheme);
  toggle.addEventListener('click', () => {
    selectedTheme = selectedTheme === 'dark' ? 'light' : 'dark';
    saveTheme(selectedTheme);
    revealTheme(selectedTheme);
  });
})();
