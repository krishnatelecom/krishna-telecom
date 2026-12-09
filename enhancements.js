/* Expanded appliance catalog */

const extraProducts = [
  {id:35,title:'LG 8kg AI Direct Drive Washing Machine',category:'Washing Machines',brand:'LG',price:44990,image:'https://images.unsplash.com/photo-1626806787461-102c1bfaaea1?auto=format&fit=crop&w=900&q=85',description:'Front-load washing machine for powerful, fabric-friendly cleaning.',specs:{Capacity:'8 kg',Type:'Front load',Brand:'LG'}},
  {id:36,title:'Samsung 8kg EcoBubble Washer',category:'Washing Machines',brand:'Samsung',price:38990,image:'https://images.unsplash.com/photo-1626806787461-102c1bfaaea1?auto=format&fit=crop&w=900&q=85',description:'Efficient washing machine with EcoBubble technology.',specs:{Capacity:'8 kg',Type:'Front load',Brand:'Samsung'}},
  {id:37,title:'Daikin 1.5 Ton 5 Star Inverter AC',category:'Air Conditioners',brand:'Daikin',price:52990,image:'https://images.unsplash.com/photo-1631545806609-2a6d93ad8a4e?auto=format&fit=crop&w=900&q=85',description:'Energy-efficient inverter AC for quiet and consistent cooling.',specs:{Capacity:'1.5 ton',Type:'Inverter split AC',Brand:'Daikin'}},
  {id:38,title:'Carrier 1 Ton Smart Split AC',category:'Air Conditioners',brand:'Carrier',price:37990,image:'https://images.unsplash.com/photo-1631545806609-2a6d93ad8a4e?auto=format&fit=crop&w=900&q=85',description:'Compact split AC with smart cooling controls.',specs:{Capacity:'1 ton',Type:'Smart split AC',Brand:'Carrier'}},
  {id:39,title:'LG 55-inch 4K Smart LED TV',category:'LED & Smart TVs',brand:'LG',price:49990,image:'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?auto=format&fit=crop&w=900&q=85',description:'Large 4K smart television for movies and streaming.',specs:{Screen:'55 inch',Display:'4K UHD',Brand:'LG'}},
  {id:40,title:'Sony Bravia 43-inch 4K Google TV',category:'LED & Smart TVs',brand:'Sony',price:46990,image:'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&w=900&q=85',description:'Google TV with rich 4K picture quality.',specs:{Screen:'43 inch',Display:'4K HDR',Brand:'Sony'}},
  {id:41,title:'Aquaguard RO+UV+UF Water Purifier',category:'Water Purifiers',brand:'Aquaguard',price:18990,image:'https://images.unsplash.com/photo-1523362628745-0c100150b504?auto=format&fit=crop&w=900&q=85',description:'Advanced RO, UV and UF water purifier for daily family use.',specs:{Purification:'RO + UV + UF',Storage:'7 litre',Brand:'Aquaguard'}},
  {id:42,title:'Kent Grand Plus RO Water Purifier',category:'Water Purifiers',brand:'Kent',price:16990,image:'https://images.unsplash.com/photo-1523362628745-0c100150b504?auto=format&fit=crop&w=900&q=85',description:'High-quality RO purifier with mineral retention technology.',specs:{Purification:'RO + UV + UF',Storage:'9 litre',Brand:'Kent'}},
  {id:43,title:'Livpure Glo RO+UV Water Purifier',category:'Water Purifiers',brand:'Livpure',price:12990,image:'https://images.unsplash.com/photo-1523362628745-0c100150b504?auto=format&fit=crop&w=900&q=85',description:'Compact water purifier for clean and safe drinking water.',specs:{Purification:'RO + UV',Storage:'7 litre',Brand:'Livpure'}},
  {id:44,title:'Blue Star RO+UV+Alkaline Purifier',category:'Water Purifiers',brand:'Blue Star',price:19990,image:'https://images.unsplash.com/photo-1523362628745-0c100150b504?auto=format&fit=crop&w=900&q=85',description:'Premium alkaline water purifier with multiple purification stages.',specs:{Purification:'RO + UV + Alkaline',Storage:'8 litre',Brand:'Blue Star'}},
  {id:45,title:'LG 260L Double Door Refrigerator',category:'Refrigerators',brand:'LG',price:27990,image:'https://images.unsplash.com/photo-1571175443880-49e1d25b2bc5?auto=format&fit=crop&w=900&q=85',description:'Spacious double-door refrigerator for everyday storage.',specs:{Capacity:'260 litre',Type:'Double door',Brand:'LG'}},
  {id:46,title:'Samsung 360L Convertible Refrigerator',category:'Refrigerators',brand:'Samsung',price:44990,image:'https://images.unsplash.com/photo-1584568694244-14fbdf83bd30?auto=format&fit=crop&w=900&q=85',description:'Convertible refrigerator with flexible storage space.',specs:{Capacity:'360 litre',Type:'Convertible',Brand:'Samsung'}},
  {id:47,title:'Panasonic 25L Convection Microwave',category:'Kitchen Appliances',brand:'Panasonic',price:12990,image:'https://images.unsplash.com/photo-1585659722983-3a675dabf23d?auto=format&fit=crop&w=900&q=85',description:'Convection microwave for baking, grilling and reheating.',specs:{Capacity:'25 litre',Type:'Convection',Brand:'Panasonic'}},
  {id:48,title:'Philips Digital Air Fryer XL',category:'Kitchen Appliances',brand:'Philips',price:9990,image:'https://images.unsplash.com/photo-1585515320310-259814833e62?auto=format&fit=crop&w=900&q=85',description:'Large-capacity air fryer for healthier family cooking.',specs:{Capacity:'6.2 litre',Type:'Air fryer',Brand:'Philips'}},
  {id:49,title:'Prestige 4-Burner Gas Stove',category:'Kitchen Appliances',brand:'Prestige',price:11990,image:'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=900&q=85',description:'Four-burner gas stove for convenient family cooking.',specs:{Burners:'4',Type:'Glass-top',Brand:'Prestige'}},
  {id:50,title:'Elica 90cm Kitchen Chimney',category:'Kitchen Appliances',brand:'Elica',price:16990,image:'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=900&q=85',description:'Wall-mounted chimney for cleaner, smoke-free cooking.',specs:{Width:'90 cm',Type:'Wall-mounted',Brand:'Elica'}},
  {id:51,title:'Crompton High-Speed Ceiling Fan',category:'Fans & Lighting',brand:'Crompton',price:3990,image:'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=900&q=85',description:'High-speed ceiling fan with a modern finish.',specs:{Type:'Ceiling fan',Brand:'Crompton'}},
  {id:52,title:'Bajaj Room Heater 2000W',category:'Fans & Lighting',brand:'Bajaj',price:3590,image:'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=900&q=85',description:'Compact room heater for safe personal heating.',specs:{Power:'2000 W',Type:'Room heater',Brand:'Bajaj'}},
  {id:53,title:'boAt Bluetooth Speaker',category:'Audio & Speakers',brand:'boAt',price:3490,image:'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=900&q=85',description:'Portable Bluetooth speaker with powerful sound.',specs:{Type:'Bluetooth speaker',Brand:'boAt'}},
  {id:54,title:'JBL Portable Party Speaker',category:'Audio & Speakers',brand:'JBL',price:22990,image:'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=900&q=85',description:'Portable party speaker for indoor and outdoor use.',specs:{Type:'Party speaker',Brand:'JBL'}},
  {id:55,title:'Godrej 190L Single Door Refrigerator',category:'Refrigerators',brand:'Godrej',price:18990,image:'https://images.unsplash.com/photo-1584568694244-14fbdf83bd30?auto=format&fit=crop&w=900&q=85',description:'Compact single-door refrigerator for smaller homes.',specs:{Capacity:'190 litre',Type:'Single door',Brand:'Godrej'}},
  {id:56,title:'Haier 32-inch HD LED TV',category:'LED & Smart TVs',brand:'Haier',price:11990,image:'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?auto=format&fit=crop&w=900&q=85',description:'Compact HD TV for bedrooms and smaller rooms.',specs:{Screen:'32 inch',Display:'HD LED',Brand:'Haier'}},
  {id:57,title:'Whirlpool 7kg Front Load Washer',category:'Washing Machines',brand:'Whirlpool',price:31990,image:'https://images.unsplash.com/photo-1626806787461-102c1bfaaea1?auto=format&fit=crop&w=900&q=85',description:'Reliable front-load washer for everyday laundry.',specs:{Capacity:'7 kg',Type:'Front load',Brand:'Whirlpool'}},
  {id:58,title:'Voltas 1.5 Ton Split AC',category:'Air Conditioners',brand:'Voltas',price:39990,image:'https://images.unsplash.com/photo-1631545806609-2a6d93ad8a4e?auto=format&fit=crop&w=900&q=85',description:'Efficient split AC for medium to large rooms.',specs:{Capacity:'1.5 ton',Type:'Split AC',Brand:'Voltas'}}
];

