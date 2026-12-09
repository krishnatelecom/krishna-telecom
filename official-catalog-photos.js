/* Official LG and Samsung appliance image sources.
   Uses brand-owned catalog assets where a model asset is known.
   The broad Samsung/LG catalog pages remain the source of truth for exact models. */
(function () {
  if (typeof products === 'undefined') return;

  const LG_APPLIANCE_CATALOG = 'https://www.lg.com/in/home-appliances';
  const SAMSUNG_APPLIANCE_CATALOG = 'https://www.samsung.com/in/home-appliances/';

  const LG_REFRIGERATOR_IMAGE = 'https://www.lg.com/in/images/refrigerators/md07533010/gallery/GL-I292RPZL-Refrigerators-Front-View-D-01-v1.jpg';
  const SAMSUNG_REFRIGERATOR_IMAGE = 'https://images.samsung.com/is/image/samsung/p6pim/in/rt34c4522s8-hl/gallery/in-rt34c4522s8-hl-535623184?$650_519_PNG$';
  const LG_WASHER_IMAGE = 'https://www.lg.com/in/images/washing-machines/md07507945/gallery/FHM1409BDP-Washing-Machines-Front-View-D-01.jpg';
  const SAMSUNG_WASHER_IMAGE = 'https://images.samsung.com/is/image/samsung/p6pim/in/ww90t504dabs/tl/gallery/in-ww90t504dabs-tl-ww5000t-425942950?$650_519_PNG$';
  const LG_MICROWAVE_IMAGE = 'https://www.lg.com/in/images/microwave-ovens/md08297555/gallery/MS2043BP-D-1.jpg';
  const SAMSUNG_MICROWAVE_IMAGE = 'https://images.samsung.com/is/image/samsung/p6pim/in/mc32b7382qc-tl/gallery/in-convection-mc32b7382qc-tl-frontcharcoal-533973835?$480_480_PNG$';
  const LG_TV_IMAGE = 'https://www.lg.com/in/images/tvs/43qned75sra/gallery/D-1.jpg';
  const SAMSUNG_TV_IMAGE = 'https://images.samsung.com/is/image/samsung/p6pim/in/ua43du8000klxl/gallery/in-uhd-du8000-ua43du8000klxl-front-titan-gray-539648392?$650_519_PNG$';

  products.forEach((p, index) => {
    const brand = (p.brand || '').toLowerCase();
    const category = p.category || '';

    let pool;
    if (brand === 'lg') {
      if (/refrigerator/i.test(category)) pool = [LG_REFRIGERATOR_IMAGE, LG_REFRIGERATOR_IMAGE];
      else if (/washing/i.test(category)) pool = [LG_WASHER_IMAGE, LG_WASHER_IMAGE];
      else if (/kitchen/i.test(category)) pool = [LG_MICROWAVE_IMAGE, LG_MICROWAVE_IMAGE];
      else if (/tv/i.test(category)) pool = [LG_TV_IMAGE, LG_TV_IMAGE];
    } else if (brand === 'samsung') {
      if (/refrigerator/i.test(category)) pool = [SAMSUNG_REFRIGERATOR_IMAGE, SAMSUNG_REFRIGERATOR_IMAGE];
      else if (/washing/i.test(category)) pool = [SAMSUNG_WASHER_IMAGE, SAMSUNG_WASHER_IMAGE];
      else if (/kitchen/i.test(category)) pool = [SAMSUNG_MICROWAVE_IMAGE, SAMSUNG_MICROWAVE_IMAGE];
      else if (/tv/i.test(category)) pool = [SAMSUNG_TV_IMAGE, SAMSUNG_TV_IMAGE];
    }

    if (pool) {
      p.gallery = pool;
      p.image = pool[index % pool.length];
      p.source = brand === 'lg' ? LG_APPLIANCE_CATALOG : SAMSUNG_APPLIANCE_CATALOG;
      p.imageSource = 'Official LG or Samsung India appliance catalogue';
    }
  });

  const style = document.createElement('style');
  style.textContent = '.product-image img{object-fit:contain!important;background:#fff}.catalog-model{display:block;margin-bottom:4px;color:#2874f0;font-size:11px;font-weight:800}.ask-price{color:#2874f0;font-weight:800}.catalog-detail-thumbs{display:flex;gap:8px;margin-top:10px}.catalog-detail-thumb{width:74px;height:74px;padding:4px;border:1px solid #dfe4ea;background:#fff;cursor:pointer}.catalog-detail-thumb.active{border:2px solid #2874f0}.catalog-detail-thumb img{width:100%;height:100%;object-fit:contain}.official-appliance-source{display:inline-block;margin-top:8px;font-size:12px;color:#2874f0;font-weight:700}';
  document.head.appendChild(style);

  if (typeof productCard === 'function') {
    productCard = function (p) {
      const price = Number(p.price) > 0 ? rupees(p.price) : 'Ask for current price';
      return `<article class="product-card"><a class="product-image" href="product.html?id=${p.id}"><img loading="lazy" src="${p.image}" alt="${p.title}"></a><div class="product-info">${p.model ? `<span class="catalog-model">Model: ${p.model}</span>` : ''}<small>${p.brand} • ${p.category}</small><h3><a href="product.html?id=${p.id}">${p.title}</a></h3><div class="price-row"><strong class="${Number(p.price)>0?'':'ask-price'}">${price}</strong></div><div class="card-actions"><button class="btn secondary" data-add="${p.id}">Add</button><button class="btn primary" data-buy="${p.id}">Buy Now</button></div></div></article>`;
    };
  }

  const page = document.body.dataset.page;
  if (page === 'home') {
    const grid = document.getElementById('productGrid');
    if (grid) grid.innerHTML = [...products.filter(p => p.brand === 'LG'), ...products.filter(p => p.brand !== 'LG')].slice(0,20).map(productCard).join('');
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

      if (p.source) {
        const sourceLink = document.createElement('a');
        sourceLink.className = 'official-appliance-source';
        sourceLink.href = p.source;
        sourceLink.target = '_blank';
        sourceLink.rel = 'noopener';
        sourceLink.textContent = `View official ${p.brand} appliance catalogue`;
        el.querySelector('.detail-info')?.appendChild(sourceLink);
      }
    }
  }
})();
