/**
 * Subtle scroll-reveal animations using IntersectionObserver.
 * Respects user's prefers-reduced-motion setting.
 */
export function initScrollReveal() {
  const revealElements = document.querySelectorAll('.reveal');
  if (!revealElements.length) return;

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    revealElements.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12,
      rootMargin: '0px 0px -40px 0px',
    }
  );

  revealElements.forEach((el) => observer.observe(el));
}

/**
 * Interactive 3D tilt, parallax, and cursor-tracking glow for the NC monogram on desktop.
 * Automatically disabled on touch devices and when prefers-reduced-motion is enabled.
 */
export function initHeroMonogramInteraction() {
  const card = document.getElementById('nc-monogram-card');
  if (!card) return;

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion) return;

  let rafId = null;
  let lastTouchTime = 0;

  card.addEventListener(
    'touchstart',
    () => {
      lastTouchTime = Date.now();
    },
    { passive: true }
  );

  const resetCard = () => {
    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
    card.style.setProperty('--tilt-x', '0deg');
    card.style.setProperty('--tilt-y', '0deg');
    card.style.setProperty('--parallax-x', '0px');
    card.style.setProperty('--parallax-y', '0px');
    card.style.setProperty('--glow-x', '50%');
    card.style.setProperty('--glow-y', '50%');
  };

  const handleMove = (event) => {
    if (event.pointerType === 'touch' || Date.now() - lastTouchTime < 600) return;

    const rect = card.getBoundingClientRect();
    const xRatio = (event.clientX - rect.left) / rect.width;
    const yRatio = (event.clientY - rect.top) / rect.height;

    const clampedX = Math.max(0, Math.min(1, xRatio));
    const clampedY = Math.max(0, Math.min(1, yRatio));

    const normX = (clampedX - 0.5) * 2;
    const normY = (clampedY - 0.5) * 2;

    if (rafId) cancelAnimationFrame(rafId);
    rafId = requestAnimationFrame(() => {
      const maxTilt = 7.5;
      const maxParallax = 7;

      card.style.setProperty('--tilt-x', `${(-normY * maxTilt).toFixed(2)}deg`);
      card.style.setProperty('--tilt-y', `${(normX * maxTilt).toFixed(2)}deg`);
      card.style.setProperty('--parallax-x', `${(normX * maxParallax).toFixed(2)}px`);
      card.style.setProperty('--parallax-y', `${(normY * maxParallax).toFixed(2)}px`);
      card.style.setProperty('--glow-x', `${(clampedX * 100).toFixed(1)}%`);
      card.style.setProperty('--glow-y', `${(clampedY * 100).toFixed(1)}%`);
    });
  };

  card.addEventListener('pointermove', handleMove);
  card.addEventListener('mousemove', handleMove);
  card.addEventListener('pointerleave', resetCard);
  card.addEventListener('mouseleave', resetCard);
  card.addEventListener('pointercancel', resetCard);
}