// Remove all phone listings from the original catalog.
for (let i = products.length - 1; i >= 0; i--) {
  if (products[i].category === 'Mobile Phones') products.splice(i, 1);
}

extraProducts.forEach(p => {
  if (!products.some(existing => existing.id === p.id)) products.push(p);
});

// Apply a 10% store markup consistently to every displayed price.
products.forEach(p => {
  p.price = Math.round(p.price * 1.10);
});

// Remove invalid or missing categories and rebuild navigation lists.
categories.splice(0, categories.length, ...new Set(products.map(p => p.category)));
brands.splice(0, brands.length, ...[...new Set(products.map(p => p.brand))].sort((a,b) => a.localeCompare(b)));

const expandedPage = document.body.dataset.page;

if (expandedPage === 'home') {
  const cg = document.getElementById('categoryGrid');
  if (cg) cg.innerHTML = categories.map(c => {
    const p = products.find(x => x.category === c);
    return `<a class="category-card" href="category.html?category=${encodeURIComponent(c)}"><img loading="lazy" src="${safeImage(p.image)}" alt="${c}"><strong>${c}</strong></a>`;
  }).join('');

  const pg = document.getElementById('productGrid');
  if (pg) pg.innerHTML = products.slice(0, 16).map(productCard).join('');
}

