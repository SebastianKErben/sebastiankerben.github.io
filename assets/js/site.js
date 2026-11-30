// Small enhancements used on every page.

// 1. Split e-mail links (see _includes/email.html) become working mailto links.
document.querySelectorAll('a.js-email').forEach(function (a) {
  var address = a.dataset.u + '@' + a.dataset.d;
  var params = [];
  if (a.dataset.subject) params.push('subject=' + encodeURIComponent(a.dataset.subject));
  if (a.dataset.body) params.push('body=' + encodeURIComponent(a.dataset.body));
  a.href = 'mailto:' + address + (params.length ? '?' + params.join('&') : '');
  if (!a.hasAttribute('data-label')) a.textContent = address;
});

// 2. Links to other websites open in a new tab.
document.querySelectorAll('a[href^="http"]').forEach(function (a) {
  if (a.hostname === location.hostname) return;
  a.target = '_blank';
  var rel = (a.getAttribute('rel') || '').split(' ').filter(Boolean);
  ['noopener', 'noreferrer'].forEach(function (r) { if (rel.indexOf(r) === -1) rel.push(r); });
  a.setAttribute('rel', rel.join(' '));
});

// 3. Thin line under the sticky header once the page is scrolled.
(function () {
  var header = document.querySelector('.site-header');
  if (!header) return;
  function update() { header.classList.toggle('is-scrolled', window.scrollY > 4); }
  window.addEventListener('scroll', update, { passive: true });
  update();
})();
