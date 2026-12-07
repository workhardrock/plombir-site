const gallery = document.querySelector('.live');
const track = gallery.querySelector('.live-track');
const slides = Array.from(track.children);
const controls = gallery.querySelector('.live-controls');
const counter = gallery.querySelector('.live-count');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
let current = 0;

function updateCounter() {
  const slideSpacing = slides[1].offsetLeft - slides[0].offsetLeft;
  current = Math.min(slides.length - 1, Math.max(0, Math.round(track.scrollLeft / slideSpacing)));
  const label = (current + 1) + ' / ' + slides.length;
  if (counter.textContent !== label) counter.textContent = label;
}

function move(step) {
  current = (current + step + slides.length) % slides.length;
  track.scrollTo({
    left: slides[current].offsetLeft - slides[0].offsetLeft,
    behavior: reducedMotion.matches ? 'instant' : 'smooth'
  });
}

for (const button of controls.querySelectorAll('button')) {
  button.addEventListener('click', () => move(Number(button.dataset.step)));
}
track.addEventListener('keydown', (event) => {
  if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
  event.preventDefault();
  move(event.key === 'ArrowRight' ? 1 : -1);
});
track.addEventListener('scrollend', updateCounter);
let scrollTimer;
track.addEventListener('scroll', () => {
  clearTimeout(scrollTimer);
  scrollTimer = setTimeout(updateCounter, 140);
}, {passive: true});
controls.hidden = false;
