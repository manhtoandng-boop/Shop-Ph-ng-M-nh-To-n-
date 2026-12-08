const products = [
  {
    id: 1,
    name: "Áo dài thêu họa tiết",
    price: 122000,
    category: "ao",
    image:
      "image/OIP.webp",
  },
  {
    id: 2,
    name: "Áo dài truyền thống",
    price: 400000,
    category: "ao",
    image:
      "image/ao-dai-truyen-thong__5__e64b55aaaae748b89b7c158d8d13669c.webp",
  },
  {
    id: 3,
    name: "Áo dài",
    price: 350000,
    category: "vay",
    image:
      "image/OIP (1).webp",
  },
  {
    id: 4,
    name: "Áo dài hiện đại",
    price: 564000,
    category: "design",
    image:
      "image/mau-ao-dai-cach-tan-dep-nhat-hien-nay.jpg",
  },
];

let activeCategory = "all";
let searchQuery = "";
let cart = [];

const productGrid = document.getElementById("productGrid");
const filterStatus = document.getElementById("filterStatus");
const mainNav = document.getElementById("mainNav");
const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");
const cartBadge = document.getElementById("cartBadge");
const drawerCount = document.getElementById("drawerCount");
const cartBackdrop = document.getElementById("cartBackdrop");
const openCartBtn = document.getElementById("openCartBtn");
const closeCartBtn = document.getElementById("closeCartBtn");
const cartItemsEl = document.getElementById("cartItems");
const cartSubtotalEl = document.getElementById("cartSubtotal");
const checkoutBtn = document.getElementById("checkoutBtn");
const accountBtn = document.getElementById("accountBtn");
const toastEl = document.getElementById("toast");

function formatVND(amount) {
  return `${amount}₫`;
}

function showToast(message) {
  toastEl.textContent = message;
  toastEl.classList.add("show");
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => {
    toastEl.classList.remove("show");
  }, 2000);
}

function renderProducts() {
  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filtered = products.filter((item) => {
    const matchesCategory =
      activeCategory === "all" ||
      activeCategory === "about" ||
      item.category === activeCategory;
    const matchesSearch =
      !normalizedQuery || item.name.toLowerCase().includes(normalizedQuery);
    return matchesCategory && matchesSearch;
  });

  if (activeCategory === "about") {
    filterStatus.textContent = "ZËR·O — Bộ sưu tập áo dài & thời trang Việt";
  } else if (normalizedQuery || activeCategory !== "all") {
    filterStatus.textContent = `Hiển thị ${filtered.length} sản phẩm`;
  } else {
    filterStatus.textContent = "";
  }

  if (filtered.length === 0) {
    productGrid.innerHTML = `<div class="empty-state">Không tìm thấy sản phẩm phù hợp.</div>`;
    return;
  }

  productGrid.innerHTML = filtered
    .map(
      (product) => `
      <article class="product-card">
        <div class="product-thumb">
          <img src="${product.image}" alt="${product.name}" />
        </div>
        <h2 class="product-title">${product.name}</h2>
        <div class="product-price">${formatVND(product.price)}</div>
        <button
          type="button"
          class="add-cart-box"
          onclick="addToCart(${product.id})"
          aria-label="Thêm ${product.name} vào giỏ hàng"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
            <path d="M7 18c-1.1 0-1.99.9-1.99 2S5.9 22 7 22s2-.9 2-2-.9-2-2-2zm10 0c-1.1 0-1.99.9-1.99 2s.89 2 1.99 2 2-.9 2-2-.9-2-2-2zM7.2 14.8l.09-.17L8.1 13h7.45c.75 0 1.41-.41 1.75-1.03l3.58-6.49A.996.996 0 0020 4H5.21l-.94-2H1v2h2l3.6 7.59-1.35 2.44C4.52 15.37 5.48 17 7 17h12v-2H7.42c-.14 0-.25-.11-.22-.2z"/>
          </svg>
        </button>
      </article>
    `
    )
    .join("");
}

function addToCart(productId) {
  const product = products.find((p) => p.id === productId);
  if (!product) return;

  const existing = cart.find((item) => item.id === productId);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ ...product, qty: 1 });
  }

  updateCartUI();
  showToast(`Đã thêm "${product.name}" vào giỏ hàng`);
}

function changeQty(productId, delta) {
  const item = cart.find((c) => c.id === productId);
  if (!item) return;

  item.qty += delta;
  if (item.qty <= 0) {
    cart = cart.filter((c) => c.id !== productId);
  }
  updateCartUI();
}

function removeItem(productId) {
  cart = cart.filter((c) => c.id !== productId);
  updateCartUI();
}

function updateCartUI() {
  const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  cartBadge.textContent = totalQty;
  drawerCount.textContent = totalQty;
  cartSubtotalEl.textContent = formatVND(subtotal);

  if (cart.length === 0) {
    cartItemsEl.innerHTML = `<p style="color:#777;font-size:13px;">Giỏ hàng đang trống.</p>`;
    return;
  }

  cartItemsEl.innerHTML = cart
    .map(
      (item) => `
      <div class="cart-row">
        <div>
          <div><strong>${item.name}</strong></div>
          <div style="color:#666;margin-top:2px;">${formatVND(item.price)}</div>
          <div class="qty-controls">
            <button type="button" class="qty-btn" onclick="changeQty(${item.id}, -1)">-</button>
            <span>${item.qty}</span>
            <button type="button" class="qty-btn" onclick="changeQty(${item.id}, 1)">+</button>
          </div>
        </div>
        <button type="button" class="remove-btn" onclick="removeItem(${item.id})">Xóa</button>
      </div>
    `
    )
    .join("");
}

mainNav.addEventListener("click", (e) => {
  const link = e.target.closest(".nav-link");
  if (!link) return;
  e.preventDefault();

  document
    .querySelectorAll(".nav-link")
    .forEach((el) => el.classList.remove("active"));
  link.classList.add("active");

  activeCategory = link.dataset.category;
  renderProducts();
});

searchInput.addEventListener("input", (e) => {
  searchQuery = e.target.value;
  renderProducts();
});

searchBtn.addEventListener("click", () => {
  renderProducts();
});

openCartBtn.addEventListener("click", () => {
  updateCartUI();
  cartBackdrop.classList.add("open");
});

closeCartBtn.addEventListener("click", () => {
  cartBackdrop.classList.remove("open");
});

cartBackdrop.addEventListener("click", (e) => {
  if (e.target === cartBackdrop) {
    cartBackdrop.classList.remove("open");
  }
});

checkoutBtn.addEventListener("click", () => {
  if (cart.length === 0) {
    showToast("Giỏ hàng đang trống!");
    return;
  }
  cart = [];
  updateCartUI();
  cartBackdrop.classList.remove("open");
  showToast("Đặt hàng thành công!");
});

accountBtn.addEventListener("click", () => {
  showToast("Tài khoản khách: ZËR·O Member");
});

renderProducts();
updateCartUI();