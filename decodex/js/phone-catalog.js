(function(){
  const grid=document.getElementById('catalogue-grid');
  if(!grid||!Array.isArray(window.PHONES_DATA))return;
  const search=document.getElementById('catalogue-search');
  const brand=document.getElementById('catalogue-brand');
  const sort=document.getElementById('catalogue-sort');
  const count=document.getElementById('catalogue-count');
  const detail=document.getElementById('catalogue-detail');
  const detailContent=document.getElementById('catalogue-detail-content');
  let budget=200000;
  const phones=window.PHONES_DATA.filter(p=>Number.isFinite(Number(p.pricePKR))&&Number(p.pricePKR)>0&&Number(p.pricePKR)<=200000);
  const esc=v=>String(v??'—').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const money=n=>'Rs. '+Number(n).toLocaleString('en-PK');
  const val=(v)=>v&&String(v).trim()?v:'Not listed';
  function render(){
    let list=phones.filter(p=>Number(p.pricePKR)<=budget);
    const q=(search?.value||'').trim().toLowerCase();
    if(q)list=list.filter(p=>[p.name,p.brand,p.chipset,p.ram,p.storage].join(' ').toLowerCase().includes(q));
    if(brand?.value)list=list.filter(p=>p.brand.toLowerCase()===brand.value.toLowerCase());
    if(sort?.value==='low')list.sort((a,b)=>a.pricePKR-b.pricePKR);
    else if(sort?.value==='high')list.sort((a,b)=>b.pricePKR-a.pricePKR);
    else list.sort((a,b)=>a.name.localeCompare(b.name));
    count.textContent=list.length+' phones found';
    grid.innerHTML=list.length?list.map(p=>{
      const image=esc(p.image);
      const display=p.display?.size?esc(p.display.size):'Display details';
      const chipset=p.chipset?esc(p.chipset):'Chipset not listed';
      const battery=p.battery?esc(p.battery):'Battery not listed';
      const network=p.connectivity?.fiveG===true?'5G':p.connectivity?.fiveG===false?'4G':'Network n/a';
      return '<article class="catalogue-card"><div class="catalogue-card__image"><img src="'+image+'" alt="'+esc(p.name)+' product image" loading="lazy" onerror="this.remove();this.parentElement.innerHTML=\'<span class=\'image-fallback\'>Image unavailable<br>'+esc(p.brand)+' '+esc(p.model||p.name)+'</span>\'"></div><div class="catalogue-card__body"><span class="catalogue-brand">'+esc(p.brand)+'</span><h2>'+esc(p.name)+'</h2><div class="catalogue-price">'+money(p.pricePKR)+'</div><div class="catalogue-subprice">Price reference · '+esc(p.priceChecked||'date not confirmed')+'</div><div class="catalogue-specchips"><span>'+display+'</span><span>'+chipset+'</span><span>'+battery+'</span><span>'+network+'</span></div><div class="catalogue-card__foot"><button class="catalogue-btn catalogue-btn--primary" data-phone="'+esc(p.id)+'">Full specifications</button><a class="catalogue-btn catalogue-btn--secondary" href="'+esc(p.priceSource||p.sourceUrl||'#')+'" target="_blank" rel="noopener">Price source ↗</a></div></div></article>';
    }).join(''):'<div class="catalogue-empty"><strong>No matching phones</strong><p>Search ya budget filter change karke dobara dekhein.</p></div>';
  }
  function specs(p){
    const rows=[
      ['Display',p.display?[p.display.size,p.display.type,p.display.resolution,p.display.refreshRate].filter(Boolean).join(' · '):null],
      ['Processor',p.chipset],['GPU',p.gpu],['RAM',p.ram],['Storage',p.storage],['Memory card',p.expandability],
      ['Rear camera',p.cameras?.rear],['Front camera',p.cameras?.front],['Video',p.cameras?.video],
      ['Battery',p.battery],['Charging',p.charging],['Operating system',p.os],
      ['Network',p.connectivity?.fiveG===true?'5G':p.connectivity?.fiveG===false?'4G':'Not confirmed'],
      ['SIM',p.connectivity?.sim],['Wi-Fi',p.connectivity?.wifi],['Bluetooth',p.connectivity?.bluetooth],
      ['Water / dust rating',p.waterResistance],['Weight',p.weight],['Dimensions',p.dimensions],['Colours',p.colors?.join(', ')]
    ];
    return rows.filter(r=>r[1]).map(r=>'<div class="catalogue-spec"><small>'+esc(r[0])+'</small><strong>'+esc(r[1])+'</strong></div>').join('');
  }
  function openDetail(id){
    const p=phones.find(x=>x.id===id);if(!p)return;
    detailContent.innerHTML='<div class="catalogue-detail__top"><span class="catalogue-kicker">'+esc(p.brand)+' · DecodeX phone guide</span><button class="catalogue-detail__close" data-close aria-label="Close">×</button></div><div class="catalogue-detail__layout"><div><div class="catalogue-detail__image"><img src="'+esc(p.image)+'" alt="'+esc(p.name)+'" onerror="this.style.display=\'none\'"></div><div class="catalogue-detail__price">'+money(p.pricePKR)+'</div><p class="catalogue-subprice">Price checked: '+esc(p.priceChecked||'Not confirmed')+'</p><p class="catalogue-note">Pakistan retail prices can change by city, shop and variant. Confirm the exact variant and check its IMEI/PTA status before purchase.</p></div><div><span class="catalogue-brand">'+esc(p.brand)+'</span><h2>'+esc(p.name)+'</h2><p>'+esc(p.verdict||'Detailed editorial verdict not added yet.')+'</p><h3>Full specifications</h3><div class="catalogue-spec-table">'+specs(p)+'</div><h3>DecodeX notes</h3><p>'+esc((p.features||[]).join(' · ')||'Feature breakdown is being verified.')+'</p><div class="catalogue-detail__source">'+(p.priceSource?'<a class="catalogue-btn catalogue-btn--primary" href="'+esc(p.priceSource)+'" target="_blank" rel="noopener">Check price source ↗</a>':'')+(p.sourceUrl?'<a class="catalogue-btn catalogue-btn--secondary" href="'+esc(p.sourceUrl)+'" target="_blank" rel="noopener">Specifications source ↗</a>':'')+'</div></div></div>';
    detail.classList.add('is-open');detail.setAttribute('aria-hidden','false');document.body.style.overflow='hidden';
  }
  grid.addEventListener('click',e=>{const b=e.target.closest('[data-phone]');if(b)openDetail(b.dataset.phone)});
  detail.addEventListener('click',e=>{if(e.target===detail||e.target.closest('[data-close]')){detail.classList.remove('is-open');detail.setAttribute('aria-hidden','true');document.body.style.overflow=''}});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&detail.classList.contains('is-open')){detail.classList.remove('is-open');detail.setAttribute('aria-hidden','true');document.body.style.overflow=''}});
  search?.addEventListener('input',render);brand?.addEventListener('change',render);sort?.addEventListener('change',render);
  document.querySelectorAll('[data-budget]').forEach(b=>b.addEventListener('click',()=>{budget=Number(b.dataset.budget);document.querySelectorAll('[data-budget]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));render()}));
  const brands=[...new Set(phones.map(p=>p.brand).filter(Boolean))].sort();
  if(brand)brand.innerHTML='<option value="">All brands</option>'+brands.map(b=>'<option value="'+esc(b)+'">'+esc(b)+'</option>').join('');
  render();
})();