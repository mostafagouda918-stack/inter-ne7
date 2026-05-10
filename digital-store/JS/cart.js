// ===== CART MODULE =====
const Cart = {
  items: JSON.parse(localStorage.getItem('ds_cart') || '[]'),

  save() {
    localStorage.setItem('ds_cart', JSON.stringify(this.items));
    this.render();
    this.updateBadges();
  },

  add(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    const existing = this.items.find(i => i.id === productId);
    if (existing) {
      existing.qty++;
    } else {
      this.items.push({ ...product, qty: 1 });
    }
    this.save();
  },

  remove(productId) {
    this.items = this.items.filter(i => i.id !== productId);
    this.save();
  },

  updateQty(productId, delta) {
    const item = this.items.find(i => i.id === productId);
    if (!item) return;
    item.qty = Math.max(1, item.qty + delta);
    this.save();
  },

  total() {
    return this.items.reduce((sum, i) => sum + i.price * i.qty, 0);
  },

  count() {
    return this.items.reduce((sum, i) => sum + i.qty, 0);
  },

  render() {
    const container = document.getElementById('cartItems');
    if (!container) return;

    if (this.items.length === 0) {
      container.innerHTML = `<div class="cart-empty"><i class="fa-solid fa-cart-shopping"></i><p>Your cart is empty</p></div>`;
    } else {
      container.innerHTML = this.items.map(item => `
        <div class="cart-item">
          <img src="${item.img}" alt="${item.name}" onerror="this.style.opacity='.3'">
          <div class="cart-item-info">
            <p class="cart-item-name">${item.name}</p>
            <p class="cart-item-price">$${(item.price * item.qty).toFixed(2)}</p>
            <div class="qty-control">
              <button onclick="Cart.updateQty(${item.id}, -1)">−</button>
              <span>${item.qty}</span>
              <button onclick="Cart.updateQty(${item.id}, +1)">+</button>
            </div>
          </div>
          <button class="cart-item-remove" onclick="Cart.remove(${item.id})">
            <i class="fa-solid fa-trash-can"></i>
          </button>
        </div>
      `).join('');
    }

    const totalEl = document.getElementById('cartTotal');
    if (totalEl) totalEl.textContent = `$${this.total().toFixed(2)}`;
  },

  updateBadges() {
    const count = this.count();
    document.querySelectorAll('#cartCount, #headerCartCount').forEach(el => {
      el.textContent = count;
    });
  }
};

// Initialize
Cart.render();
Cart.updateBadges();

function toggleCart() {
  const drawer = document.getElementById('cartDrawer');
  const overlay = document.getElementById('cartOverlay');
  if (!drawer) return;
  drawer.classList.toggle('open');
  overlay.classList.toggle('open');
}
