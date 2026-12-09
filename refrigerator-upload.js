/* Apply the uploaded Samsung/LG refrigerator comparison photo to refrigerator listings. */
(function () {
  if (typeof products === 'undefined') return;

  const refrigeratorPhoto = 'refrigerator-side-by-side.svg';

  products.forEach(p => {
    if (/refrigerator/i.test(p.category || '') || /refrigerator/i.test(p.title || '')) {
      p.gallery = [refrigeratorPhoto, 'refrigerator-silver.svg', 'refrigerator-blue.svg'];
      p.image = p.gallery[0];
    }
  });

  function redraw() {
    if (typeof productCard !== 'function') return;
    const page = document.body.dataset.page;
    const grid = document.getElementById('productGrid');
    if (!grid) return;
    let list = products;
    if (page === 'category') {
      const cat = params.get('category'), brand = params.get('brand'), q = (params.get('q') || '').trim().toLowerCase();
      list = products.filter(p => (!cat || p.category === cat) && (!brand || p.brand === brand) && (!q || `${p.title} ${p.brand} ${p.category} ${p.model || ''}`.toLowerCase().includes(q)));
    }
    if (page === 'home') {
      list = [...products.filter(p => /refrigerator/i.test(p.category || '')), ...products.filter(p => !/refrigerator/i.test(p.category || ''))].slice(0,20);
    }
    grid.innerHTML = list.map(productCard).join('');
  }
  redraw();

  if (document.body.dataset.page === 'product') {
    const p = productById(params.get('id'));
    const el = document.getElementById('productDetail');
    if (p && el && (/refrigerator/i.test(p.category || '') || /refrigerator/i.test(p.title || ''))) {
      const gallery = p.gallery;
      const main = el.querySelector('.detail-image img');
      if (main) main.src = gallery[0];
      let thumbs = el.querySelector('.catalog-detail-thumbs');
      if (!thumbs) {
        thumbs = document.createElement('div');
        thumbs.className = 'catalog-detail-thumbs';
        const detailImage = el.querySelector('.detail-image');
        if (detailImage) detailImage.after(thumbs);
      }
      thumbs.innerHTML = gallery.map((src,i)=>`<button type="button" class="catalog-detail-thumb ${i===0?'active':''}" data-photo="${i}"><img src="${src}" alt="Refrigerator photo ${i+1}"></button>`).join('');
      thumbs.querySelectorAll('button').forEach(button => button.addEventListener('click', () => {
        if (main) main.src = gallery[Number(button.dataset.photo)];
        thumbs.querySelectorAll('button').forEach(b => b.classList.remove('active'));
        button.classList.add('active');
      }));
    }
  }
})();
