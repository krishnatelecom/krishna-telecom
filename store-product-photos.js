/* Product-photo set for clean marketplace-style catalog images.
   Prefer official LG/Samsung catalogue images where available, and use
   category-specific editorial photos for the rest of the catalog. */
(function () {
  if (typeof products === 'undefined') return;

  const unsplash = id => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1000&q=88`;
  const photos = {
    'Refrigerators': ['photo-1571175443880-49e1d25b2bc5', 'photo-1584568694244-14fbdf83bd30'],
    'LED & Smart TVs': ['photo-1593359677879-a4bb92f829d1', 'photo-1574717024653-61fd2cf4d44d'],
    'Air Conditioners': ['photo-1631545806609-2a6d93ad8a4e'],
    'Washing Machines': ['photo-1626806787461-102c1bfaaea1'],
    'Water Purifiers': ['photo-1523362628745-0c100150b504'],
    'Kitchen Appliances': ['photo-1585659722983-3a675dabf23d', 'photo-1556911220-e15b29be8c8f', 'photo-1585515320310-259814833e62'],
    'Small Appliances': ['photo-1574269909862-7e1d70bb8078', 'photo-1556911220-e15b29be8c8f'],
    'Fans & Lighting': ['photo-1507473885765-e6ed057f782c', 'photo-1600566753086-00f18fb6b3ea'],
    'Home Appliances': ['photo-1600566753086-00f18fb6b3ea', 'photo-1555041469-a586c61ea9bc'],
    'Audio & Speakers': ['photo-1608043152269-423dbba4e7e1', 'photo-1505740420928-5e560c06d30e', 'photo-1606220945770-b5b6c2c55bf1'],
    'Computers & Accessories': ['photo-1496181133206-80ce9b88a853', 'photo-1498050108023-c5249f4df085'],
    'Mobile Phones': ['photo-1598327105666-5b89351aff97']
  };
  const official = {
    'lg|Refrigerators': 'https://www.lg.com/in/images/refrigerators/md07533010/gallery/GL-I292RPZL-Refrigerators-Front-View-D-01-v1.jpg',
    'samsung|Refrigerators': 'https://images.samsung.com/is/image/samsung/p6pim/in/rt34c4522s8-hl/gallery/in-rt34c4522s8-hl-535623184?$650_519_PNG$',
    'lg|Washing Machines': 'https://www.lg.com/in/images/washing-machines/md07507945/gallery/FHM1409BDP-Washing-Machines-Front-View-D-01.jpg',
    'samsung|Washing Machines': 'https://images.samsung.com/is/image/samsung/p6pim/in/ww90t504dabs/tl/gallery/in-ww90t504dabs-tl-ww5000t-425942950?$650_519_PNG$',
    'lg|Kitchen Appliances': 'https://www.lg.com/in/images/microwave-ovens/md08297555/gallery/MS2043BP-D-1.jpg',
    'samsung|Kitchen Appliances': 'https://images.samsung.com/is/image/samsung/p6pim/in/mc32b7382qc-tl/gallery/in-convection-mc32b7382qc-tl-frontcharcoal-533973835?$480_480_PNG$',
    'lg|LED & Smart TVs': 'https://www.lg.com/in/images/tvs/43qned75sra/gallery/D-1.jpg',
    'samsung|LED & Smart TVs': 'https://images.samsung.com/is/image/samsung/p6pim/in/ua43du8000klxl/gallery/in-uhd-du8000-ua43du8000klxl-front-titan-gray-539648392?$650_519_PNG$'
  };

  products.forEach((product, index) => {
    const key = `${String(product.brand || '').toLowerCase()}|${product.category}`;
    const source = official[key];
    const pool = photos[product.category] || [];
    const photo = source || (pool.length ? unsplash(pool[index % pool.length]) : product.image);
    if (!photo) return;
    // Use one trustworthy hero image per listing rather than showing unrelated
    // category photos as alternate angles of the same model.
    product.image = photo;
    product.gallery = [photo];
  });

  const escape = value => String(value || '').replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
  const page = document.body.dataset.page;
  const grid = document.getElementById('productGrid');
  if (grid && typeof productCard === 'function') {
    let listing = products;
    if (page === 'category') {
      const category = params.get('category');
      const brand = params.get('brand');
      const query = (params.get('q') || '').trim().toLowerCase();
      listing = products.filter(product => (!category || product.category === category) && (!brand || product.brand === brand) && (!query || `${product.title} ${product.brand} ${product.category} ${product.model || ''}`.toLowerCase().includes(query)));
    } else if (page === 'home') {
      listing = [...products.filter(product => product.brand === 'LG'), ...products.filter(product => product.brand !== 'LG')].slice(0, 20);
    }
    grid.innerHTML = listing.map(productCard).join('');
  }

  if (page === 'product') {
    const product = productById(params.get('id'));
    const main = document.querySelector('#productDetail .detail-image img');
    if (product && main) {
      main.src = product.image;
      main.alt = `${escape(product.title)} product photo`;
      main.removeAttribute('onerror');
      main.onerror = function () {
        this.onerror = null;
        this.src = 'https://placehold.co/800x600/f1f5f9/334155?text=Product+Photo';
      };
    }
  }
})();
