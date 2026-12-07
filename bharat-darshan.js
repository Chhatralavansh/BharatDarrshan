/* ===== Bharat Darshan — main script ===== */

  // Auto API path: same folder as page + /api  (works on XAMPP)
  (function () {
    if (window.ORDER_API_BASE) return;
    try {
      var path = location.pathname.replace(/\/[^\/]*$/, '/');
      if (!path.endsWith('/')) path += '/';
      window.ORDER_API_BASE = location.origin + path;
    } catch (e) {
      window.ORDER_API_BASE = 'http://localhost/bharat-darshan/';
    }
  })();

const products = [
{id:1, name:"Anarkali Cotton Kurta", cat:"Kurtas", price:1299, old:1799, photoId:"photo-1515372039744-b8f02a3ae446", rating:4.6, reviews:182,
    sizes:["S","M","L","XL","XXL"], desc:"Hand block-printed cotton kurta with a flowing Anarkali silhouette and contrast piping — easy to dress up or down."},

{id:5, name:"Banarasi Silk Saree", cat:"Sarees", price:3499, old:4499, photoId:"photo-1597983073540-684a10b15ab1", rating:4.9, reviews:312, loved:2150,
    sizes:["Free Size"], desc:"Pure Banarasi silk from Varanasi with a woven gold-zari border and intricate floral jaal — the kind of saree that gets passed down generations."},

{id:6, name:"Kanjeevaram Silk Saree", cat:"Sarees", price:4299, old:5499, photoId:"photo-1610030469983-98e550d6193c", rating:4.8, reviews:198, loved:1420,
    sizes:["Free Size"], desc:"Authentic Kanchipuram silk with a classic temple border and contrast pallu — the queen of South Indian wedding sarees."},

{id:12, name:"Bengali Tant Saree", cat:"Sarees", price:1899, old:2399, photoId:"photo-1641699862936-be9f49b1c38d", rating:4.7, reviews:167, loved:890,
    sizes:["Free Size"], desc:"Lightweight Bengali tant cotton with a traditional red border and butis — airy, graceful, and perfect for Durga Puja or everyday wear."},

{id:23, name:"Shaan Chikankari Cotton Kurta", cat:"Men's Wear", price:2499, old:3299, photoId:"photo-1617137968427-85924c800a22", rating:4.7, reviews:156, loved:890,
    sizes:["S","M","L","XL","XXL"], desc:"Classic Lucknowi chikankari on soft cotton — tailored straight fit for everyday elegance and festive evenings."},

{id:24, name:"Arham Chambray Straight Kurta", cat:"Men's Wear", price:2199, old:2799, photoId:"photo-1507679799987-c73779587ccf", rating:4.6, reviews:112,
    sizes:["S","M","L","XL","XXL"], desc:"Lightweight chambray cotton kurta with subtle embroidery at the placket — modern desi essentials for work or weekend."},

{id:45, name:"Nehru Jacket with Kurta", cat:"Men's Wear", price:3999, old:4999, photoId:"photo-1562349486-3355f0c8cefa", rating:4.7, reviews:88, loved:390,
    sizes:["S","M","L","XL","XXL"], desc:"Structured Nehru jacket over a solid kurta — the modern formal set for weddings and office celebrations."},

{id:51, name:"Handcrafted Leather Mojari", cat:"Footwear", price:1899, old:2299, photoId:"photo-1543163521-1bf539c55dd2", rating:4.7, reviews:54, sizes:["36","37","38","39","40","41","42"], desc:"Hand-finished leather mojari with a cushioned insole, designed to pair with festive and everyday Indian outfits."},

{id:52, name:"Everyday Kolhapuri Sandals", cat:"Footwear", price:1299, old:null, photoId:"photo-1677922336239-d6978d0d2af2", rating:4.5, reviews:38, sizes:["36","37","38","39","40","41","42"], desc:"Lightweight everyday sandals with an adjustable fit and traditional braided detailing."},

{id:53, name:"Classic Analog Watch", cat:"Watches", price:2499, old:2999, photoId:"photo-1523275335684-37898b6baf30", rating:4.6, reviews:72, sizes:["One Size"], desc:"Minimal analog watch with a clean dial and comfortable strap for daily wear."},

{id:54, name:"Heritage Dial Watch", cat:"Watches", price:3299, old:null, photoId:"photo-1524805444758-089113d48a6d", rating:4.8, reviews:41, sizes:["One Size"], desc:"A versatile dress watch with a refined dial, made to complement both Indian and contemporary outfits."},

{id:56, name:"Everyday Canvas Tote Purse", cat:"Purses", price:699, old:null, photoId:"photo-1590874103328-eac38a683ce7", rating:4.5, reviews:47, sizes:["One Size"], desc:"Roomy canvas tote purse for work, errands and everyday shopping."},

{id:60, name:"Embroidered Festive Jutti", cat:"Footwear", price:1799, old:2199, photoId:"photo-1677922336195-53d4e9020f69", rating:4.7, reviews:44, sizes:["36","37","38","39","40","41","42"], desc:"A lightweight slip-on jutti with subtle embroidery for celebrations and everyday Indian wear."},

{id:65, name:"Textured Zip-Top Purse", cat:"Purses", price:999, old:1299, photoId:"photo-1584917865442-de89df76afd3", rating:4.5, reviews:29, sizes:["One Size"], desc:"A compact zip-top purse with room for cards and daily essentials."},

{id:68, name:"Handwoven Mini Purse", cat:"Purses", price:899, old:null, photoId:"photo-1728485301543-317955b2237a", rating:4.5, reviews:26, sizes:["One Size"], desc:"A compact handwoven purse to keep small travel and everyday essentials together."},
];

function photoUrl(photoId, w){
  if (!photoId) return 'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?auto=format&fit=crop&w=' + (w||600) + '&q=80';
  return 'https://images.unsplash.com/' + photoId + '?auto=format&fit=crop&w=' + (w||600) + '&q=80';
}
function photoFallback(el){
  el.onerror = null;
  el.style.backgroundImage = "url('https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?auto=format&fit=crop&w=600&q=80')";
}
function heartIcon(){
  return `<svg viewBox="0 0 24 24"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.6l-1-1a5.5 5.5 0 1 0-7.8 7.8l1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8z"/></svg>`;
}

let cart = [];
let wishlist = [];
let filters = { cat:"All", brand:"", search:"", sort:"featured" };
let selectedSizes = {};
products.forEach(p => {
  selectedSizes[p.id] = (p.sizes.length === 1 && p.sizes[0] === "Free Size") ? "Free Size" : null;
});

function money(n){ return '₹' + n.toLocaleString('en-IN'); }
function discountPct(p){ return p.old ? Math.round((1 - p.price / p.old) * 100) : 0; }
function isBestseller(p){ return p.rating >= 4.7; }
function formatCount(n){ return n >= 1000 ? (n/1000).toFixed(1).replace('.0','') + 'k' : String(n); }

