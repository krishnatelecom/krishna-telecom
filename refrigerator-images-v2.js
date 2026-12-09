/* Clean front-view refrigerator images with square e-commerce backgrounds */
const refrigeratorPhotos = {
  blue: 'https://images.unsplash.com/photo-1571175443880-49e1d25b2bc5?auto=format&fit=crop&w=900&h=900&q=90&v=3',
  silver: 'https://images.unsplash.com/photo-1584568694244-14fbdf83bd30?auto=format&fit=crop&w=900&h=900&q=90&v=3'
};

if (typeof products !== 'undefined') {
  const refrigerators = products.filter(p => p.category === 'Refrigerators');
  refrigerators.forEach((p, index) => {
    p.image = index % 2 === 0 ? refrigeratorPhotos.blue : refrigeratorPhotos.silver;
    if (Array.isArray(p.gallery)) p.gallery = [p.image];
  });
}

const page = document.body.dataset.page;

if (page === 'home') {
  const pg = document.getElementById('productGrid');
  if (pg && typeof productCard === 'function') {
    pg.innerHTML = products.slice(0, 16).map(productCard).join('');
  }
}

if (page === 'category') {
  const cat = params.get('category');
  const brand = params.get('brand');
  const q = (params.get('q') || '').trim().toLowerCase();
  const list = products.filter(p => (!cat || p.category === cat) && (!brand || p.brand === brand) && (!q || `${p.title} ${p.brand} ${p.category}`.toLowerCase().includes(q)));
  const grid = document.getElementById('productGrid');
  if (grid) grid.innerHTML = list.length ? list.map(productCard).join('') : '<p class="empty">No products found.</p>';
}

if (page === 'product') {
  const p = productById(params.get('id'));
  const el = document.getElementById('productDetail');
  if (p && el && p.category === 'Refrigerators') {
    const mainImage = el.querySelector('.detail-image img');
    if (mainImage) mainImage.src = safeImage(p.image);
  }
}
