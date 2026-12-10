(function(){
  if(typeof products==='undefined')return;

  const localFall = 'refrigerator-silver.svg';
  const photos={
    'Refrigerators':'refrigerator-silver.svg',
    'LED & Smart TVs':'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?auto=format&fit=crop&w=1200&q=90',
    'Air Conditioners':'https://images.unsplash.com/photo-1631545806609-2a6d93ad8a4e?auto=format&fit=crop&w=1200&q=90',
    'Washing Machines':'https://images.unsplash.com/photo-1626806787461-102c1bfaaea1?auto=format&fit=crop&w=1200&q=90',
    'Water Purifiers':'https://images.unsplash.com/photo-1523362628745-0c100150b504?auto=format&fit=crop&w=1200&q=90',
    'Kitchen Appliances':'https://images.unsplash.com/photo-1585659722983-3a675dabf23d?auto=format&fit=crop&w=1200&q=90',
    'Small Appliances':'https://images.unsplash.com/photo-1574269909862-7e1d70bb8078?auto=format&fit=crop&w=1200&q=90',
    'Fans & Lighting':'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=1200&q=90',
    'Home Appliances':'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1200&q=90',
    'Audio & Speakers':'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=1200&q=90',
    'Computers & Accessories':'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=1200&q=90',
    'Mobile Phones':'https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=1200&q=90'
  };

  products.forEach(p=>{
    const photo=photos[p.category]||'https://placehold.co/900x720/f7f9fc/334155?text='+encodeURIComponent(p.brand||p.category||'Product');
    p.image=photo;
    p.gallery=[photo];
  });

  function render(){
    const grid=document.getElementById('productGrid');
    if(!grid||typeof productCard!=='function')return;
    const page=document.body.dataset.page;
    let list=products;
    if(page==='category'){
      const cat=params.get('category'),brand=params.get('brand'),q=(params.get('q')||'').trim().toLowerCase();
      list=products.filter(p=>(!cat||p.category===cat)&&(!brand||p.brand===brand)&&(!q||`${p.title} ${p.brand} ${p.category} ${p.model||''}`.toLowerCase().includes(q)));
    }
    grid.innerHTML=list.map(productCard).join('');
  }

  render();
  if(document.body.dataset.page==='product'){
    const p=productById(params.get('id'));
    const main=document.querySelector('#productDetail .detail-image img');
    if(p&&main)main.src=p.image;
  }

  document.querySelectorAll('img').forEach(img=>{
    img.addEventListener('error',function(){
      if(!this.src.includes('placehold.co')){
        this.src='https://placehold.co/900x720/f7f9fc/334155?text='+encodeURIComponent(document.body.dataset.page==='product'?'Product Photo':'Product');
      }
    },{once:true});
  });
})();
