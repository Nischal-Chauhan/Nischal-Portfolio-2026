import { initNavigation } from './navigation.js';
import { initScrollReveal, initHeroMonogramInteraction } from './animations.js';

/**
 * Initialize interactive portfolio features once DOM is ready.
 */
document.addEventListener('DOMContentLoaded', () => {
  initNavigation();
  initScrollReveal();
  initHeroMonogramInteraction();
  initCopyEmail();
  initFooterYear();
});

function initCopyEmail() {
  const copyBtn = document.getElementById('copy-email-btn');
  if (!copyBtn) return;

  const email = copyBtn.dataset.email || 'chauhannischal311@gmail.com';
  const defaultLabel = copyBtn.textContent.trim();

  copyBtn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(email);
      copyBtn.textContent = 'Email Copied!';
      setTimeout(() => {
        copyBtn.textContent = defaultLabel;
      }, 2200);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  });
}

function initFooterYear() {
  const yearEl = document.getElementById('current-year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
}
