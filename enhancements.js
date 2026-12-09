/* Expanded catalog loaded after script.js */
const extraProducts = [
  {id:35,title:'Samsung 65-inch Crystal 4K TV',category:'LED & Smart TVs',brand:'Samsung',price:64990,image:'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?auto=format&fit=crop&w=900&q=85',description:'A large-screen 4K television for movies, sport and streaming.',specs:{Screen:'65 inch',Display:'Crystal 4K UHD',Brand:'Samsung'}},
  {id:36,title:'Sony Bravia 43-inch 4K Google TV',category:'LED & Smart TVs',brand:'Sony',price:47990,image:'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&w=900&q=85',description:'Premium 4K Google TV with smart streaming and voice support.',specs:{Screen:'43 inch',Display:'4K HDR',Brand:'Sony'}},
  {id:37,title:'LG 18kg Top Load Washing Machine',category:'Washing Machines',brand:'LG',price:38990,image:'https://images.unsplash.com/photo-1626806787461-102c1bfaaea1?auto=format&fit=crop&w=900&q=85',description:'High-capacity washer for larger families.',specs:{Capacity:'18 kg',Type:'Top load',Brand:'LG'}},
  {id:38,title:'Bosch 9kg Front Load Washer',category:'Washing Machines',brand:'Bosch',price:42990,image:'https://images.unsplash.com/photo-1626806787461-102c1bfaaea1?auto=format&fit=crop&w=900&q=85',description:'Quiet front-load washing machine with multiple wash programs.',specs:{Capacity:'9 kg',Type:'Front load',Brand:'Bosch'}},
  {id:39,title:'Daikin 1.5 Ton Inverter AC',category:'Air Conditioners',brand:'Daikin',price:46990,image:'https://images.unsplash.com/photo-1631545806609-2a6d93ad8a4e?auto=format&fit=crop&w=900&q=85',description:'Efficient inverter split AC for comfortable room cooling.',specs:{Capacity:'1.5 ton',Type:'Inverter split AC',Brand:'Daikin'}},
  {id:40,title:'Carrier 1 Ton Split Air Conditioner',category:'Air Conditioners',brand:'Carrier',price:32990,image:'https://images.unsplash.com/photo-1631545806609-2a6d93ad8a4e?auto=format&fit=crop&w=900&q=85',description:'Compact split AC suitable for small rooms.',specs:{Capacity:'1 ton',Type:'Split AC',Brand:'Carrier'}},
  {id:41,title:'Apple iPhone 15',category:'Mobile Phones',brand:'Apple',price:69999,image:'https://images.unsplash.com/photo-1695048133142-1a20484d2569?auto=format&fit=crop&w=900&q=85',description:'Ask us for current iPhone 15 storage variants and exchange offers.',specs:{Brand:'Apple',Storage:'Multiple options available'}},
  {id:42,title:'Samsung Galaxy S24',category:'Mobile Phones',brand:'Samsung',price:74999,image:'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?auto=format&fit=crop&w=900&q=85',description:'Premium Samsung smartphone. Confirm model and available colour.',specs:{Brand:'Samsung',Storage:'Multiple options available'}},
  {id:43,title:'OnePlus 12R Smartphone',category:'Mobile Phones',brand:'OnePlus',price:39999,image:'https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=900&q=85',description:'Fast OnePlus smartphone for work and entertainment.',specs:{Brand:'OnePlus',Storage:'Multiple options available'}},
  {id:44,title:'Redmi Note 13 Pro',category:'Mobile Phones',brand:'Xiaomi',price:24999,image:'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=900&q=85',description:'Feature-packed Redmi smartphone. Ask for available variants.',specs:{Brand:'Xiaomi',Storage:'Multiple options available'}},
  {id:45,title:'Nothing Phone 2',category:'Mobile Phones',brand:'Nothing',price:39999,image:'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?auto=format&fit=crop&w=900&q=85',description:'Distinctive smartphone design with smooth everyday performance.',specs:{Brand:'Nothing',Storage:'Multiple options available'}},
  {id:46,title:'realme Narzo 70',category:'Mobile Phones',brand:'realme',price:16999,image:'https://images.unsplash.com/photo-1556656793-08538906a9f8?auto=format&fit=crop&w=900&q=85',description:'Affordable realme smartphone for daily use.',specs:{Brand:'realme',Storage:'Multiple options available'}},
  {id:47,title:'boAt Rockerz Wireless Headphones',category:'Audio & Speakers',brand:'boAt',price:2499,image:'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=85',description:'Wireless over-ear headphones for music and calls.',specs:{Brand:'boAt',Type:'Wireless headphones'}},
  {id:48,title:'JBL PartyBox Portable Speaker',category:'Audio & Speakers',brand:'JBL',price:22990,image:'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=900&q=85',description:'Powerful portable party speaker for indoor and outdoor use.',specs:{Brand:'JBL',Type:'Portable speaker'}},
  {id:49,title:'Apple Watch SE',category:'Smartwatches',brand:'Apple',price:29999,image:'https://images.unsplash.com/photo-1557438159-51eec7a6c9e8?auto=format&fit=crop&w=900&q=85',description:'Smartwatch for fitness, notifications and everyday convenience.',specs:{Brand:'Apple',Type:'Smartwatch'}},
  {id:50,title:'Samsung Galaxy Watch 6',category:'Smartwatches',brand:'Samsung',price:29999,image:'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=85',description:'Fitness and health tracking smartwatch from Samsung.',specs:{Brand:'Samsung',Type:'Smartwatch'}},
  {id:51,title:'Lenovo IdeaPad 15-inch Laptop',category:'Computers & Accessories',brand:'Lenovo',price:52990,image:'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=900&q=85',description:'Everyday laptop for study, office work and entertainment.',specs:{Brand:'Lenovo',Screen:'15 inch'}},
  {id:52,title:'Dell Inspiron 14-inch Laptop',category:'Computers & Accessories',brand:'Dell',price:56990,image:'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=900&q=85',description:'Compact laptop with configurable processor and memory options.',specs:{Brand:'Dell',Screen:'14 inch'}},
  {id:53,title:'LG 260L Side-by-Side Refrigerator',category:'Refrigerators',brand:'LG',price:34990,image:'https://images.unsplash.com/photo-1571175443880-49e1d25b2bc5?auto=format&fit=crop&w=900&q=85',description:'Modern refrigerator with spacious storage compartments.',specs:{Capacity:'260 litres',Brand:'LG',Type:'Side-by-side'}},
  {id:54,title:'Samsung 360L Convertible Refrigerator',category:'Refrigerators',brand:'Samsung',price:44990,image:'https://images.unsplash.com/photo-1584568694244-14fbdf83bd30?auto=format&fit=crop&w=900&q=85',description:'Flexible convertible refrigerator for busy households.',specs:{Capacity:'360 litres',Brand:'Samsung',Type:'Convertible'}},
  {id:55,title:'Philips Digital Air Fryer',category:'Kitchen Appliances',brand:'Philips',price:8999,image:'https://images.unsplash.com/photo-1585515320310-259814833e62?auto=format&fit=crop&w=900&q=85',description:'Air fryer for low-oil cooking at home.',specs:{Brand:'Philips',Type:'Digital air fryer'}},
  {id:56,title:'Prestige 4-Burner Gas Stove',category:'Kitchen Appliances',brand:'Prestige',price:11990,image:'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=900&q=85',description:'Four-burner gas stove for family cooking.',specs:{Brand:'Prestige',Burners:'4'}},
  {id:57,title:'Crompton High-Speed Ceiling Fan',category:'Home Appliances',brand:'Crompton',price:3299,image:'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=900&q=85',description:'High-speed ceiling fan with a modern finish.',specs:{Brand:'Crompton',Type:'Ceiling fan'}},
  {id:58,title:'Elica Wall-Mounted Chimney',category:'Kitchen Appliances',brand:'Elica',price:14990,image:'https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=900&q=85',description:'Kitchen chimney for cleaner cooking with less smoke.',specs:{Brand:'Elica',Type:'Wall-mounted chimney'}}
];

