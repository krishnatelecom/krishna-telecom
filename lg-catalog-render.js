// Fix catalog rendering after the LG catalog is loaded.
(function () {
  if (typeof products === 'undefined') return;

  // Show LG and its model images on the home page instead of only the first 16 legacy items.
  const lgProducts = products.filter(p => p.brand === 'LG' || p.category === 'Refrigerators');
  const featured = [...lgProducts, ...products.filter(p => p.brand !== 'LG' && p.category !== 'Refrigerators')].slice(0, 16);

  if (typeof productCard === 'function') {
    productCard = function (p) {
      const price = p.price > 0 ? rupees(p.price) : 'Ask for current price';
      const model = p.model ? `<span class="lg-model-badge">${p.model}</span>` : '';
      return `<article class="product-card"><a class="product-image" href="product.html?id=${p.id}"><img class="lg-card-image" loading="lazy" src="${safeImage(p.image)}" alt="${p.title}"></a><div class="product-info">${model}<small>${p.brand} • ${p.category}</small><h3><a href="product.html?id=${p.id}">${p.title}</a></h3><div class="price-row"><strong class="${p.price>0?'':'lg-price-placeholder'}">${price}</strong></div><div class="card-actions"><button class="btn secondary" data-add="${p.id}">Add</button><button class="btn primary" data-buy="${p.id}">Buy Now</button></div></div></article>`;
    };
  }

  const page = document.body.dataset.page;
  if (page === 'home') {
    const grid = document.getElementById('productGrid');
    if (grid) grid.innerHTML = featured.map(productCard).join('');
  }

  if (page === 'category') {
    const cat = params.get('category'), brand = params.get('brand');
    const q = (params.get('q') || '').trim().toLowerCase();
    let list = products.filter(p => (!cat || p.category === cat) && (!brand || p.brand === brand) && (!q || `${p.title} ${p.brand} ${p.category} ${p.model || ''}`.toLowerCase().includes(q)));
    if (!cat && brand === 'LG') list = products.filter(p => p.brand === 'LG');
    const title = document.getElementById('categoryTitle');
    const count = document.getElementById('resultCount');
    const grid = document.getElementById('productGrid');
    if (title) title.textContent = cat || brand || (q ? `Search: ${params.get('q')}` : 'All Products');
    if (count) count.textContent = `${list.length} products`;
    if (grid) grid.innerHTML = list.length ? list.map(productCard).join('') : '<p class="empty">No products found.</p>';
  }

  if (page === 'product') {
    const p = productById(params.get('id'));
    const el = document.getElementById('productDetail');
    if (p && el) {
      const gallery = p.gallery && p.gallery.length ? p.gallery : [p.image];
      el.innerHTML = `<nav class="breadcrumb"><a href="index.html">Home</a> / <a href="category.html?category=${encodeURIComponent(p.category)}">${p.category}</a> / ${p.title}</nav><div class="detail-layout"><div class="detail-gallery"><div class="detail-image"><img id="lgMainImage" src="${safeImage(gallery[0])}" alt="${p.title}"></div>${gallery.length>1?`<div class="thumbnail-row">${gallery.map((src,i)=>`<button class="thumbnail ${i===0?'selected':''}" data-gallery-index="${i}"><img src="${safeImage(src)}" alt="${p.title} image ${i+1}"></button>`).join('')}</div>`:''}</div><div class="detail-info"><small>${p.brand} • ${p.category}</small>${p.model?`<span class="lg-model-badge">${p.model}</span>`:''}<h1>${p.title}</h1><div class="price-row large"><strong class="${p.price>0?'':'lg-price-placeholder'}">${p.price>0?rupees(p.price):'Ask for current price'}</strong></div><p>${p.description||''}</p>${p.specs?`<h2>Product details</h2><dl class="spec-list">${Object.entries(p.specs).map(([k,v])=>`<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>`:''}<div class="detail-actions"><button class="btn secondary" data-add="${p.id}">Add to Cart</button><button class="btn primary" data-buy="${p.id}">Buy Now</button></div><a class="whatsapp-order" target="_blank" rel="noopener" href="https://wa.me/919950499288?text=${encodeURIComponent('Hello, please confirm current price and availability for ' + p.title + (p.model?' ('+p.model+')':''))}">Ask about this product on WhatsApp</a>${p.source?`<a class="lg-official-link" target="_blank" rel="noopener" href="${p.source}">View official LG product page</a>`:''}</div></div>`;
      el.querySelectorAll('[data-gallery-index]').forEach(button => button.addEventListener('click', () => {
        document.getElementById('lgMainImage').src = gallery[Number(button.dataset.galleryIndex)];
        el.querySelectorAll('[data-gallery-index]').forEach(b => b.classList.remove('selected'));
        button.classList.add('selected');
      }));
    }
  }
})();
