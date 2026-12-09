/* Apply the LG media asset supplied in chat to LG appliance listings. */
(function () {
  if (typeof products === 'undefined') return;

  const lgMediaAsset = 'https://media.us.lg.com/transform/c52c8ea4-3c4a-441e-a98f-4b80c5493c12/2024_LG_PS_LP_BestPrice_MediaBreaker_M';

  products.forEach(p => {
    if ((p.brand || '').toLower() === 'lg') {
      p.gallery = [lgMediaAsset];
      p.image = lgMediaAsset;
    }
  });

  if (typeof productCard === 'function') {
    const originalProductCard = productCard;
    productCard = function (p) {
      return originalProductCard(p);
    };
  }

  function refreshGrid() {
    const grid = document.getElementById('productGrid');
    if (!grid) return;
    const page = document.body.dataset.page;
    let list = products;
    if (page === 'category') {
      const cat = params.get('category'), brand = params.get('brand'), q = (params.get('q') || '').trim().toLowerCase();
      list = products.filter(p => (!cat || p.category === cat) && (!brand || p.brand === brand) && (!q || `${p.title} ${p.brand} ${p.category} ${p.model || ''}`.toLowerCase().includes(q)));
    }
    if (page === 'home') list = [...products.filter(p => p.brand === 'LG'), ...products.filter(p => p.brand !== 'LG')].slice(0,20);
    grid.innerHTML = list.map(productCard).join('');
  }

  refreshGrid();

  if (document.body.dataset.page === 'product') {
    const p = productById(params.get('id'));
    const el = document.getElementById('productDetail');
    if (p && el && p.brand === 'LG') {
      const main = el.querySelector('.detail-image img');
      if (main) main.src = lgMediaAsset;
    }
  }
})();
