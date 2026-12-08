const products = [
  {
    id: 1,
    name: "Women Bags",
    category: "Bags",
    price: 100.0,
    oldPrice: 50.0,
    image:
      "image/f902a1c985fa997285cfd97b853770f9.jpg",
  },
  {
    id: 2,
    name: "Google",
    category: "Googles",
    price: 25.0,
    oldPrice: null,
    image:
      "image/35fb828825c3e48c5ed38601701561ba.jpg",
  },
  {
    id: 3,
    name: "Summer Dress",
    category: "Clothings",
    price: 75.0,
    oldPrice: 90.0,
    image:
      "image/https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 4,
    name: "Classic Heels",
    category: "Shoes",
    price: 65.0,
    oldPrice: null,
    image:
      "image/https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 5,
    name: "Gold Watch",
    category: "Watches",
    price: 120.0,
    oldPrice: 150.0,
    image:
      "https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=600&q=80",
  },
];

let currentCategory = "All";
let showAllMode = false;
let cart = [];

const productsGrid = document.getElementById("productsGrid");
const categoryNav = document.getElementById("categoryNav");
const viewAllBtn = document.getElementById("viewAllBtn");
const cartCountEl = document.getElementById("cartCount");
const cartModal = document.getElementById("cartModal");
const openCartBtn = document.getElementById("openCartBtn");
const closeCartBtn = document.getElementById("closeCartBtn");
const cartItemsContainer = document.getElementById("cartItemsContainer");
const cartTotalEl = document.getElementById("cartTotal");
const checkoutBtn = document.getElementById("checkoutBtn");
const toastEl = document.getElementById("toast");

function formatEuro(amount) {
  return `€${amount.toFixed(2)}`;
}

function showToast(message) {
  toastEl.textContent = message;
  toastEl.classList.add("show");
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => {
    toastEl.classList.remove("show");
  }, 2200);
}

function renderProducts() {
  let filtered =
    currentCategory === "All"
      ? products
      : products.filter((p) => p.category === currentCategory);

  // Mặc định hiển thị 2 sản phẩm đầu tiên giống ảnh mẫu khi ở tab "All"
  if (currentCategory === "All" && !showAllMode) {
    filtered = filtered.slice(0, 2);
  }

  productsGrid.innerHTML = filtered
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
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ ...item, qty: 1 });
  }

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

// Chuyển danh mục
categoryNav.addEventListener("click", (e) => {
  const btn = e.target.closest(".cat-btn");
  if (!btn) return;

  document
    .querySelectorAll(".cat-btn")
    .forEach((b) => b.classList.remove("active"));
  btn.classList.add("active");

  currentCategory = btn.dataset.category;
  showAllMode = false;
  renderProducts();
});

// Nút VIEW ALL trên banner
viewAllBtn.addEventListener("click", () => {
  document
    .querySelectorAll(".cat-btn")
    .forEach((b) => b.classList.remove("active"));
  document.querySelector('[data-category="All"]').classList.add("active");

  currentCategory = "All";
  showAllMode = !showAllMode;
  viewAllBtn.textContent = showAllMode ? "SHOW LESS" : "VIEW ALL";
  renderProducts();
});

// Mở/đóng giỏ hàng
openCartBtn.addEventListener("click", () => {
  updateCartUI();
  cartModal.classList.add("open");
});

closeCartBtn.addEventListener("click", () => {
  cartModal.classList.remove("open");
});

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

// Khởi tạo giao diện ban đầu
renderProducts();