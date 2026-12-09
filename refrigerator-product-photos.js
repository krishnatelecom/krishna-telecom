/* Use clean, front-view silver refrigerator images for every refrigerator product. */
(function(){
  if(typeof products === 'undefined') return;

  const variants=['refrigerator-silver.svg','refrigerator-blue.svg','refrigerator-premium.svg','refrigerator-black.svg'];
  const refrigerators=products.filter(p=>/refrigerator/i.test(p.category||''));
  refrigerators.forEach((p,index)=>{
    p.gallery=[variants[index%variants.length],variants[(index+1)%variants.length],variants[(index+2)%variants.length]];
    p.image=p.gallery[0];
  });

  if(typeof productCard==='function'){
    const page=document.body.dataset.page;
    if(page==='home'){
      const grid=document.getElementById('productGrid');
      if(grid){
        const featured=[...refrigerators,...products.filter(p=>!refrigerators.includes(p))];
        grid.innerHTML=featured.slice(0,20).map(productCard).join('');
      }
    }
    if(page==='category'){
      const cat=params.get('category'),brand=params.get('brand'),q=(params.get('q')||'').trim().toLowerCase();
      const matches=products.filter(p=>(!cat||p.category===cat)&&(!brand||p.brand===brand)&&(!q||`${p.title} ${p.brand} ${p.category} ${p.model||''}`.toLowerCase().includes(q)));
      const grid=document.getElementById('productGrid');
      if(grid)grid.innerHTML=matches.map(productCard).join('');
    }
  }

  if(document.body.dataset.page==='product'){
    const p=productById(params.get('id'));
    const el=document.getElementById('productDetail');
    if(p&&/refrigerator/i.test(p.category||'')&&el){
      const gallery=p.gallery||[p.image];
      const main=el.querySelector('.detail-image img')||el.querySelector('img');
      if(main)main.src=gallery[0];
      let thumbs=el.querySelector('.detail-gallery-thumbs');
      if(!thumbs){thumbs=document.createElement('div');thumbs.className='detail-gallery-thumbs';thumbs.style.cssText='display:flex;gap:8px;margin-top:10px';const detailImage=el.querySelector('.detail-image');if(detailImage)detailImage.after(thumbs);}
      thumbs.innerHTML=gallery.map((src,i)=>`<button type="button" class="detail-gallery-thumb${i===0?' active':''}" style="width:72px;height:72px;padding:4px;border:1px solid #ddd;background:#fff"><img src="${src}" alt="Refrigerator view ${i+1}" style="width:100%;height:100%;object-fit:contain"></button>`).join('');
      thumbs.querySelectorAll('button').forEach((button,i)=>button.addEventListener('click',()=>{const image=el.querySelector('.detail-image img')||el.querySelector('img');if(image)image.src=gallery[i];thumbs.querySelectorAll('button').forEach(b=>b.style.border='1px solid #ddd');button.style.border='2px solid #2874f0'}));
    }
  }
})();
