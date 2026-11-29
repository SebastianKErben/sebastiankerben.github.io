// Minimal lightbox for .gallery[data-lightbox]. Without JS the links open the full image.
(() => {
  const gallery = document.querySelector('[data-lightbox]');
  if (!gallery) return;
  const links = [...gallery.querySelectorAll('a')];
  if (!links.length) return;

  const box = document.createElement('div');
  box.className = 'lightbox';
  box.setAttribute('role', 'dialog');
  box.setAttribute('aria-modal', 'true');
  box.setAttribute('aria-label', 'Photo viewer');
  box.hidden = true;
  box.innerHTML = `
    <span class="lb-count" aria-live="polite"></span>
    <figure><img alt=""></figure>
    <figcaption></figcaption>
    <button class="lb-close" type="button" aria-label="Close">&times;</button>
    <button class="lb-prev" type="button" aria-label="Previous photo">&#8249;</button>
    <button class="lb-next" type="button" aria-label="Next photo">&#8250;</button>`;
  document.body.appendChild(box);

  const img = box.querySelector('img');
  const cap = box.querySelector('figcaption');
  const count = box.querySelector('.lb-count');
  let index = 0;
  let lastFocus = null;

  const preload = (i) => { const l = links[i]; if (l) { const p = new Image(); p.src = l.href; } };

  function show(i) {
    index = (i + links.length) % links.length;
    const link = links[index];
    img.src = link.href;
    img.width = link.dataset.width;
    img.height = link.dataset.height;
    img.alt = link.querySelector('img')?.alt || '';
    const caption = link.dataset.caption || '';
    const exif = link.dataset.exif || '';
    cap.innerHTML = '';
    if (caption) cap.append(caption);
    if (exif) { const s = document.createElement('span'); s.className = 'exif'; s.textContent = exif; cap.append(s); }
    count.textContent = `${index + 1} / ${links.length}`;
    preload(index + 1); preload(index - 1);
  }

  function open(i) {
    lastFocus = document.activeElement;
    show(i);
    box.hidden = false;
    document.body.classList.add('lb-lock');
    requestAnimationFrame(() => box.classList.add('is-open'));
    box.querySelector('.lb-close').focus();
  }

  function close() {
    box.classList.remove('is-open');
    document.body.classList.remove('lb-lock');
    box.hidden = true;
    img.removeAttribute('src');
    lastFocus?.focus();
  }

  links.forEach((link, i) => link.addEventListener('click', (e) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey) return; // allow open-in-new-tab
    e.preventDefault();
    open(i);
  }));

  box.querySelector('.lb-close').addEventListener('click', close);
  box.querySelector('.lb-prev').addEventListener('click', () => show(index - 1));
  box.querySelector('.lb-next').addEventListener('click', () => show(index + 1));
  box.addEventListener('click', (e) => { if (e.target === box || e.target.tagName === 'FIGURE') close(); });

  document.addEventListener('keydown', (e) => {
    if (box.hidden) return;
    if (e.key === 'Escape') close();
    else if (e.key === 'ArrowRight') show(index + 1);
    else if (e.key === 'ArrowLeft') show(index - 1);
    else if (e.key === 'Tab') { // keep focus inside
      const f = [...box.querySelectorAll('button')].filter((b) => b.offsetParent);
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  // Swipe on touch devices
  let startX = null;
  box.addEventListener('touchstart', (e) => { startX = e.touches[0].clientX; }, { passive: true });
  box.addEventListener('touchend', (e) => {
    if (startX === null) return;
    const dx = e.changedTouches[0].clientX - startX;
    if (Math.abs(dx) > 50) show(index + (dx < 0 ? 1 : -1));
    startX = null;
  });
})();
