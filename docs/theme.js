(() => {
  try {
    const theme = localStorage.getItem("bridge-theme");
    if (theme === "light" || theme === "dark") {
      document.documentElement.dataset.theme = theme;
    }
  } catch {
    // The system color scheme is used when storage is unavailable.
  }
})();
