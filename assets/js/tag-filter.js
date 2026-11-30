// Filters the post list on /writing/ by tag. The active tag lives in ?tag=…
// so filtered views can be linked. Without JS, all posts are shown.
(function () {
  var bar = document.querySelector('.tag-filter');
  if (!bar) return;
  var links = bar.querySelectorAll('a[data-tag]');
  var posts = document.querySelectorAll('.post-list > li');
  var empty = document.querySelector('.tag-empty');

  function apply(tag) {
    var known = false;
    links.forEach(function (a) { if (a.dataset.tag === tag) known = true; });
    if (!known) tag = '';

    var shown = 0;
    posts.forEach(function (li) {
      var match = !tag || (' ' + li.dataset.tags + ' ').indexOf(' ' + tag + ' ') !== -1;
      li.hidden = !match;
      if (match) shown++;
    });
    links.forEach(function (a) {
      if (a.dataset.tag === tag) a.setAttribute('aria-current', 'true');
      else a.removeAttribute('aria-current');
    });
    if (empty) empty.hidden = shown > 0;
  }

  bar.addEventListener('click', function (e) {
    var a = e.target.closest('a[data-tag]');
    if (!a || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    e.preventDefault();
    history.pushState(null, '', a.href);
    apply(a.dataset.tag);
  });

  function fromUrl() { apply(new URLSearchParams(location.search).get('tag') || ''); }
  window.addEventListener('popstate', fromUrl);
  bar.hidden = false;
  fromUrl();
})();
