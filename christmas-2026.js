/* Lightweight festive details for all customer-facing pages */
(()=>{if(window.__ktChristmas2026)return;window.__ktChristmas2026=true;
const ribbon=document.createElement('div');ribbon.className='kt-christmas-ribbon';ribbon.setAttribute('role','note');ribbon.innerHTML='<span class="kt-xmas-star" aria-hidden="true">✦</span><span><strong>Merry Christmas 2026!</strong> · Festive wishes from Krishna Telecom &amp; Electronics</span><span class="kt-xmas-star" aria-hidden="true">✦</span>';
const header=document.querySelector('.site-header, header.site-header, #siteHeader, .topbar, header');
if(header&&header.parentNode)header.parentNode.insertBefore(ribbon,header);else document.body.insertBefore(ribbon,document.body.firstChild);
if(window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
const layer=document.createElement('div');layer.className='kt-snow-layer';layer.setAttribute('aria-hidden','true');
const count=window.innerWidth<600?14:24;
for(let i=0;i<count;i++){const f=document.createElement('span');f.className='kt-snowflake';f.textContent=i%4===0?'✧':'•';f.style.left=(Math.random()*100)+'%';f.style.fontSize=(7+Math.random()*9)+'px';f.style.animationDuration=(11+Math.random()*17)+'s';f.style.animationDelay=(-Math.random()*24)+'s';f.style.setProperty('--drift',(Math.random()*70-35)+'px');layer.appendChild(f)}
document.body.appendChild(layer);
})();