function sizeRowHTML(p){
  if(p.sizes.length === 1 && p.sizes[0] === "Free Size"){
    return `<div class="size-row"><span class="lbl">Size</span><span class="size-chip free active">Free Size</span></div>`;
  }
  return `<div class="size-row"><span class="lbl">Size</span>${p.sizes.map(s =>
    `<button type="button" class="size-chip ${selectedSizes[p.id] === s ? 'active' : ''}" data-pid="${p.id}" data-size="${s}">${s}</button>`
  ).join('')}</div>`;
}

let revealObserver;
function observeReveals(){
  const els = document.querySelectorAll('.reveal:not(.in)');
  if (typeof IntersectionObserver === 'undefined') {
    els.forEach(el => el.classList.add('in'));
    return;
  }
  if(!revealObserver){
    revealObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if(entry.isIntersecting){ entry.target.classList.add('in'); revealObserver.unobserve(entry.target); }
      });
    }, {threshold:0.12});
  }
  els.forEach(el => revealObserver.observe(el));
}

function showToast(msg){
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(t._timer);
  t._timer = setTimeout(() => t.classList.remove('show'), 2200);
}

function bump(id){
  const el = document.getElementById(id);
  if(!el) return;
  el.classList.remove('bump');
  void el.offsetWidth;
  el.classList.add('bump');
  setTimeout(() => el.classList.remove('bump'), 400);
}

function getFilteredProducts(){
  let list = products.filter(p => filters.cat === "All" || p.cat === filters.cat);
  if(filters.brand){
    list = list.filter(p => p.brand === filters.brand);
  }
  if(filters.search.trim()){
    const q = filters.search.trim().toLowerCase();
    list = list.filter(p =>
      p.name.toLowerCase().includes(q) ||
      p.cat.toLowerCase().includes(q) ||
      (p.brand && p.brand.toLowerCase().includes(q))
    );
  }
  if(filters.sort === "price-low") list = [...list].sort((a,b) => a.price - b.price);
  else if(filters.sort === "price-high") list = [...list].sort((a,b) => b.price - a.price);
  else if(filters.sort === "discount") list = [...list].sort((a,b) => discountPct(b) - discountPct(a));
  return list;
}

function renderProducts(){
  const grid = document.getElementById('productGrid');
  const list = getFilteredProducts();
  document.getElementById('resultCount').textContent = `${list.length} piece${list.length !== 1 ? 's' : ''}`;

  if(list.length === 0){
    grid.innerHTML = `<div class="no-results">No pieces match your search just yet. Try a different keyword or filter.</div>`;
    return;
  }

  grid.innerHTML = list.map((p, i) => {
    const disc = discountPct(p);
    const inWish = wishlist.includes(p.id);
    const best = isBestseller(p);
    const isNew = p.id >= 23;
    return `
    <div class="product-card reveal" style="--i:${i}">
      <div class="product-swatch" data-qv="${p.id}">
        <img class="product-photo" src="${photoUrl(p.photoId, 600)}" alt="${p.name}" loading="lazy" width="600" height="800"
          onerror="this.onerror=null;this.src='https://picsum.photos/seed/p${p.id}/600/800';">
        <span class="tag-row">
          ${p.brand ? `<span class="product-tag best-tag">${p.brand}</span>` : ''}
          ${!p.brand && isNew ? `<span class="product-tag">New Arrivals</span>` : ''}
          ${!p.brand && best ? `<span class="product-tag best-tag">Most Loved</span>` : ''}
          ${disc >= 20 ? `<span class="product-tag" style="background:var(--maroon);color:#fff;">Sale</span>` : ''}
        </span>
        <button type="button" class="wish-btn ${inWish ? 'active' : ''}" data-wish="${p.id}" aria-label="${inWish ? 'Remove from wishlist' : 'Add to wishlist'}">
          ${heartIcon()}
        </button>
        <span class="qv-trigger">Quick View</span>
      </div>
      <div class="product-info">
        ${p.brand ? `<span class="brand-badge">${p.brand}</span>` : `<span class="cat-label">${p.cat}</span>`}
        <h4>${p.name}</h4>
        <span class="rating-line"><span class="stars-sm">★</span> ${p.rating} (${p.reviews})${best && p.loved ? ` <span class="loved-line">· ${formatCount(p.loved)} loved this</span>` : ''}</span>
        ${p.stock ? `<span class="stock-line">Only ${p.stock} left in stock</span>` : ''}
        ${sizeRowHTML(p)}
        <div class="price-row">
          <span class="price">₹${p.price.toLocaleString('en-IN')}${p.old ? `<span class="old">₹${p.old.toLocaleString('en-IN')}</span>` : ''}${disc ? `<span class="discount-chip">${disc}% off</span>` : ''}</span>
          <button class="add-btn" data-id="${p.id}">Add to Bag</button>
        </div>
      </div>
    </div>`;
  }).join('');

  observeReveals();
}

document.getElementById('productGrid').addEventListener('click', e => {
  const addBtn = e.target.closest('.add-btn');
  const wishBtn = e.target.closest('.wish-btn');
  const sizeChip = e.target.closest('.size-chip:not(.free)');
  const swatch = e.target.closest('.product-swatch');

  if(addBtn){ addToCart(Number(addBtn.dataset.id)); return; }
  if(wishBtn){ toggleWishlist(Number(wishBtn.dataset.wish)); return; }
  if(sizeChip){
    selectedSizes[Number(sizeChip.dataset.pid)] = sizeChip.dataset.size;
    renderProducts();
    return;
  }
  if(swatch){ openQuickView(Number(swatch.dataset.qv)); return; }
});

document.getElementById('filterPills').addEventListener('click', e => {
  const pill = e.target.closest('.filter-pill');
  if(!pill) return;
  filters.cat = pill.dataset.cat;
  filters.brand = "";
  syncFilterPillsUI();
  renderProducts();
});
function syncFilterPillsUI(){
  document.querySelectorAll('.filter-pill').forEach(p => p.classList.toggle('active', p.dataset.cat === filters.cat));
}
document.getElementById('sortSelect').addEventListener('change', e => {
  filters.sort = e.target.value;
  renderProducts();
});

function filterAndScroll(cat, brand){
  filters.cat = cat || "All";
  filters.brand = brand || "";
  filters.search = "";
  const si = document.getElementById('searchInput');
  if(si) si.value = "";
  syncFilterPillsUI();
  renderProducts();
  document.getElementById('products').scrollIntoView({behavior:'smooth'});
}
document.querySelectorAll('.cat-trigger').forEach(el => {
  el.addEventListener('click', e => {
    e.preventDefault();
    filterAndScroll(el.dataset.cat, el.dataset.brand || "");
    closeMobileNav();
  });
});

function addToCart(id){
  const product = products.find(p => p.id === id);
  const size = selectedSizes[id];
  if(!size){
    showToast('Please select a size first');
    return;
  }
  const key = id + '-' + size;
  const existing = cart.find(c => c.key === key);
  if(existing){ existing.qty++; } else { cart.push({...product, size, key, qty:1}); }
  renderCart();
  showToast(`${product.name} (${size}) added to bag`);
  bump('cartBtn');
}

let appliedPromoCode = '';

