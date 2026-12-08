const products = [
  { id: 1, name: "Áo dài thêu họa tiết", price: 122000, image: "image/OIP.webp" },
  { id: 2, name: "Áo dài truyền thống", price: 400000, image: "image/ao-dai-truyen-thong__5__e64b55aaaae748b89b7c158d8d13669c.webp" },
  { id: 3, name: "Áo dài", price: 350000, image: "image/OIP (1).webp" },
  { id: 4, name: "Áo dài hiện đại", price: 564000, image: "image/mau-ao-dai-cach-tan-dep-nhat-hien-nay.jpg" },
];

let cart = [];

const $ = (id) => document.getElementById(id);
const grid = $("productsGrid");
const searchInput = $("searchInput");
const cartCount = $("cartCount");
const modal = $("cartModal");
const cartItems = $("cartItemsContainer");
const cartTotal = $("cartTotal");
const toast = $("toast");

const formatVND = (n) => `${n}₫`;

function showToast(msg) {
  toast.textContent = msg;
  toast.classList.add("show");
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => toast.classList.remove("show"), 2000);
}

function renderProducts(keyword = "") {
  const list = products.filter((p) =>
    p.name.toLowerCase().includes(keyword.trim().toLowerCase())
  );

  grid.innerHTML = list.length
    ? list
        .map(
          (p) => `
          <article class="product-card">
            <div class="product-img-wrap">
              <img src="${p.image}" alt="${p.name}" />
            </div>
            <h3 class="product-name">${p.name}</h3>
            <div class="product-price">${formatVND(p.price)}</div>
            <button type="button" class="mini-cart-btn" onclick="addToCart(${p.id})" title="Thêm vào giỏ">
              🛒
            </button>
          </article>
        `
        )
        .join("")
    : "<p>Không tìm thấy sản phẩm phù hợp.</p>";
}

function addToCart(id) {
  const item = products.find((p) => p.id === id);
  if (!item) return;

  const found = cart.find((c) => c.id === id);
  found ? (found.qty += 1) : cart.push({ ...item, qty: 1 });

  updateCart();
  showToast(`Đã thêm "${item.name}" vào giỏ`);
}

function removeFromCart(id) {
  cart = cart.filter((c) => c.id !== id);
  updateCart();
}

function updateCart() {
  cartCount.textContent = cart.reduce((s, i) => s + i.qty, 0);
  cartTotal.textContent = formatVND(cart.reduce((s, i) => s + i.price * i.qty, 0));

  cartItems.innerHTML = cart.length
    ? cart
        .map(
          (i) => `
          <div class="cart-item">
            <div>
              <strong>${i.name}</strong> x${i.qty}
              <div>${formatVND(i.price * i.qty)}</div>
            </div>
            <button type="button" class="remove-btn" onclick="removeFromCart(${i.id})">Xóa</button>
          </div>
        `
        )
        .join("")
    : "<p>Giỏ hàng đang trống.</p>";
}

searchInput.addEventListener("input", (e) => renderProducts(e.target.value));
$("searchBtn").addEventListener("click", () => renderProducts(searchInput.value));

$("openCartBtn").addEventListener("click", () => {
  updateCart();
  modal.classList.add("open");
});
$("closeCartBtn").addEventListener("click", () => modal.classList.remove("open"));
modal.addEventListener("click", (e) => {
  if (e.target === modal) modal.classList.remove("open");
});

$("checkoutBtn").addEventListener("click", () => {
  if (!cart.length) return showToast("Giỏ hàng đang trống!");
  cart = [];
  updateCart();
  modal.classList.remove("open");
  showToast("Đặt hàng thành công!");
});

renderProducts();
updateCart();