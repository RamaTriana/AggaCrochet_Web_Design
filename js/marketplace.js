const products = [
  {
    id: 1,
    name: "Boneka Kucing Meow",
    category: "boneka",
    price: 225000,
    rating: 5,
    image: "https://picsum.photos/id/1016/600/600",
    desc: "Boneka kucing lucu dengan detail rajutan halus. Sangat cocok untuk peluk saat tidur.",
    badge: "populer",
  },
  {
    id: 2,
    name: "Gantungan Kunci Bunny",
    category: "gantungan",
    price: 45000,
    rating: 4,
    image: "https://picsum.photos/id/133/600/600",
    desc: "Mini bunny rajut yang menggemaskan. Bisa dipasang di tas atau kunci motor.",
    badge: "terbatas",
  },
  {
    id: 3,
    name: "Headband Flower Crown",
    category: "headband",
    price: 85000,
    rating: 5,
    image: "https://picsum.photos/id/1009/600/600",
    desc: "Headband bunga rajut yang cantik dan nyaman dipakai seharian.",
    badge: "",
  },
  {
    id: 4,
    name: "Tas Mini Cloud",
    category: "tas",
    price: 150000,
    rating: 4,
    image: "https://picsum.photos/id/201/600/600",
    desc: "Tas rajut mini berbentuk awan. Muat untuk dompet, HP, dan lipstik.",
    badge: "diskon",
  },
  {
    id: 5,
    name: "Boneka Dino Green",
    category: "boneka",
    price: 245000,
    rating: 5,
    image: "https://picsum.photos/id/870/600/600",
    desc: "Dinosaurus rajut hijau super gemas untuk koleksi atau hadiah anak.",
    badge: "populer",
  },
  {
    id: 6,
    name: "Topi Rajut Strawberry",
    category: "topi",
    price: 95000,
    rating: 4,
    image: "https://picsum.photos/id/106/600/600",
    desc: "Topi rajut lucu dengan hiasan strawberry. Hangat dan stylish.",
    badge: "",
  },
];

let cart = JSON.parse(localStorage.getItem("cart")) || [];

function renderProducts(filteredProducts) {
  const grid = document.getElementById("productGrid");
  grid.innerHTML = "";

  filteredProducts.forEach((product) => {
    const card = document.createElement("div");
    card.className = "produk-card";
    card.innerHTML = `
                    <div style="position:relative;">
                        ${product.badge ? `<div class="badge ${product.badge === "populer" ? "badge-populer" : product.badge === "diskon" ? "badge-diskon" : "badge-terbatas"}">${product.badge.toUpperCase()}</div>` : ""}
                        <img src="${product.image}" alt="${product.name}" class="produk-img">
                    </div>
                    <div class="produk-info">
                        <h4>${product.name}</h4>
                        <div class="rating">${"★".repeat(product.rating)}</div>
                        <div class="harga">Rp ${product.price.toLocaleString("id-ID")}</div>
                        <p class="produk-desc">${product.desc}</p>
                        
                        <div class="card-actions">
                            <button class="btn-cart" onclick="addToCart(${product.id})">+ Keranjang</button>
                            <button class="btn-detail" onclick="showProductDetail(${product.id})">Detail</button>
                        </div>
                    </div>
                `;
    grid.appendChild(card);
  });
}

function filterProducts() {
  const searchTerm = document.getElementById("searchInput").value.toLowerCase();
  const category = document.getElementById("categoryFilter").value;

  const filtered = products.filter((product) => {
    const matchSearch =
      product.name.toLowerCase().includes(searchTerm) ||
      product.desc.toLowerCase().includes(searchTerm);
    const matchCategory = category === "all" || product.category === category;
    return matchSearch && matchCategory;
  });

  renderProducts(filtered);
}

let currentProduct = null;

function showProductDetail(id) {
  currentProduct = products.find((p) => p.id === id);
  if (!currentProduct) return;

  document.getElementById("modalImage").src = currentProduct.image;
  document.getElementById("modalTitle").textContent = currentProduct.name;
  document.getElementById("modalDesc").textContent = currentProduct.desc;
  document.getElementById("modalPrice").textContent =
    `Rp ${currentProduct.price.toLocaleString("id-ID")}`;

  document.getElementById("productModal").style.display = "flex";
}

function closeModal() {
  document.getElementById("productModal").style.display = "none";
}

function addToCart(id) {
  const product = products.find((p) => p.id === id);
  if (!product) return;

  cart.push({
    id: product.id,
    name: product.name,
    price: product.price,
    qty: 1,
  });

  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartCount();
  showToast(`${product.name} berhasil ditambahkan ke keranjang 🧶`);
}

function addToCartFromModal() {
  if (!currentProduct) return;

  const qty = parseInt(document.getElementById("qtyInput").value) || 1;

  cart.push({
    id: currentProduct.id,
    name: currentProduct.name,
    price: currentProduct.price,
    qty: qty,
  });

  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartCount();
  showToast(`${currentProduct.name} (${qty} pcs) ditambahkan ke keranjang 💖`);
  closeModal();
}

function updateCartCount() {
  document.getElementById("cart-count").textContent = cart.length;
}

function showToast(message) {
  const toast = document.getElementById("toast");
  const toastText = document.getElementById("toast-text");
  toastText.innerHTML = message;
  toast.style.display = "flex";

  setTimeout(() => {
    toast.style.display = "none";
  }, 3000);
}

document.getElementById("hamburger").addEventListener("click", () => {
  alert(
    "Menu mobile akan muncul di versi lengkap (bisa dikembangkan lebih lanjut)",
  );
});

document
  .getElementById("searchInput")
  .addEventListener("input", filterProducts);
document
  .getElementById("categoryFilter")
  .addEventListener("change", filterProducts);

window.onload = () => {
  renderProducts(products);
  updateCartCount();
  console.log(
    "%c✅ Marketplace Agga Crochet siap! 🛍️",
    "color:#B67C4A; font-size:16px;",
  );
};
