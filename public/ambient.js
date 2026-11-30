// Only the background below the hero responds to a fine pointer.
const surface = document.querySelector('.ambient-content');
const glowPreference = matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
let pointerX, pointerY, pendingFrame;

function paintGlow() {
  pendingFrame = 0;
  const bounds = surface.getBoundingClientRect();
  const x = pointerX - bounds.left;
  const y = pointerY - bounds.top;
  if (!glowPreference.matches || !(x >= 0 && x < bounds.width && y >= 0 && y < bounds.height)) {
    surface.removeAttribute('data-glow');
    return;
  }
  surface.style.setProperty('--glow-x', x + 'px');
  surface.style.setProperty('--glow-y', y + 'px');
  surface.setAttribute('data-glow', '');
}

function scheduleGlow() {
  if (!pendingFrame) pendingFrame = requestAnimationFrame(paintGlow);
}

function clearGlow() {
  pointerX = pointerY = undefined;
  surface.removeAttribute('data-glow');
}

surface.addEventListener('pointermove', (event) => {
  if (!glowPreference.matches || event.pointerType === 'touch') return;
  pointerX = event.clientX;
  pointerY = event.clientY;
  scheduleGlow();
});
surface.addEventListener('pointerleave', clearGlow);
window.addEventListener('blur', clearGlow);
window.addEventListener('scroll', () => {
  if (pointerY !== undefined) scheduleGlow();
}, { passive: true });
glowPreference.addEventListener('change', clearGlow);