function promoAmount(subtotal, multiBuyDiscount){
  const base = Math.max(0, subtotal - multiBuyDiscount);
  if(appliedPromoCode === 'WELCOME500') return subtotal >= 1999 && currentUser && !(currentUser.orders || []).length ? Math.min(500, base) : 0;
  if(appliedPromoCode === 'COLLAB10'){
    const eligible = cart.filter(c => c.cat === 'Collaborations').reduce((sum,c) => sum + c.price * c.qty, 0);
    return eligible > 0 ? Math.round(eligible * 0.10) : 0;
  }
  if(appliedPromoCode === 'FESTIVE15'){
    const eligible = cart.filter(c => c.cat === 'Festive Edit' || c.name === 'Banarasi Silk Saree').reduce((sum,c) => sum + c.price * c.qty, 0);
    return eligible >= 2999 ? Math.round(eligible * 0.15) : 0;
  }
  return 0;
}

function applyPromoCode(){
  const field = document.getElementById('promoCodeInput');
  const message = document.getElementById('promoMessage');
  const code = (field?.value || '').trim().toUpperCase();
  const subtotal = cart.reduce((sum,c) => sum + c.price * c.qty, 0);
  const eligibleFestive = cart.filter(c => c.cat === 'Festive Edit' || c.name === 'Banarasi Silk Saree').reduce((sum,c) => sum + c.price * c.qty, 0);
  const eligibleCollab = cart.filter(c => c.cat === 'Collaborations').reduce((sum,c) => sum + c.price * c.qty, 0);
  let error = '';
  if(!['WELCOME500','FESTIVE15','COLLAB10'].includes(code)) error = 'Enter a valid promo code.';
  else if(code === 'WELCOME500' && !currentUser) error = 'Sign in to use your first-order code.';
  else if(code === 'WELCOME500' && (currentUser.orders || []).length > 0) error = 'This code is for your first order.';
  else if(code === 'WELCOME500' && subtotal < 1999) error = 'WELCOME500 needs a ₹1,999 minimum order.';
  else if(code === 'FESTIVE15' && eligibleFestive < 2999) error = 'FESTIVE15 needs ₹2,999 in eligible festive products.';
  else if(code === 'COLLAB10' && eligibleCollab === 0) error = 'Add a collaboration product to use COLLAB10.';
  if(error){ appliedPromoCode = ''; if(message) message.textContent = error; renderCart(); return; }
  appliedPromoCode = code;
  if(message) message.textContent = code + ' applied.';
  renderCart();
}
document.getElementById('applyPromoBtn').addEventListener('click', applyPromoCode);
document.getElementById('promoCodeInput').addEventListener('keydown', e => { if(e.key === 'Enter'){ e.preventDefault(); applyPromoCode(); } });

function computeCartTotals(){
  const qty = cart.reduce((s,c) => s + c.qty, 0);
  const subtotal = cart.reduce((s,c) => s + c.price * c.qty, 0);
  const multiBuyDiscount = qty >= 2 ? Math.round(subtotal * 0.10) : 0;
  const promoDiscount = promoAmount(subtotal, multiBuyDiscount);
  const total = subtotal - multiBuyDiscount - promoDiscount;
  return {qty, subtotal, multiBuyDiscount, promoDiscount, total};
}

function renderCart(){
  const wrap = document.getElementById('cartItems');
  const countEl = document.getElementById('cartCount');
  const totalEl = document.getElementById('cartTotal');
  const checkoutBtn = document.getElementById('checkoutBtn');

  const {qty: totalQty, subtotal, multiBuyDiscount, promoDiscount, total} = computeCartTotals();
  countEl.textContent = totalQty;

  if(cart.length === 0){
    wrap.innerHTML = `<div class="cart-empty">Your bag is empty.<br>Explore our kurtas &amp; co-ord sets.</div>`;
    checkoutBtn.disabled = true;
  } else {
    wrap.innerHTML = cart.map(c => `
      <div class="cart-item">
        <div class="thumb" style="background-image:url('${photoUrl(c.photoId, 120)}')"></div>
        <div class="info">
          <h5>${c.name}</h5>
          <div class="meta">${c.cat} · Size ${c.size} · ${money(c.price)}</div>
          <div class="qty-row">
            <button class="qty-btn" onclick="changeQty('${c.key}',-1)" aria-label="Decrease quantity">−</button>
            <span>${c.qty}</span>
            <button class="qty-btn" onclick="changeQty('${c.key}',1)" aria-label="Increase quantity">+</button>
            <span class="remove-item" onclick="removeItem('${c.key}')">Remove</span>
          </div>
        </div>
      </div>`).join('');
    checkoutBtn.disabled = false;
  }

  if(multiBuyDiscount + promoDiscount > 0){
    totalEl.innerHTML = `${money(total)} <span class="old" style="font-size:12.5px;">${money(subtotal)}</span>`;
  } else {
    totalEl.textContent = money(total);
  }
  renderMultiBuyNote(totalQty, multiBuyDiscount);
  renderShipProgress(total);
}

function renderMultiBuyNote(qty, discount){
  const el = document.getElementById('multiBuyNote');
  if(!el) return;
  if(discount > 0){
    el.innerHTML = `🎉 <strong>Multi-buy discount applied</strong> — you saved ${money(discount)} (10% off, 2+ items)`;
    el.style.display = 'block';
  } else if(qty === 1){
    el.innerHTML = `Add one more item to unlock an extra <strong>10% off</strong>`;
    el.style.display = 'block';
  } else {
    el.style.display = 'none';
  }
}

function renderShipProgress(total){
  const el = document.getElementById('shipProgress');
  const threshold = 999;
  if(cart.length === 0){ el.innerHTML = ''; return; }
  if(total >= threshold){
    el.innerHTML = `<p>🎉 <strong>You've unlocked free shipping!</strong></p><div class="ship-bar"><div class="ship-bar-fill" style="width:100%"></div></div>`;
  } else {
    const remain = threshold - total;
    const pct = Math.min(100, Math.round((total / threshold) * 100));
    el.innerHTML = `<p>Add <strong>${money(remain)}</strong> more for FREE shipping</p><div class="ship-bar"><div class="ship-bar-fill" style="width:${pct}%"></div></div>`;
  }
}

function changeQty(key, delta){
  const item = cart.find(c => c.key === key);
  if(!item || !item.dataset.goto) return;
  item.qty += delta;
  if(item.qty <= 0) cart = cart.filter(c => c.key !== key);
  renderCart();
}
function removeItem(key){
  cart = cart.filter(c => c.key !== key);
  renderCart();
}

const cartDrawer = document.getElementById('cartDrawer');
const wishlistDrawer = document.getElementById('wishlistDrawer');
const overlay = document.getElementById('overlay');

function openCartDrawer(){ closeWishlistDrawer(); cartDrawer.classList.add('open'); overlay.classList.add('show'); }
function closeCartDrawer(){ cartDrawer.classList.remove('open'); overlay.classList.remove('show'); }
function openWishlistDrawer(){ closeCartDrawer(); wishlistDrawer.classList.add('open'); overlay.classList.add('show'); }
function closeWishlistDrawer(){ wishlistDrawer.classList.remove('open'); overlay.classList.remove('show'); }

