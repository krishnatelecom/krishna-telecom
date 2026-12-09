/* Product listing layout inspired by large ecommerce catalogs.
   TV photos are clean local SVG artwork; no copyrighted Flipkart/Pinterest screenshots are copied. */
(function () {
  if (typeof products === 'undefined') return;

  const escapeHtml = value => String(value ?? '').replace(/[&<>'"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#39;' ,'"':'&quot;'}[c]));

  function tvImage(p, view) {
    const size = p.size || p.model || 'LED Smart TV';
    const frame = ['#16191d','#20252b','#111418'][view % 3];
    const screen = ['#7a9aff','#d13a4e','#24a7bd'][view % 3];
    const angle = view === 1 ? 'transform="translate(-18 12) rotate(-3 450 370)"' : view === 2 ? 'transform="translate(20 12) rotate(3 450 370)"' : '';
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="900" height="760" viewBox="0 0 900 760"><rect width="900" height="760" fill="#f7f9fc"/><ellipse cx="450" cy="650" rx="330" ry="30" fill="#d7dde3" opacity=".55"/><g ${angle}><rect x="105" y="120" width="690" height="430" rx="22" fill="${frame}"/><rect x="125" y="140" width="650" height="390" rx="10" fill="url(#screen)"/><defs><linearGradient id="screen" x1="0" y1="0" x2="1" y2="1"><stop stop-color="${screen}"/><stop offset=".45" stop-color="#fa6f86"/><stop offset="1" stop-color="#2734a8"/></linearGradient></defs><circle cx="450" cy="335" r="95" fill="#fff" opacity=".12"/><path d="M230 425c90-110 170-150 260-80 55 43 100 42 155-5-40 95-102 138-210 142-100 4-174-18-205-57z" fill="#fff" opacity=".16"/><path d="M410 550h80l34 72H376z" fill="#363e47"/><rect x="345" y="620" width="210" height="20" rx="10" fill="#363e47"/></g><text x="450" y="710" text-anchor="middle" font-family="Arial,sans-serif" font-size="28" font-weight="700" fill="#364152">${escapeHtml(size)}</text></svg>`;
    return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
  }

  products.forEach(p => {
    if (/tv/i.test(p.category || '') || /tv/i.test(p.title || '') || /oled|qned|smart tv/i.test(p.title || '')) {
      p.gallery = [tvImage(p, 0), tvImage(p, 1), tvImage(p, 2)];
      p.image = p.gallery[0];
    }
  });

  if (typeof productCard === 'function') {
    productCard = function (p) {
      const price = Number(p.price) > 0 ? rupees(p.price) : 'Ask for current price';
      const model = p.model ? `<small class="catalog-model">Model: ${escapeHtml(p.model)}</small>` : '';
      const views = (p.gallery && p.gallery.length) ? p.gallery.length : 1;
      return `<article class="product-card catalog-card"><a class="product-image catalog-image" href="product.html?id=${p.id}" aria-label="View ${escapeHtml(p.title)}"><img loading="lazy" src="${p.image}" alt="${escapeHtml(p.title)}"></a><div class="product-info catalog-info"><small>${escapeHtml(p.brand)} • ${escapeHtml(p.category)}</small>${model}<h3><a href="product.html?id=${p.id}">${escapeHtml(p.title)}</a></h3><p class="catalog-view-count">${views} product photos available</p><div class="price-row catalog-price"><strong class="${Number(p.price)>0?'':'ask-price'}">${price}</strong></div><div class="card-actions"><button class="btn secondary" data-add="${p.id}">Add to Cart</button><button class="btn primary" data-buy="${p.id}">Buy Now</button></div></div></article>`;
    };
  }

  const page = document.body.dataset.page;
  if (page === 'home' || page === 'category') {
    const grid = document.getElementById('productGrid');
    if (grid) {
      let list = products;
      if (page === 'category') {
        const cat = params.get('category'), brand = params.get('brand'), q = (params.get('q') || '').trim().toLowerCase();
        list = products.filter(p => (!cat || p.category === cat) && (!brand || p.brand === brand) && (!q || `${p.title} ${p.brand} ${p.category} ${p.model || ''}`.toLowerCase().includes(q)));
      } else {
        list = [...products.filter(p => /tv/i.test(p.category || '') || /tv/i.test(p.title || '')) , ...products.filter(p => !(/tv/i.test(p.category || '') || /tv/i.test(p.title || '')))];
      }
      grid.innerHTML = list.map(productCard).join('');
    }
  }

  if (page === 'product') {
    const p = productById(params.get('id'));
    const el = document.getElementById('productDetail');
    if (p && el) {
      const gallery = p.gallery && p.gallery.length ? p.gallery : [p.image];
      el.querySelectorAll('.detail-image img').forEach(img => img.src = gallery[0]);
      const detailImage = el.querySelector('.detail-image');
      if (detailImage) {
        let thumbs = el.querySelector('.catalog-detail-thumbs');
        if (!thumbs) {
          thumbs = document.createElement('div');
          thumbs.className = 'catalog-detail-thumbs';
          detailImage.after(thumbs);
        }
        thumbs.innerHTML = gallery.map((src, i) => `<button type="button" class="catalog-detail-thumb ${i===0?'active':''}" data-view="${i}" aria-label="View photo ${i+1}"><img src="${src}" alt="${escapeHtml(p.title)} photo ${i+1}"></button>`).join('');
        thumbs.querySelectorAll('button').forEach(button => button.addEventListener('click', () => {
          const main = el.querySelector('.detail-image img');
          if (main) main.src = gallery[Number(button.dataset.view)];
          thumbs.querySelectorAll('button').forEach(b => b.classList.remove('active'));
          button.classList.add('active');
        }));
      }
    }
  }
})();
