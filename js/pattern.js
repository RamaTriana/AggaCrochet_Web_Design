const patterns = [
  {
    id: 1,
    title: "Cara Merajut Boneka Kucing Pemula",
    category: "tutorial",
    date: "2 April 2026",
    image: "https://picsum.photos/id/870/800/500",
    readTime: "12 menit",
    content: `
                    <img src="https://picsum.photos/id/870/800/500" alt="Boneka Kucing">

                    <h3>🎥 Video Tutorial Langkah demi Langkah</h3>
                    <div class="video-container">
                        <iframe src="https://youtu.be/el_eG4bn-No?si=srAoQGPIiekug8Z4" 
                                title="Tutorial Merajut Boneka Kucing - Agga Crochet" 
                                frameborder="0" 
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                                allowfullscreen></iframe>
                    </div>

                    <h3>Langkah 1: Persiapan Bahan</h3>
                    <p>Yarn milk cotton warna abu muda, hook 3.5mm, fiberfill, mata safety, dan benang jahit hitam.</p>

                    <h3>Langkah 2: Merajut Kepala</h3>
                    <p>Mulai dengan magic ring 6 sc. Ikuti pola round-by-round hingga membentuk kepala yang menggemaskan.</p>

                    <h3>Tips dari Agga:</h3>
                    <p>Jangan terlalu kencang merajut agar boneka terasa empuk dan lucu saat dipeluk 💖</p>

                    <p>Selamat mencoba! Kirim hasil rajutanmu ke Instagram kami ya~</p>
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
                    <h3>Workshop Amigurumi Online</h3>
                    <p><strong>Tema:</strong> Merajut Boneka Kelinci Lucu</p>
                    <p>Tanggal: 10 April 2026 • Pukul 19.00 WITA</p>
                    <p>Biaya: Rp 75.000 (termasuk pattern PDF & video rekaman)</p>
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
                    <p>Yarn berkualitas membuat hasil rajutan lebih rapi, lembut, dan awet.</p>
                `,
  },
];

function renderPatterns(filtered) {
  const grid = document.getElementById("patternGrid");
  grid.innerHTML = "";

  filtered.forEach((item) => {
    let badgeClass =
      item.category === "tutorial"
        ? "badge-tutorial"
        : item.category === "event"
          ? "badge-event"
          : "badge-artikel";
    let badgeText =
      item.category === "tutorial"
        ? "Tutorial"
        : item.category === "event"
          ? "Event"
          : "Artikel";

    const cardHTML = `
                    <div class="pattern-card">
                        <img src="${item.image}" alt="${item.title}" class="pattern-img">
                        <div class="pattern-body">
                            <span class="badge ${badgeClass}">${badgeText}</span>
                            <h3>${item.title}</h3>
                            <div style="color:#777; font-size:0.95rem; margin:12px 0;">
                                ${item.date} • ${item.readTime}
                            </div>
                            <button class="btn-read" onclick="showDetail(${item.id})">
                                Baca Selengkapnya →
                            </button>
                        </div>
                    </div>
                `;
    grid.innerHTML += cardHTML;
  });
}

function filterPatterns() {
  const search = document.getElementById("searchInput").value.toLowerCase();
  const category = document.getElementById("categoryFilter").value;

  const filtered = patterns.filter((item) => {
    const matchSearch = item.title.toLowerCase().includes(search);
    const matchCat = category === "all" || item.category === category;
    return matchSearch && matchCat;
  });

  renderPatterns(filtered);
}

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

function showToast(msg) {
  const toast = document.getElementById("toast");
  document.getElementById("toast-text").innerHTML = msg;
  toast.style.display = "flex";
  setTimeout(() => (toast.style.display = "none"), 3000);
}

// Update cart count
function updateCartCount() {
  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  document.getElementById("cart-count").textContent = cart.length;
}

// Event Listeners
document
  .getElementById("searchInput")
  .addEventListener("input", filterPatterns);
document
  .getElementById("categoryFilter")
  .addEventListener("change", filterPatterns);

document.getElementById("hamburger").addEventListener("click", () => {
  alert("Menu mobile akan dikembangkan lebih lanjut 💕");
});

// Inisialisasi
window.onload = () => {
  renderPatterns(patterns);
  updateCartCount();
  console.log(
    "%c✅ Pattern page with video ready!",
    "color:#B67C4A; font-size:16px;",
  );
};
