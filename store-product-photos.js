/* Preserve model-specific catalogue images. Never replace them with category stock photos. */
(function () {
  if (typeof products === 'undefined') return;

  const fallback = 'https://placehold.co/900x720/f7f9fc/334155?text=Photo+Coming+Soon';

  function addImageFallbacks(root) {
    if (!root) return;
    root.querySelectorAll('img').forEach(image => {
      if (image.dataset.ktFallback === '1') return;
      image.dataset.ktFallback = '1';
      image.addEventListener('error', () => {
        if (!image.src.includes('placehold.co')) image.src = fallback;
      });
    });
  }

  addImageFallbacks(document);
  window.addEventListener('load', () => addImageFallbacks(document));
})();