document.getElementById('cartBtn').addEventListener('click', openCartDrawer);
document.getElementById('closeCart').addEventListener('click', closeCartDrawer);
document.getElementById('wishlistBtn').addEventListener('click', openWishlistDrawer);
document.getElementById('closeWishlist').addEventListener('click', closeWishlistDrawer);

overlay.addEventListener('click', () => {
  closeCartDrawer(); closeWishlistDrawer(); closeModal(); closeQuickView();
});

function toggleWishlist(id){
  const product = products.find(p => p.id === id);
  const idx = wishlist.indexOf(id);
  if(idx > -1){
    wishlist.splice(idx, 1);
    showToast(`${product.name} removed from wishlist`);
  } else {
    wishlist.push(id);
    showToast(`${product.name} added to wishlist`);
    bump('wishlistBtn');
  }
  renderProducts();
  renderWishlist();
}

function renderWishlist(){
  document.getElementById('wishCount').textContent = wishlist.length;
  const wrap = document.getElementById('wishlistItems');
  if(wishlist.length === 0){
    wrap.innerHTML = `<div class="cart-empty">Your wishlist is empty.<br>Tap the heart on any piece to save it here.</div>`;
    return;
  }
  wrap.innerHTML = wishlist.map(id => {
    const p = products.find(pr => pr.id === id);
    return `
    <div class="cart-item">
      <div class="thumb" style="background-image:url('${photoUrl(p.photoId, 120)}')"></div>
      <div class="info">
        <h5>${p.name}</h5>
        <div class="meta">${p.cat} · ${money(p.price)}</div>
        <div class="qty-row">
          <span class="remove-item" style="margin-left:0;" onclick="moveToBag(${p.id})">Move to Bag</span>
          <span class="remove-item" onclick="toggleWishlist(${p.id})">Remove</span>
        </div>
      </div>
    </div>`;
  }).join('');
}

function moveToBag(id){
  addToCart(id);
  toggleWishlist(id);
}

function openQuickView(id){
  const p = products.find(pr => pr.id === id);
  const disc = discountPct(p);
  const best = isBestseller(p);
  const qvBox = document.getElementById('qvBox');
  qvBox.innerHTML = `
    <button class="close-btn" id="qvClose" aria-label="Close quick view">&times;</button>
    <div class="qv-grid">
      <div class="qv-visual"><img src="${photoUrl(p.photoId, 700)}" alt="${p.name}" style="width:100%;height:100%;object-fit:cover;" onerror="this.src='https://picsum.photos/seed/qv'+p.id+'/700/900'"></div>
      <div class="qv-info">
        <span class="tag-row" style="position:static; display:inline-flex; gap:8px; flex-wrap:wrap;">
          <span class="eyebrow cat-label">${p.brand || p.cat}</span>
          ${p.brand ? `<span class="product-tag best-tag">Collaboration</span>` : ''}
          ${!p.brand && best ? `<span class="product-tag best-tag">Bestseller</span>` : ''}
        </span>
        <h3>${p.name}</h3>
        <span class="rating-line"><span class="stars-sm">★</span> ${p.rating} (${p.reviews} reviews)${best ? ` <span class="loved-line">· 🔥 ${formatCount(p.loved)} loved this</span>` : ''}</span>
        ${p.stock ? `<span class="stock-line">Only ${p.stock} left in stock</span>` : ''}
        <p class="qv-desc">${p.desc}</p>
        <div class="qv-price">₹${p.price}${p.old ? `<span class="old">₹${p.old}</span>` : ''}${disc ? `<span class="discount-chip">${disc}% OFF</span>` : ''}</div>
        ${sizeRowHTML(p)}
        <button class="btn btn-primary" id="qvAddBtn" style="width:100%; justify-content:center;">Add to Bag</button>
      </div>
    </div>`;

  qvBox.querySelectorAll('.size-chip:not(.free)').forEach(chip => {
    chip.addEventListener('click', () => {
      selectedSizes[Number(chip.dataset.pid)] = chip.dataset.size;
      openQuickView(id);
    });
  });
  document.getElementById('qvAddBtn').addEventListener('click', () => addToCart(id));
  document.getElementById('qvClose').addEventListener('click', closeQuickView);

  document.getElementById('qvModal').classList.add('show');
  overlay.classList.add('show');
}
function closeQuickView(){
  document.getElementById('qvModal').classList.remove('show');
}

const modal = document.getElementById('checkoutModal');
const modalBox = document.getElementById('modalBox');

function openModal(){ modal.classList.add('show'); overlay.classList.add('show'); }
function closeModal(){ modal.classList.remove('show'); }

document.getElementById('checkoutBtn').addEventListener('click', () => {
  renderPaymentStep('upi');
  openModal();
});

function renderPaymentStep(method){
  const {qty, total, multiBuyDiscount, promoDiscount} = computeCartTotals();
  modalBox.innerHTML = `
    <h3>Checkout</h3>
    <p class="sub">Order total: ${money(total)} · ${qty} item(s)${multiBuyDiscount > 0 ? ` · 10% multi-buy discount applied` : ''}${promoDiscount > 0 ? ` · promo saved ${money(promoDiscount)}` : ''}</p>
    <div class="demo-note">This is a demo payment gateway for preview purposes — no real transaction will be processed.</div>

    <div class="pay-methods" id="payMethods">
      <div class="pay-method ${method === 'upi' ? 'active' : ''}" data-m="upi">UPI</div>
      <div class="pay-method ${method === 'card' ? 'active' : ''}" data-m="card">Card</div>
      <div class="pay-method ${method === 'cod' ? 'active' : ''}" data-m="cod">COD</div>
    </div>

    <form id="payForm">
      <div id="payFields"></div>
      <div class="form-group">
        <label>Delivery Address</label>
        <textarea rows="2" placeholder="House no, street, city, PIN code" required></textarea>
      </div>
      <button type="submit" class="btn btn-primary" style="width:100%; justify-content:center; margin-top:6px;">Pay ${money(total)}</button>
    </form>
  `;
  renderPayFields(method);

  modalBox.querySelectorAll('.pay-method').forEach(el => {
    el.addEventListener('click', () => renderPaymentStep(el.dataset.m));
  });

  document.getElementById('payForm').addEventListener('submit', e => {
    e.preventDefault();
    processPayment();
  });
}

function renderPayFields(method){
  const fieldsEl = document.getElementById('payFields');
  if(method === 'upi'){
    fieldsEl.innerHTML = `
      <div class="form-group">
        <label>UPI ID</label>
        <input type="text" placeholder="yourname@upi" required>
      </div>`;
  } else if(method === 'card'){
    fieldsEl.innerHTML = `
      <div class="form-group">
        <label>Card Number</label>
        <input type="text" maxlength="19" placeholder="1234 5678 9012 3456" required>
      </div>
      <div class="row-2">
        <div class="form-group">
          <label>Expiry</label>
          <input type="text" placeholder="MM/YY" required>
        </div>
        <div class="form-group">
          <label>CVV</label>
          <input type="password" maxlength="3" placeholder="•••" required>
        </div>
      </div>`;
  } else {
    fieldsEl.innerHTML = `<div class="demo-note" style="margin-bottom:14px;">Pay in cash when your order is delivered.</div>`;
  }
}

