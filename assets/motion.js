'use strict';
(() => {
 const preference = matchMedia('(prefers-reduced-motion: reduce)');
 if (preference.matches || !('IntersectionObserver' in window) || !Element.prototype.animate) return;
 const running = new Set();
 const observer = new IntersectionObserver(entries => {
  for (const entry of entries) {
   if (!entry.isIntersecting) continue;
   observer.unobserve(entry.target);
   if (preference.matches) continue;
   const animation = entry.target.animate([{ opacity: 0, transform: 'translateY(18px)' }, { opacity: 1, transform: 'translateY(0)' }], { duration: 560, easing: 'cubic-bezier(.22,1,.36,1)' });
   running.add(animation);
   animation.finished.finally(() => running.delete(animation)).catch(() => {});
  }
 }, { threshold: .12 });
 document.querySelectorAll('.reveal, .service-card, .editorial-panel, .article-card, .team-card').forEach(element => observer.observe(element));
 preference.addEventListener('change', () => { if (preference.matches) { running.forEach(animation => animation.cancel()); observer.disconnect(); } });
})();