extraProducts.forEach(p => { if (!products.some(existing => existing.id === p.id)) products.push(p); });
products.forEach(p => {
  if (p.category === 'Mobile Phones' && (!p.image || p.image.includes('×'))) {
    p.image = p.title.startsWith('Samsung') ? 'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?auto=format&fit=crop&w=900&q=85' : p.title.startsWith('Apple') ? 'https://images.unsplash.com/photo-1695048133142-1a20484d2569?auto=format&fit=crop&w=900&q=85' : 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=900&q=85';
  }
});

categories.splice(0, categories.length, ...new Set(products.map(p => p.category)));
brands.splice(0, brands.length, ...[...new Set(products.map(p => p.brand))].sort((a,b) => a.localeCompare(b)));

const extraPage = document.body.dataset.page;

if (extraPage === 'home') {
  const cg = document.getElementById('categoryGrid');
  if (cg) cg.innerHTML = categories.map(c => { const p = products.find(x => x.category === c); return `<a class="category-card" href="category.html?category=${encodeURIComponent(c)}"><img loading="lazy" src="${safeImage(p.image)}" alt="${c}"><strong>${c}</strong></a>`; }).join('');
  const pg = document.getElementById('productGrid');
  if (pg) pg.innerHTML = products.slice(0, 12).map(productCard).join('');
}

