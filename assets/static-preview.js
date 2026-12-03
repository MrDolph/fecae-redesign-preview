'use strict';
(() => {
 const base = document.querySelector('meta[name="preview-base"]')?.content || '/fecae-redesign-preview/';
 const nav = document.querySelector('.main-navigation');
 const panel = nav?.querySelector('.wp-block-navigation__responsive-container');
 const open = nav?.querySelector('.wp-block-navigation__responsive-container-open');
 const close = nav?.querySelector('.wp-block-navigation__responsive-container-close');
 const closeSubmenus = () => nav?.querySelectorAll('.is-preview-open').forEach(item => {
  item.classList.remove('is-preview-open');
  item.querySelector('button.wp-block-navigation-submenu__toggle')?.setAttribute('aria-expanded', 'false');
 });
 const closeMenu = () => {
  closeSubmenus();
  panel?.classList.remove('is-menu-open', 'has-modal-open');
  panel?.removeAttribute('role');
  panel?.removeAttribute('aria-modal');
  document.documentElement.classList.remove('has-modal-open');
  document.body.style.overflow = '';
  open?.focus();
 };
 open?.addEventListener('click', () => {
  panel.classList.add('is-menu-open', 'has-modal-open');
  panel.setAttribute('role', 'dialog');
  panel.setAttribute('aria-modal', 'true');
  panel.setAttribute('aria-label', 'Navigation');
  document.documentElement.classList.add('has-modal-open');
  document.body.style.overflow = 'hidden';
  close?.focus();
 });
 close?.addEventListener('click', closeMenu);
 nav?.querySelectorAll('button.wp-block-navigation-submenu__toggle').forEach(button => {
  button.setAttribute('aria-expanded', 'false');
  button.addEventListener('click', () => {
   const item = button.closest('.wp-block-navigation-submenu');
   const expanded = !item.classList.contains('is-preview-open');
   closeSubmenus();
   item.classList.toggle('is-preview-open', expanded);
   button.setAttribute('aria-expanded', String(expanded));
  });
 });
 const hover = matchMedia('(hover: hover) and (pointer: fine)');
 nav?.querySelectorAll('.wp-block-navigation-submenu').forEach(item => {
  const button = item.querySelector('button.wp-block-navigation-submenu__toggle');
  item.addEventListener('mouseenter', () => {
   if (!hover.matches || panel?.classList.contains('is-menu-open')) return;
   closeSubmenus(); item.classList.add('is-preview-open'); button?.setAttribute('aria-expanded','true');
  });
  item.addEventListener('mouseleave', () => {
   if (item.contains(document.activeElement)) return;
   item.classList.remove('is-preview-open'); button?.setAttribute('aria-expanded','false');
  });
 });
 document.addEventListener('click', event => { if (nav && !nav.contains(event.target)) closeSubmenus(); });
 document.addEventListener('keydown', event => {
  if (event.key === 'Escape') {
   if (panel?.classList.contains('is-menu-open')) closeMenu();
   else {
    const button = nav?.querySelector('.is-preview-open button');
    closeSubmenus(); button?.focus();
   }
  }
  if (event.key === 'Tab' && panel?.classList.contains('is-menu-open')) {
   const items = [...panel.querySelectorAll('a[href],button')].filter(el => !el.disabled && el.getClientRects().length);
   const first = items[0], last = items.at(-1);
   if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus(); }
   else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus(); }
  }
 });
 document.querySelectorAll('form.wp-block-search').forEach(form => {
  form.addEventListener('submit', event => {
   event.preventDefault();
   const value = form.querySelector('input[type="search"]')?.value.trim() || '';
   location.href = base + 'search/#' + encodeURIComponent(value);
  });
 });
 const results = document.querySelector('#static-search-results');
 if (results) {
  let query = '';
  try { query = decodeURIComponent(location.hash.slice(1)).trim(); } catch {}
  const input = document.querySelector('input[type="search"]');
  if (input) input.value = query;
  fetch(base + 'assets/search-index.json').then(r => r.json()).then(posts => {
   const matches = posts.filter(post => (post.title + ' ' + post.excerpt).toLowerCase().includes(query.toLowerCase()));
   document.querySelector('#static-search-status').textContent = matches.length ? matches.length + ' matching articles' : 'No matching articles.';
   for (const post of matches) {
    const article = document.createElement('article'); article.className = 'article-card';
    const heading = document.createElement('h2'), link = document.createElement('a'), excerpt = document.createElement('p');
    link.href = post.url; link.textContent = post.title; heading.append(link); excerpt.textContent = post.excerpt;
    article.append(heading, excerpt); results.append(article);
   }
  }).catch(() => { document.querySelector('#static-search-status').textContent = 'Search is unavailable. Browse the learning journal instead.'; });
 }
})();
