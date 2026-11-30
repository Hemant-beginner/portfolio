(function () {
  try {
    var saved = localStorage.getItem('hemant-theme');
    var theme = saved === 'light' || saved === 'dark' ? saved : 'dark';
    document.documentElement.classList.toggle('dark', theme === 'dark');
  } catch (e) {
    // ignore storage access restrictions
  }
})();
