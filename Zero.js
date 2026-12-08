const products = [
  {
    id: 1,
    name: "Zero Bags",
    price: 100.0,
    oldPrice: 50.0,
    image: "image/f902a1c985fa997285cfd97b853770f9.jpg",
  },
  {
    id: 2,
    name: "Zero Glasses",
    price: 25.0,
    oldPrice: null,
    image: "image/35fb828825c3e48c5ed38601701561ba.jpg",
  },
];

let showAll = false;
let cart = [];

const productsGrid = document.getElementById("productsGrid");
const viewAllBtn = document.getElementById("viewAllBtn");
const cartCountEl = document.getElementById("cartCount");
const cartModal = document.getElementById("cartModal");
const openCartBtn = document.getElementById("openCartBtn");
const closeCartBtn = document.getElementById("closeCartBtn");
const cartItemsContainer = document.getElementById("cartItemsContainer");
const cartTotalEl = document.getElementById("cartTotal");
const checkoutBtn = document.getElementById("checkoutBtn");
const toastEl = document.getElementById("toast");

const formatEuro = (amount) => `€${amount.toFixed(2)}`;

function showToast(message) {
  toastEl.textContent = message;
  toastEl.classList.add("show");
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => toastEl.classList.remove("show"), 2200);
}

function renderProducts() {
  const list = showAll ? products : products.slice(0, 1);

  productsGrid.innerHTML = list
    .map(
      (product) => `
      <article class="product-card">
        <div class="product-img-wrap">
          <img src="${product.image}" alt="${product.name}" />
        </div>
        <h3 class="product-name">${product.name}</h3>
        <div class="price-row">
          <div class="prices">
            <span class="current-price">${formatEuro(product.price)}</span>
            ${
              product.oldPrice
                ? `<span class="old-price">${formatEuro(product.oldPrice)}</span>`
                : ""
            }
          </div>
          <button class="btn-red" onclick="addToCart(${product.id})">
            ADD TO CART
          </button>
        </div>
      </article>
    `
    )
    .join("");
}

function addToCart(productId) {
  const item = products.find((p) => p.id === productId);
  if (!item) return;

  const existing = cart.find((c) => c.id === productId);
  existing ? (existing.qty += 1) : cart.push({ ...item, qty: 1 });

  updateCartUI();
  showToast(`Added "${item.name}" to cart`);
}

function removeFromCart(productId) {
  cart = cart.filter((c) => c.id !== productId);
  updateCartUI();
}

function updateCartUI() {
  const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  cartCountEl.textContent = totalQty;
  cartTotalEl.textContent = formatEuro(totalPrice);

  if (cart.length === 0) {
    cartItemsContainer.innerHTML = "<p>Your cart is empty.</p>";
    return;
  }

  cartItemsContainer.innerHTML = cart
    .map(
      (item) => `
      <div class="cart-item">
        <div>
          <strong>${item.name}</strong> x${item.qty}
          <div>${formatEuro(item.price * item.qty)}</div>
        </div>
        <button class="remove-item" onclick="removeFromCart(${item.id})">Remove</button>
      </div>
    `
    )
    .join("");
}

viewAllBtn.addEventListener("click", () => {
  showAll = !showAll;
  viewAllBtn.textContent = showAll ? "SHOW LESS" : "VIEW ALL";
  renderProducts();
});

openCartBtn.addEventListener("click", () => {
  updateCartUI();
  cartModal.classList.add("open");
});

closeCartBtn.addEventListener("click", () => cartModal.classList.remove("open"));
cartModal.addEventListener("click", (e) => {
  if (e.target === cartModal) cartModal.classList.remove("open");
});

checkoutBtn.addEventListener("click", () => {
  if (cart.length === 0) {
    showToast("Cart is empty!");
    return;
  }
  cart = [];
  updateCartUI();
  cartModal.classList.remove("open");
  showToast("Order placed successfully!");
});

renderProducts();
updateCartUI();