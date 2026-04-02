// Data Pattern / Tutorial
const patterns = [
  {
    id: 1,
    title: "Cara Merajut Boneka Kucing Pemula",
    category: "tutorial",
    date: "2 April 2026",
    image: "https://picsum.photos/id/870/800/500",
    readTime: "12 menit",
    content: `
                    <img src="https://picsum.photos/id/870/800/500" alt="Tutorial Boneka Kucing">
                    <h3>Langkah 1: Persiapan Bahan</h3>
                    <p>Kamu membutuhkan yarn milk cotton warna abu muda, hook 3.5mm, fiberfill, dan benang jahit hitam untuk mata.</p>
                    
                    <h3>Langkah 2: Head (Kepala)</h3>
                    <p>Mulai dengan magic ring 6 sc. Ikuti pattern round-by-round sampai kamu mendapatkan bentuk kepala yang menggemaskan.</p>
                    
                    <p><strong>Tips dari Agga:</strong> Jangan terlalu kencang saat merajut agar boneka terasa empuk dan lucu.</p>
                    
                    <h3>Langkah 3: Ears &amp; Tail</h3>
                    <p>Rajut 2 telinga dan 1 ekor terpisah, lalu jahit ke badan.</p>
                    
                    <p>Selamat! Kamu telah berhasil membuat boneka kucing pertama mu 🐱</p>
                `,
  },
  {
    id: 2,
    title: "Workshop Amigurumi Online - April 2026",
    category: "event",
    date: "10 April 2026",
    image: "https://picsum.photos/id/1003/800/500",
    readTime: "Live 2 jam",
    content: `
                    <img src="https://picsum.photos/id/1003/800/500" alt="Workshop">
                    <h3>Workshop Amigurumi Online Bulan April</h3>
                    <p><strong>Tema:</strong> Merajut Boneka Kelinci Lucu</p>
                    <p>Tanggal: 10 April 2026 pukul 19.00 - 21.00 WITA</p>
                    <p>Biaya: Rp 75.000 (sudah termasuk pattern PDF + video rekaman)</p>
                    <p>Slot terbatas hanya 25 orang!</p>
                    <button onclick="alert('Pendaftaran workshop dibuka! Hubungi kami via WA.')" 
                            style="background:#B67C4A;color:white;padding:14px 32px;border:none;border-radius:50px;margin-top:20px;cursor:pointer;">
                        Daftar Sekarang
                    </button>
                `,
  },
  {
    id: 3,
    title: "Tips Memilih Yarn Premium untuk Pemula",
    category: "artikel",
    date: "1 April 2026",
    image: "https://picsum.photos/id/106/800/500",
    readTime: "8 menit",
    content: `
                    <img src="https://picsum.photos/id/106/800/500" alt="Yarn">
                    <h3>Kenapa Yarn Premium Penting?</h3>
                    <p>Yarn yang baik akan membuat hasil rajutanmu lebih rapi, lembut, dan tahan lama.</p>
                    
                    <h4>Rekomendasi Yarn Agga:</h4>
                    <ul>
                        <li>Milk Cotton – Paling lembut untuk boneka</li>
                        <li>Baby Cotton – Cocok untuk aksesoris bayi</li>
                        <li>Acrylic Soft – Harga ramah &amp; warna cerah</li>
                    </ul>
                    
                    <p>Hindari yarn yang terlalu murah karena biasanya mudah luntur dan kasar.</p>
                `,
  },
];

// Render semua pattern
function renderPatterns(filteredPatterns) {
  const grid = document.getElementById("patternGrid");
  grid.innerHTML = "";

  filteredPatterns.forEach((item) => {
    let badgeClass = "";
    let badgeText = "";

    if (item.category === "tutorial") {
      badgeClass = "badge-tutorial";
      badgeText = "Tutorial";
    } else if (item.category === "event") {
      badgeClass = "badge-event";
      badgeText = "Event";
    } else {
      badgeClass = "badge-artikel";
      badgeText = "Artikel";
    }

    const card = document.createElement("div");
    card.className = "pattern-card";
    card.innerHTML = `
                    <img src="${item.image}" alt="${item.title}" class="pattern-img">
                    <div class="pattern-body">
                        <span class="badge ${badgeClass}">${badgeText}</span>
                        <h3>${item.title}</h3>
                        <div class="pattern-meta">
                            ${item.date} • ${item.readTime}
                        </div>
                        <button class="btn-read" onclick="showDetail(${item.id})">
                            Baca Selengkapnya →
                        </button>
                    </div>
                `;
    grid.appendChild(card);
  });
}

// Filter function
function filterPatterns() {
  const searchTerm = document.getElementById("searchInput").value.toLowerCase();
  const category = document.getElementById("categoryFilter").value;

  const filtered = patterns.filter((item) => {
    const matchSearch = item.title.toLowerCase().includes(searchTerm);
    const matchCategory = category === "all" || item.category === category;
    return matchSearch && matchCategory;
  });

  renderPatterns(filtered);
}

// Show modal detail
function showDetail(id) {
  const item = patterns.find((p) => p.id === id);
  if (!item) return;

  document.getElementById("modalTitle").textContent = item.title;
  document.getElementById("modalBody").innerHTML = item.content;

  document.getElementById("detailModal").style.display = "flex";
}

function closeModal() {
  document.getElementById("detailModal").style.display = "none";
}

// Toast
function showToast(message) {
  const toast = document.getElementById("toast");
  document.getElementById("toast-text").innerHTML = message;
  toast.style.display = "flex";
  setTimeout(() => (toast.style.display = "none"), 3000);
}

// Update cart count (sama seperti halaman lain)
function updateCartCount() {
  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  document.getElementById("cart-count").textContent = cart.length;
}

// Event listeners
document
  .getElementById("searchInput")
  .addEventListener("input", filterPatterns);
document
  .getElementById("categoryFilter")
  .addEventListener("change", filterPatterns);

// Hamburger (demo)
document.getElementById("hamburger").addEventListener("click", () => {
  alert("Menu mobile siap dikembangkan lebih lanjut 💕");
});

// Inisialisasi
window.onload = () => {
  renderPatterns(patterns);
  updateCartCount();
  console.log(
    "%c✅ Halaman Pattern Agga Crochet siap! 📖",
    "color:#B67C4A; font-size:16px;",
  );
};
