try {
  const theme = localStorage.getItem('sui-theme');
  const color = theme === 'light' ? '#ffffff' : theme === 'dark' ? '#111e38' : null;
  if (color) {
    document.documentElement.dataset.theme = theme;
    document.querySelectorAll('meta[name="theme-color"]').forEach((meta) => (meta.content = color));
  }
} catch {}