async function processPayment(){
  const addressEl = document.querySelector('#payForm textarea');
  const address = addressEl ? addressEl.value.trim() : '';
  const activePay = document.querySelector('.pay-method.active');
  const paymentMethod = activePay ? activePay.dataset.m : 'cod';
  const { qty, total, multiBuyDiscount, promoDiscount, subtotal } = (() => {
    const t = computeCartTotals();
    return { qty: t.qty, total: t.total, multiBuyDiscount: t.multiBuyDiscount || 0, promoDiscount: t.promoDiscount || 0, subtotal: t.subtotal || t.total };
  })();

  if (!address) {
    showToast('Please enter a delivery address');
    return;
  }

  const items = cart.map(c => ({
    id: c.id,
    name: c.name,
    price: c.price,
    qty: c.qty,
    size: c.size || null
  }));

  modalBox.innerHTML = `
    <div class="pay-success">
      <div class="check" style="opacity:0.5">…</div>
      <h3>Placing your order…</h3>
      <p class="sub">Connecting to order service</p>
    </div>`;

  /* XAMPP: set window.ORDER_API_BASE='http://localhost/bharat-darshan/api' */

  try {
    const res = await fetch(customerApiUrl('order'), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        address,
        paymentMethod,
        items,
        subtotal: subtotal || total,
        discount: (multiBuyDiscount || 0) + (promoDiscount || 0),
        total,
        customerName: currentUser ? currentUser.name : null,
        email: currentUser ? currentUser.email : null,
        phone: currentUser ? currentUser.phone : null
      })
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Order failed');
    if(currentUser){
      currentUser.orders = currentUser.orders || [];
      currentUser.orders.unshift({orderId:data.orderId,total:total,status:'placed',createdAt:new Date().toISOString()});
      localStorage.setItem('bd_user', JSON.stringify(currentUser));
    }

    cart = [];
    appliedPromoCode = '';
    renderCart();
    const promoMessage = document.getElementById('promoMessage');
    if(promoMessage) promoMessage.textContent = '';

    modalBox.innerHTML = `
      <div class="pay-success">
        <div class="check">✓</div>
        <h3>Payment Successful</h3>
        <p class="sub">Your order has been placed. Thank you for shopping with Bharat Darshan!</p>
        <p class="order-id">Order ID: ${data.orderId}</p>
        <p style="font-size:12.5px;color:var(--muted);margin-top:6px">AWB: ${data.trackingNumber || '—'} · Track your order anytime</p>
        <button class="btn btn-primary" style="margin-top:22px;" id="doneBtn">Continue Shopping</button>
        <button class="btn btn-ghost" style="margin-top:10px;width:100%;justify-content:center;" id="trackNowBtn">Track this order</button>
      </div>`;

    document.getElementById('doneBtn').addEventListener('click', () => {
      closeModal(); closeCartDrawer();
    });
    document.getElementById('trackNowBtn').addEventListener('click', () => {
      closeModal(); closeCartDrawer();
      document.getElementById('trackId').value = data.orderId;
      document.getElementById('order-tracking')?.scrollIntoView({ behavior: 'smooth' });
      trackOrderById(data.orderId);
    });
  } catch (err) {
    // Fallback: still show a local order id if API is down
    const fallbackId = 'BD-' + new Date().getFullYear() + '-' + Math.floor(10000 + Math.random() * 90000);
    modalBox.innerHTML = `
      <div class="pay-success">
        <div class="check">✓</div>
        <h3>Order recorded locally</h3>
        <p class="sub">Order service unreachable — saved offline. ${err.message || ''}</p>
        <p class="order-id">Order ID: ${fallbackId}</p>
        <button class="btn btn-primary" style="margin-top:22px;" id="doneBtn">Continue Shopping</button>
      </div>`;
    cart = [];
    renderCart();
    document.getElementById('doneBtn').addEventListener('click', () => {
      closeModal(); closeCartDrawer();
    });
  }
}

let reviews = [
  {name:"Ananya Rao", rating:5, text:"The chikankari kurta fit perfectly and the fabric feels premium. Delivery was quick too!", date:"2 weeks ago"},
  {name:"Meera Iyer", rating:4, text:"Loved the co-ord set, colours were exactly as shown. Would size up next time.", date:"3 weeks ago"},
  {name:"Simran Kaur", rating:5, text:"Bought a Banarasi saree for a wedding — got so many compliments. Truly authentic.", date:"1 month ago"},
];

const reviewList = document.getElementById('reviewList');
function renderReviews(){
  reviewList.innerHTML = reviews.map(r => `
    <div class="review-card reveal">
      <div class="review-top">
        <span class="review-name">${r.name}</span>
        <span class="stars">${'★'.repeat(r.rating)}${'☆'.repeat(5 - r.rating)}</span>
      </div>
      <p class="review-text">${r.text}</p>
      <div class="review-date">${r.date}</div>
    </div>`).join('');
  observeReveals();
}

function renderAggregateRating(){
  const el = document.getElementById('aggregateRating');
  if(!el) return;
  const totalReviews = products.reduce((s,p) => s + p.reviews, 0);
  const weighted = products.reduce((s,p) => s + p.rating * p.reviews, 0);
  const avg = (weighted / totalReviews).toFixed(1);
  el.innerHTML = `<span class="stars-sm">★</span> ${avg} average across ${totalReviews.toLocaleString('en-IN')} verified reviews`;
}

let selectedRating = 0;
const starSelect = document.getElementById('starSelect');
starSelect.querySelectorAll('span').forEach(star => {
  star.addEventListener('click', () => {
    selectedRating = Number(star.dataset.val);
    starSelect.querySelectorAll('span').forEach(s => {
      s.classList.toggle('active', Number(s.dataset.val) <= selectedRating);
    });
  });
});

document.getElementById('feedbackForm').addEventListener('submit', e => {
  e.preventDefault();
  const name = document.getElementById('fbName').value.trim();
  const text = document.getElementById('fbText').value.trim();
  if(!name || !text || selectedRating === 0){
    showToast('Please add a rating before submitting');
    return;
  }
  reviews.unshift({name, rating:selectedRating, text, date:"Just now"});
  renderReviews();
  document.getElementById('feedbackForm').reset();
  starSelect.querySelectorAll('span').forEach(s => s.classList.remove('active'));
  selectedRating = 0;
  const msg = document.getElementById('fbMsg');
  msg.style.display = 'block';
  setTimeout(() => msg.style.display = 'none', 3000);
});

const searchPanel = document.getElementById('searchPanel');
const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const searchResults = document.getElementById('searchResults');

