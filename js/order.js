const menuListDiv = document.getElementById("menu-list");
const cartItemsDiv = document.getElementById("cart-items");
const cartTotalDiv = document.getElementById("cart-total");
const orderForm   = document.getElementById("order-form");
const msg         = document.getElementById("message");

let cart = []; // each item: { menuItemId, name, price, quantity }

window.addEventListener("DOMContentLoaded", loadMenu);

async function loadMenu() {
  try {
    const items = await apiGet("/menu");
    let html = "";
    for (const item of items) {
      html += `
        <div class="menu-card">
          <span class="category">${item.category || "Item"}</span>
          <h3>${item.name}</h3>
          <p>${item.description || ""}</p>
          <p class="price">$${item.price}</p>
          <button class="add-btn" onclick="addToCart(${item.id}, '${item.name.replace(/'/g, "\\'")}', ${item.price})">+ Add</button>
        </div>
      `;
    }
    menuListDiv.innerHTML = html;
  } catch (error) {
    menuListDiv.innerHTML = `<p class="message error">Could not load menu.</p>`;
  }
}

function addToCart(id, name, price) {
  // If already in cart, increase quantity
  const existing = cart.find(c => c.menuItemId === id);
  if (existing) {
    existing.quantity++;
  } else {
    cart.push({ menuItemId: id, name: name, price: price, quantity: 1 });
  }
  renderCart();
}

function removeFromCart(id) {
  cart = cart.filter(c => c.menuItemId !== id);
  renderCart();
}

function renderCart() {
  if (cart.length === 0) {
    cartItemsDiv.innerHTML = "<p>Cart is empty.</p>";
    cartTotalDiv.textContent = "Total: $0.00";
    return;
  }
  let html = "";
  let total = 0;
  for (const item of cart) {
    const lineTotal = item.price * item.quantity;
    total += lineTotal;
    html += `
      <div class="cart-item">
        <span>${item.name} x${item.quantity}</span>
        <span>
          $${lineTotal.toFixed(2)}
          <button onclick="removeFromCart(${item.menuItemId})" style="margin-left:8px;border:none;background:none;color:#b8341b;cursor:pointer;">✕</button>
        </span>
      </div>
    `;
  }
  cartItemsDiv.innerHTML = html;
  cartTotalDiv.textContent = "Total: $" + total.toFixed(2);
}

// Submit the order
orderForm.addEventListener("submit", async function (e) {
  e.preventDefault();

  if (cart.length === 0) {
    msg.innerHTML = `<div class="message error">Cart is empty.</div>`;
    return;
  }

  // Shape it for the backend Order + OrderItems
  const data = {
    customerName: document.getElementById("customerName").value,
    phone: document.getElementById("customerPhone").value,
    status: "PENDING",
    items: cart.map(c => ({
      menuItemId: c.menuItemId,
      name: c.name,
      price: c.price,
      quantity: c.quantity
    }))
  };

  try {
    await apiPost("/orders", data);
    msg.innerHTML = `<div class="message success">✅ Order placed! We'll call you soon.</div>`;
    cart = [];
    renderCart();
    orderForm.reset();
  } catch (error) {
    msg.innerHTML = `<div class="message error">❌ Could not place order.</div>`;
    console.error(error);
  }
});
