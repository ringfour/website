const scenes = [...document.querySelectorAll('[data-scene]')];
if (scenes.length && 'IntersectionObserver' in window) {
  document.documentElement.classList.add('has-scene-motion');
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        scenes.forEach(scene => scene.classList.toggle('is-current', scene === entry.target));
      }
    }
  }, {rootMargin: '-18% 0px -18% 0px', threshold: 0.18});
  scenes.forEach(scene => observer.observe(scene));
}
document.querySelector('#preview-form')?.addEventListener('click', () => {
  const form = document.querySelector('#access-form');
  const response = document.querySelector('#form-response');
  if (!form || !response) return;
  const email = form.elements.email;
  if (!email.value || !email.validity.valid) { email.reportValidity(); return; }
  response.textContent = 'Demo only: nothing was sent or stored. Early access collection is not configured.';
});