if (expandedPage === 'category') {
  const cat = params.get('category');
  const brand = params.get('brand');
  const q = (params.get('q') || '').trim().toLowerCase();
  const list = products.filter(p => (!cat || p.category === cat) && (!brand || p.brand === brand) && (!q || `${p.title} ${p.brand} ${p.category}`.toLowerCase().includes(q)));
  const title = document.getElementById('categoryTitle');
  const count = document.getElementById('resultCount');
  const grid = document.getElementById('productGrid');
  if (title) title.textContent = cat || brand ? (cat || brand) : (q ? `Search: ${params.get('q')}` : 'All Products');
  if (count) count.textContent = `${list.length} products`;
  if (grid) grid.innerHTML = list.length ? list.map(productCard).join('') : '<p class="empty">No products found.</p>';
  const filters = document.getElementById('categoryFilters');
  if (filters) filters.innerHTML = `<a class="${!cat ? 'active' : ''}" href="category.html">All</a>` + categories.map(c => `<a class="${cat === c ? 'active' : ''}" href="category.html?category=${encodeURIComponent(c)}">${c}</a>`).join('');
}

if (expandedPage === 'brands') {
  const bg = document.getElementById('brandGrid');
  if (bg) bg.innerHTML = brands.map(b => `<a class="brand-card" href="category.html?brand=${encodeURIComponent(b)}"><span>${b.slice(0,1)}</span><strong>${b}</strong><small>${products.filter(p => p.brand === b).length} products</small></a>`).join('');
}

if (expandedPage === 'product') {
  const p = productById(params.get('id'));
  const el = document.getElementById('productDetail');
  if (p && el) {
    el.innerHTML = `<nav class="breadcrumb"><a href="index.html">Home</a> / <a href="category.html?category=${encodeURIComponent(p.category)}">${p.category}</a> / ${p.title}</nav><div class="detail-layout"><div><div class="detail-image"><img src="${safeImage(p.image)}" alt="${p.title}"></div></div><div class="detail-info"><small>${p.brand} · ${p.category}</small><h1>${p.title}</h1><div class="price-row large"><strong>${rupees(p.price)}</strong><span>Displayed price — confirm current price</span></div><p>${p.description || ''}</p><ul class="feature-list"><li>Ask us to confirm current availability</li><li>Delivery and installation available on request</li><li>Genuine product — confirm warranty and model</li></ul>${p.specs ? `<h2>Product details</h2><dl class="spec-list">${Object.entries(p.specs).map(([k,v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>` : ''}<div class="detail-actions"><button class="btn secondary" data-add="${p.id}">Add to Cart</button><button class="btn primary" data-buy="${p.id}">Buy Now</button></div><a class="whatsapp-order" href="${whatsappProduct(p)}" target="_blank" rel="noopener">Ask about this product on WhatsApp</a></div></div><section class="related-products"><h2>More from ${p.category}</h2><div class="product-grid">${products.filter(x => x.category === p.category && x.id !== p.id).slice(0,4).map(productCard).join('')}</div></section>`;
  }
}

bindProductActions(document);
