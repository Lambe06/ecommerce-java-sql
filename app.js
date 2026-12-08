
const products = [
  { id: 1, name: "Wireless Headphones", price: 79.99, description: "Comfortable over-ear headphones." },
  { id: 2, name: "Mechanical Keyboard", price: 64.50, description: "Compact keyboard with tactile keys." },
  { id: 3, name: "USB-C Hub", price: 29.00, description: "Multi-port adapter for laptop and desk." }
];

let cart = [];

const productListEl = document.getElementById("product-list");
const cartItemsEl = document.getElementById("cart-items");
const cartCountEl = document.getElementById("cart-count");
const cartTotalEl = document.getElementById("cart-total");
const checkoutBtn = document.getElementById("checkout-button");
const checkoutMsgEl = document.getElementById("checkout-message");

function renderProducts() {
  productListEl.innerHTML = "";

  products.forEach((product) => {
    const card = document.createElement("article");
    card.className = "card";
    card.innerHTML = `
      <h3>${product.name}</h3>
      <p>${product.description}</p>
      <p class="price">$${product.price.toFixed(2)}</p>
      <button type="button" class="primary-btn" onclick="addToCart(${product.id})">
        Add to Cart
      </button>
    `;
    productListEl.appendChild(card);
  });
}

function addToCart(productId) {
  const product = products.find((item) => item.id === productId);
  if (!product) return;

  const existingItem = cart.find((item) => item.id === productId);
  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push({ ...product, quantity: 1 });
  }

  checkoutMsgEl.textContent = "";
  renderCart();
}

function removeFromCart(productId) {
  cart = cart.filter((item) => item.id !== productId);
  renderCart();
}

function renderCart() {
  cartItemsEl.innerHTML = "";

  let totalCount = 0;
  let totalPrice = 0;

  cart.forEach((item) => {
    totalCount += item.quantity;
    totalPrice += item.price * item.quantity;

    const li = document.createElement("li");
    li.className = "cart-item";
    li.innerHTML = `
      <span>${item.name} x${item.quantity} - $${(item.price * item.quantity).toFixed(2)}</span>
      <button type="button" class="remove-btn" onclick="removeFromCart(${item.id})">X</button>
    `;
    cartItemsEl.appendChild(li);
  });

  cartCountEl.textContent = totalCount;
  cartTotalEl.textContent = totalPrice.toFixed(2);
}

checkoutBtn.addEventListener("click", () => {
  if (cart.length === 0) {
    checkoutMsgEl.textContent = "Your cart is empty.";
    return;
  }

  cart = [];
  renderCart();
  checkoutMsgEl.textContent = "Order placed! (Demo checkout)";
});

renderProducts();
renderCart();