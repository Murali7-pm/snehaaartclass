// Minimal JS to show a helpful toast and current year
document.getElementById('year').textContent = new Date().getFullYear();

window.addEventListener('load', () => {
  const toast = document.getElementById('toast');
  if (toast) {
    setTimeout(() => toast.classList.add('show'), 400);
    setTimeout(() => toast.classList.remove('show'), 5000);
  }
});
