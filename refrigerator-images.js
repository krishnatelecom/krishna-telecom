/* Clean refrigerator photography, suitable for e-commerce listings */
const refrigeratorImages = [
  'https://images.unsplash.com/photo-1571175443880-49e1d25b2bc5?fit=fill&fill=solid&fill-color=fff&w=900&h=900&q=90',
  'https://images.unsplash.com/photo-1584568694244-14fbdf83bd30?fit=fill&fill=solid&fill-color=fff&w=900&h=900&q=90',
  'https://images.unsplash.com/photo-1571175443880-49e1d25b2bc5?fit=fill&fill=solid&fill-color=f8fafc&w=900&h=900&q=90',
  'https://images.unsplash.com/photo-1584568694244-14fbdf83bd30?fit=fill&fill=solid&fill-color=f8fafc&w=900&h=900&q=90'
];

let refrigeratorIndex = 0;
products.forEach(p => {
  if (p.category === 'Refrigerators') {
    p.image = refrigeratorImages[refrigeratorIndex % refrigeratorImages.length];
    if (p.gallery) p.gallery = [p.image];
    refrigeratorIndex++;
  }
});

const refrigeratorPage = document.body.dataset.page;

if (refrigeratorPage === 'home') {
  const pg = document.getElementById('productGrid');
  if (pg) pg.innerHTML = products.slice(0, 16).map(productCard).join('');

  const cg = document.getElementById('categoryGrid');
  if (cg) cg.innerHTML = categories.map(c => {
    const p = products.find(x => x.category === c);
    return `<a class="category-card" href="category.html?category=${encodeURIComponent(c)}"><img loading="lazy" src="${safeImage(p.image)}" alt="${c}"><strong>${c}</strong></a>`;
  }).join('');
}

if (refrigeratorPage === 'category') {
  const cat = params.get('category');
  const brand = params.get('brand');
  const q = (params.get('q') || '').trim().toLowerCase();
  const list = products.filter(p => (!cat || p.category === cat) && (!brand || p.brand === brand) && (!q || `${p.title} ${p.brand} ${p.category}`.toLowerCase().includes(q)));
  const grid = document.getElementById('productGrid');
  if (grid) grid.innerHTML = list.length ? list.map(productCard).join('') : '<p class="empty">No products found.</p>';
}

if (refrigeratorPage === 'product') {
  const p = productById(params.get('id'));
  if (p && p.category === 'Refrigerators') {
    const mainImage = document.querySelector('.detail-image img');
    if (mainImage) mainImage.src = safeImage(p.image);
  }
}

bindProductActions(document);
