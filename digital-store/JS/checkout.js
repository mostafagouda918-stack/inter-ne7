// ===== CHECKOUT PAGE =====

// Render order summary from cart
function renderCheckoutItems() {
  const container = document.getElementById('checkoutItems');
  const subtotalEl = document.getElementById('checkoutSubtotal');
  const totalEl = document.getElementById('checkoutTotal');

  if (!container) return;

  const items = Cart.items;
  const shipping = 20;

  if (items.length === 0) {
    container.innerHTML = `<p style="color:var(--text-muted);font-size:14px">Your cart is empty. <a href="index.html" style="color:var(--primary)">Go shopping →</a></p>`;
    return;
  }

  container.innerHTML = items.map(item => `
    <div class="checkout-item">
      <img src="${item.img}" alt="${item.name}" onerror="this.style.opacity='.3'">
      <div class="checkout-item-info">
        <h4>${item.name}</h4>
        <span>Qty: ${item.qty}</span>
      </div>
      <span class="checkout-item-price">$${(item.price * item.qty).toFixed(2)}</span>
    </div>
  `).join('');

  const subtotal = Cart.total();
  subtotalEl.textContent = `$${subtotal.toFixed(2)}`;
  totalEl.textContent = `$${(subtotal + shipping).toFixed(2)}`;
}

renderCheckoutItems();

// ===== BACKEND: Google Apps Script =====
// Replace this URL with your deployed Google Apps Script Web App URL
const BACKEND_URL = 'YOUR_GOOGLE_APPS_SCRIPT_URL_HERE';

document.getElementById('checkoutForm')?.addEventListener('submit', async function(e) {
  e.preventDefault();

  const btn = document.getElementById('placeOrderBtn');
  btn.disabled = true;
  btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Placing Order…';

  const formData = new FormData(this);
  const orderItems = Cart.items.map(i => `${i.name} x${i.qty}`).join(', ');

  // Build payload for Google Sheets
  const payload = new URLSearchParams({
    Date: new Date().toLocaleString(),
    firstName: formData.get('firstName'),
    lastName: formData.get('lastName'),
    email: formData.get('email'),
    phone: formData.get('phone'),
    address: formData.get('address'),
    city: formData.get('city'),
    postal: formData.get('postal'),
    payment: formData.get('payment'),
    items: orderItems,
    subtotal: Cart.total().toFixed(2),
    total: (Cart.total() + 20).toFixed(2)
  });

  try {
    if (BACKEND_URL !== 'YOUR_GOOGLE_APPS_SCRIPT_URL_HERE') {
      await fetch(BACKEND_URL, { method: 'POST', body: payload });
    }

    // Clear cart and show success
    localStorage.removeItem('ds_cart');
    document.getElementById('checkoutForm').style.display = 'none';
    document.getElementById('successMsg').style.display = 'block';

  } catch (err) {
    btn.disabled = false;
    btn.innerHTML = '<i class="fa-solid fa-check"></i> Place Order';
    alert('Something went wrong. Please try again.');
  }
});
