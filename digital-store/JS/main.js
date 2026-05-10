// ===== PRODUCT RENDERING =====
let activeCategory = 'all';
let searchQuery = '';

function getSalePercent(price, oldPrice) {
  return Math.round((1 - price / oldPrice) * 100);
}

function renderProducts(list) {
  const grid = document.getElementById('productsGrid');
  if (!grid) return;

  if (list.length === 0) {
    grid.innerHTML = `<div style="grid-column:1/-1;text-align:center;padding:80px;color:var(--text-muted)">
      <i class="fa-solid fa-search" style="font-size:40px;opacity:.3;display:block;margin-bottom:12px"></i>
      No products found
    </div>`;
    return;
  }

  grid.innerHTML = list.map(p => `
    <div class="product-card">
      <div class="card-img">
        <img src="${p.img}" alt="${p.name}" onerror="this.style.opacity='.3'">
      </div>
      <div class="card-body">
        <span class="card-category">${p.category}</span>
        <p class="card-name">${p.name}</p>
        <div class="card-pricing">
          <span class="card-price">$${p.price}</span>
          ${p.oldPrice ? `<span class="card-old-price">$${p.oldPrice}</span><span class="sale-badge">-${getSalePercent(p.price, p.oldPrice)}%</span>` : ''}
        </div>
      </div>
      <div class="card-actions">
        <button class="btn-add-cart" id="btn-${p.id}" onclick="addToCart(${p.id})">
          <i class="fa-solid fa-cart-plus"></i> Add to Cart
        </button>
      </div>
    </div>
  `).join('');
}

function addToCart(id) {
  Cart.add(id);
  const btn = document.getElementById(`btn-${id}`);
  if (btn) {
    btn.classList.add('added');
    btn.innerHTML = '<i class="fa-solid fa-check"></i> Added!';
    setTimeout(() => {
      btn.classList.remove('added');
      btn.innerHTML = '<i class="fa-solid fa-cart-plus"></i> Add to Cart';
    }, 1500);
  }
}

function filterAndRender() {
  let filtered = products;
  if (activeCategory !== 'all') filtered = filtered.filter(p => p.category === activeCategory);
  if (searchQuery) filtered = filtered.filter(p => p.name.toLowerCase().includes(searchQuery.toLowerCase()));
  renderProducts(filtered);
}

// Category pills
document.querySelectorAll('.pill').forEach(pill => {
  pill.addEventListener('click', () => {
    document.querySelectorAll('.pill').forEach(p => p.classList.remove('active'));
    pill.classList.add('active');
    activeCategory = pill.dataset.cat;
    filterAndRender();
  });
});

// Search
const searchInput = document.getElementById('searchInput');
if (searchInput) {
  searchInput.addEventListener('input', e => {
    searchQuery = e.target.value;
    filterAndRender();
  });
}

// Category filter in header search
const filterCategory = document.getElementById('filterCategory');
if (filterCategory) {
  filterCategory.addEventListener('change', e => {
    activeCategory = e.target.value;
    document.querySelectorAll('.pill').forEach(p => {
      p.classList.toggle('active', p.dataset.cat === activeCategory);
    });
    filterAndRender();
  });
}

// Initial render
filterAndRender();
