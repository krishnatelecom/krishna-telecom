/* Store-photo fix: apply only after all earlier product scripts have rendered. */
(function () {
  if (typeof products === 'undefined') return;

  const fallback = 'https://placehold.co/900x720/f7f9fc/334155?text=Product+Photo';
  const unsplash = id => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1200&q=90`;
  const photoPools = {
    'Refrigerators': ['photo-1571175443880-49e1d25b2bc5','photo-1584568694244-14fbdf83bd30'],
    'LED & Smart TVs': ['photo-1593359677879-a4bb92f829d1','photo-1574717024653-61fd2cf4d44d'],
    'Air Conditioners': ['photo-1631545806609-2a6d93ad8a4e','photo-1631545806609-2a6d93ad8a4e'],
    'Washing Machines': ['photo-1626806787461-102c1bfaaea1','photo-1626806787461-102c1bfaaea1'],
    'Water Purifiers': ['photo-1523362628745-0c100150b504','photo-1523362628745-0c100150b504'],
    'Kitchen Appliances': ['photo-1585659722983-3a675dabf23d','photo-1556911220-e15b29be8c8f','photo-1585515320310-259814833e62'],
    'Small Appliances': ['photo-1574269909862-7e1d70bb8078','photo-1556911220-e15b29be8c8f'],
    'Fans & Lighting': ['photo-1507473885765-e6ed057f782c','photo-1600566753086-00f18fb6b3ea'],
    'Home Appliances': ['photo-1600566753086-00f18fb6b3ea','photo-1555041469-a586c61ea9bc'],
    'Audio & Speakers': ['photo-1608043152269-423dbba4e7e1','photo-1505740420928-5e560c06d30e','photo-1606220945770-b5b6c2c55bf1'],
    'Computers & Accessories': ['photo-1496181133206-80ce9b88a853','photo-1498050108023-c5249f4df085'],
    'Mobile Phones': ['photo-1598327105666-5b89351aff97','photo-1511707171634-5f897ff02aa9']
  };

  const official = {
    'lg|refrigerators': 'https://www.lg.com/in/images/refrigerators/md07533010/gallery/GL-I292RPZL-Refrigerators-Front-View-D-01-v1.jpg',
    'samsung|refrigerators': 'https://images.samsung.com/is/image/samsung/p6pim/in/rt34c4522s8-hl/gallery/in-rt34c4522s8-hl-535623184?$650_519_PNG$',
    'lg|washing machines': 'https://www.lg.com/in/images/washing-machines/md07507945/gallery/FHM1409BDP-Washing-Machines-Front-View-D-01.jpg',
    'samsung|washing machines': 'https://images.samsung.com/is/image/samsung/p6pim/in/ww90t504dabs/tl/gallery/in-ww90t504dabs-tl-ww5000t-425942950?$650_519_PNG$',
    'lg|kitchen appliances': 'https://www.lg.com/in/images/microwave-ovens/md08297555/gallery/MS2043BP-D-1.jpg',
    'samsung|kitchen appliances': 'https://images.samsung.com/is/image/samsung/p6pim/in/mc32b7382qc-tl/gallery/in-convection-mc32b7382qc-tl-frontcharcoal-533973835?$480_480_PNG$',
    'lg|led & smart tvs': 'https://www.lg.com/in/images/tvs/43qned75sra/gallery/D-1.jpg',
    'samsung|led & smart tvs': 'https://images.samsung.com/is/image/samsung/p6pim/in/ua43du8000klxl/gallery/in-uhd-du8000-ua43du8000klxl-front-titan-gray-539648392?$650_519_PNG$'
  };

  products.forEach((product, index) => {
    const pool = photoPools[product.category] || [];
    const key = `${String(product.brand || '').toLowerCase()}|${String(product.category || '').toLowerCase()}`;
    const photo = official[key] || (pool.length ? unsplash(pool[index % pool.length]) : fallback);
    product.image = photo;
    product.gallery = [photo];
  });

  function addImageFallbacks(root) {
    root.querySelectorAll('img').forEach(image => {
      if (image.dataset.ktFallback === '1') return;
      image.dataset.ktFallback = '1';
      image.addEventListener('error', () => {
        if (!image.src.includes('placehold.co')) image.src = fallback;
      });
    });
  }

  function refreshPhotoGrid() {
    const grid = document.getElementById('productGrid');
    if (!grid || typeof productCard !== 'function') return;
    const page = document.body.dataset.page;
    let listing = products;
    if (page === 'category') {
      const category = params.get('category');
      const brand = params.get('brand');
      const query = (params.get('q') || '').trim().toLowerCase();
      listing = products.filter(p => (!category || p.category === category) && (!brand || p.brand === brand) && (!query || `${p.title} ${p.brand} ${p.category} ${p.model || ''}`.toLowerCase().includes(query)));
    } else if (page === 'home') {
      listing = [...products.filter(p => p.brand === 'LG'), ...products.filter(p => p.brand !== 'LG')].slice(0,20);
    }
    grid.innerHTML = listing.map(productCard).join('');
    addImageFallbacks(grid);
  }

  refreshPhotoGrid();

  if (document.body.dataset.page === 'product') {
    const product = productById(params.get('id'));
    const main = document.querySelector('#productDetail .detail-image img');
    if (product && main) {
      main.src = product.image;
      main.alt = `${product.title} product photo`;
      addImageFallbacks(document.getElementById('productDetail'));
    }
  }

  addImageFallbacks(document);
  window.addEventListener('load', () => {
    refreshPhotoGrid();
    addImageFallbacks(document);
  });
})();
