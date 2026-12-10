(function(){
  const detail=document.querySelector('.detail-layout');
  if(detail){
    const frame=document.querySelector('.detail-image');
    const main=frame&&frame.querySelector('img');
    if(frame&&main){
      frame.addEventListener('mousemove',function(event){
        if(window.innerWidth<681)return;
        const rect=frame.getBoundingClientRect();
        const x=((event.clientX-rect.left)/rect.width)*100;
        const y=((event.clientY-rect.top)/rect.height)*100;
        main.style.transformOrigin=x+'% '+y+'%';
        frame.classList.add('zoomed');
      });
      frame.addEventListener('mouseleave',function(){
        frame.classList.remove('zoomed');
        main.style.transformOrigin='center';
      });

      const existing=document.querySelectorAll('.thumbnail-row .thumbnail,.catalog-detail-thumbs button,.detail-gallery-thumbs button');
      existing.forEach(button=>button.addEventListener('click',()=>{
        const img=button.querySelector('img');
        if(img&&main)main.src=img.src;
      }));
    }
  }

  document.querySelectorAll('.product-card .product-image').forEach(link=>{
    link.setAttribute('aria-label','View product images and details');
  });
})();
