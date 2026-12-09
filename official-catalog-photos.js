/* Official/retail category photo pools for catalog-wide product images.
   Prefer public manufacturer assets; fallback to stable Unsplash photos only for products
   whose exact model asset is not available. */
(function () {
  if (typeof products === 'undefined') return;

  const q = '?auto=format&fit=crop&w=900&q=88';
  const photo = id => `https://images.unsplash.com/${id}${q}`;

  const pools = {
    'Refrigerators': [
      'https://upload.wikimedia.org/wikipedia/commons/1/1a/A_Samsung_Refrigerator.jpg',
      photo('photo-1571175443880-49e1d25b2bc5'),
      photo('photo-1584568694244-14fbdf83bd30')
    ],
    'LED & Smart TVs': [
      'https://images.samsung.com/is/image/samsung/p6pim/in/ua43du8000klxl/gallery/in-uhd-du8000-ua43du8000klxl-front-titan-gray-539648392?$650_519_PNG$',
      'https://www.lg.com/in/images/tvs/43qned75sra/gallery/D-1.jpg',
      photo('photo-1593359677879-a4bb92f829d1')
    ],
    'Air Conditioners': [
      photo('photo-1631545806609-2a6d93ad8a4e'),
      'https://www.daikinindia.com/sites/default/files/styles/product_image/public/Split-AC.jpg',
      photo('photo-1585776245991-cf4d1d5f4d9d')
    ],
    'Washing Machines': [
      'https://images.samsung.com/is/image/samsung/p6pim/in/ww90t504dabs/tl/gallery/in-ww90t504dabs-tl-ww5000t-425942950?$650_519_PNG$',
      'https://www.lg.com/in/images/washing-machines/md07507945/gallery/FHM1409BDP-Washing-Machines-Front-View-D-01.jpg',
      photo('photo-1626806787461-102c1bfaaea1')
    ],
    'Water Purifiers': [
      'https://www.kent.co.in/images/product/grand-plus.webp',
      'https://www.eurekaforbes.com/pub/media/catalog/product/a/q/aquaguard-marvel-mineral-ro-uv-uf-mtds_water_purifier-1.png',
      photo('photo-1523362628745-0c100150b504')
    ],
    'Kitchen Appliances': [
      'https://images.samsung.com/is/image/samsung/p6pim/in/mc32b7382qc-tl/gallery/in-convection-mc32b7382qc-tl-frontcharcoal-533973835?$480_480_PNG$',
      'https://www.lg.com/in/images/microwave-ovens/md08297555/gallery/MS2043BP-D-1.jpg',
      'https://www.philips.co.in/c-dam/b2c/category-pages/cooking/airfryer/hd9200-90/hd9200-90-psp-global-001.png',
      photo('photo-1585659722983-3a675dabf23d')
    ],
    'Small Appliances': [
      'https://shop.bajajelectricals.com/images/thumbs/0002755_gx-1-500-watt-mixer-grinder-with-3-jars_550.jpeg',
      photo('photo-1574269909862-7e1d70bb8078'),
      photo('photo-1556911220-e15b29be8c8f')
    ],
    'Fans & Lighting': [photo('photo-1507473885765-e6ed057f782c'), photo('photo-1600566753086-00f18fb6b3ea')],
    'Home Appliances': [photo('photo-1600566753086-00f18fb6b3ea'), photo('photo-1555041469-a586c61ea9bc')],
    'Audio & Speakers': [photo('photo-1608043152269-423dbba4e7e1'), photo('photo-1505740420928-5e560c06d30e'), photo('photo-1606220945770-b5b6c2c55bf1')],
    'Computers & Accessories': [photo('photo-1496181133206-80ce9b88a853'), photo('photo-1498050108023-c5249f4df085')]
  };

  const grouped = {};
  products.forEach(p => (grouped[p.category] ||= []).push(p));

  Object.entries(grouped).forEach(([category, items]) => {
    const pool = pools[category];
    if (!pool) return;
    items.forEach((p, index) => {
      const start = index % pool.length;
      p.gallery = [pool[start], pool[(start + 1) % pool.length], pool[(start + 2) % pool.length]];
      p.image = p.gallery[0];
    });
  });

  // Preserve brand/model names in card and detail layouts.
  if (typeof productCard === 'function') {
    productCard = function (p) {
      const price = Number(p.price) > 0 ? rupees(p.price) : 'Ask for current price';
      return `<article class="product-card"><a class="product-image" href="product.html?id=${p.id}"><img loading="lazy" src="${p.image}" alt="${p.title}"></a><div class="product-info">${p.model ? `<span class="catalog-model">Model: ${p.model}</span>` : ''}<small>${p.brand} • ${p.category}</small><h3><a href="product.html?id=${p.id}">${p.title}</a></h3><p class="catalog-photo-count">${p.gallery && p.gallery.length ? p.gallery.length : 1} product photos</p><div class="price-row"><strong class="${Number(p.price)>0?'':'ask-price'}">${price}</strong></div><div class="card-actions"><button class="btn secondary" data-add="${p.id}">Add</button><button class="btn primary" data-buy="${p.id}">Buy Now</button></div></div></article>`;
    };
  }

  const style = document.createElement('style');
  style.textContent = '.product-image img{object-fit:contain!important;background:#fff}.catalog-model{display:block;margin-bottom:4px;color:#2874f0;font-size:11px;font-weight:800}.catalog-photo-count{margin:5px 0;color:#68737d;font-size:12px}.ask-price{color:#2874f0;font-weight:800}.detail-gallery-thumbs,.catalog-detail-thumbs{display:flex;gap:8px;margin-top:10px}.detail-gallery-thumb,.catalog-detail-thumb{width:74px;height:74px;padding:4px;border:1px solid #dfe4ea;background:#fff;cursor:pointer}.detail-gallery-thumb.active,.catalog-detail-thumb.active{border:2px solid #2874f0}.detail-gallery-thumb img,.catalog-detail-thumb img{width:100%;height:100%;object-fit:contain}';
  document.head.appendChild(style);

  const page = document.body.dataset.page;
  if (page === 'home') {
    const grid = document.getElementById('productGrid');
    if (grid) grid.innerHTML = [...products.filter(p => /tv/i.test(p.category || '')), ...products.filter(p => !/tv/i.test(p.category || ''))].slice(0,20).map(productCard).join('');
  }
  if (page === 'category') {
    const cat = params.get('category'), brand = params.get('brand'), q = (params.get('q') || '').trim().toLowerCase();
    const list = products.filter(p => (!cat || p.category === cat) && (!brand || p.brand === brand) && (!q || `${p.title} ${p.brand} ${p.category} ${p.model || ''}`.toLowerCase().includes(q)));
    const grid = document.getElementById('productGrid');
    if (grid) grid.innerHTML = list.map(productCard).join('');
  }
  if (page === 'product') {
    const p = productById(params.get('id'));
    const el = document.getElementById('productDetail');
    if (p && el) {
      const gallery = p.gallery && p.gallery.length ? p.gallery : [p.image];
      const main = el.querySelector('.detail-image img');
      if (main) main.src = gallery[0];
      let thumbs = el.querySelector('.catalog-detail-thumbs');
      if (!thumbs) {
        thumbs = document.createElement('div');
        thumbs.className = 'catalog-detail-thumbs';
        const detailImage = el.querySelector('.detail-image');
        if (detailImage) detailImage.after(thumbs);
      }
      thumbs.innerHTML = gallery.map((src,i)=>`<button type="button" class="catalog-detail-thumb ${i===0?'active':''}" data-photo="${i}"><img src="${src}" alt="${p.title} photo ${i+1}"></button>`).join('');
      thumbs.querySelectorAll('button').forEach(button => button.addEventListener('click', () => {
        if (main) main.src = gallery[Number(button.dataset.photo)];
        thumbs.querySelectorAll('button').forEach(b=>b.classList.remove('active'));
        button.classList.add('active');
      }));
    }
  }
})();