if (extraPage === 'category') {
  const cat = params.get('category');
  const brand = params.get('brand');
  const q = (params.get('q') || '').trim().toLowerCase();
  let list = products.filter(p => (!cat || p.category === cat) && (!brand || p.brand === brand) && (!q || `${p.title} ${p.brand} ${p.category}`.toLowerCase().includes(q)));
  const title = document.getElementById('categoryTitle');
  const count = document.getElementById('resultCount');
  const grid = document.getElementById('productGrid');
  if (title) title.textContent = cat || brand ? (cat || brand) : (q ? `Search: ${params.get('q')}` : 'All Products');
  if (count) count.textContent = `${list.length} products`;
  if (grid) grid.innerHTML = list.length ? list.map(productCard).join('') : '<p class="empty">No products found.</p>';
  const filters = document.getElementById('categoryFilters');
  if (filters) filters.innerHTML = `<a class="${!cat ? 'active' : ''}" href="category.html">All</a>` + categories.map(c => `<a class="${cat === c ? 'active' : ''}" href="category.html?category=${encodeURIComponent(c)}">${c}</a>`).join('');
}

if (extraPage === 'brands') {
  const bg = document.getElementById('brandGrid');
  if (bg) bg.innerHTML = brands.map(b => `<a class="brand-card" href="category.html?brand=${encodeURIComponent(b)}"><span>${b.slice(0,1)}</span><strong>${b}</strong><small>${products.filter(p => p.brand === b).length} products</small></a>`).join('');
}

if (extraPage === 'product') {
  const p = productById(params.get('id'));
  const el = document.getElementById('productDetail');
  if (p && el) {
    el.innerHTML = `<nav class="breadcrumb"><a href="index.html">Home</a> / <a href="category.html?category=${encodeURIComponent(p.category)}">${p.category}</a> / ${p.title}</nav><div class="detail-layout"><div><div class="detail-image"><img src="${safeImage(p.image)}" alt="${p.title}"></div></div><div class="detail-info"><small>${p.brand} · ${p.category}</small><h1>${p.title}</h1><div class="price-row large"><strong>${rupees(p.price)}</strong><span>Displayed price — confirm current price</span></div><p>${p.description || ''}</p><ul class="feature-list"><li>Ask us to confirm current availability</li><li>Delivery and installation available on request</li><li>Genuine product — confirm warranty and model</li></ul>${p.specs ? `<h2>Product details</h2><dl class="spec-list">${Object.entries(p.specs).map(([k,v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>` : ''}<div class="detail-actions"><button class="btn secondary" data-add="${p.id}">Add to Cart</button><button class="btn primary" data-buy="${p.id}">Buy Now</button></div><a class="whatsapp-order" href="${whatsappProduct(p)}" target="_blank" rel="noopener">Ask about this product on WhatsApp</a></div></div><section class="related-products"><h2>More from ${p.category}</h2><div class="product-grid">${products.filter(x => x.category === p.category && x.id !== p.id).slice(0,4).map(productCard).join('')}</div></section>`;
  }
}

bindProductActions(document);
