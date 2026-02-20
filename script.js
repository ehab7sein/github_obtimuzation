const toggleButton = document.getElementById('theme-toggle');
const root = document.body;

function toggleTheme() {
  const nextTheme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  root.dataset.theme = nextTheme;
}

toggleButton.addEventListener('click', toggleTheme);
