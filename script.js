document.getElementById('year').textContent = new Date().getFullYear();

if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  requestAnimationFrame(function () {
    document.body.classList.add('loaded');
  });
} else {
  document.body.classList.add('loaded');
}
