/* Generated, local-in-browser catalog artwork for every product. These are illustrations, not claimed manufacturer photos. */
(function () {
  if (typeof products === 'undefined') return;

  const palettes = [
    ['#e7f2ff','#2874f0','#173e7a'], ['#fff0e8','#fb641b','#98380d'],
    ['#e9f8ef','#28a267','#155b3a'], ['#f5edff','#8752d6','#4a2784'],
    ['#fff7d9','#d29a00','#775400'], ['#e8f7f8','#168c98','#14515a']
  ];
  const escapeXml = value => String(value || '').replace(/[<>&"']/g, ch => ({'<':'&lt;','>':'&gt;','&':'&amp;','"':'&quot;',"'":'&apos;'}[ch]));

  function artwork(product, view) {
    const seed = Math.abs(Number(product.id) || 0) + view * 3;
    const [bg, accent, dark] = palettes[seed % palettes.length];
    const category = product.category || '';
    let device = '';
    if (/tv/i.test(category)) {
      device = `<rect x="160" y="170" width="580" height="350" rx="24" fill="#17202c"/><rect x="179" y="189" width="542" height="310" rx="12" fill="url(#screen)"/><path d="M440 520h20l28 55h-76z" fill="#364250"/><rect x="370" y="573" width="160" height="18" rx="9" fill="#364250"/>`;
    } else if (/refrigerator/i.test(category)) {
      device = `<rect x="300" y="115" width="300" height="540" rx="28" fill="#7f8b96"/><rect x="317" y="132" width="266" height="506" rx="19" fill="#e4ebf0"/><path d="M317 385h266" stroke="#9caab5" stroke-width="8"/><rect x="525" y="210" width="12" height="120" rx="6" fill="${dark}"/><rect x="525" y="430" width="12" height="130" rx="6" fill="${dark}"/>`;
    } else if (/air conditioner/i.test(category)) {
      device = `<rect x="165" y="230" width="570" height="205" rx="42" fill="#fff" stroke="#a8b7c4" stroke-width="12"/><path d="M210 390h480" stroke="${accent}" stroke-width="10" stroke-linecap="round"/><circle cx="680" cy="280" r="10" fill="${accent}"/><path d="M285 455c-25 45 25 55 0 100m170-100c-25 45 25 55 0 100m170-100c-25 45 25 55 0 100" fill="none" stroke="#78bce9" stroke-width="14" stroke-linecap="round"/>`;
    } else if (/washing machine/i.test(category)) {
      device = `<rect x="275" y="110" width="350" height="550" rx="34" fill="#e5ebf0" stroke="#9eabb7" stroke-width="10"/><rect x="310" y="145" width="280" height="82" rx="12" fill="#f8fbfd"/><circle cx="450" cy="430" r="150" fill="#9baab8"/><circle cx="450" cy="430" r="116" fill="#26394b"/><circle cx="450" cy="430" r="92" fill="url(#screen)"/><circle cx="535" cy="184" r="20" fill="${accent}"/>`;
    } else if (/water purifier/i.test(category)) {
      device = `<rect x="325" y="115" width="250" height="530" rx="48" fill="#f8fbfd" stroke="#aab8c4" stroke-width="10"/><path d="M350 180h200v170q0 26-25 26H375q-25 0-25-26z" fill="#d9f4f7"/><rect x="378" y="405" width="144" height="115" rx="18" fill="#e7edf2"/><rect x="405" y="545" width="90" height="20" rx="10" fill="${accent}"/><path d="M400 365v35h100v-35" fill="none" stroke="${dark}" stroke-width="12"/>`;
    } else if (/audio|speaker/i.test(category)) {
      device = `<rect x="340" y="150" width="220" height="475" rx="65" fill="#263341"/><circle cx="450" cy="300" r="74" fill="#647689"/><circle cx="450" cy="300" r="48" fill="${accent}"/><circle cx="450" cy="500" r="84" fill="#647689"/><circle cx="450" cy="500" r="56" fill="${accent}"/>`;
    } else if (/computer|laptop/i.test(category)) {
      device = `<rect x="230" y="150" width="440" height="310" rx="22" fill="#293747"/><rect x="250" y="170" width="400" height="270" rx="12" fill="url(#screen)"/><path d="M185 475h530l55 75q8 17-16 20H145q-24-3-16-20z" fill="#9eabb7"/><rect x="380" y="488" width="140" height="12" rx="6" fill="#647689"/>`;
    } else if (/mobile|phone/i.test(category)) {
      device = `<rect x="345" y="100" width="210" height="560" rx="42" fill="#18222e"/><rect x="360" y="125" width="180" height="505" rx="32" fill="url(#screen)"/><rect x="410" y="140" width="80" height="12" rx="6" fill="#18222e"/><circle cx="390" cy="180" r="17" fill="${accent}"/><circle cx="430" cy="180" r="17" fill="${accent}"/><circle cx="470" cy="180" r="17" fill="${accent}"/>`;
    } else if (/kitchen|small appliance/i.test(category)) {
      device = `<path d="M310 260h280l-25 300q-4 35-40 35H375q-36 0-40-35z" fill="#e8edf1" stroke="#9eabb7" stroke-width="10"/><rect x="350" y="180" width="200" height="100" rx="22" fill="#fff" stroke="#aab8c4" stroke-width="8"/><rect x="390" y="205" width="120" height="42" rx="12" fill="${accent}"/><path d="M350 380h200" stroke="${dark}" stroke-width="10"/>`;
    } else {
      device = `<circle cx="450" cy="365" r="165" fill="#fff" stroke="#9eabb7" stroke-width="14"/><circle cx="450" cy="365" r="38" fill="${accent}"/><path d="M450 327c-40-150 18-174 74-128 36 30-10 89-74 128m38 38c150-40 174 18 128 74-30 36-89-10-128-74m-38 38c40 150-18 174-74 128-36-30 10-89 74-128m-38-38c-150 40-174-18-128-74 30-36 89 10 128 74" fill="${accent}" opacity=".8"/><path d="M450 530v100m-90 12h180" stroke="${dark}" stroke-width="18" stroke-linecap="round"/>`;
    }

    const label = escapeXml(product.model || product.brand || product.category);
    const altView = view === 0 ? '' : `<g opacity=".15" transform="translate(${view * 7} ${view * 4})">${device}</g>`;
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="900" height="760" viewBox="0 0 900 760"><defs><linearGradient id="bg" x2="1" y2="1"><stop stop-color="${bg}"/><stop offset="1" stop-color="#fff"/></linearGradient><linearGradient id="screen" x2="1" y2="1"><stop stop-color="${accent}"/><stop offset="1" stop-color="${dark}"/></linearGradient></defs><rect width="900" height="760" rx="34" fill="url(#bg)"/><circle cx="760" cy="130" r="90" fill="${accent}" opacity=".08"/><ellipse cx="450" cy="675" rx="250" ry="25" fill="#1f2937" opacity=".1"/>${altView}${device}<text x="450" y="715" text-anchor="middle" font-family="Arial,sans-serif" font-size="25" font-weight="700" fill="#344154">${label}</text></svg>`;
    return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
  }

  products.forEach((product, index) => {
    product.gallery = [artwork(product, 0), artwork(product, 1), artwork(product, 2)];
    product.image = product.gallery[0];
  });

  // Add compact model identifiers and clear ask-for-price labels without inventing retail prices.
  const style = document.createElement('style');
  style.textContent = `.product-image img{object-fit:contain!important;background:#f7f9fc}.detail-gallery{display:grid;gap:12px}.detail-gallery-thumbs{display:flex;gap:8px;overflow-x:auto}.detail-gallery-thumb{width:72px;height:72px;flex:0 0 72px;padding:4px;border:1px solid #e5e7eb;background:white;cursor:pointer}.detail-gallery-thumb.active{border:2px solid #2874f0}.lg-model-badge{display:inline-block;margin:4px 0;padding:4px 8px;border-radius:4px;background:#edf4ff;color:#1b5ec2;font-size:11px;font-weight:800}.ask-price{color:#2874f0;font-weight:800}`;
  document.head.appendChild(style);

  // Ensure cards everywhere render a real visible price when known, otherwise request a quote.
  if (typeof productCard === 'function') {
    productCard = function (p) {
      const image = p.image || artwork(p, 0);
      const price = Number(p.price) > 0 ? rupees(p.price) : 'Ask for current price';
      return `<article class="product-card"><a class="product-image" href="product.html?id=${p.id}"><img loading="lazy" src="${image}" alt="${escapeXml(p.title)} product illustration"></a><div class="product-info">${p.model?`<span class="lg-model-badge">${escapeXml(p.model)}</span>`:''}<small>${escapeXml(p.brand)} • ${escapeXml(p.category)}</small><h3><a href="product.html?id=${p.id}">${escapeXml(p.title)}</a></h3><div class="price-row"><strong class="${Number(p.price)>0?'':'ask-price'}">${price}</strong></div><div class="card-actions"><button class="btn secondary" data-add="${p.id}">Add</button><button class="btn primary" data-buy="${p.id}">Buy Now</button></div></div></article>`;
    };
  }

  const page = document.body.dataset.page;
  if (page === 'home') {
    const grid = document.getElementById('productGrid');
    if (grid) {
      const preferred = [...products.filter(p => p.brand === 'LG'), ...products.filter(p => p.brand !== 'LG')];
      grid.innerHTML = preferred.slice(0, 20).map(productCard).join('');
    }
    const categoryGrid = document.getElementById('categoryGrid');
    if (categoryGrid) categoryGrid.innerHTML = categories.map(category => {
      const p = products.find(item => item.category === category);
      return `<a class="category-card" href="category.html?category=${encodeURIComponent(category)}"><img loading="lazy" src="${p.image}" alt="${escapeXml(category)}"><strong>${escapeXml(category)}</strong></a>`;
    }).join('');
  }

  if (page === 'category') {
    const cat = params.get('category'), brand = params.get('brand');
    const query = (params.get('q') || '').trim().toLowerCase();
    const matches = products.filter(p => (!cat || p.category === cat) && (!brand || p.brand === brand) && (!query || `${p.title} ${p.brand} ${p.category} ${p.model || ''}`.toLowerCase().includes(query)));
    const grid = document.getElementById('productGrid');
    const title = document.getElementById('categoryTitle');
    const count = document.getElementById('resultCount');
    if (title) title.textContent = cat || brand || (query ? `Search: ${params.get('q')}` : 'All Products');
    if (count) count.textContent = `${matches.length} products`;
    if (grid) grid.innerHTML = matches.map(productCard).join('');
  }

  if (page === 'product') {
    const p = productById(params.get('id'));
    const el = document.getElementById('productDetail');
    if (p && el) {
      const gallery = p.gallery || [p.image];
      el.innerHTML = `<nav class="breadcrumb"><a href="index.html">Home</a> / <a href="category.html?category=${encodeURIComponent(p.category)}">${escapeXml(p.category)}</a> / ${escapeXml(p.title)}</nav><div class="detail-layout"><div class="detail-gallery"><div class="detail-image"><img id="catalogMainImage" src="${gallery[0]}" alt="${escapeXml(p.title)} product illustration"></div><div class="detail-gallery-thumbs">${gallery.map((image,i)=>`<button type="button" class="detail-gallery-thumb${i===0?' active':''}" data-photo="${i}" aria-label="Show product view ${i+1}"><img src="${image}" alt="${escapeXml(p.title)} view ${i+1}"></button>`).join('')}</div></div><div class="detail-info"><small>${escapeXml(p.brand)} • ${escapeXml(p.category)}</small>${p.model?`<br><span class="lg-model-badge">Model ${escapeXml(p.model)}</span>`:''}<h1>${escapeXml(p.title)}</h1><div class="price-row large"><strong class="${Number(p.price)>0?'':'ask-price'}">${Number(p.price)>0?rupees(p.price):'Ask for current price'}</strong></div><p>${escapeXml(p.description || 'Contact our store to confirm current availability, price, warranty and delivery.')}</p><div class="detail-actions"><button class="btn secondary" data-add="${p.id}">Add to Cart</button><button class="btn primary" data-buy="${p.id}">Buy Now</button></div><a class="whatsapp-order" target="_blank" rel="noopener" href="${whatsappProduct(p)}">Ask about this product on WhatsApp</a>${p.source?`<p><a class="lg-official-link" target="_blank" rel="noopener" href="${p.source}">View official product page</a></p>`:''}</div></div>`;
      el.querySelectorAll('[data-photo]').forEach(button => button.addEventListener('click', () => {
        el.querySelector('#catalogMainImage').src = gallery[Number(button.dataset.photo)];
        el.querySelectorAll('[data-photo]').forEach(node => node.classList.remove('active'));
        button.classList.add('active');
      }));
    }
  }
})();