function openSearch(){
  searchPanel.classList.add('open');
  searchBtn.setAttribute('aria-expanded', 'true');
  setTimeout(() => searchInput.focus(), 250);
}
function closeSearch(){
  searchPanel.classList.remove('open');
  searchBtn.setAttribute('aria-expanded', 'false');
}
searchBtn.addEventListener('click', () => {
  searchPanel.classList.contains('open') ? closeSearch() : openSearch();
});
document.getElementById('searchClose').addEventListener('click', () => {
  searchInput.value = '';
  closeSearch();
});

searchInput.addEventListener('input', () => {
  const q = searchInput.value.trim().toLowerCase();
  if(!q){
    searchResults.innerHTML = `<p class="search-hint">Try "kurta", "saree" or "festive"</p>`;
    return;
  }
  const matches = products.filter(p => p.name.toLowerCase().includes(q) || p.cat.toLowerCase().includes(q) || (p.brand && p.brand.toLowerCase().includes(q)));
  if(matches.length === 0){
    searchResults.innerHTML = `<p class="search-empty">No pieces found for "${searchInput.value}"</p>`;
    return;
  }
  const pages = [{label:"Shop all collections",terms:"shop collection products clothing",url:"shop.html"},{label:"Gallery and image collection",terms:"gallery photos images slider",url:"gallery.html"},{label:"Our story and craft traditions",terms:"story about artisan craft india",url:"about.html"},{label:"Contact and customer support",terms:"contact help support service",url:"contact.html"}].filter(page => (page.label+" "+page.terms).toLowerCase().includes(q));
  searchResults.innerHTML = pages.map(page => `<a class="search-result-item" href="${page.url}"><div class="sr-info"><h6>${page.label}</h6><span>Page · Bharat Darshan</span></div></a>`).join("") + matches.slice(0, 6).map(p => `
    <div class="search-result-item" data-goto="${p.id}">
      <div class="sr-swatch" style="background-image:url('${photoUrl(p.photoId, 120)}')"></div>
      <div class="sr-info"><h6>${p.name}</h6><span>${p.brand || p.cat} · ₹${p.price.toLocaleString('en-IN')}</span></div>
    </div>`).join('');
});

searchInput.addEventListener('keydown', e => {
  if(e.key === 'Enter'){
    e.preventDefault();
    filters.search = searchInput.value;
    filters.cat = 'All';
    syncFilterPillsUI();
    renderProducts();
    closeSearch();
    document.getElementById('products').scrollIntoView({behavior:'smooth'});
  }
});

searchResults.addEventListener('click', e => {
  const item = e.target.closest('.search-result-item');
  if(!item) return;
  closeSearch();
  openQuickView(Number(item.dataset.goto));
});

const mobileNav = document.getElementById('mobileNav');
const burgerBtn = document.getElementById('burgerBtn');
burgerBtn.addEventListener('click', () => {
  const isOpen = mobileNav.classList.toggle('open');
  burgerBtn.setAttribute('aria-expanded', String(isOpen));
});
document.querySelectorAll('.mobile-nav-inner a:not(.cat-trigger)').forEach(a => {
  a.addEventListener('click', closeMobileNav);
});
function closeMobileNav(){
  mobileNav.classList.remove('open');
  burgerBtn.setAttribute('aria-expanded', 'false');
}

document.getElementById('newsletterForm').addEventListener('submit', e => {
  e.preventDefault();
  const email = document.getElementById('newsletterEmail').value.trim();
  if(!email) return;
  showToast('Welcome to the Darshan Circle! Check your inbox 🎁');
  e.target.reset();
});

const announceMsgs = document.querySelectorAll('.announce-msg');
let announceIdx = 0;
if(announceMsgs.length > 1){
  setInterval(() => {
    announceMsgs[announceIdx].classList.remove('active');
    announceIdx = (announceIdx + 1) % announceMsgs.length;
    announceMsgs[announceIdx].classList.add('active');
  }, 3500);
}
document.getElementById('announceClose').addEventListener('click', () => {
  document.getElementById('announceBar').classList.add('hidden');
});

const backTop = document.getElementById('backTop');
window.addEventListener('scroll', () => {
  backTop.classList.toggle('show', window.scrollY > 500);
});
backTop.addEventListener('click', () => window.scrollTo({top:0, behavior:'smooth'}));

document.addEventListener('keydown', e => {
  if(e.key === 'Escape'){
    closeCartDrawer(); closeWishlistDrawer(); closeModal(); closeQuickView();
    closeSearch(); closeMobileNav(); closeAuthModal();
  }
});

/* ============ AUTH / LOGIN ============ */
let currentUser = null;

/* ===== Customer DB API (path-safe for XAMPP) ===== */
function customerApiUrl(action, extraQuery) {
  var path = window.location.pathname || '/';
  if (/\.[a-zA-Z0-9]+$/.test(path)) {
    path = path.substring(0, path.lastIndexOf('/') + 1);
  }
  if (path.slice(-1) !== '/') path += '/';
  var q = 'action=' + encodeURIComponent(action);
  if (extraQuery) q += '&' + extraQuery;
  return window.location.origin + path + 'save-customer.php?' + q;
}

try {
  const saved = localStorage.getItem('bd_user');
  if(saved) currentUser = JSON.parse(saved);
} catch(e){}

const authModal = document.getElementById('authModal');
function openAuthModal(){
  authModal.classList.add('show');
  overlay.classList.add('show');
}
function closeAuthModal(){
  authModal.classList.remove('show');
}

document.getElementById('loginBtn').addEventListener('click', openAuthModal);
document.getElementById('authClose').addEventListener('click', closeAuthModal);

document.querySelectorAll('.auth-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.auth-tab').forEach(t => t.classList.remove('active'));
    document.querySelectorAll('.auth-panel').forEach(p => p.classList.remove('active'));
    tab.classList.add('active');
    document.getElementById(tab.dataset.auth === 'login' ? 'loginPanel' : 'signupPanel').classList.add('active');
  });
});


async function loadMyOrders() {
  if (!currentUser || !currentUser.email) return;
  try {
    var res = await fetch(customerApiUrl('orders', 'email=' + encodeURIComponent(currentUser.email)));
    if (!res.ok) return;
    var data = await res.json();
    currentUser.orders = data.orders || [];
    localStorage.setItem('bd_user', JSON.stringify(currentUser));
    if (typeof renderAccountPanel === 'function') renderAccountPanel();
  } catch (e) {}
}

