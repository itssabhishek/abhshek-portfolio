(() => {
  const card = document.querySelector('.profile');
  const hoverEnabled = window.matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');

  function tiltCard(event) {
    if (!hoverEnabled.matches || event.pointerType === 'touch') return;
    const rect = card.getBoundingClientRect();
    const x = Math.max(-1, Math.min(1, ((event.clientX - rect.left) / rect.width - .5) * 2));
    const y = Math.max(-1, Math.min(1, ((event.clientY - rect.top) / rect.height - .5) * 2));
    card.style.setProperty('--tilt-x', (-y * 6) + 'deg');
    card.style.setProperty('--tilt-y', (x * 6) + 'deg');
  }

  function resetTilt() {
    card.style.removeProperty('--tilt-x');
    card.style.removeProperty('--tilt-y');
  }

  card.addEventListener('pointermove', tiltCard);
  card.addEventListener('pointerleave', resetTilt);
  card.addEventListener('pointercancel', resetTilt);
  hoverEnabled.addEventListener('change', resetTilt);
})();
