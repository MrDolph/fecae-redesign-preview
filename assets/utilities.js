'use strict';
(() => {
 const button = document.querySelector('.back-to-top');
 if (!button) return;
 const footer = document.querySelector('footer');
 const preference = matchMedia('(prefers-reduced-motion: reduce)');
 let scheduled = false;
 const update = () => {
  button.hidden = window.scrollY < Math.max(500, window.innerHeight * .75) || (footer && footer.getBoundingClientRect().top < innerHeight);
  scheduled = false;
 };
 addEventListener('scroll', () => {
  if (!scheduled) { scheduled = true; requestAnimationFrame(update); }
 }, { passive: true });
 addEventListener('resize', update, { passive: true });
 const goToTop = event => {
  event.preventDefault();
  const destination = document.querySelector('header a[href], main h1');
  if (destination) {
   if (!destination.matches('a, button, input, [tabindex]')) {
    destination.setAttribute('tabindex', '-1');
    destination.addEventListener('blur', () => destination.removeAttribute('tabindex'), { once: true });
   }
   destination.focus({ preventScroll: true });
  }
  window.scrollTo({ top: 0, behavior: preference.matches ? 'instant' : 'smooth' });
 };
 button.addEventListener('click', goToTop);
 document.querySelectorAll('.back-to-top-inline').forEach(link => link.addEventListener('click', goToTop));
 update();
})();