function renderAccountPanel() {
  let panel = document.getElementById('accountPanel');
  if (!currentUser) {
    if (panel) panel.remove();
    return;
  }
  if (!panel) {
    panel = document.createElement('div');
    panel.id = 'accountPanel';
    panel.setAttribute('role', 'region');
    panel.setAttribute('aria-label', 'My account');
    panel.style.cssText = 'position:fixed;top:72px;right:16px;width:min(360px,92vw);max-height:70vh;overflow:auto;z-index:95;background:#fff;border:1px solid rgba(122,31,53,0.14);border-radius:14px;box-shadow:0 18px 40px rgba(42,24,16,0.14);padding:18px;display:none;';
    document.body.appendChild(panel);
  }
  const orders = currentUser.orders || [];
  const favs = currentUser.favorites || [];
  let ordersHtml = orders.length ? orders.map(o => {
    const items = (o.items || []).map(i => i.name + (i.qty ? ' ×' + i.qty : '')).join(', ');
    return `<div style="padding:10px 0;border-bottom:1px solid rgba(122,31,53,0.1);font-size:12.5px;">
      <div style="display:flex;justify-content:space-between;gap:8px;font-weight:600;color:#4E1020;">
        <span>${o.orderId || ''}</span><span>₹${Number(o.total||0).toLocaleString('en-IN')}</span>
      </div>
      <div style="color:#5A4034;margin-top:4px;">${items || 'Items'}</div>
      <div style="color:#9A7A63;margin-top:2px;text-transform:capitalize;">${o.status || ''} · ${o.createdAt ? String(o.createdAt).slice(0,10) : ''}</div>
      <button type="button" data-reorder='${JSON.stringify(o.items||[]).replace(/'/g,"&#39;")}' class="reorder-btn" style="margin-top:6px;font-size:11px;font-weight:600;color:#7A1F35;text-decoration:underline;">Buy again</button>
    </div>`;
  }).join('') : '<p style="font-size:13px;color:#9A7A63;">No previous orders yet. Your purchases will appear here.</p>';

  const favHtml = favs.length
    ? `<p style="font-size:12px;color:#5A4034;margin:8px 0 4px;"><strong>Your favourites</strong></p>
       <p style="font-size:12.5px;color:#7A1F35;">${favs.join(' · ')}</p>`
    : '';

  panel.innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
      <div>
        <div style="font-family:Cormorant Garamond,serif;font-size:20px;color:#4E1020;">${currentUser.name}</div>
        <div style="font-size:12px;color:#9A7A63;">${currentUser.email}</div>
      </div>
      <button type="button" id="closeAccountPanel" style="font-size:20px;line-height:1;color:#9A7A63;">×</button>
    </div>
    ${favHtml}
    <p style="font-size:12px;letter-spacing:1px;text-transform:uppercase;color:#C9932C;font-weight:600;margin:12px 0 4px;">Previous orders</p>
    ${ordersHtml}
  `;
  panel.style.display = 'block';
  document.getElementById('closeAccountPanel')?.addEventListener('click', () => { panel.style.display = 'none'; });
  panel.querySelectorAll('.reorder-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      try {
        const items = JSON.parse(btn.getAttribute('data-reorder') || '[]');
        items.forEach(it => {
          const id = it.id;
          const found = typeof PRODUCTS !== 'undefined' ? PRODUCTS.find(p => p.id === id || p.name === it.name) : null;
          if (found && typeof addToCart === 'function') addToCart(found.id, it.size || null);
          else if (typeof cart !== 'undefined') {
            cart.push({ id: it.id || it.name, name: it.name, price: it.price || 0, qty: it.qty || 1, size: it.size || null });
            if (typeof saveCart === 'function') saveCart();
            if (typeof renderCart === 'function') renderCart();
          }
        });
        showToast('Previous items added to cart');
      } catch (err) { showToast('Could not reorder'); }
    });
  });
}


function updateAuthUI(){
  const loginBtn = document.getElementById('loginBtn');
  const authUser = document.getElementById('authUser');
  if(currentUser){
    loginBtn.style.display = 'none';
    authUser.classList.add('show');
    document.getElementById('userName').textContent = currentUser.name.split(' ')[0];
    document.getElementById('userAvatar').textContent = currentUser.name.charAt(0).toUpperCase();
    authUser.onclick = function(){ loadMyOrders(); renderAccountPanel(); };
  } else {
    loginBtn.style.display = '';
    authUser.classList.remove('show');
  }
}

document.getElementById('loginForm').addEventListener('submit', async function (e) {
  e.preventDefault();
  var email = document.getElementById('loginEmail').value.trim();
  var password = document.getElementById('loginPass').value;
  var btn = e.target.querySelector('button[type="submit"]');
  var prev = btn ? btn.textContent : '';
  if (btn) { btn.disabled = true; btn.textContent = 'Signing in…'; }
  try {
    var res = await fetch(customerApiUrl('login'), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: email, password: password })
    });
    var data = {};
    try { data = await res.json(); } catch (x) {}
    if (!res.ok || data.success === false) {
      throw new Error(data.error || data.hint || ('Login failed: HTTP ' + res.status));
    }
    currentUser = data.customer;
    currentUser.orders = data.orders || [];
    localStorage.setItem('bd_user', JSON.stringify(currentUser));
    updateAuthUI();
    closeAuthModal();
    showToast('Welcome, ' + String(currentUser.name || '').split(' ')[0] + '!');
    if (typeof renderAccountPanel === 'function') renderAccountPanel();
  } catch (err) {
    console.error('LOGIN', err);
    showToast(String(err.message || err));
  }
  if (btn) { btn.disabled = false; btn.textContent = prev; }
});

document.getElementById('signupForm').addEventListener('submit', async function (e) {
  e.preventDefault();
  var name = document.getElementById('signupName').value.trim();
  var email = document.getElementById('signupEmail').value.trim();
  var password = document.getElementById('signupPass').value;
  var phone = document.getElementById('signupPhone')?.value.trim() || '';
  if (!e.target.reportValidity()) return;
  if (!name || !email || !/^[6-9][0-9]{9}$/.test(phone) || !/(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}/.test(password)) {
    showToast('Enter a valid name, email, mobile number and strong password');
    return;
  }
  var btn = e.target.querySelector('button[type="submit"]');
  var prev = btn ? btn.textContent : '';
  if (btn) { btn.disabled = true; btn.textContent = 'Saving…'; }
  try {
    var res = await fetch(customerApiUrl('register'), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: name, email: email, phone: phone, password: password })
    });
    var data = {};
    try { data = await res.json(); } catch (x) {}
    if (!res.ok || data.success === false) {
      throw new Error(data.error || data.hint || ('Save failed: HTTP ' + res.status));
    }
    if (!data.customer) throw new Error('Server did not return customer');
    currentUser = data.customer;
    currentUser.orders = [];
    localStorage.setItem('bd_user', JSON.stringify(currentUser));
    updateAuthUI();
    closeAuthModal();
    showToast('Welcome, ' + String(currentUser.name || '').split(' ')[0] + '!');
    if (typeof renderAccountPanel === 'function') renderAccountPanel();
  } catch (err) {
    console.error('SIGNUP', err);
    showToast(String(err.message || err));
  }
  if (btn) { btn.disabled = false; btn.textContent = prev; }
});

document.getElementById('logoutBtn').addEventListener('click', e => {
  e.stopPropagation();
  currentUser = null;
  localStorage.removeItem('bd_user');
  updateAuthUI();
  const panel = document.getElementById('accountPanel');
  if (panel) panel.remove();
  showToast('Signed out');
});

/* overlay also closes auth */
overlay.addEventListener('click', () => closeAuthModal());

/* ============ OFFERS: COPY CODE ============ */
document.querySelectorAll('.copy-code-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const code = btn.dataset.code;
    if(navigator.clipboard){
      navigator.clipboard.writeText(code).then(() => showToast('Code ' + code + ' copied!'));
    } else {
      showToast('Code: ' + code);
    }
  });
});

/* ===== CMS-ready content layer (edit copy without touching markup) ===== */
window.BD_CMS = window.BD_CMS || {
  siteName: "Bharat Darshan",
  tagline: "Ethnic Wear, Woven for You",
  phone: "+919714943745",
  phoneDisplay: "+91 97149 43745",
  email: "info@bharatdarshan.com",
  freeShippingMin: 999,
  currency: "INR",
  locale: "en-IN",
  seo: {
    title: "Bharat Darshan — Ethnic Wear for Men & Women",
    description: "Authentic kurtas, sarees and collaborations. Free shipping over ₹999."
  },
  cta: {
    primary: "Shop New Arrivals",
    secondary: "Brand Collaborations",
  }
};

/* Sticky CTA: show after scroll (INP-friendly passive listener) */
(function(){
  var sticky = document.getElementById('ctaSticky');
  if (!sticky) return;
  var ticking = false;
  function onScroll(){
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function(){
      var y = window.scrollY || document.documentElement.scrollTop;
      if (y > 420) sticky.classList.add('show');
      else sticky.classList.remove('show');
      ticking = false;
    });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
})();

/* ============ ORDER TRACKING (real API) ============ */

async function trackOrderById(id) {
  const result = document.getElementById('trackResult');
  const titleEl = document.getElementById('trackStatusTitle');
  const subEl = document.getElementById('trackStatusSub');
  const stepsEl = document.getElementById('trackSteps');
  if (!result || !titleEl) return;
  titleEl.textContent = 'Looking up ' + id + '…';
  if (subEl) subEl.textContent = '';
  if (stepsEl) stepsEl.innerHTML = '';
  result.classList.add('show');
  const flow = [
    { key: 'placed', title: 'Order placed', sub: 'We received your order' },
    { key: 'confirmed', title: 'Confirmed', sub: 'Payment verified & packing started' },
    { key: 'shipped', title: 'Shipped', sub: 'Handed to courier partner' },
    { key: 'out_for_delivery', title: 'Out for delivery', sub: 'Arriving today in your city' },
    { key: 'delivered', title: 'Delivered', sub: 'Enjoy your weave' }
  ];
  try {
    var path = window.location.pathname || '/';
    if (/\.[a-zA-Z0-9]+$/.test(path)) path = path.substring(0, path.lastIndexOf('/') + 1);
    if (path.slice(-1) !== '/') path += '/';
    var url = window.location.origin + path + 'save-customer.php?action=track&id=' + encodeURIComponent(id);
    const res = await fetch(url);
    const data = await res.json().catch(function(){ return {}; });
    if (!res.ok || data.success === false) {
      titleEl.textContent = 'Order not found';
      if (subEl) subEl.textContent = data.error || data.message || 'Check the ID from your confirmation.';
      if (stepsEl) stepsEl.innerHTML = '';
      showToast(data.error || 'Order not found');
      return;
    }
    titleEl.textContent = 'Order ' + (data.orderId || id) + (data.trackingNumber ? ' · AWB ' + data.trackingNumber : '');
    if (subEl) subEl.textContent = data.summary || data.status || '';
    var status = data.status || 'placed';
    var keys = flow.map(function(f){ return f.key; });
    var idx = keys.indexOf(status);
    if (idx < 0) idx = 0;
    if (stepsEl) {
      stepsEl.innerHTML = flow.map(function(s, i) {
        var state = i < idx ? 'done' : (i === idx ? 'active' : 'pending');
        return '<div class="track-step ' + state + '"><strong>' + s.title + '</strong><span>' + s.sub + '</span></div>';
      }).join('');
    }
  } catch (err) {
    titleEl.textContent = 'Could not reach server';
    if (subEl) subEl.textContent = String(err.message || err);
    showToast('Tracking is unavailable right now. Please try again later.');
  }
}

document.getElementById('trackForm').addEventListener('submit', e => {
  e.preventDefault();
  const id = document.getElementById('trackId').value.trim().toUpperCase();
  if (!id) return;
  trackOrderById(id);
});

try {
  updateAuthUI();
  renderProducts();
  renderCart();
  renderWishlist();
  renderReviews();
  renderAggregateRating();
  observeReveals();
} catch (err) {
  console.error('Init error:', err);
}


const menuToggle=document.getElementById('menuToggle'),primaryNav=document.getElementById('primaryNav');menuToggle?.addEventListener('click',()=>{const o=primaryNav.classList.toggle('open');menuToggle.setAttribute('aria-expanded',String(o))});primaryNav?.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>primaryNav.classList.remove('open')));
const themeToggle=document.getElementById('themeToggle');try{if(localStorage.getItem('bd_theme')==='dark')document.body.classList.add('dark-mode')}catch(e){}function syncTheme(){const d=document.body.classList.contains('dark-mode');if(themeToggle){themeToggle.textContent=d?'☀':'☾';themeToggle.setAttribute('aria-label',d?'Switch to light mode':'Switch to dark mode')}}syncTheme();themeToggle?.addEventListener('click',()=>{document.body.classList.toggle('dark-mode');try{localStorage.setItem('bd_theme',document.body.classList.contains('dark-mode')?'dark':'light')}catch(e){}syncTheme()});
const heroPhoto=document.querySelector('.hero-photo');if(heroPhoto){const slides=[{src:heroPhoto.src,alt:heroPhoto.alt},{src:'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=900&q=80',alt:'Traditional saree collection'},{src:'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&w=900&q=80',alt:'Indian menswear'}];let n=0;const c=document.createElement('div');c.className='hero-slider-controls';c.innerHTML='<button aria-label="Previous slide">‹</button><span aria-live="polite">1 / 3</span><button aria-label="Next slide">›</button>';heroPhoto.parentElement.appendChild(c);function go(i){n=(i+slides.length)%slides.length;heroPhoto.src=slides[n].src;heroPhoto.alt=slides[n].alt;c.querySelector('span').textContent=(n+1)+' / '+slides.length}c.querySelectorAll('button')[0].onclick=()=>go(n-1);c.querySelectorAll('button')[1].onclick=()=>go(n+1);setInterval(()=>go(n+1),6000)}
const lb=document.createElement('div');lb.className='gallery-lightbox';lb.setAttribute('role','dialog');lb.setAttribute('aria-modal','true');lb.innerHTML='<button aria-label="Close image">×</button><figure><img alt=""><figcaption></figcaption></figure>';document.body.appendChild(lb);function closeLb(){lb.classList.remove('open')}lb.querySelector('button').onclick=closeLb;lb.addEventListener('click',e=>{if(e.target===lb)closeLb()});document.addEventListener('keydown',e=>{if(e.key==='Escape')closeLb()});document.querySelectorAll('.hero-photo,.story-photo,.cat-card img,.brand-photo').forEach(img=>{img.style.cursor='zoom-in';img.addEventListener('click',()=>{lb.querySelector('img').src=img.src;lb.querySelector('img').alt=img.alt;lb.querySelector('figcaption').textContent=img.alt;lb.classList.add('open')})});