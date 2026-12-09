/* Model-specific official LG image and catalog entry for OLED77C67LA. */
(function () {
  if (typeof products === 'undefined') return;

  const model = 'OLED77C67LA';
  const image = 'https://www.lg.com/de/images/tvs/md07572654/gallery/OLED77C67LA-01.jpg';
  const source = 'https://www.lg.com/de/tvs-und-soundbars/oled-evo/oled77c67la/';
  let product = products.find(p => p.model === model);

  if (!product) {
    product = {
      id: 770067,
      title: 'LG OLED evo C6 77-inch 4K Smart TV',
      category: 'LED & Smart TVs',
      brand: 'LG',
      model,
      price: 0,
      image,
      gallery: [image],
      source,
      description: 'LG OLED evo C6 77-inch 4K television. Contact the store to confirm local model availability and pricing.'
    };
    products.push(product);
  } else {
    product.title = 'LG OLED evo C6 77-inch 4K Smart TV';
    product.category = 'LED & Smart TVs';
    product.brand = 'LG';
    product.model = model;
    product.image = image;
    product.gallery = [image];
    product.source = source;
  }

  function render() {
    const grid = document.getElementById('productGrid');
    if (!grid || typeof productCard !== 'function') return;
    const page = document.body.dataset.page;
    if (page === 'home') {
      const list = [...products.filter(p => p.brand === 'LG'), ...products.filter(p => p.brand !== 'LG')].slice(0, 20);
      if (!list.some(p => p.model === model)) list.unshift(product);
      grid.innerHTML = list.map(productCard).join('');
    } else if (page === 'category') {
      const cat = params.get('category'), brand = params.get('brand'), q = (params.get('q') || '').trim().toLowerCase();
      const list = products.filter(p => (!cat || p.category === cat) && (!brand || p.brand === brand) && (!q || `${p.title} ${p.brand} ${p.category} ${p.model || ''}`.toLowerCase().includes(q)));
      grid.innerHTML = list.map(productCard).join('');
    }
  }

  render();

  if (document.body.dataset.page === 'product' && params.get('id') === String(product.id)) {
    const img = document.querySelector('#productDetail .detail-image img');
    if (img) img.src = image;
  }
})();
