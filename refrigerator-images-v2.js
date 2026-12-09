/* Reliable local refrigerator illustrations */
const refrigeratorPhotos = {
  blue: 'refrigerator-blue.svg',
  silver: 'refrigerator-silver.svg'
};

if (typeof products !== 'undefined') {
  const refrigerators = products.filter(p => p.category === 'Refrigerators');
  refrigerators.forEach((p, index) => {
    p.image = index % 2 === 0 ? refrigeratorPhotos.blue : refrigeratorPhotos.silver;
    if (Array.isArray(p.gallery)) p.gallery = [p.image];
  });
}

const localPage = document.body.dataset.page;

if (localPage === 'home') {
  const pg = document.getElementById('productGrid');
  if (pg && typeof productCard === 'function') pg.innerHTML = products.slice(0, 16).map(productCard).join('');
}

if (localPage === 'category') {
  const cat = params.get('category');
  const brand = params.get('brand');
  const q = (params.get('q') || '').trim().toLowerCase();
  const list = products.filter(p => (!cat || p.category === cat) && (!brand || p.brand === brand) && (!q || `${p.title} ${p.brand} ${p.category}`.toLowerCase().includes(q)));
  const grid = document.getElementById('productGrid');
  if (grid) grid.innerHTML = list.length ? list.map(productCard).join('') : '<p class="empty">No products found.</p>';
}

if (localPage === 'product') {
  const p = productById(params.get('id'));
  const el = document.getElementById('productDetail');
  if (p && el && p.category === 'Refrigerators') {
    const mainImage = el.querySelector('.detail-image img');
    if (mainImage) mainImage.src = p.image;
  }
}
