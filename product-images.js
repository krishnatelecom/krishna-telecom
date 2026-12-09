/* Pinterest-inspired catalog photos and product detail galleries.
   Uses stable Unsplash image URLs; do not hotlink Pinterest image files. */
const catalogPhotoPools = {
  'Refrigerators': ['photo-1571175443880-49e1d25b2bc5','photo-1584568694244-14fbdf83bd30'],
  'LED & Smart TVs': ['photo-1593359677879-a4bb92f829d1','photo-1574717024653-61fd2cf4d44d'],
  'Air Conditioners': ['photo-1631545806609-2a6d93ad8a4e','photo-1631545806609-2a6d93ad8a4e'],
  'Washing Machines': ['photo-1626806787461-102c1bfaaea1','photo-1626806787461-102c1bfaaea1'],
  'Water Purifiers': ['photo-1523362628745-0c100150b504','photo-1523362628745-0c100150b504'],
  'Kitchen Appliances': ['photo-1585659722983-3a675dabf23d','photo-1574269909862-7e1d70bb8078','photo-1556911220-e15b29be8c8f','photo-1585515320310-259814833e62'],
  'Small Appliances': ['photo-1574269909862-7e1d70bb8078','photo-1556911220-e15b29be8c8f','photo-1585515320310-259814833e62'],
  'Fans & Lighting': ['photo-1507473885765-e6ed057f782c','photo-1600566753086-00f18fb6b3ea'],
  'Home Appliances': ['photo-1600566753086-00f18fb6b3ea','photo-1555041469-a586c61ea9bc'],
  'Audio & Speakers': ['photo-1608043152269-423dbba4e7e1','photo-1505740420928-5e560c06d30e','photo-1606220945770-b5b6c2c55bf1'],
  'Computers & Accessories': ['photo-1496181133206-80ce9b88a853','photo-1498050108023-c5249f4df085']
};

const catalogImageUrl = id => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=900&q=85`;
const productsByCategory = {};
(products || []).forEach(product => {
  (productsByCategory[product.category] ||= []).push(product);
});

Object.entries(productsByCategory).forEach(([category, items]) => {
  const pool = catalogPhotoPools[category];
  if (!pool?.length) return;
  items.forEach((product, index) => {
    // Rotate each product's hero photo instead of repeating one category image.
    const start = index % pool.length;
    let gallery = Array.from({length: Math.min(3, pool.length)}, (_, offset) => catalogImageUrl(pool[(start + offset) % pool.length]));
    // Keep locally hosted refrigerator illustrations in the refrigerator gallery too.
    if (category === 'Refrigerators') {
      const localFridge = index % 2 === 0 ? 'refrigerator-blue.svg' : 'refrigerator-silver.svg';
      gallery = [localFridge, ...gallery.filter(url => url !== localFridge)].slice(0, 3);
    }
    product.gallery = gallery;
    product.image = gallery[0];
  });
});

const galleryStyle = document.createElement('style');
galleryStyle.textContent = `.detail-gallery{display:grid;gap:12px;width:100%}.detail-gallery .detail-image{min-height:360px}.detail-gallery .detail-image img{width:100%;height:100%;max-height:390px;object-fit:contain}.detail-gallery-thumbs{display:flex;gap:10px;overflow-x:auto}.detail-gallery-thumb{width:76px;height:76px;flex:0 0 76px;padding:4px;border:1px solid #e5e7eb;background:#fff;cursor:pointer}.detail-gallery-thumb.active{border:2px solid #2874f0}.detail-gallery-thumb img{width:100%;height:100%;object-fit:contain}.product-image img{object-fit:contain;background:#fff}`;
document.head.appendChild(galleryStyle);

function redrawProductGrid() {
  const grid = document.getElementById('productGrid');
  if (!grid || typeof productCard !== 'function') return;
  const page = document.body.dataset.page;
  if (page === 'home') grid.innerHTML = products.slice(0, 16).map(productCard).join('');
  if (page === 'category') {
    const cat = params.get('category'), brand = params.get('brand');
    const q = (params.get('q') || '').trim().toLowerCase();
    const list = products.filter(p => (!cat || p.category === cat) && (!brand || p.brand === brand) && (!q || `${p.title} ${p.brand} ${p.category}`.toLowerCase().includes(q)));
    grid.innerHTML = list.length ? list.map(productCard).join('') : '<p class="empty">No products found.</p>';
  }
}
redrawProductGrid();

const categoryGrid = document.getElementById('categoryGrid');
if (categoryGrid) categoryGrid.innerHTML = categories.map(category => {
  const p = products.find(item => item.category === category);
  return `<a class="category-card" href="category.html?category=${encodeURIComponent(category)}"><img loading="lazy" src="${safeImage(p.image)}" alt="${category}"><strong>${category}</strong></a>`;
}).join('');

if (document.body.dataset.page === 'product') {
  const product = productById(params.get('id'));
  const target = document.querySelector('#productDetail .detail-image');
  if (product && target) {
    const gallery = product.gallery?.length ? product.gallery : [product.image];
    const wrapper = document.createElement('div');
    wrapper.className = 'detail-gallery';
    wrapper.innerHTML = `<div class="detail-image"><img src="${safeImage(gallery[0])}" alt="${product.title}"></div><div class="detail-gallery-thumbs" aria-label="More product photos">${gallery.map((src,i) => `<button type="button" class="detail-gallery-thumb${i===0?' active':''}" aria-label="View product photo ${i+1}"><img src="${safeImage(src)}" alt="${product.title} photo ${i+1}"></button>`).join('')}</div>`;
    target.replaceWith(wrapper);
    const main = wrapper.querySelector('.detail-image img');
    wrapper.querySelectorAll('.detail-gallery-thumb').forEach((button,index) => button.addEventListener('click', () => {
      main.src = gallery[index];
      wrapper.querySelectorAll('.detail-gallery-thumb').forEach(item => item.classList.remove('active'));
      button.classList.add('active');
    }));
  }
}
